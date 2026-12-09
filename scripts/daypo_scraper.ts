#!/usr/bin/env tsx
/**
 * Scrape a daypo.com test and export questions as a TypeScript Question array
 * compatible with Pásame Exámenes (`src/data/types.ts`).
 *
 * Supports Daypo question types:
 *   - 0 / 1 (single / multiple choice) -> `mc`
 *   - 2 (written answer)               -> `text`
 *   - 3 (matching / arrows)            -> `matching` (or `text` fallback for many-to-many)
 *   - 6 (order phrase)                 -> `text`
 *
 * Usage:
 *   tsx scripts/daypo_scraper.ts <url> [options]
 *
 * Options:
 *   -o, --output <FILE>          Output TypeScript file (default: <slug>.ts)
 *   --topic <TOPIC>              Topic key (default: "scraped")
 *   --exam-id <EXAM_ID>          Exam / recopilatorio ID (default: "scraped")
 *   --points <N>                 Points per question (default: 1)
 *   --assets-dir <DIR>           Directory for downloaded images (default: <outDir>/assets)
 *   --start-index <N>            Starting 1-based index for question IDs (default: 1)
 *   --dedupe                     Drop exact normalized internal duplicate questions
 *   --dedupe-against <FILE>      Existing questions.ts to check overlap (repeatable)
 *   --skip-existing              Skip questions matched by --dedupe-against (default: mark repeated: true)
 *   --keep-numbers               Keep leading numbering (e.g. "1. ") in question prompts
 *   --no-images                  Do not download question images
 *   --dry-run, --inspect         Fetch, parse, and print quality summary without writing files
 *   -h, --help                   Show this help message
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";

const FETCH_TIMEOUT_MS = 15_000;
const USER_AGENT = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)";

interface CliOptions {
	url?: string;
	output?: string;
	topic: string;
	examId: string;
	points: number;
	assetsDir?: string;
	startIndex: number;
	dedupe: boolean;
	dedupeAgainst: string[];
	skipExisting: boolean;
	keepNumbers: boolean;
	noImages: boolean;
	dryRun: boolean;
	help: boolean;
}

interface DaypoRawQuestion {
	type: string;
	question: string;
	code: string;
	rOptions: string[];
	dOptions: string[];
	hint: string;
	imageId: string;
}

interface DaypoTest {
	ntest: number;
	nautor: number;
	url: string;
	title: string;
	description: string;
	author: string;
	dateModified: string;
	questions: DaypoRawQuestion[];
}

interface DownloadedImage {
	filename: string;
}

interface ConvertedQuestion {
	type: "mc" | "text" | "matching";
	question: string;
	options?: string[];
	correctAnswer: string | Record<string, string>;
	explanation?: string;
	imageId?: string;
	repeated?: boolean;
	warnings: string[];
}

interface ConversionStats {
	totalRaw: number;
	exported: number;
	byType: Record<"mc" | "text" | "matching", number>;
	skippedUnsupported: Record<string, number>;
	skippedInvalid: number;
	internalDuplicatesFound: number;
	internalDuplicatesDropped: number;
	existingMatchesFound: number;
	existingMatchesSkipped: number;
	multiCorrectCount: number;
	noCorrectCount: number;
	hintCount: number;
	imageQuestionCount: number;
}

function printHelp(): void {
	console.log(`Usage: tsx scripts/daypo_scraper.ts <url> [options]

Options:
  -o, --output <FILE>          Output TypeScript file (default: <slug>.ts)
  --topic <TOPIC>              Topic key (default: "scraped")
  --exam-id <EXAM_ID>          Exam / recopilatorio ID (default: "scraped")
  --points <N>                 Points per question (default: 1)
  --assets-dir <DIR>           Directory for downloaded images (default: <outDir>/assets)
  --start-index <N>            Starting 1-based index for question IDs (default: 1)
  --dedupe                     Drop exact normalized internal duplicate questions
  --dedupe-against <FILE>      Existing questions.ts to check overlap (repeatable)
  --skip-existing              Skip questions matched by --dedupe-against (default: mark repeated: true)
  --keep-numbers               Keep leading numbering (e.g. "1. ") in question prompts
  --no-images                  Do not download question images
  --dry-run, --inspect         Fetch, parse, and print quality summary without writing files
  -h, --help                   Show this help message

Examples:
  tsx scripts/daypo_scraper.ts https://www.daypo.com/lsi-seguridad-v2025.html --inspect
  tsx scripts/daypo_scraper.ts https://www.daypo.com/xp-practica.html --topic practica --exam-id daypo-practica -o src/subjects/equispe/daypo-practica.ts --dedupe`);
}

function parseArgs(args: string[]): CliOptions {
	const opts: CliOptions = {
		topic: "scraped",
		examId: "scraped",
		points: 1,
		startIndex: 1,
		dedupe: false,
		dedupeAgainst: [],
		skipExisting: false,
		keepNumbers: false,
		noImages: false,
		dryRun: false,
		help: false,
	};

	for (let i = 0; i < args.length; i++) {
		const arg = args[i];
		if (arg === "-h" || arg === "--help") {
			opts.help = true;
		} else if (arg === "-o" || arg === "--output") {
			opts.output = args[++i];
		} else if (arg === "--topic") {
			opts.topic = args[++i] ?? "scraped";
		} else if (arg === "--exam-id") {
			opts.examId = args[++i] ?? "scraped";
		} else if (arg === "--points") {
			const val = Number(args[++i]);
			if (!Number.isFinite(val) || val <= 0) {
				throw new Error(`Invalid --points value: ${args[i]}`);
			}
			opts.points = val;
		} else if (arg === "--assets-dir") {
			opts.assetsDir = args[++i];
		} else if (arg === "--start-index") {
			const val = Number.parseInt(args[++i] ?? "", 10);
			if (!Number.isFinite(val) || val < 1) {
				throw new Error(`Invalid --start-index value: ${args[i]}`);
			}
			opts.startIndex = val;
		} else if (arg === "--dedupe") {
			opts.dedupe = true;
		} else if (arg === "--dedupe-against") {
			const file = args[++i];
			if (file) {
				for (const part of file.split(",").map((s) => s.trim()).filter(Boolean)) {
					opts.dedupeAgainst.push(part);
				}
			}
		} else if (arg === "--skip-existing") {
			opts.skipExisting = true;
		} else if (arg === "--keep-numbers") {
			opts.keepNumbers = true;
		} else if (arg === "--no-images") {
			opts.noImages = true;
		} else if (arg === "--dry-run" || arg === "--inspect") {
			opts.dryRun = true;
		} else if (arg.startsWith("-")) {
			throw new Error(`Unknown flag: ${arg}`);
		} else if (!opts.url) {
			opts.url = arg;
		} else {
			throw new Error(`Unexpected positional argument: ${arg}`);
		}
	}

	return opts;
}

function unescapeEntities(s: string): string {
	return s
		.replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) =>
			String.fromCodePoint(Number.parseInt(hex, 16)),
		)
		.replace(/&#(\d+);/g, (_, dec: string) =>
			String.fromCodePoint(Number.parseInt(dec, 10)),
		)
		.replace(/&nbsp;/g, " ")
		.replace(/&apos;/g, "'")
		.replace(/&#39;/g, "'")
		.replace(/&quot;/g, '"')
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&amp;/g, "&");
}

function fixBrokenPdfAccents(s: string): string {
	const acuteMap: Record<string, string> = {
		a: "á",
		e: "é",
		i: "í",
		ı: "í",
		o: "ó",
		u: "ú",
		A: "Á",
		E: "É",
		I: "Í",
		O: "Ó",
		U: "Ú",
	};
	return s.replace(/´([aeiıouAEIOU])/g, (_, ch: string) => acuteMap[ch] ?? ch);
}

function cleanText(s: string): string {
	return fixBrokenPdfAccents(unescapeEntities(s))
		.replace(/\r\n?/g, "\n")
		.replace(/[ \t]+\n/g, "\n")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}

function stripLeadingQuestionNumber(s: string): string {
	// Strip patterns like "1. ", "12) ", "3.- ", "P4: " while keeping decimals/IPs intact
	const stripped = s.replace(/^(?:P?\d{1,3})\s*(?:\.-|[.)-]|:(?!\d))\s+(?=\S)/, "");
	return stripped.trim().length > 0 ? stripped.trim() : s;
}

function stripRedundantOptionPrefix(option: string, index: number): string {
	const trimmed = option.trim();
	// Strip bullet markers
	if (/^[•·▪◦-]\s+/.test(trimmed)) {
		const rest = trimmed.replace(/^[•·▪◦-]\s+/, "").trim();
		if (rest.length > 0) return rest;
	}
	// Only strip a leading letter/number prefix when it matches THIS option's own position,
	// so genuine answers like "a) y c)" at position D are preserved untouched.
	const expectedLetter = String.fromCharCode(97 + index);
	const expectedNumber = String(index + 1);
	const letterPrefixRe = new RegExp(
		`^[${expectedLetter}${expectedLetter.toUpperCase()}]\\s*[.)]\\s+(?!y\\s+[a-zA-Z][.)])`,
	);
	if (letterPrefixRe.test(trimmed)) {
		const rest = trimmed.replace(letterPrefixRe, "").trim();
		if (rest.length > 0) return rest;
	}
	const numPrefixRe = new RegExp(`^${expectedNumber}\\s*[.)]\\s+`);
	if (numPrefixRe.test(trimmed)) {
		const rest = trimmed.replace(numPrefixRe, "").trim();
		if (rest.length > 0) return rest;
	}
	return trimmed;
}

function normalizeForDedupe(s: string): string {
	return s
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		// Preserve meaningful math, comparison, and code operators as distinct tokens
		.replace(/([+\-*/=<>!%^&|~≠≤≥])/g, " $1 ")
		.replace(/[^a-z0-9+\-*/=<>!%^&|~≠≤≥]+/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

function sanitizeCommentField(s: string): string {
	return s.replace(/[\r\n\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeFilenamePart(s: string): string {
	return s
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "")
		.slice(0, 80);
}

function extractTag(xml: string, tag: string): string {
	const open = `<${tag}>`;
	const close = `</${tag}>`;
	const start = xml.indexOf(open);
	if (start === -1) return "";
	const end = xml.indexOf(close, start + open.length);
	if (end === -1) return "";
	return xml.substring(start + open.length, end);
}

function extractOptionsFromBlock(block: string): string[] {
	const options: string[] = [];
	let pos = 0;
	while (true) {
		const oStart = block.indexOf("<o>", pos);
		if (oStart === -1) break;
		const oEnd = block.indexOf("</o>", oStart + 3);
		if (oEnd === -1) break;
		options.push(cleanText(block.substring(oStart + 3, oEnd)));
		pos = oEnd + 4;
	}
	return options;
}

function extractImageId(inner: string): string {
	const questionEnd = inner.indexOf("</p>");
	const searchStart = questionEnd === -1 ? 0 : questionEnd + 4;
	const codeStart = inner.indexOf("<c>", searchStart);
	const rStart = inner.indexOf("<r>", searchStart);
	const dStart = inner.indexOf("<d>", searchStart);
	const boundaries = [codeStart, rStart, dStart].filter((n) => n !== -1);
	const blockEnd = boundaries.length > 0 ? Math.min(...boundaries) : undefined;
	const imageBlock = inner.slice(searchStart, blockEnd);
	const match = /<b\b[^>]*>([^<]+)<\/b>/.exec(imageBlock);
	return match ? unescapeEntities(match[1]).trim() : "";
}

function extractPageMeta(html: string) {
	const ntestMatch = /ntest\s*=\s*(\d+)/.exec(html);
	const nautorMatch = /nautor\s*=\s*(\d+)/.exec(html);
	const authorMatch =
		/<div[^>]+itemprop=['"]name['"][^>]*>([\s\S]*?)<\/div>/i.exec(html);
	const dateMatch =
		/itemprop=["']dateModified["']\s+content=['"]([^'"]+)['"]/i.exec(html);
	return {
		ntest: ntestMatch ? Number.parseInt(ntestMatch[1], 10) : null,
		nautor: nautorMatch ? Number.parseInt(nautorMatch[1], 10) : 0,
		authorProfile: authorMatch
			? cleanText(authorMatch[1].replace(/<[^>]+>/g, " "))
			: "",
		dateModified: dateMatch ? dateMatch[1].trim() : "",
	};
}

async function fetchXml(ntest: number, referer: string): Promise<string> {
	const response = await fetch("https://www.daypo.com/asps/load.php", {
		method: "POST",
		headers: {
			"User-Agent": USER_AGENT,
			Referer: referer,
			"Content-Type": "application/x-www-form-urlencoded",
		},
		body: `tes=${ntest}`,
		signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
	});
	if (!response.ok) {
		throw new Error(`Daypo XML API returned HTTP ${response.status}`);
	}
	return response.text();
}

function parseXml(
	xml: string,
	meta: { ntest: number; nautor: number; url: string; authorProfile: string; dateModified: string },
): DaypoTest {
	const title = cleanText(extractTag(xml, "t"));
	const description = cleanText(extractTag(xml, "d"));
	const xmlAuthor = cleanText(extractTag(xml, "a"));
	const author = meta.authorProfile || xmlAuthor || (meta.nautor ? `Usuario #${meta.nautor}` : "");

	const questions: DaypoRawQuestion[] = [];
	let pos = 0;
	const startMarker = "<c><t>";

	while ((pos = xml.indexOf(startMarker, pos)) !== -1) {
		const typeStart = pos + startMarker.length;
		const typeEnd = xml.indexOf("</t>", typeStart);
		if (typeEnd === -1) {
			pos++;
			continue;
		}
		const type = xml.substring(typeStart, typeEnd).trim();

		let depth = 1;
		let searchPos = pos + 3;
		while (depth > 0 && searchPos < xml.length) {
			const nextOpen = xml.indexOf("<c>", searchPos);
			const nextClose = xml.indexOf("</c>", searchPos);
			if (nextClose === -1) break;
			if (nextOpen !== -1 && nextOpen < nextClose) {
				depth++;
				searchPos = nextOpen + 3;
			} else {
				depth--;
				searchPos = nextClose + 4;
			}
		}

		let inner = xml.substring(pos, searchPos);
		if (inner.startsWith("<c>")) inner = inner.substring(3);
		if (inner.endsWith("</c>")) inner = inner.substring(0, inner.length - 4);

		const question = cleanText(extractTag(inner, "p"));
		const code = extractTag(inner, "c").trim();
		const hint = cleanText(extractTag(inner, "h"));
		const imageId = extractImageId(inner);
		const rOptions = extractOptionsFromBlock(extractTag(inner, "r"));
		const dOptions = extractOptionsFromBlock(extractTag(inner, "d"));

		questions.push({
			type,
			question,
			code,
			rOptions,
			dOptions,
			hint,
			imageId,
		});

		pos = searchPos;
	}

	return {
		ntest: meta.ntest,
		nautor: meta.nautor,
		url: meta.url,
		title,
		description,
		author,
		dateModified: meta.dateModified,
		questions,
	};
}

function parseCorrectIndices(code: string): number[] {
	const indices: number[] = [];
	for (let i = 0; i < code.length; i++) {
		if (code[i] === "2") indices.push(i);
	}
	return indices;
}

function indexToLowerLetter(idx: number): string {
	return String.fromCharCode(97 + idx);
}

function indexToUpperLetter(idx: number): string {
	return String.fromCharCode(65 + idx);
}

function escapeMarkdownTableCell(value: string): string {
	return value
		.replace(/\\/g, "\\\\")
		.replace(/\|/g, "\\|")
		.replace(/\n+/g, " ")
		.trim();
}

function convertMatchingQuestion(
	raw: DaypoRawQuestion,
	prompt: string,
): ConvertedQuestion | null {
	const { rOptions, dOptions, code, hint, imageId } = raw;
	if (rOptions.length === 0 || dOptions.length === 0 || code.length < 2) {
		return null;
	}

	// Per Daypo's test52.js (`contest3`): each 2-char slice of <c> is (rIndex, dIndex)
	const pairs: Array<[number, number]> = [];
	for (let i = 0; i + 1 < code.length; i += 2) {
		const rIdx = Number.parseInt(code[i], 36);
		const dIdx = Number.parseInt(code[i + 1], 36);
		if (
			Number.isFinite(rIdx) &&
			Number.isFinite(dIdx) &&
			rIdx >= 0 &&
			rIdx < rOptions.length &&
			dIdx >= 0 &&
			dIdx < dOptions.length
		) {
			pairs.push([rIdx, dIdx]);
		}
	}

	if (pairs.length === 0) return null;

	const uniqueRCount = new Set(pairs.map(([r]) => r)).size;
	const uniqueDCount = new Set(pairs.map(([, d]) => d)).size;
	const rIsFunction = uniqueRCount === pairs.length;
	const dIsFunction = uniqueDCount === pairs.length;

	const buildNativeMatching = (
		keys: string[],
		targets: string[],
		keyToTarget: Array<[number, number]>,
	): ConvertedQuestion => {
		// Preserve target order as they appear in `targets` (only referenced targets)
		const usedTargetIndices = [...new Set(keyToTarget.map(([, t]) => t))].sort(
			(a, b) => a - b,
		);
		const targetLetter = new Map<number, string>();
		const legendLines: string[] = [];
		usedTargetIndices.forEach((tIdx, pos) => {
			const letter = indexToUpperLetter(pos);
			targetLetter.set(tIdx, letter);
			legendLines.push(`- **${letter}.** ${targets[tIdx]}`);
		});

		const correctMap: Record<string, string> = {};
		const seenKeyText = new Map<string, number>();
		for (const [kIdx, tIdx] of keyToTarget) {
			const baseText = keys[kIdx];
			const count = (seenKeyText.get(baseText) ?? 0) + 1;
			seenKeyText.set(baseText, count);
			const keyText = count === 1 ? baseText : `${baseText} (${count})`;
			const letter = targetLetter.get(tIdx);
			if (letter) {
				correctMap[keyText] = letter;
			}
		}

		const fullQuestion = `${prompt}\n\n${legendLines.join("\n")}`;
		return {
			type: "matching",
			question: fullQuestion,
			correctAnswer: correctMap,
			explanation: hint || undefined,
			imageId: imageId || undefined,
			warnings: [],
		};
	};

	if (rIsFunction && dOptions.length <= 26) {
		return buildNativeMatching(rOptions, dOptions, pairs);
	}
	if (dIsFunction && rOptions.length <= 26) {
		return buildNativeMatching(
			dOptions,
			rOptions,
			pairs.map(([r, d]) => [d, r]),
		);
	}

	// Many-to-many or >26 targets fallback -> clean Markdown text question
	// Include both unpaired lists in `question` so students have full context before checking the solution.
	const usedR = [...new Set(pairs.map(([r]) => r))].sort((a, b) => a - b);
	const usedD = [...new Set(pairs.map(([, d]) => d))].sort((a, b) => a - b);
	const elementsList = usedR.map((r) => `- ${rOptions[r]}`).join("\n");
	const targetsList = usedD.map((d) => `- ${dOptions[d]}`).join("\n");
	const fullQuestion = `${prompt}\n\n**Elementos:**\n${elementsList}\n\n**Correspondencias:**\n${targetsList}`;

	const tableLines = [
		"| Elemento | Correspondencia |",
		"| --- | --- |",
		...pairs.map(
			([r, d]) =>
				`| ${escapeMarkdownTableCell(rOptions[r])} | ${escapeMarkdownTableCell(dOptions[d])} |`,
		),
	];
	return {
		type: "text",
		question: fullQuestion,
		correctAnswer: tableLines.join("\n"),
		explanation: hint || undefined,
		imageId: imageId || undefined,
		warnings: ["Many-to-many matching converted to text question"],
	};
}

function convertOrderPhraseQuestion(
	raw: DaypoRawQuestion,
	prompt: string,
): ConvertedQuestion | null {
	const rawLine = raw.rOptions[0] ?? "";
	if (!rawLine || raw.code.length < 2) return null;

	// Per Daypo's test52.js (`contest6`): split by space, replace `_` with space,
	// and each 2-digit slice of <c> gives the target index for token f.
	const tokens = rawLine
		.split(/\s+/)
		.filter(Boolean)
		.map((tok) => tok.replace(/_/g, " "));
	const pairCount = Math.floor(raw.code.length / 2);
	if (tokens.length === 0 || pairCount === 0) return null;

	const ordered: string[] = [];
	for (let f = 0; f < Math.min(tokens.length, pairCount); f++) {
		const targetPos = Number.parseInt(raw.code.slice(f * 2, f * 2 + 2), 10);
		if (Number.isFinite(targetPos) && targetPos >= 0) {
			ordered[targetPos] = tokens[f];
		}
	}

	const solution = ordered.filter((s) => s !== undefined).join(" ").trim();
	if (!solution) return null;

	const scrambledList = tokens.map((tok) => `\`${tok}\``).join(" · ");
	return {
		type: "text",
		question: `${prompt}\n\nElementos: ${scrambledList}`,
		correctAnswer: solution,
		explanation: raw.hint || undefined,
		imageId: raw.imageId || undefined,
		warnings: [],
	};
}

interface ExistingQuestionRecord {
	type: string;
	question: string;
	options?: string[];
	correctAnswer?: string | Record<string, string>;
	hasImage: boolean;
}

function skipWsAndComments(src: string, start: number): number {
	let pos = start;
	while (pos < src.length) {
		const ch = src[pos];
		if (/\s/.test(ch)) {
			pos++;
		} else if (ch === "/" && src[pos + 1] === "/") {
			pos += 2;
			while (pos < src.length && src[pos] !== "\n") pos++;
		} else if (ch === "/" && src[pos + 1] === "*") {
			pos += 2;
			const end = src.indexOf("*/", pos);
			pos = end === -1 ? src.length : end + 2;
		} else {
			break;
		}
	}
	return pos;
}

function decodeEscapeSequence(src: string, pos: number): { char: string; nextPos: number } {
	const ch = src[pos];
	if (ch === "n") return { char: "\n", nextPos: pos + 1 };
	if (ch === "r") return { char: "\r", nextPos: pos + 1 };
	if (ch === "t") return { char: "\t", nextPos: pos + 1 };
	if (ch === "b") return { char: "\b", nextPos: pos + 1 };
	if (ch === "f") return { char: "\f", nextPos: pos + 1 };
	if (ch === "v") return { char: "\v", nextPos: pos + 1 };
	if (ch === "0") return { char: "\0", nextPos: pos + 1 };
	if (ch === "\n") return { char: "", nextPos: pos + 1 };
	if (ch === "\r") {
		return { char: "", nextPos: src[pos + 1] === "\n" ? pos + 2 : pos + 1 };
	}
	if (ch === "x" && pos + 3 <= src.length) {
		const hex = src.slice(pos + 1, pos + 3);
		if (/^[0-9a-fA-F]{2}$/.test(hex)) {
			return { char: String.fromCodePoint(Number.parseInt(hex, 16)), nextPos: pos + 3 };
		}
	}
	if (ch === "u") {
		if (src[pos + 1] === "{") {
			const close = src.indexOf("}", pos + 2);
			if (close !== -1) {
				const hex = src.slice(pos + 2, close);
				if (/^[0-9a-fA-F]+$/.test(hex)) {
					return { char: String.fromCodePoint(Number.parseInt(hex, 16)), nextPos: close + 1 };
				}
			}
		} else if (pos + 5 <= src.length) {
			const hex = src.slice(pos + 1, pos + 5);
			if (/^[0-9a-fA-F]{4}$/.test(hex)) {
				return { char: String.fromCodePoint(Number.parseInt(hex, 16)), nextPos: pos + 5 };
			}
		}
	}
	return { char: ch ?? "", nextPos: pos + 1 };
}

function readTsStringLiteral(src: string, start: number): { value: string; nextPos: number } | null {
	const quote = src[start];
	if (quote !== '"' && quote !== "'" && quote !== "`") return null;
	let pos = start + 1;
	let out = "";
	while (pos < src.length) {
		const ch = src[pos];
		if (ch === "\\") {
			if (pos + 1 >= src.length) return null;
			const decoded = decodeEscapeSequence(src, pos + 1);
			out += decoded.char;
			pos = decoded.nextPos;
			continue;
		}
		if (ch === quote) {
			return { value: out, nextPos: pos + 1 };
		}
		// Template interpolation `${...}` -> skip safely rather than corrupting
		if (quote === "`" && ch === "$" && src[pos + 1] === "{") {
			return null;
		}
		out += ch;
		pos++;
	}
	return null;
}

function readTsStringExpr(src: string, start: number): { value: string; nextPos: number } | null {
	let pos = skipWsAndComments(src, start);
	const first = readTsStringLiteral(src, pos);
	if (!first) return null;
	let combined = first.value;
	pos = skipWsAndComments(src, first.nextPos);
	while (src[pos] === "+") {
		const nextStart = skipWsAndComments(src, pos + 1);
		const nextLit = readTsStringLiteral(src, nextStart);
		if (!nextLit) break;
		combined += nextLit.value;
		pos = skipWsAndComments(src, nextLit.nextPos);
	}
	return { value: combined, nextPos: pos };
}

function readTsStringArray(src: string, start: number): { values: string[]; nextPos: number } | null {
	let pos = skipWsAndComments(src, start);
	if (src[pos] !== "[") return null;
	pos++;
	const values: string[] = [];
	while (pos < src.length) {
		pos = skipWsAndComments(src, pos);
		if (src[pos] === "]") return { values, nextPos: pos + 1 };
		const str = readTsStringExpr(src, pos);
		if (!str) return null;
		values.push(str.value);
		pos = skipWsAndComments(src, str.nextPos);
		if (src[pos] === ",") pos++;
	}
	return null;
}

function readTsStringRecord(src: string, start: number): { value: Record<string, string>; nextPos: number } | null {
	let pos = skipWsAndComments(src, start);
	if (src[pos] !== "{") return null;
	pos++;
	const record: Record<string, string> = {};
	while (pos < src.length) {
		pos = skipWsAndComments(src, pos);
		if (src[pos] === "}") return { value: record, nextPos: pos + 1 };
		let key: string;
		const keyLit = readTsStringLiteral(src, pos);
		if (keyLit) {
			key = keyLit.value;
			pos = keyLit.nextPos;
		} else {
			const identMatch = /^[A-Za-z_$][A-Za-z0-9_$]*/.exec(src.slice(pos));
			if (!identMatch) return null;
			key = identMatch[0];
			pos += key.length;
		}
		pos = skipWsAndComments(src, pos);
		if (src[pos] !== ":") return null;
		const valLit = readTsStringExpr(src, pos + 1);
		if (!valLit) return null;
		record[key] = valLit.value;
		pos = skipWsAndComments(src, valLit.nextPos);
		if (src[pos] === ",") pos++;
	}
	return null;
}

function skipTsValue(src: string, start: number): number {
	let pos = skipWsAndComments(src, start);
	let depthBrace = 0;
	let depthBracket = 0;
	let depthParen = 0;
	while (pos < src.length) {
		const ch = src[pos];
		if (ch === "/" && (src[pos + 1] === "/" || src[pos + 1] === "*")) {
			pos = skipWsAndComments(src, pos);
			continue;
		}
		if (ch === '"' || ch === "'" || ch === "`") {
			const lit = readTsStringLiteral(src, pos);
			if (lit) {
				pos = lit.nextPos;
				continue;
			}
			// Fallback scan if template contains `${...}`
			const quote = ch;
			pos++;
			while (pos < src.length) {
				if (src[pos] === "\\") {
					pos += 2;
					continue;
				}
				if (src[pos] === quote) {
					pos++;
					break;
				}
				pos++;
			}
			continue;
		}
		if (ch === "{") depthBrace++;
		else if (ch === "}") {
			if (depthBrace === 0 && depthBracket === 0 && depthParen === 0) return pos;
			depthBrace--;
		} else if (ch === "[") depthBracket++;
		else if (ch === "]") {
			if (depthBracket === 0) return pos;
			depthBracket--;
		} else if (ch === "(") depthParen++;
		else if (ch === ")") {
			if (depthParen === 0) return pos;
			depthParen--;
		} else if (ch === "," && depthBrace === 0 && depthBracket === 0 && depthParen === 0) {
			return pos;
		}
		pos++;
	}
	return pos;
}

function parseQuestionsArrayFromTs(src: string): ExistingQuestionRecord[] {
	const results: ExistingQuestionRecord[] = [];
	const exportMatch = /export\s+const\s+questions(?:\s*:\s*[^=]+)?\s*=\s*\[/.exec(src);
	if (!exportMatch) return results;

	let pos = exportMatch.index + exportMatch[0].length;
	while (pos < src.length) {
		pos = skipWsAndComments(src, pos);
		if (pos >= src.length || src[pos] === "]") break;
		if (src[pos] !== "{") {
			pos++;
			continue;
		}

		// Parse one question object literal
		pos++;
		let type = "";
		let question = "";
		let options: string[] | undefined;
		let correctAnswer: string | Record<string, string> | undefined;
		let hasImage = false;

		while (pos < src.length) {
			pos = skipWsAndComments(src, pos);
			if (pos >= src.length || src[pos] === "}") {
				pos++;
				break;
			}
			let propName = "";
			const propLit = readTsStringLiteral(src, pos);
			if (propLit) {
				propName = propLit.value;
				pos = propLit.nextPos;
			} else {
				const identMatch = /^[A-Za-z_$][A-Za-z0-9_$]*/.exec(src.slice(pos));
				if (!identMatch) {
					pos = skipTsValue(src, pos) + 1;
					continue;
				}
				propName = identMatch[0];
				pos += propName.length;
			}

			pos = skipWsAndComments(src, pos);
			if (src[pos] !== ":") {
				pos = skipTsValue(src, pos);
				if (src[pos] === ",") pos++;
				continue;
			}
			const valStart = skipWsAndComments(src, pos + 1);

			if (propName === "type") {
				const parsed = readTsStringExpr(src, valStart);
				if (parsed) {
					type = parsed.value;
					pos = parsed.nextPos;
				} else {
					pos = skipTsValue(src, valStart);
				}
			} else if (propName === "question") {
				const parsed = readTsStringExpr(src, valStart);
				if (parsed) {
					question = parsed.value;
					pos = parsed.nextPos;
				} else {
					pos = skipTsValue(src, valStart);
				}
			} else if (propName === "options") {
				const parsed = readTsStringArray(src, valStart);
				if (parsed) {
					options = parsed.values;
					pos = parsed.nextPos;
				} else {
					pos = skipTsValue(src, valStart);
				}
			} else if (propName === "correctAnswer") {
				const parsedStr = readTsStringExpr(src, valStart);
				if (parsedStr) {
					correctAnswer = parsedStr.value;
					pos = parsedStr.nextPos;
				} else {
					const parsedRec = readTsStringRecord(src, valStart);
					if (parsedRec) {
						correctAnswer = parsedRec.value;
						pos = parsedRec.nextPos;
					} else {
						pos = skipTsValue(src, valStart);
					}
				}
			} else if (propName === "image") {
				hasImage = true;
				pos = skipTsValue(src, valStart);
			} else {
				pos = skipTsValue(src, valStart);
			}

			pos = skipWsAndComments(src, pos);
			if (src[pos] === ",") pos++;
		}

		if (question) {
			results.push({ type: type || "mc", question, options, correctAnswer, hasImage });
		}

		pos = skipWsAndComments(src, pos);
		if (src[pos] === ",") pos++;
	}

	return results;
}

function buildQuestionSignature(
	q: {
		type: string;
		question: string;
		options?: string[];
		correctAnswer?: string | Record<string, string>;
		imageId?: string;
	},
	options: { includeImageId: boolean },
): string | null {
	const normPrompt = normalizeForDedupe(q.question);
	if (normPrompt.length < 5 && (!q.options || q.options.length === 0)) {
		return null;
	}

	const parts: string[] = [q.type, normPrompt];

	if (q.type === "mc" && q.options && q.options.length > 0) {
		// Preserve option order because choices may reference letters (e.g. "a) y b)")
		const normOpts = q.options.map((o) =>
			normalizeForDedupe(o.replace(/^[a-zA-Z][.)]\s*/, "")),
		);
		parts.push(`opts:${normOpts.join("§")}`);
	} else if (
		q.type === "matching" &&
		q.correctAnswer &&
		typeof q.correctAnswer === "object"
	) {
		const pairs = Object.entries(q.correctAnswer)
			.map(([k, v]) => `${normalizeForDedupe(k)}=${normalizeForDedupe(v)}`)
			.sort();
		parts.push(`map:${pairs.join("§")}`);
	} else if (typeof q.correctAnswer === "string" && q.correctAnswer.trim()) {
		parts.push(`ans:${normalizeForDedupe(q.correctAnswer)}`);
	}

	if (options.includeImageId) {
		parts.push(`img:${q.imageId ?? ""}`);
	}

	return parts.join("||");
}

function loadExistingSignatures(files: string[]): Set<string> {
	const signatures = new Set<string>();
	for (const file of files) {
		const abs = resolve(file);
		if (!existsSync(abs)) {
			throw new Error(`--dedupe-against file not found: ${abs}`);
		}
		const content = readFileSync(abs, "utf-8");
		const existing = parseQuestionsArrayFromTs(content);
		for (const q of existing) {
			// Image-dependent questions cannot be safely matched by text alone across sources
			if (q.hasImage) continue;
			const sig = buildQuestionSignature(q, { includeImageId: false });
			if (sig) signatures.add(sig);
		}
	}
	return signatures;
}

function convertQuestions(
	test: DaypoTest,
	opts: CliOptions,
	existingSignatures: Set<string>,
): { questions: ConvertedQuestion[]; stats: ConversionStats } {
	const stats: ConversionStats = {
		totalRaw: test.questions.length,
		exported: 0,
		byType: { mc: 0, text: 0, matching: 0 },
		skippedUnsupported: {},
		skippedInvalid: 0,
		internalDuplicatesFound: 0,
		internalDuplicatesDropped: 0,
		existingMatchesFound: 0,
		existingMatchesSkipped: 0,
		multiCorrectCount: 0,
		noCorrectCount: 0,
		hintCount: 0,
		imageQuestionCount: 0,
	};

	const converted: ConvertedQuestion[] = [];
	const seenNormalized = new Set<string>();

	for (const raw of test.questions) {
		const prompt = opts.keepNumbers
			? raw.question
			: stripLeadingQuestionNumber(raw.question);

		let item: ConvertedQuestion | null = null;

		if (raw.type === "0" || raw.type === "1") {
			if (raw.rOptions.length < 2) {
				stats.skippedInvalid++;
				continue;
			}
			const maxOptions = Math.min(raw.rOptions.length, 26);
			const options = raw.rOptions
				.slice(0, maxOptions)
				.map(
					(o, idx) =>
						`${indexToUpperLetter(idx)}. ${stripRedundantOptionPrefix(o, idx)}`,
				);
			const correctIndices = parseCorrectIndices(raw.code).filter(
				(idx) => idx >= 0 && idx < maxOptions,
			);
			const correctLetters = correctIndices.map(indexToLowerLetter);
			const warnings: string[] = [];

			let explanation = raw.hint;
			if (correctLetters.length === 0) {
				stats.noCorrectCount++;
				warnings.push("No correct option marked in Daypo (defaulted to 'a')");
				const note =
					"TODO: Daypo no marcó ninguna opción correcta (valor temporal: A).";
				explanation = explanation ? `${note} ${explanation}` : note;
			} else if (correctLetters.length > 1) {
				stats.multiCorrectCount++;
				const multiNote = `Daypo correct options: ${correctLetters.map((l) => l.toUpperCase()).join(", ")}`;
				warnings.push(multiNote);
				explanation = explanation ? `${multiNote}. ${explanation}` : multiNote;
			}

			item = {
				type: "mc",
				question: prompt,
				options,
				correctAnswer: correctLetters[0] ?? "a",
				explanation: explanation || undefined,
				imageId: raw.imageId || undefined,
				warnings,
			};
		} else if (raw.type === "2") {
			const answers = raw.rOptions.filter(Boolean);
			if (answers.length === 0) {
				stats.skippedInvalid++;
				continue;
			}
			item = {
				type: "text",
				question: prompt,
				correctAnswer: answers.length === 1 ? answers[0] : answers.join(" / "),
				explanation: raw.hint || undefined,
				imageId: raw.imageId || undefined,
				warnings: [],
			};
		} else if (raw.type === "3") {
			item = convertMatchingQuestion(raw, prompt);
			if (!item) {
				stats.skippedInvalid++;
				continue;
			}
		} else if (raw.type === "6") {
			item = convertOrderPhraseQuestion(raw, prompt);
			if (!item) {
				stats.skippedInvalid++;
				continue;
			}
		} else {
			stats.skippedUnsupported[raw.type] =
				(stats.skippedUnsupported[raw.type] ?? 0) + 1;
			continue;
		}

		// Internal duplicate check compares full content (type + prompt + options/answer + imageId)
		const internalSig = buildQuestionSignature(item, { includeImageId: true });
		if (internalSig) {
			if (seenNormalized.has(internalSig)) {
				stats.internalDuplicatesFound++;
				if (opts.dedupe) {
					stats.internalDuplicatesDropped++;
					continue;
				}
			} else {
				seenNormalized.add(internalSig);
			}
		}

		// Overlap check against existing subject questions compares full content and skips image questions
		if (!item.imageId && existingSignatures.size > 0) {
			const externalSig = buildQuestionSignature(item, { includeImageId: false });
			if (externalSig && existingSignatures.has(externalSig)) {
				stats.existingMatchesFound++;
				if (opts.skipExisting) {
					stats.existingMatchesSkipped++;
					continue;
				}
				item.repeated = true;
			}
		}

		if (item.explanation) stats.hintCount++;
		if (item.imageId) stats.imageQuestionCount++;
		stats.byType[item.type]++;
		converted.push(item);
	}

	stats.exported = converted.length;
	return { questions: converted, stats };
}

function extensionFromContentType(contentType: string | null): string {
	const type = contentType?.split(";", 1)[0]?.trim().toLowerCase();
	if (type === "image/png") return "png";
	if (type === "image/gif") return "gif";
	if (type === "image/webp") return "webp";
	return "jpg";
}

async function downloadImages(
	questions: ConvertedQuestion[],
	ntest: number,
	referer: string,
	assetsDir: string,
	filenamePrefix: string,
): Promise<Map<string, DownloadedImage>> {
	const imageIds = [
		...new Set(questions.map((q) => q.imageId).filter((id): id is string => Boolean(id))),
	];
	const downloaded = new Map<string, DownloadedImage>();
	if (imageIds.length === 0) return downloaded;

	mkdirSync(assetsDir, { recursive: true });
	const bucket = Math.floor(ntest / 10000);

	for (const imageId of imageIds) {
		const encoded = encodeURIComponent(imageId);
		const candidateUrls = [
			`https://www.daypo.com/testimages/${bucket}/${ntest}_${encoded}.jpg`,
			`https://www.daypo.com/testimages/${bucket}/${ntest}_${encoded}.png`,
		];

		let saved = false;
		for (const imageUrl of candidateUrls) {
			const response = await fetch(imageUrl, {
				headers: { "User-Agent": USER_AGENT, Referer: referer },
				signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
			});
			if (!response.ok) continue;

			const ext = extensionFromContentType(response.headers.get("content-type"));
			const filename = `${filenamePrefix}-image-${normalizeFilenamePart(imageId)}.${ext}`;
			const bytes = new Uint8Array(await response.arrayBuffer());
			writeFileSync(resolve(assetsDir, filename), bytes);
			downloaded.set(imageId, { filename });
			saved = true;
			break;
		}

		if (!saved) {
			console.warn(`Warning: could not download image "${imageId}" for test ${ntest}`);
		}
	}

	return downloaded;
}

function buildImageGlobPattern(outPath: string, assetsDir: string): string {
	const relativeAssetsDir = relative(dirname(outPath), assetsDir).replaceAll(
		"\\",
		"/",
	);
	const globDir =
		relativeAssetsDir === ""
			? "."
			: relativeAssetsDir.startsWith(".")
				? relativeAssetsDir
				: `./${relativeAssetsDir}`;
	return `${globDir}/*.{png,jpeg,jpg,gif,webp}`;
}

function resolveImportPath(outPath: string, repoTargetRel: string, fallback: string): string {
	const absTarget = resolve(process.cwd(), repoTargetRel);
	const outDir = dirname(outPath);
	const srcRoot = resolve(process.cwd(), "src");
	if (!outDir.startsWith(srcRoot) || !existsSync(absTarget)) {
		return fallback;
	}
	let rel = relative(outDir, absTarget)
		.replaceAll("\\", "/")
		.replace(/\.ts$/, "");
	if (!rel.startsWith(".")) rel = `./${rel}`;
	return rel;
}

function formatRecordLines(record: Record<string, string>, indent: string): string[] {
	const entries = Object.entries(record);
	const lines = ["{"];
	for (const [key, value] of entries) {
		lines.push(`${indent}\t${JSON.stringify(key)}: ${JSON.stringify(value)},`);
	}
	lines.push(`${indent}}`);
	return lines;
}

function buildTsOutput(
	test: DaypoTest,
	questions: ConvertedQuestion[],
	opts: CliOptions,
	outPath: string,
	images: Map<string, DownloadedImage>,
	imageGlobPattern: string,
): string {
	const hasImages = questions.some((q) => q.imageId && images.has(q.imageId));
	const typesImport = resolveImportPath(outPath, "src/data/types.ts", "../../data/types");
	const imageImport = resolveImportPath(outPath, "src/lib/image.ts", "../../lib/image");

	const safeUrl = sanitizeCommentField(test.url);
	const safeTitle = sanitizeCommentField(test.title);
	const safeAuthor = sanitizeCommentField(test.author);
	const safeDate = sanitizeCommentField(test.dateModified);

	const lines: string[] = [];
	lines.push(`// Source: ${safeUrl} (ntest=${test.ntest})`);
	if (safeTitle || safeAuthor) {
		lines.push(
			`// Title: ${safeTitle || "(untitled)"}${safeAuthor ? ` · Author: ${safeAuthor}` : ""}${safeDate ? ` · Updated: ${safeDate}` : ""}`,
		);
	}

	if (hasImages) {
		lines.push('import type { Picture } from "vite-imagetools";');
	}
	lines.push(`import type { Question } from ${JSON.stringify(typesImport)};`);
	if (hasImages) {
		lines.push(`import type { ImageMap } from ${JSON.stringify(imageImport)};`);
		lines.push(`import { getImage } from ${JSON.stringify(imageImport)};`);
		lines.push("");
		lines.push(
			`const imageMap = import.meta.glob<{ default: Picture }>(${JSON.stringify(imageGlobPattern)}, {`,
		);
		lines.push(
			'\tquery: { w: "400;800;1200", format: "avif;webp;png", as: "picture" },',
		);
		lines.push("\teager: true,");
		lines.push("}) as ImageMap;");
	}

	const maxIdNum = opts.startIndex + Math.max(questions.length - 1, 0);
	const padWidth = Math.max(2, String(maxIdNum).length);

	lines.push("");
	lines.push("export const questions: Question[] = [");

	for (let i = 0; i < questions.length; i++) {
		const q = questions[i];
		const qId = `${opts.examId}_${String(opts.startIndex + i).padStart(padWidth, "0")}`;

		lines.push("\t{");
		lines.push(`\t\tid: ${JSON.stringify(qId)},`);
		lines.push(`\t\texamId: ${JSON.stringify(opts.examId)},`);
		lines.push(`\t\ttopic: ${JSON.stringify(opts.topic)},`);
		lines.push(`\t\ttype: ${JSON.stringify(q.type)},`);
		lines.push(`\t\tpoints: ${opts.points},`);
		lines.push(`\t\tquestion: ${JSON.stringify(q.question)},`);

		const image = q.imageId ? images.get(q.imageId) : undefined;
		if (image) {
			lines.push(
				`\t\timage: getImage(imageMap, ${JSON.stringify(image.filename)}),`,
			);
		}

		if (q.options && q.options.length > 0) {
			lines.push("\t\toptions: [");
			for (const opt of q.options) {
				lines.push(`\t\t\t${JSON.stringify(opt)},`);
			}
			lines.push("\t\t],");
		}

		if (typeof q.correctAnswer === "string") {
			lines.push(`\t\tcorrectAnswer: ${JSON.stringify(q.correctAnswer)},`);
		} else {
			const recordLines = formatRecordLines(q.correctAnswer, "\t\t");
			lines.push(`\t\tcorrectAnswer: ${recordLines[0]}`);
			for (let r = 1; r < recordLines.length - 1; r++) {
				lines.push(recordLines[r]);
			}
			lines.push(`${recordLines[recordLines.length - 1]},`);
		}

		if (q.explanation) {
			lines.push(`\t\texplanation: ${JSON.stringify(q.explanation)},`);
		}

		if (q.repeated) {
			lines.push("\t\trepeated: true,");
		}

		lines.push("\t},");
	}

	lines.push("];");
	lines.push("");

	return lines.join("\n");
}

function printSummary(test: DaypoTest, stats: ConversionStats): void {
	console.log(`\nTest:        ${test.title || "(sin título)"}`);
	if (test.description) console.log(`Description: ${test.description}`);
	console.log(
		`Author:      ${test.author || "(anónimo)"}${test.dateModified ? ` · Updated: ${test.dateModified}` : ""}`,
	);
	console.log(`Daypo ID:    ntest=${test.ntest}${test.nautor ? ` · nautor=${test.nautor}` : ""}`);
	console.log(
		`Questions:   ${stats.exported}/${stats.totalRaw} exported (mc=${stats.byType.mc}, text=${stats.byType.text}, matching=${stats.byType.matching})`,
	);
	console.log(
		`Extras:      ${stats.hintCount} with explanation · ${stats.imageQuestionCount} with image`,
	);

	if (stats.multiCorrectCount > 0) {
		console.warn(
			`Warning:     ${stats.multiCorrectCount} multi-correct MC question(s) — first answer used in correctAnswer; all correct letters saved in explanation.`,
		);
	}
	if (stats.noCorrectCount > 0) {
		console.warn(
			`Warning:     ${stats.noCorrectCount} MC question(s) had NO correct option in Daypo (marked with TODO).`,
		);
	}
	if (stats.internalDuplicatesFound > 0) {
		console.log(
			`Duplicates:  ${stats.internalDuplicatesFound} internal duplicate(s) detected (${stats.internalDuplicatesDropped} dropped).`,
		);
	}
	if (stats.existingMatchesFound > 0) {
		console.log(
			`Overlap:     ${stats.existingMatchesFound} question(s) matched --dedupe-against (${stats.existingMatchesSkipped} skipped, ${stats.existingMatchesFound - stats.existingMatchesSkipped} marked repeated: true).`,
		);
	}
	if (stats.skippedInvalid > 0) {
		console.warn(`Skipped:     ${stats.skippedInvalid} invalid/empty question(s).`);
	}
	const unsupportedEntries = Object.entries(stats.skippedUnsupported);
	if (unsupportedEntries.length > 0) {
		console.warn(
			`Unsupported: ${unsupportedEntries.map(([t, n]) => `type=${t} (${n})`).join(", ")} skipped.`,
		);
	}
}

async function main(): Promise<void> {
	const opts = parseArgs(process.argv.slice(2));
	if (opts.help || !opts.url) {
		printHelp();
		process.exit(opts.help ? 0 : 1);
	}

	console.log(`Fetching page: ${opts.url}`);
	const htmlResp = await fetch(opts.url, {
		headers: { "User-Agent": USER_AGENT },
		signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
	});
	if (!htmlResp.ok) {
		throw new Error(`Failed to fetch page: HTTP ${htmlResp.status}`);
	}
	const html = await htmlResp.text();

	const pageMeta = extractPageMeta(html);
	if (!pageMeta.ntest) {
		throw new Error(
			"Could not extract test ID (ntest) from the page. The URL may not be a valid Daypo test.",
		);
	}

	console.log(`Downloading test XML (ntest=${pageMeta.ntest})...`);
	const xml = await fetchXml(pageMeta.ntest, opts.url);
	const test = parseXml(xml, {
		ntest: pageMeta.ntest,
		nautor: pageMeta.nautor,
		url: opts.url,
		authorProfile: pageMeta.authorProfile,
		dateModified: pageMeta.dateModified,
	});

	const existingSignatures = loadExistingSignatures(opts.dedupeAgainst);
	const { questions, stats } = convertQuestions(test, opts, existingSignatures);

	printSummary(test, stats);

	if (opts.dryRun) {
		console.log("\n--- Sample converted questions (first 3) ---");
		for (const sample of questions.slice(0, 3)) {
			console.log(JSON.stringify(sample, null, 2));
		}
		console.log("\nDry run complete — no files written.");
		return;
	}

	const pathname = new URL(opts.url).pathname;
	const lastSegment = pathname.split("/").filter(Boolean).pop();
	const slug = lastSegment?.replace(/\.html$/, "") || `daypo-${pageMeta.ntest}`;
	const outPath = resolve(opts.output || `${slug}.ts`);
	const assetsDir = opts.assetsDir
		? resolve(opts.assetsDir)
		: resolve(dirname(outPath), "assets");
	const filenamePrefix =
		normalizeFilenamePart(opts.examId === "scraped" ? slug : opts.examId) ||
		`daypo-${pageMeta.ntest}`;

	let images = new Map<string, DownloadedImage>();
	if (!opts.noImages && stats.imageQuestionCount > 0) {
		const uniqueImageCount = new Set(
			questions.map((q) => q.imageId).filter(Boolean),
		).size;
		console.log(`\nDownloading ${uniqueImageCount} image(s)...`);
		images = await downloadImages(
			questions,
			pageMeta.ntest,
			opts.url,
			assetsDir,
			filenamePrefix,
		);
	}

	mkdirSync(dirname(outPath), { recursive: true });
	const ts = buildTsOutput(
		test,
		questions,
		opts,
		outPath,
		images,
		buildImageGlobPattern(outPath, assetsDir),
	);

	writeFileSync(outPath, ts, "utf-8");
	console.log(`\nDone. ${questions.length} question(s) exported to: ${outPath}`);
	if (images.size > 0) {
		console.log(`Images saved to: ${assetsDir} (${images.size} file(s))`);
	}
}

main().catch((err: unknown) => {
	console.error("Failed:", err instanceof Error ? err.message : err);
	process.exit(1);
});
