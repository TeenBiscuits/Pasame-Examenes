import { useEffect, useMemo } from "react";
import { useLang } from "../i18n/hooks";
import { getDistinctId, identify } from "../lib/umami";
import { useTheme } from "../theme/hooks";

const AHREFS_SCRIPT_ID = "ahrefs-analytics";
const AHREFS_SRC = "https://analytics.ahrefs.com/analytics.js";
const AHREFS_KEY = "41AHUOkOrsmT26f+Ow8zaQ";
const RECORDER_SCRIPT_ID = "umami-recorder";
const RECORDER_SRC = "https://analytics.pablopl.dev/recorder.js";
const UMAMI_SCRIPT_ID = "umami-analytics";
const UMAMI_WEBSITE_ID = "63168f0e-a1cf-4ec6-a0c4-58fc7d57a0f4";
const RECORDER_DELAY_MS = 5000;

function scheduleIdle(callback: () => void, timeout: number): () => void {
	const browserWindow = window as Window & {
		requestIdleCallback?: (
			callback: () => void,
			options?: { timeout: number },
		) => number;
		cancelIdleCallback?: (id: number) => void;
	};
	if (browserWindow.requestIdleCallback) {
		const idleId = browserWindow.requestIdleCallback(callback, { timeout });
		return () => browserWindow.cancelIdleCallback?.(idleId);
	}
	const idleTimeoutId = setTimeout(callback, Math.min(timeout, 1500));
	return () => clearTimeout(idleTimeoutId);
}

function scheduleAfterIdle(callback: () => void): () => void {
	let cancelIdle = () => {};
	const delayId = setTimeout(() => {
		cancelIdle = scheduleIdle(callback, 3000);
	}, RECORDER_DELAY_MS);

	return () => {
		clearTimeout(delayId);
		cancelIdle();
	};
}

export default function SessionTracker() {
	const { lang } = useLang();
	const { theme, colorScheme, lightTheme, darkTheme } = useTheme();
	const sessionData = useMemo(
		() => ({
			lang,
			theme,
			"theme-color-scheme": colorScheme,
			"theme-light": lightTheme,
			"theme-dark": darkTheme,
		}),
		[lang, theme, colorScheme, lightTheme, darkTheme],
	);

	useEffect(() => {
		const identifySession = () =>
			identify({ id: getDistinctId(), ...sessionData });
		if (window.umami) {
			identifySession();
			return;
		}

		const trackerScript = document.getElementById(UMAMI_SCRIPT_ID);
		trackerScript?.addEventListener("load", identifySession, { once: true });
		return () => trackerScript?.removeEventListener("load", identifySession);
	}, [sessionData]);

	useEffect(() => {
		let cancelIdle = () => {};
		const injectAhrefs = () => {
			if (document.getElementById(AHREFS_SCRIPT_ID)) return;
			const script = document.createElement("script");
			script.id = AHREFS_SCRIPT_ID;
			script.src = AHREFS_SRC;
			script.dataset.key = AHREFS_KEY;
			script.async = true;
			document.head.appendChild(script);
		};
		const onLoad = () => {
			cancelIdle = scheduleIdle(injectAhrefs, 3000);
		};

		if (document.readyState === "complete") {
			onLoad();
			return () => cancelIdle();
		}
		window.addEventListener("load", onLoad, { once: true });
		return () => {
			window.removeEventListener("load", onLoad);
			cancelIdle();
		};
	}, []);

	useEffect(() => {
		return scheduleAfterIdle(() => {
			if (document.getElementById(RECORDER_SCRIPT_ID)) return;

			const script = document.createElement("script");
			script.id = RECORDER_SCRIPT_ID;
			script.src = RECORDER_SRC;
			script.async = true;
			script.dataset.websiteId = UMAMI_WEBSITE_ID;
			document.head.appendChild(script);
		});
	}, []);

	return null;
}
