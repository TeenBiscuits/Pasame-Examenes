import { APP_VERSION } from "./version";

const RELOAD_KEY = "pasame-examenes:module-reload";
const MODULE_LOAD_ERROR =
	/^(Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS for)/i;
const UPDATE_REQUIRED = "pasame-examenes:update-required";
let updateRequired = false;

function isModuleLoadError(error: unknown) {
	return error instanceof Error && MODULE_LOAD_ERROR.test(error.message);
}

export function isExamPage(pathname: string) {
	return /^(?:\/[^/]+){1,2}\/exam\/[^/]+\/?$/.test(pathname);
}

export function getUpdateRequired() {
	return updateRequired;
}

export function subscribeToUpdateRequired(listener: () => void) {
	window.addEventListener(UPDATE_REQUIRED, listener);
	return () => window.removeEventListener(UPDATE_REQUIRED, listener);
}

function offerUpdate() {
	if (updateRequired) return;
	updateRequired = true;
	window.dispatchEvent(new Event(UPDATE_REQUIRED));
}

export function watchForAppUpdate() {
	if (!import.meta.env.PROD) return;
	const controller = new AbortController();
	let checking = false;
	async function checkVersion() {
		if (checking || updateRequired || document.hidden || !navigator.onLine)
			return;
		checking = true;
		try {
			const response = await fetch("/app-version.json", {
				cache: "no-store",
				signal: controller.signal,
			});
			if (!response.ok) return;
			const { version } = await response.json();
			if (
				!controller.signal.aborted &&
				typeof version === "string" &&
				version &&
				version !== APP_VERSION
			) {
				offerUpdate();
			}
		} catch {
			// A temporary network failure can be retried on focus.
		} finally {
			checking = false;
		}
	}

	void checkVersion();
	window.addEventListener("focus", checkVersion);
	const timer = window.setInterval(checkVersion, 5 * 60 * 1000);
	return () => {
		controller.abort();
		window.removeEventListener("focus", checkVersion);
		window.clearInterval(timer);
	};
}

if (import.meta.env.PROD && typeof window !== "undefined") {
	let reloading = false;
	window.addEventListener("vite:preloadError", (event) => {
		const { payload } = event as Event & { payload?: unknown };
		if (!isModuleLoadError(payload)) return;
		if (!navigator.onLine || event.defaultPrevented) return;
		const { pathname } = window.location;
		if (
			isExamPage(pathname) ||
			/^(?:\/[^/]+){1,2}\/practice\/[^/]+\/?$/.test(pathname)
		) {
			offerUpdate();
			return;
		}
		if (reloading) {
			event.preventDefault();
			return;
		}

		try {
			// A tab can recover once per build. A persistent failure should surface.
			if (sessionStorage.getItem(RELOAD_KEY) === APP_VERSION) return;
			sessionStorage.setItem(RELOAD_KEY, APP_VERSION);
		} catch {
			// Without a marker that survives navigation, reloading can loop.
			offerUpdate();
			return;
		}

		reloading = true;
		event.preventDefault();
		window.location.reload();
	});
}
