import "./lib/recover-module-load";
import {
	createRouter as createTanStackRouter,
	ErrorComponent,
} from "@tanstack/react-router";
import { isLang } from "./i18n/context-value";
import { loadTranslations } from "./i18n/translation-loader";
import { captureException } from "./lib/umami";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
	if (typeof window !== "undefined") {
		const [rawLang] = window.location.pathname.split("/").filter(Boolean);
		if (isLang(rawLang)) {
			void loadTranslations(rawLang);
		}
	}

	const router = createTanStackRouter({
		routeTree,
		scrollRestoration: true,
		defaultPreload: "intent",
		defaultPreloadStaleTime: 30_000,
		defaultErrorComponent: ErrorComponent,
		defaultOnCatch: captureException,
	});

	return router;
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
