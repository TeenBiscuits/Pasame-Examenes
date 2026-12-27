import {
	createFileRoute,
	Link,
	redirect,
	useNavigate,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { detectPreferredLang } from "../i18n/detect-lang";
import { ssrDuringBuildPrerender } from "../lib/ssr";
import { createRedirectFallbackHead } from "../seo/head";
import { buildHomeMeta, DEFAULT_LANG } from "../seo/meta";

const ROOT_REDIRECT_SCRIPT = `(function(){if(location.pathname!=="/"&&location.pathname!=="")return;try{var l=localStorage.getItem("lang");if(l==="en"||l==="es"||l==="gl"){location.replace("/"+l+location.search+location.hash);return;}}catch(e){}try{var langs=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];for(var i=0;i<langs.length;i++){var s=(langs[i]||"").toLowerCase();if(s.indexOf("en")===0){location.replace("/en"+location.search+location.hash);return;}if(s.indexOf("es")===0){location.replace("/es"+location.search+location.hash);return;}if(s.indexOf("gl")===0){location.replace("/gl"+location.search+location.hash);return;}}}catch(e){}location.replace("/es"+location.search+location.hash);})();`;

export const Route = createFileRoute("/")({
	ssr: ssrDuringBuildPrerender,
	beforeLoad: () => {
		if (typeof window !== "undefined") {
			throw redirect({
				to: "/$lang",
				params: { lang: detectPreferredLang() },
				replace: true,
			});
		}
	},
	head: async () => {
		const fallbackHead = createRedirectFallbackHead(
			await buildHomeMeta(DEFAULT_LANG),
		);
		return {
			...fallbackHead,
			scripts: [{ children: ROOT_REDIRECT_SCRIPT }],
		};
	},
	component: RootFallback,
});

function RootFallback() {
	const navigate = useNavigate();

	useEffect(() => {
		void navigate({
			to: "/$lang",
			params: { lang: detectPreferredLang() },
			replace: true,
		});
	}, [navigate]);

	return (
		<main className="mx-auto flex min-h-dvh w-full max-w-prose flex-col justify-center gap-6 px-4 py-10">
			<h1 className="text-fg text-3xl font-bold tracking-tight sm:text-4xl">
				Pásame Exámenes
			</h1>
			<div className="text-fg-secondary space-y-2 leading-relaxed">
				<p lang="es">
					Si no eres redirigido automáticamente, pulsa{" "}
					<Link
						data-ruido="tap"
						data-ruido-emphasis="subtle"
						to="/$lang"
						params={{ lang: "es" }}
						className="text-accent-fg underline underline-offset-4"
					>
						este enlace para continuar en español
					</Link>
					.
				</p>
				<p lang="en">
					If you are not redirected automatically, follow{" "}
					<Link
						data-ruido="tap"
						data-ruido-emphasis="subtle"
						to="/$lang"
						params={{ lang: "en" }}
						className="text-accent-fg underline underline-offset-4"
					>
						this link to continue in English
					</Link>
					.
				</p>
				<p lang="gl">
					Se non es redirixido automaticamente, preme{" "}
					<Link
						data-ruido="tap"
						data-ruido-emphasis="subtle"
						to="/$lang"
						params={{ lang: "gl" }}
						className="text-accent-fg underline underline-offset-4"
					>
						nesta ligazón para continuar en galego
					</Link>
					.
				</p>
			</div>
		</main>
	);
}
