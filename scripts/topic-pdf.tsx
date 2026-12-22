import { join } from "node:path";
import {
	Document, Font, Image, Link, Page, Path, pdf, StyleSheet, Svg, Text, View,
} from "@react-pdf/renderer";
import type { Token, Tokens } from "marked";
import React, { type ComponentProps, type ReactNode } from "react";
import type { ContentLicense, Question } from "../src/data/types";
import { equationText, pdfMarkdown, prepareMath } from "./pdf-math";

export type TrackingLink = (href: string, medium?: "pdf" | "qr") => string | undefined;

const fonts = join(import.meta.dirname, "assets/fonts/allo");
Font.register({
	family: "Allo",
	fonts: [
		{ src: join(fonts, "Allo-Regular.woff"), fontWeight: 400 },
		{ src: join(fonts, "Allo-Bold.woff"), fontWeight: 700 },
		{ src: join(fonts, "Allo-Oblique.woff"), fontStyle: "italic" },
	],
});

const pageWidth = 595.28;
const pageHeight = 841.89;
const side = 36;
const top = 57;
const bottom = 87;
const sectionHeight = 22;
const gutter = 18;
const columnWidth = (pageWidth - 2 * side - gutter) / 2;
const columnHeight = pageHeight - top - bottom - sectionHeight - 1;

const bodyFontSize = 9.5;

const styles = StyleSheet.create({
	page: {
		paddingTop: top, paddingBottom: bottom, paddingHorizontal: side,
		color: "#111827", fontFamily: "Allo", fontSize: bodyFontSize, lineHeight: 1.24,
	},
	header: {
		position: "absolute", top: 24, left: 36, right: 36,
		flexDirection: "row", alignItems: "center", gap: 7, paddingBottom: 6,
		borderBottomWidth: 0.6, borderBottomColor: "#9ca3af",
	},
	// Center the visible Allo glyphs on the icons, accounting for the space below the baseline.
	title: { flex: 1, fontSize: 14, fontWeight: 700, top: -3 },
	footer: {
		position: "absolute", bottom: 23, left: 36, right: 36,
		borderTopWidth: 0.6, borderTopColor: "#9ca3af", paddingTop: 4,
		flexDirection: "row", alignItems: "center", gap: 8,
		fontSize: 7.5, color: "#374151",
	},
	footerText: { flex: 1, gap: 4 },
	license: { flexDirection: "row", alignItems: "center", gap: 4, flexWrap: "wrap" },
	section: { fontWeight: 700, fontSize: 11, height: sectionHeight },
	columns: { flexDirection: "row", alignItems: "flex-start", gap: gutter },
	column: { width: columnWidth },
	licenseIcons: { flexDirection: "row", gap: 2, marginTop: -1, top: -1 },
	item: { paddingBottom: 7, gap: 1.5 },
	statement: { fontWeight: 700 },
	option: { marginLeft: 13 },
	codeBlock: {
		borderWidth: 0.45, borderColor: "#9ca3af",
		paddingVertical: 4, paddingHorizontal: 5, marginVertical: 3,
	},
	codeLine: { fontFamily: "Courier", fontWeight: 400, fontSize: 7, lineHeight: "9pt" },
	link: { color: "#166534", textDecoration: "underline" },
	figure: { width: "100%", height: 160, objectFit: "contain", objectPosition: "left" },
	row: { flexDirection: "row" },
	cell: { flex: 1, padding: 2, borderBottomWidth: 0.35, borderBottomColor: "#d1d5db" },
});

function inline(tokens: Token[], track: TrackingLink): ReactNode {
	return tokens.map((token, index) => {
		switch (token.type) {
			case "pdf-math":
				return equationText(token as Parameters<typeof equationText>[0], index);
			case "link": {
				const link = token as Tokens.Link;
				const src = track(link.href);
				const label = inline(link.tokens, track);
				return src ? <Link key={index} src={src} style={styles.link}>{label}</Link> : label;
			}
			case "strong":
				return <Text key={index} style={styles.statement}>{inline(token.tokens ?? [], track)}</Text>;
			case "em":
				return <Text key={index} style={{ fontStyle: "italic" }}>{inline(token.tokens ?? [], track)}</Text>;
			case "codespan":
			case "code":
				return <Text key={index} style={{ fontFamily: "Courier" }}>{token.text}</Text>;
			case "list":
				return (token as Tokens.List).items.map((item, i) => <Text key={i}>
					{i > 0 ? "\n" : ""}{token.ordered ? `${Number(token.start) + i}. ` : "• "}{inline(item.tokens, track)}
				</Text>);
			case "table": {
				const table = token as Tokens.Table;
				return [table.header, ...table.rows].map((row, i) => <Text key={i}>
					{i > 0 ? "\n" : ""}{row.map((cell, j) => <Text key={j}>
						{j > 0 ? "  |  " : ""}{inline(cell.tokens, track)}
					</Text>)}
				</Text>);
			}
			case "br":
				return "\n";
			case "space":
				return token.raw;
			default:
				return "tokens" in token && token.tokens
					? inline(token.tokens, track)
					: ("text" in token ? token.text : token.raw);
		}
	});
}

function rich(value: string, track: TrackingLink) {
	return <>{inline(pdfMarkdown.lexer(value), track)}</>;
}

function codeLines(source: string) {
	// Courier is 0.6 em per character. Leave room for the option indent and frame.
	const limit = Math.floor((columnWidth - 13 - 12) / (7 * 0.6));
	return source.split("\n").flatMap((line) => {
		let expanded = "";
		for (const character of line) {
			expanded += character === "\t" ? " ".repeat(4 - expanded.length % 4) : character;
		}
		const lines: string[] = [];
		while (expanded.length > limit) {
			const space = expanded.lastIndexOf(" ", limit);
			const cut = space > limit / 2 ? space : limit;
			lines.push(expanded.slice(0, cut));
			expanded = `  ${expanded.slice(cut).trimStart()}`;
		}
		lines.push(expanded);
		return lines;
	});
}

function RichText({ value, track, prefix, style, minPresenceAhead }: {
	value: string;
	track: TrackingLink;
	prefix?: string;
	style?: ComponentProps<typeof View>["style"];
	minPresenceAhead?: number;
}) {
	const tokens = pdfMarkdown.lexer(value);
	if (!tokens.some((token) => token.type === "code")) {
		return <Text style={style} minPresenceAhead={minPresenceAhead}>{prefix}{inline(tokens, track)}</Text>;
	}

	const blocks: ReactNode[] = [];
	let prose: Token[] = [];
	let label = prefix;
	function flushProse() {
		while (prose[0]?.type === "space") prose.shift();
		while (prose.at(-1)?.type === "space") prose.pop();
		if (prose.length || label) {
			blocks.push(<Text key={blocks.length} minPresenceAhead={minPresenceAhead}>{label}{inline(prose, track)}</Text>);
		}
		prose = [];
		label = undefined;
	}
	for (const token of tokens) {
		if (token.type !== "code") {
			prose.push(token);
			continue;
		}
		flushProse();
		blocks.push(<View key={blocks.length} style={styles.codeBlock}>
			{codeLines(token.text).map((line, index) => <Text key={index} wrap={false} style={styles.codeLine}>
				{line ? line.replace(/ /g, "\u00a0") : "\u00a0"}
			</Text>)}
		</View>);
	}
	flushProse();
	return <View style={style}>{blocks}</View>;
}

function figures(images: Question["image"]) {
	return (Array.isArray(images) ? images : images ? [images] : []).map((image, index) =>
		<Image key={index} src={typeof image === "string" ? image : image.img.src} style={styles.figure} />,
	);
}

function optionLabel(option: string, index: number) {
	return /^[a-z][.)]\s/i.test(option) ? option : `${String.fromCharCode(65 + index)}. ${option}`;
}

function answerValues(answer: Question["correctAnswer"]) {
	return Array.isArray(answer) ? answer : [typeof answer === "string" ? answer : ""];
}

function QuestionDetails({ question: q, solved, track }: {
	question: Question; solved: boolean; track: TrackingLink;
}) {
	const answers = answerValues(q.correctAnswer);
	const pairs = typeof q.correctAnswer === "object" && !Array.isArray(q.correctAnswer)
		? Object.entries(q.correctAnswer) : [];
	let blank = 0;
	const fill = (value: string) => value.replace(/\{\{blank\}\}/g,
		() => (solved ? answers[blank++] ?? "—" : "________"));
	const tables = [
		...(q.tableFill ? [{
			headers: q.tableFill.headers,
			rows: q.tableFill.rows.map((row) => row.map(fill)),
		}] : []),
		...[...(q.traceTables ?? []), ...(q.stateTables ?? [])].map((table) => ({
			headers: [table.rowHeader, ...table.columns.map((column) =>
				solved || !column.options?.length
					? column.label : `${column.label} (${column.options.join(" / ")})`)],
			rows: table.rows.map((row) => [row.label, ...table.columns.map((_, index) =>
				row.answers ? (solved ? row.answers[index] ?? "" : "______") : "")]),
		})),
	];
	const correctOption = (answers[0] ?? "").toLowerCase().charCodeAt(0) - 97;

	return <>
		{!solved && figures(q.image)}
		{q.type === "mc" && q.options?.map((option, index) =>
			(!solved || index === correctOption) && <RichText key={index}
				style={styles.option} value={optionLabel(option, index)} track={track} />)}
		{q.type === "mc" && solved && !q.options?.[correctOption] && <RichText value={answers[0] ?? "—"} track={track} />}
		{q.type === "matching" && <>
			{!solved && <Text>{[...new Set(pairs.map(([, answer]) => answer))].sort().join(" / ")}</Text>}
			{pairs.map(([label, answer], index) => <Text key={index} style={styles.option}>
				{rich(`${label}  —  ${solved ? answer : "________"}`, track)}
			</Text>)}
		</>}
		{q.fillStatements?.map(({ label, text }, index) => <Text key={index} style={styles.option}>
			{rich(`${label ? `${label} ` : ""}${fill(text)}`, track)}
		</Text>)}
		{q.textParts?.map((part, index) => <View key={index} style={styles.option}>
			<RichText prefix={`${part.label ?? `${String.fromCharCode(97 + index)})`} `} value={solved ? answers[index] || part.text : part.text} track={track} />
			{solved && figures(part.explanationImage)}
		</View>)}
		{tables.map(({ headers, rows }, index) => <View key={index}>
			{[headers, ...rows].map((row, rowIndex) => <View key={rowIndex} style={styles.row} wrap={false}>
				{row.map((cell, column) => <Text key={column} style={styles.cell}>{rich(cell, track)}</Text>)}
			</View>)}
		</View>)}
		{q.type === "text" && <RichText style={styles.option} value={solved ? answers.join("\n") || "—" : "______________________________"} track={track} />}
		{solved && q.explanation && <RichText style={styles.option} value={q.explanation} track={track} />}
		{solved && q.development && <RichText style={styles.option} value={q.development} track={track} />}
		{solved && figures(q.explanationImage)}
	</>;
}

interface TopicPdfProps {
	title: string;
	emoji: string;
	favicon: string;
	icons: string[];
	track: TrackingLink;
	qr: string;
	qrUrl: string;
	license?: ContentLicense;
	acknowledgments?: string;
	questions: Question[];
}

interface LayoutData {
	children: { children: { box: { height: number } }[] }[];
}

interface ContentPage {
	columns: ReactNode[][];
	wide?: boolean;
}

async function paginate(blocks: ReactNode[]): Promise<ContentPage[]> {
	if (!blocks.length) return [{ columns: [[]] }];

	// React PDF measures the actual font, images and wrapping at the final column width.
	let layout: LayoutData | undefined;
	await pdf(<Document onRender={(result) => {
		layout = (result as { _INTERNAL__LAYOUT__DATA_?: LayoutData })._INTERNAL__LAYOUT__DATA_;
	}}>
		{blocks.map((block, index) => <Page
			key={index}
			size={[pageWidth, pageHeight]}
			style={styles.page}
			wrap={false}
		>
			<View style={styles.column}>{block}</View>
		</Page>)}
	</Document>).toBlob();
	if (!layout || layout.children.length !== blocks.length) {
		throw new Error("No se pudieron medir las columnas del PDF.");
	}

	const pages: ContentPage[] = [];
	let columns: ReactNode[][] = [[]];
	let heights: number[] = [];
	let used = 0;
	function flush() {
		if (columns[0].length) pages.push({ columns });
		columns = [[]];
		heights = [];
		used = 0;
	}

	for (const [index, block] of blocks.entries()) {
		const height = layout.children[index].children[0].box.height;
		if (height > columnHeight) {
			flush();
			pages.push({ columns: [[block]], wide: true });
			continue;
		}
		if (used + height > columnHeight) {
			if (columns.length === 2) flush();
			else columns.push([]);
			used = 0;
		}
		columns[columns.length - 1].push(block);
		heights.push(height);
		used += height;
	}

	// Balance the final page while preserving top-to-bottom reading order.
	if (heights.length > 1) {
		const all = columns.flat();
		const middle = heights.reduce((sum, height) => sum + height, 0) / 2;
		let split = 1;
		let left = heights[0];
		while (split < all.length - 1 && Math.abs(left + heights[split] - middle) < Math.abs(left - middle)) {
			left += heights[split++];
		}
		columns = [all.slice(0, split), all.slice(split)];
	}
	flush();
	return pages;
}

export async function createTopicPdf({
	title, emoji, favicon, icons, track, qr, qrUrl, license, acknowledgments, questions,
}: TopicPdfProps) {
	const home = track("https://pe.pablopl.dev/")!;
	await prepareMath([questions, acknowledgments], bodyFontSize, columnWidth - 16);
	const sections = [];
	for (const solved of [false, true]) {
		const blocks: ReactNode[] = questions.map((question, index) => <View key={question.id} style={styles.item}>
			<RichText style={styles.statement} minPresenceAhead={14} prefix={`${index + 1}. `}
				value={solved && question.type === "mc" ? "Respuesta" : question.question} track={track} />
			<QuestionDetails question={question} solved={solved} track={track} />
		</View>);
		if (!solved && acknowledgments) {
			blocks.push(<Text key="acknowledgments" style={{ fontSize: 8 }}>{rich(acknowledgments, track)}</Text>);
		}
		sections.push({ title: solved ? "Respuestas" : "Preguntas", pages: await paginate(blocks) });
	}

	return <Document title={title} author="Pablo Portas López" language="es">
		{sections.flatMap((section) => section.pages.map(({ columns, wide }, index) => <Page
			key={`${section.title}-${index}`}
			size={[pageWidth, pageHeight]}
			style={styles.page}
			wrap
		>
			<View fixed style={styles.header}>
				<Image src={emoji} style={{ width: 18, height: 18 }} />
				<Text style={styles.title}>{title}</Text>
				<Image src={favicon} style={{ width: 18, height: 18 }} />
			</View>
			<View fixed style={styles.footer}>
				<View style={styles.footerText}>
					<View style={styles.license}>
						<Text>
							Pásame Exámenes © 2026 por Pablo Portas López.{" "}
							El contenido está licenciado bajo {license?.name ?? "CC BY-SA 4.0"}
						</Text>
						{(!license || license.spdxId === "CC-BY-SA-4.0") && <View style={styles.licenseIcons}>
							{icons.map((path, i) => <Svg key={i} width={8} height={8} viewBox="0 0 30 30">
								<Path d={path} fill="#374151" />
							</Svg>)}
						</View>}
					</View>
					<Text>Puedes encontrar más asignaturas como estas en <Link style={styles.link} src={home}>https://pe.pablopl.dev</Link></Text>
				</View>
				<Link src={qrUrl}><Image src={qr} style={{ width: 54, height: 54 }} /></Link>
			</View>
			<Text fixed style={styles.section}>{section.title}</Text>
			{wide ? columns[0] : <View style={styles.columns} wrap={false}>
				{columns.map((column, i) => <View key={i} style={styles.column}>{column}</View>)}
			</View>}
		</Page>))}
	</Document>;
}
