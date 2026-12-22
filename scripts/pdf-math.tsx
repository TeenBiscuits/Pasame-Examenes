import { MathJaxNewcmFont } from "@mathjax/mathjax-newcm-font/js/svg.js";
import { liteAdaptor } from "@mathjax/src/js/adaptors/liteAdaptor.js";
import { RegisterHTMLHandler } from "@mathjax/src/js/handlers/html.js";
import { TeX } from "@mathjax/src/js/input/tex.js";
import "@mathjax/src/js/input/tex/ams/AmsConfiguration.js";
import "@mathjax/src/js/input/tex/boldsymbol/BoldsymbolConfiguration.js";
import "@mathjax/src/js/input/tex/newcommand/NewcommandConfiguration.js";
import "@mathjax/src/js/util/asyncLoad/esm.js";
import { mathjax } from "@mathjax/src/js/mathjax.js";
import { SVG } from "@mathjax/src/js/output/svg.js";
import { createCanvas, Image as CanvasImage } from "@napi-rs/canvas";
import { Image, Text } from "@react-pdf/renderer";
import { Marked, type Tokens } from "marked";
import React from "react";

interface MathToken extends Tokens.Generic {
	type: "pdf-math";
	tex: string;
	display: boolean;
}

const delimiter = /\$\$[\s\S]+?(?<!\\)\$\$|\$(?!\$)(?:\\.|[^$\\\n])+?\$(?!\$)|\\\[[\s\S]+?\\\]|\\\((?:[^\n])+?\\\)/;
export const pdfMarkdown = new Marked({
	breaks: true,
	extensions: [{
		name: "pdf-math",
		level: "inline",
		start: (source) => source.match(delimiter)?.index,
		tokenizer(source): MathToken | undefined {
			const raw = source.match(delimiter)?.[0];
			if (!raw || !source.startsWith(raw)) return;
			const size = raw.startsWith("\\") || raw.startsWith("$$") ? 2 : 1;
			return {
				type: "pdf-math",
				raw,
				tex: raw.slice(size, -size).trim(),
				display: raw.startsWith("$$") || raw.startsWith("\\["),
			};
		},
	}],
});

const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);
const document = mathjax.document("", {
	InputJax: new TeX({
		packages: ["base", "ams", "boldsymbol", "newcommand"],
		formatError: (_jax: unknown, error: Error) => { throw error; },
	}),
	OutputJax: new SVG({ fontData: MathJaxNewcmFont, fontCache: "none", linebreaks: { inline: false } }),
});

interface EquationImage {
	src: string;
	width: number;
	height: number;
}

const cache = new Map<string, EquationImage | null>();
const key = ({ tex, display }: MathToken) => `${display ? "display" : "inline"}:${tex}`;

async function renderEquation(token: MathToken, fontSize: number, maxWidth: number) {
	const container = await document.convertPromise(token.tex, { display: token.display });
	const svg = adaptor.tags(container, "svg")[0];
	// The HTML adaptor can leave XML metacharacters in these annotations.
	for (const group of adaptor.tags(svg, "g")) adaptor.removeAttribute(group, "data-latex");
	const [, , viewWidth, viewHeight] = adaptor.getAttribute(svg, "viewBox").split(/\s+/).map(Number);
	if (!(viewWidth > 0) || !(viewHeight > 0)) throw new Error("SVG matemático sin dimensiones");
	const scale = Math.min(fontSize / 1000, maxWidth / viewWidth);
	const width = viewWidth * scale;
	const height = viewHeight * scale;
	// React PDF embeds raster attachments within flowing text. Keep the SVG
	// paths sharp when printing by rasterizing at four pixels per point.
	const pixelWidth = Math.ceil(width * 4);
	const pixelHeight = Math.ceil(height * 4);
	adaptor.setAttribute(svg, "width", pixelWidth);
	adaptor.setAttribute(svg, "height", pixelHeight);
	adaptor.setAttribute(svg, "color", "#111827");
	const image = new CanvasImage();
	image.src = Buffer.from(adaptor.outerHTML(svg));
	const canvas = createCanvas(pixelWidth, pixelHeight);
	canvas.getContext("2d").drawImage(image, 0, 0);
	return { src: canvas.toDataURL("image/png"), width, height };
}

export async function prepareMath(value: unknown, fontSize: number, maxWidth: number): Promise<void> {
	if (typeof value === "string") {
		if (!delimiter.test(value)) return;
		const equations: MathToken[] = [];
		pdfMarkdown.walkTokens(pdfMarkdown.lexer(value), (token) => {
			if (token.type === "pdf-math") equations.push(token as MathToken);
		});
		for (const equation of equations) {
			const id = key(equation);
			if (cache.has(id)) continue;
			try {
				cache.set(id, await renderEquation(equation, fontSize, maxWidth));
			} catch (error) {
				cache.set(id, null);
				console.warn(`No se pudo representar ${equation.raw}: ${error instanceof Error ? error.message : String(error)}`);
			}
		}
	} else if (value && typeof value === "object") {
		for (const [label, child] of Object.entries(value)) {
			await prepareMath(label, fontSize, maxWidth);
			await prepareMath(child, fontSize, maxWidth);
		}
	}
}

export function equationText(token: MathToken, reactKey: string) {
	const image = cache.get(key(token));
	if (!image) return token.raw;
	const { src, width, height } = image;
	return <React.Fragment key={reactKey}>
		{token.display && "\n"}
		<Text style={{ lineHeight: `${Math.max(12, height + 4)}pt` }}>
			<Image src={src} style={{ width, height }} />
		</Text>
		{token.display && "\n"}
	</React.Fragment>;
}
