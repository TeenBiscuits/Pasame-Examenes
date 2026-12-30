import { execFileSync } from "node:child_process";
import {
	existsSync,
	readdirSync,
	readFileSync,
	statSync,
	writeFileSync,
} from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { redact } from "@tanstack/redact/vite";

import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";

import { isIndexableSubject } from "./src/subjects/visibility.ts";

const LANGS = ["en", "es", "gl"] as const;

async function getGitHubStarCount(): Promise<number | null> {
	try {
		const token = process.env.GITHUB_TOKEN?.trim();
		const headers: Record<string, string> = {
			Accept: "application/vnd.github+json",
		};
		if (token) headers.Authorization = `Bearer ${token}`;
		const response = await fetch(
			"https://api.github.com/repos/TeenBiscuits/Pasame-Examenes",
			{
				headers,
				signal: AbortSignal.timeout(5_000),
			},
		);
		if (!response.ok) throw new Error(`HTTP ${response.status}`);
		const data = await response.json();
		const count: unknown = data.stargazers_count;
		if (
			typeof count !== "number" ||
			!Number.isSafeInteger(count) ||
			count < 0
		) {
			throw new Error("Invalid GitHub star count");
		}
		return count;
	} catch (error) {
		console.warn("Could not fetch GitHub stars; omitting the count.", error);
		return null;
	}
}

function getAppVersion(): string {
	const vercelCommit = process.env.VERCEL_GIT_COMMIT_SHA?.trim();
	if (vercelCommit) return vercelCommit.slice(0, 7);

	try {
		return execFileSync("git", ["rev-parse", "--short=7", "HEAD"], {
			encoding: "utf8",
		}).trim();
	} catch {
		return "dev";
	}
}

const subjectsDirectory = fileURLToPath(
	new URL("./src/subjects/", import.meta.url),
);
const indexableSubjectIds = readdirSync(subjectsDirectory, {
	withFileTypes: true,
})
	.filter((entry) => entry.isDirectory() && isIndexableSubject(entry.name))
	.map((entry) => entry.name)
	.sort();
const indexNowKey = process.env.INDEXNOW_KEY?.trim();
const appVersion = getAppVersion();
const prerenderRoutes = [
	"/",
	"/sitemap.xml",
	"/llms.txt",
	...(indexNowKey ? [`/${indexNowKey}.txt`] : []),
	...LANGS.map((lang) => `/${lang}`),
	...LANGS.map((lang) => `/${lang}/privacy`),
	...LANGS.flatMap((lang) =>
		indexableSubjectIds.map((subjectId) => `/${lang}/${subjectId}`),
	),
];

const config = defineConfig({
	resolve: { tsconfigPaths: true },
	// Bundle SSR dependencies so Redact also redirects their React imports.
	ssr: { noExternal: true },
	build: {
		// The shared Markdown runtime stays below this threshold after the
		// syntax highlighter is split into its own on-demand chunk.
		chunkSizeWarningLimit: 550,
	},
	define: {
		"import.meta.env.VITE_APP_VERSION": JSON.stringify(appVersion),
		"import.meta.env.VERCEL_ENV": JSON.stringify(process.env.VERCEL_ENV ?? ""),
	},
	plugins: [
		devtools(),
		{
			name: "static-spa-preview-fallback",
			configurePreviewServer(server) {
				const staticDir = resolve(
					fileURLToPath(new URL(".", import.meta.url)),
					".vercel/output/static",
				);
				server.middlewares.use((req, _res, next) => {
					const rawPath = (req.url ?? "/").split("?")[0] ?? "/";
					if (rawPath.startsWith("/assets/") || /\.[a-z0-9]+$/i.test(rawPath)) {
						next();
						return;
					}
					const cleanPath = rawPath.replace(/^\/+|\/+$/g, "");
					const candidateFile = resolve(staticDir, cleanPath);
					const candidateIndex = resolve(staticDir, cleanPath, "index.html");
					const withinStaticDir =
						candidateFile === staticDir ||
						candidateFile.startsWith(`${staticDir}/`);
					const hasStaticMatch =
						withinStaticDir &&
						((cleanPath.length > 0 &&
							existsSync(candidateFile) &&
							statSync(candidateFile).isFile()) ||
							(existsSync(candidateIndex) &&
								statSync(candidateIndex).isFile()));
					if (!hasStaticMatch) {
						req.url = "/_shell.html";
					}
					next();
				});
			},
		},
		nitro({
			preset: "vercel-static",
			prerender: {
				crawlLinks: false,
				failOnError: true,
				routes: prerenderRoutes,
			},
			rollupConfig: { external: [/^@sentry\//] },
			hooks: {
				"prerender:init"() {
					process.env.TSS_PRERENDERING = "true";
				},
				async "prerender:done"() {
					try {
						const ssrEntryPath = resolve(
							fileURLToPath(new URL(".", import.meta.url)),
							"node_modules/.nitro/vite/services/ssr/index.js",
						);
						const ssrModule = (await import(
							pathToFileURL(ssrEntryPath).href
						)) as {
							default?: { fetch?: (request: Request) => Promise<Response> };
							fetch?: (request: Request) => Promise<Response>;
						};
						const fetchHandler = ssrModule.default?.fetch ?? ssrModule.fetch;
						if (!fetchHandler) {
							throw new Error(
								"Could not resolve SSR fetch handler for SPA shell.",
							);
						}
						const response = await fetchHandler(
							new Request("http://localhost/", {
								headers: { "X-TSS_SHELL": "true" },
							}),
						);
						if (!response.ok) {
							throw new Error(
								`Failed to render SPA shell: HTTP ${response.status}`,
							);
						}
						const shellHtml = await response.text();
						const shellPath = resolve(
							fileURLToPath(new URL(".", import.meta.url)),
							".vercel/output/static/_shell.html",
						);
						writeFileSync(shellPath, shellHtml);
					} finally {
						delete process.env.TSS_PRERENDERING;
					}
				},
				compiled(nitro) {
					writeFileSync(
						resolve(nitro.options.output.dir, "static/app-version.json"),
						JSON.stringify({ version: appVersion }),
					);
					const configPath = resolve(nitro.options.output.dir, "config.json");
					if (!existsSync(configPath)) return;
					const buildConfig = JSON.parse(readFileSync(configPath, "utf8")) as {
						routes?: Array<Record<string, unknown>>;
					};
					buildConfig.routes ??= [];
					if (
						!buildConfig.routes.some(
							(route) => route.src === "/(.*)" && route.dest === "/_shell.html",
						)
					) {
						buildConfig.routes.push({
							src: "/(.*)",
							dest: "/_shell.html",
						});
					}
					writeFileSync(configPath, JSON.stringify(buildConfig, null, 2));
				},
			},
		}),
		tailwindcss(),
		imagetools({
			exclude: ["public/**/*", /\/src\/assets\/search-introduction\//],
			defaultDirectives: () =>
				new URLSearchParams("w=400;800;1200&format=avif;webp;png&effort=2"),
		}),
		tanstackStart({
			prerender: {
				enabled: false,
			},
			router: {
				codeSplittingOptions: {
					// Evita un ciclo de chunks SSR que rompe el helper __exportAll.
					defaultBehavior: [
						["component"],
						["errorComponent"],
						["notFoundComponent"],
					],
				},
			},
		}),
		viteReact(),
		redact(),
	],
});

export default defineConfig(async ({ command }) => ({
	...config,
	define: {
		...config.define,
		__GITHUB_STAR_COUNT__: JSON.stringify(
			command === "build" ? await getGitHubStarCount() : null,
		),
	},
}));
