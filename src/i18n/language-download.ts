import type { Lang } from "./context-value";

const languageDownloadLabels: Record<Lang, string> = {
	en: "Downloading language...",
	es: "Descargando idioma...",
	gl: "Descargando idioma...",
};

export function getLanguageDownloadLabel(lang: Lang) {
	return languageDownloadLabels[lang];
}
