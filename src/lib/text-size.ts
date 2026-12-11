const TEXT_SIZE_STORAGE_KEY = "text-size";
const DEFAULT_TEXT_SIZE = 100;
export const MIN_TEXT_SIZE = 90;
export const MAX_TEXT_SIZE = 130;

export function getStoredTextSize() {
	try {
		const value = Number(localStorage.getItem(TEXT_SIZE_STORAGE_KEY));
		if (value >= MIN_TEXT_SIZE && value <= MAX_TEXT_SIZE) return value;
	} catch {
		// Storage may be unavailable.
	}
	return DEFAULT_TEXT_SIZE;
}

export function updateTextSize(value: number) {
	document.documentElement.style.fontSize = `${value}%`;
	try {
		localStorage.setItem(TEXT_SIZE_STORAGE_KEY, String(value));
	} catch {
		// Keep the change applied when storage is unavailable.
	}
}

export const TEXT_SIZE_INIT_SCRIPT = `try {
	const value = Number(localStorage.getItem("${TEXT_SIZE_STORAGE_KEY}"));
	if (value >= ${MIN_TEXT_SIZE} && value <= ${MAX_TEXT_SIZE}) {
		document.documentElement.style.fontSize = value + "%";
	}
} catch {}`;
