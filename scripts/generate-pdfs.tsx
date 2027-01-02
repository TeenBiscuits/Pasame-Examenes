import { readFile, readdir, rm } from "node:fs/promises";
import { isAbsolute, join, relative } from "node:path";
import { parseArgs } from "node:util";
import { createHash } from "node:crypto";
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import QRCode from "qrcode";
import { createServer } from "vite";
import type { Question, SubjectMeta } from "../src/data/types";
import { isIndexableSubject } from "../src/subjects/visibility";
import type { TrackingLink } from "./topic-pdf";
import { cachedAsset, fingerprint, rendererFingerprint } from "./generated-asset-cache";

const root = join(import.meta.dirname, "..");
const site = "https://pe.pablopl.dev/";

function acronym(meta: SubjectMeta) {
	return meta.name.split(/\s+/).filter((word) => /^\p{Lu}/u.test(word))
		.map((word) => word[0]).join("");
}

function emojiImage(emoji: string) {
	const canvas = createCanvas(128, 128);
	const ctx = canvas.getContext("2d");
	ctx.font = '92px "Noto Color Emoji"';
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText(emoji, 64, 64);
	return canvas.toDataURL("image/png");
}

const imageFingerprints = new Map<string, Promise<string>>();
async function questionFingerprint(questions: Question[]) {
	const images = new Set<string>();
	const content = JSON.stringify(questions, (_key, value: unknown) => {
		if (typeof value !== "string" || !isAbsolute(value) || !value.startsWith(join(root, "src/subjects") + "/")) {
			return value;
		}
		images.add(value);
		return relative(root, value);
	});
	const hashes = await Promise.all([...images].map((image) => {
		let hash = imageFingerprints.get(image);
		if (!hash) {
			hash = readFile(image).then((bytes) => createHash("sha256").update(bytes).digest("hex"));
			imageFingerprints.set(image, hash);
		}
		return hash;
	}));
	return fingerprint([content, hashes]);
}

async function prunePdfs(output: string, expected: Set<string>) {
	const folders = await readdir(output, { withFileTypes: true });
	for (const folder of folders.filter((entry) => entry.isDirectory())) {
		const directory = join(output, folder.name);
		for (const entry of await readdir(directory, { withFileTypes: true })) {
			const path = join(directory, entry.name);
			if (entry.isFile() && entry.name.endsWith(".pdf") && !expected.has(path)) {
				await rm(path, { force: true });
			}
		}
	}
}

async function generate() {
	const { values } = parseArgs({
		options: {
			subject: { type: "string", short: "s" },
			topic: { type: "string", short: "t" },
			wuolah: { type: "boolean" },
			help: { type: "boolean", short: "h" },
		},
	});
	if (values.help) {
		console.log("pnpm run pdf [--wuolah] [--subject <siglas o id>] [--topic <clave>]");
		return;
	}

	const source = values.wuolah ? "wuolah" : "web";
	const copyrightYear = new Date().getFullYear();
	const output = join(root, values.wuolah ? "wuolah" : "public/pdfs");
	const ids = (await readdir(join(root, "src/subjects"), { withFileTypes: true }))
		.filter((entry) => entry.isDirectory() && isIndexableSubject(entry.name))
		.map((entry) => entry.name).sort();
	const vite = await createServer({
		root,
		configFile: false,
		envDir: false,
		server: { middlewareMode: true, ws: false, watch: null },
		optimizeDeps: { noDiscovery: true, include: [] },
		plugins: [{
			name: "pdf-question-images",
			enforce: "pre",
			transform(code, id) {
				if (!id.endsWith("/questions.ts")) return;
				// Keep Vite's glob expansion, but give React PDF the original image file.
				return code.replace(/query: \{[^{}]*as: "picture"[^{}]*\}/g, 'query: "?pdf-image"');
			},
			load(id) {
				if (id.endsWith("?pdf-image")) {
					return `export default ${JSON.stringify(id.slice(0, -"?pdf-image".length))}`;
				}
			},
		}],
	});

	try {
		const subjects: SubjectMeta[] = [];
		for (const id of ids) {
			const { meta } = await vite.ssrLoadModule(`/src/subjects/${id}/meta.ts`);
			if (!values.subject || [id, acronym(meta)].some(
				(candidate) => candidate.toLowerCase() === values.subject?.toLowerCase(),
			)) subjects.push(meta);
		}
		if (!subjects.length) throw new Error(`Asignatura desconocida: ${values.subject}`);
		const selected = subjects.flatMap((meta) => meta.topics
			.filter(({ key }) => !values.topic || key === values.topic)
			.map((topic) => ({ meta, topic })));
		if (!selected.length) throw new Error(`Topic desconocido: ${values.topic}`);

		const footer = await readFile(join(root, "src/components/Footer.tsx"), "utf8");
		const icons = [...footer.split("function CreativeCommonsIcons()")[1]
			.split("</span>")[0].matchAll(/<path d="([^"]+)"/g)].map((match) => match[1]);
		const favicon = join(root, "public/favicon-96x96.png");
		const emojiFont = "scripts/assets/fonts/NotoColorEmoji-Regular.ttf";
		const renderer = await rendererFingerprint([
			"scripts/generate-pdfs.tsx", "scripts/topic-pdf.tsx", "scripts/pdf-math.tsx",
			"scripts/generated-asset-cache.ts", "src/lib/image.ts", "public/favicon-96x96.png",
			emojiFont, ...["Regular", "Bold", "Oblique"].map((style) =>
				`scripts/assets/fonts/allo/Allo-${style}.woff`),
		]);
		const expected = new Set<string>();
		const emojis = new Map<string, string>();
		let rendered = 0;

		for (const { meta, topic } of selected) {
			const { questions } = await vite.ssrLoadModule(`/src/subjects/${meta.id}/questions.ts`) as { questions: Question[] };
			const pdfId = `${meta.id}-${topic.key}`;
			const track: TrackingLink = (href, medium = "pdf") => {
				if (!URL.canParse(href, site)) return undefined;
				const url = new URL(href, site);
				if (!["https:", "http:"].includes(url.protocol)) return undefined;
				url.searchParams.set("utm_source", source);
				url.searchParams.set("utm_medium", medium);
				url.searchParams.set("utm_campaign", "pasame-examenes");
				url.searchParams.set("utm_content", pdfId);
				return url.href;
			};
			const qrUrl = track(site, "qr")!;
			const topicName = topic.translations.es;
			const subjectAcronym = acronym(meta);
			const title = `${subjectAcronym} - ${topicName}`;
			const documentTitle = values.wuolah
				? `Preguntas ${topicName} resueltas - soluciones al final`
				: title;
			const filename = values.wuolah
				? join(output, subjectAcronym, `${documentTitle.replace(/[<>:"/\\|?*]/g, "-")}.pdf`)
				: join(output, meta.id, `${pdfId}.pdf`);
			const topicQuestions = questions.filter((question) => question.topic === topic.key);
			const key = fingerprint([
				renderer, title, documentTitle, meta.icon, icons, qrUrl, meta.contentLicense, meta.acknowledgments, copyrightYear,
				await questionFingerprint(topicQuestions),
			]);
			expected.add(filename);
			if (await cachedAsset(filename, key, async () => {
				const [{ createTopicPdf }, { renderToBuffer }] = await Promise.all([
					import("./topic-pdf"), import("@react-pdf/renderer"),
				]);
				if (!emojis.size && !GlobalFonts.registerFromPath(join(root, emojiFont), "Noto Color Emoji")) {
					throw new Error("No se pudo cargar la fuente de emojis.");
				}
				let emoji = emojis.get(meta.icon);
				if (!emoji) {
					emoji = emojiImage(meta.icon);
					emojis.set(meta.icon, emoji);
				}
				const qr = await QRCode.toDataURL(qrUrl, { width: 256, margin: 4 });
				return renderToBuffer(await createTopicPdf({
					title, documentTitle, emoji, favicon, icons, track, qr, qrUrl,
					copyrightYear,
					license: meta.contentLicense, acknowledgments: meta.acknowledgments,
					questions: topicQuestions,
				}));
			})) rendered++;
		}
		if (!values.wuolah && !values.subject && !values.topic) await prunePdfs(output, expected);
		console.log(`PDFs (${source}): ${rendered} generados, ${expected.size - rendered} reutilizados.`);
	} finally {
		await vite.close();
	}
}

generate().catch((error: unknown) => {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 1;
});
