import {
	bind,
	play,
	setEnabled,
	setTheme,
	setVolume,
	stopAll,
	unlock,
} from "@anaarsonist/ruido";
import { wood } from "@anaarsonist/ruido/themes/wood";

const SOUND_ENABLED_KEY = "sound-enabled";
const SOUND_VOLUME_KEY = "sound-volume";
const LAST_AUDIBLE_VOLUME_KEY = "sound-last-audible-volume";

export const DEFAULT_SOUND_VOLUME = 100;

function clampVolume(volume: number): number {
	if (!Number.isFinite(volume)) return DEFAULT_SOUND_VOLUME;
	return Math.min(100, Math.max(0, volume));
}

function applySoundVolume(volume: number) {
	setVolume(volume / 100);
	setEnabled(volume > 0);
}

export function getStoredSoundVolume(): number {
	try {
		const storedValue = localStorage.getItem(SOUND_VOLUME_KEY);
		if (storedValue !== null) {
			return clampVolume(Number(storedValue));
		}
		if (localStorage.getItem(SOUND_ENABLED_KEY) === "false") return 0;
	} catch {
		/* localStorage unavailable */
	}
	return DEFAULT_SOUND_VOLUME;
}

export function getStoredLastAudibleVolume(): number {
	try {
		const storedValue = localStorage.getItem(LAST_AUDIBLE_VOLUME_KEY);
		if (storedValue !== null) {
			const storedVolume = clampVolume(Number(storedValue));
			if (storedVolume > 0) return storedVolume;
		}
	} catch {
		/* localStorage unavailable */
	}
	return DEFAULT_SOUND_VOLUME;
}

export { unlock as unlockSound };

export function initializeSound() {
	setTheme(wood);
	applySoundVolume(getStoredSoundVolume());
	const unbind = bind();
	return () => {
		unbind();
		stopAll();
	};
}

export function updateSoundVolume(volume: number): number {
	const nextVolume = clampVolume(volume);
	const enabled = nextVolume > 0;

	applySoundVolume(nextVolume);
	try {
		localStorage.setItem(SOUND_VOLUME_KEY, String(nextVolume));
		localStorage.setItem(SOUND_ENABLED_KEY, String(enabled));
		if (enabled) {
			localStorage.setItem(LAST_AUDIBLE_VOLUME_KEY, String(nextVolume));
		}
	} catch {
		/* localStorage unavailable */
	}

	return nextVolume;
}

export function playCardHover(pointerType: string) {
	if (pointerType === "mouse") {
		play("select", { emphasis: "subtle", volume: 0.45 });
	}
}

export function playQuestionNavigation(direction: "prev" | "next") {
	play("select", {
		emphasis: "subtle",
		pan: direction === "prev" ? -0.75 : 0.75,
	});
}
