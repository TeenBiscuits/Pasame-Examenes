import { createHash } from "node:crypto";
import { readFile, readdir, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, sep } from "node:path";
import { createCanvas } from "@napi-rs/canvas";
import type { PDFDocumentProxy } from "pdfjs-dist";
import type { SubjectMeta } from "../src/data/types";
import { isIndexableSubject } from "../src/subjects/visibility";
import { cachedAsset, fingerprint, rendererFingerprint } from "./generated-asset-cache";

const root = join(import.meta.dirname, "..");
const output = join(root, "public/pdf-previews");
const width = 960;
const height = 312;
const sheetWidth = 316;
const require = createRequire(import.meta.url);

async function renderPreview(sources: Buffer[]) {
	const { getDocument } = await import("pdfjs-dist/legacy/build/pdf.mjs");
	const packageRoot = dirname(require.resolve("pdfjs-dist/package.json"));
	const tasks = sources.map((source) => getDocument({
		data: new Uint8Array(source),
		standardFontDataUrl: join(packageRoot, "standard_fonts") + sep,
		wasmUrl: join(packageRoot, "wasm") + sep,
	}));

	try {
		const documents = await Promise.all(tasks.map((task) => task.promise));
		const pages: { document: PDFDocumentProxy; number: number }[] = [];
		// Prefer three different topics, then take more pages from the available topics.
		for (let number = 1; pages.length < 3; number++) {
			const available = documents.filter((document) => document.numPages >= number);
			if (!available.length) break;
			for (const document of available) {
				pages.push({ document, number });
				if (pages.length === 3) break;
			}
		}

		const sheets = [];
		for (const { document, number } of pages) {
			const page = await document.getPage(number);
			const viewport = page.getViewport({ scale: sheetWidth / page.getViewport({ scale: 1 }).width });
			const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
			await page.render({
				canvas: canvas as unknown as HTMLCanvasElement,
				viewport,
			}).promise;
			sheets.push(canvas);
		}
		if (!sheets.length) throw new Error("No hay páginas para la vista previa.");

		const canvas = createCanvas(width, height);
		const context = canvas.getContext("2d");
		// Draw the middle sheet last so it sits above the other two.
		for (const { index, x, y, angle } of [
			{ index: 0, x: 269, y: 58, angle: -12 },
			{ index: 2, x: 691, y: 58, angle: 12 },
			{ index: 1, x: 480, y: 22, angle: 0 },
		]) {
			const sheet = sheets[index % sheets.length];
			context.save();
			context.translate(x, y);
			context.rotate(angle * Math.PI / 180);
			context.shadowColor = "rgba(15, 23, 42, 0.21)";
			context.shadowBlur = 20;
			context.shadowOffsetY = 7;
			context.fillStyle = "#fff";
			context.fillRect(-sheet.width / 2, 0, sheet.width, sheet.height);
			context.shadowColor = "transparent";
			context.drawImage(sheet, -sheet.width / 2, 0);
			context.strokeStyle = "#dbe0e6";
			context.strokeRect(-sheet.width / 2, 0, sheet.width, sheet.height);
			context.restore();
		}
		return canvas.encode("webp", 87);
	} finally {
		await Promise.all(tasks.map((task) => task.destroy()));
	}
}

async function generate() {
	const subjectsDir = join(root, "src/subjects");
	const entries = await readdir(subjectsDir, { withFileTypes: true });
	const renderer = await rendererFingerprint(["scripts/generate-pdf-previews.ts", "scripts/generated-asset-cache.ts"]);
	const expected = new Set<string>();
	let rendered = 0;
	for (const entry of entries) {
		if (!entry.isDirectory() || !isIndexableSubject(entry.name)) continue;
		const { meta } = await import(join(subjectsDir, entry.name, "meta.ts")) as { meta: SubjectMeta };
		if (!meta.wuolahUrl || !meta.topics.length) continue;

		const sources = await Promise.all(meta.topics.slice(0, 3).map((topic) =>
			readFile(join(root, "public/pdfs", meta.id, `${meta.id}-${topic.key}.pdf`)),
		));
		const key = fingerprint([renderer, sources.map((source) => createHash("sha256").update(source).digest("hex"))]);
		const filename = `${meta.id}.webp`;
		expected.add(filename);
		if (await cachedAsset(join(output, filename), key, () => renderPreview(sources))) rendered++;
	}
	const previous = await readdir(output, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
		if (error.code === "ENOENT") return [];
		throw error;
	});
	await Promise.all(previous
		.filter((entry) => entry.isFile() && entry.name.endsWith(".webp") && !expected.has(entry.name))
		.map((entry) => rm(join(output, entry.name), { force: true })),
	);
	console.log(`Vistas previas PDF: ${rendered} generadas, ${expected.size - rendered} reutilizadas.`);
}

generate().catch((error: unknown) => {
	console.error(error instanceof Error ? error.message : String(error));
	process.exitCode = 1;
});
