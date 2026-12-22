import { mkdir, readFile, readdir, rename, rm } from "node:fs/promises";
import { basename, join } from "node:path";
import { parseArgs } from "node:util";
import { randomUUID } from "node:crypto";
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import { renderToFile } from "@react-pdf/renderer";
import QRCode from "qrcode";
import { createServer } from "vite";
import type { Question, SubjectMeta } from "../src/data/types";
import { isIndexableSubject } from "../src/subjects/visibility";
import { createTopicPdf, type TrackingLink } from "./topic-pdf";

const root = join(import.meta.dirname, "..");
const output = join(root, "public/pdfs");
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

async function generate() {
	const { values } = parseArgs({
		options: {
			subject: { type: "string", short: "s" },
			topic: { type: "string", short: "t" },
			help: { type: "boolean", short: "h" },
		},
	});
	if (values.help) {
		console.log("pnpm run pdf [--subject <siglas o id>] [--topic <clave>]");
		return;
	}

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
		if (!GlobalFonts.registerFromPath(join(root, "scripts/assets/fonts/NotoColorEmoji-Regular.ttf"), "Noto Color Emoji")) {
			throw new Error("No se pudo cargar la fuente de emojis.");
		}

		for (const { meta, topic } of selected) {
			const { questions } = await vite.ssrLoadModule(`/src/subjects/${meta.id}/questions.ts`) as { questions: Question[] };
			const pdfId = `${meta.id}-${topic.key}`;
			const track: TrackingLink = (href, medium = "pdf") => {
				if (!URL.canParse(href, site)) return undefined;
				const url = new URL(href, site);
				if (!["https:", "http:"].includes(url.protocol)) return undefined;
				url.searchParams.set("utm_source", "wuolah");
				url.searchParams.set("utm_medium", medium);
				url.searchParams.set("utm_campaign", "pasame-examenes");
				url.searchParams.set("utm_content", pdfId);
				return url.href;
			};
			const qrUrl = track(site, "qr")!;
			const qr = await QRCode.toDataURL(qrUrl, { width: 256, margin: 4 });
			const folder = join(output, meta.id);
			await mkdir(folder, { recursive: true });
			const filename = join(folder, `${pdfId}.pdf`);
			const temporary = join(folder, `.${basename(filename)}.${randomUUID()}.tmp`);
			try {
				const document = await createTopicPdf({
					title: `${acronym(meta)} - ${topic.translations.es}`,
					emoji: emojiImage(meta.icon), favicon, icons, track, qr, qrUrl,
					license: meta.contentLicense, acknowledgments: meta.acknowledgments,
					questions: questions.filter((question) => question.topic === topic.key),
				});
				await renderToFile(document, temporary);
				await rename(temporary, filename);
				console.log(filename);
			} finally {
				await rm(temporary, { force: true });
			}
		}
	} finally {
		await vite.close();
	}
}

generate().catch((error: unknown) => {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 1;
});
