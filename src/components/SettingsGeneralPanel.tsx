import { play, start } from "@anaarsonist/ruido";
import { useLocation, useNavigate } from "@tanstack/react-router";
import {
	type ChangeEvent,
	type KeyboardEvent,
	useEffect,
	useRef,
	useState,
} from "react";
import { Language, Text, VolumeDown, VolumeMute, VolumeUp } from "reicon-react";
import type { Lang } from "../i18n/context";
import { useLang, useT } from "../i18n/hooks";
import { getLanguageDownloadLabel } from "../i18n/language-download";
import { isLanguageCached } from "../i18n/translation-loader";
import { replaceLangInPath } from "../lib/lang-link-utils";
import {
	DEFAULT_SOUND_VOLUME,
	getStoredLastAudibleVolume,
	getStoredSoundVolume,
	unlockSound,
	updateSoundVolume,
} from "../lib/sound";
import {
	getStoredTextSize,
	MAX_TEXT_SIZE,
	MIN_TEXT_SIZE,
	updateTextSize,
} from "../lib/text-size";
import { track as trackEvent } from "../lib/umami";
import { APP_VERSION } from "../lib/version";
import AnimatedNumber from "./AnimatedNumber";

const languageOptions: ReadonlyArray<{ value: Lang; label: string }> = [
	{ value: "es", label: "🇪🇸 Español" },
	{ value: "en", label: "🇬🇧 Inglés" },
	{ value: "gl", label: "🧜🏻‍♀️ Galego" },
];

const LANGUAGE_PROGRESS_MAX = 69;
const LANGUAGE_PROGRESS_DURATION_MS = 320;
const LANGUAGE_PROGRESS_HOLD_MS = 80;
const LANGUAGE_COMPLETION_ANIMATION_MS = 100;
const LANGUAGE_COMPLETION_DISPLAY_MS = LANGUAGE_COMPLETION_ANIMATION_MS + 80;

function VolumeIcon({ volume }: { volume: number }) {
	if (volume === 0) return <VolumeMute size={20} aria-hidden="true" />;
	if (volume < 50) return <VolumeDown size={20} aria-hidden="true" />;
	return <VolumeUp size={20} aria-hidden="true" />;
}

function commitVolume(nextVolume: number) {
	if (nextVolume > 0) play("select");
	trackEvent("sound_volume_change", {
		volume: nextVolume,
		muted: nextVolume === 0,
	});
}

function handleVolumeKeyUp(event: KeyboardEvent<HTMLInputElement>) {
	if (
		["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", "Home", "End"].includes(
			event.key,
		)
	) {
		commitVolume(Number(event.currentTarget.value));
	}
}

export default function SettingsGeneralPanel() {
	const t = useT();
	const { lang, setLang } = useLang();
	const location = useLocation();
	const navigate = useNavigate();
	const [volume, setVolumeState] = useState(getStoredSoundVolume);
	const [textSize, setTextSize] = useState(getStoredTextSize);
	const [isChangingLanguage, setIsChangingLanguage] = useState(false);
	const [languageDownload, setLanguageDownload] = useState<{
		lang: Lang;
		progress: number;
	} | null>(null);

	const mountedRef = useRef(false);
	const loadingVoiceRef = useRef<ReturnType<typeof start> | null>(null);

	useEffect(() => {
		mountedRef.current = true;
		return () => {
			mountedRef.current = false;
			loadingVoiceRef.current?.stop();
			loadingVoiceRef.current = null;
		};
	}, []);

	async function handleLanguageChange(event: ChangeEvent<HTMLSelectElement>) {
		const nextLang = event.target.value as Lang;
		if (nextLang === lang || isChangingLanguage) return;
		play("select", { emphasis: "subtle" });
		setIsChangingLanguage(true);
		const languagePromise = setLang(nextLang);

		if (isLanguageCached(nextLang)) {
			try {
				await languagePromise;
			} catch {
				setIsChangingLanguage(false);
				if (mountedRef.current) play("error", { emphasis: "subtle" });
				return;
			}
		} else {
			loadingVoiceRef.current?.stop();
			const loading = start("loading", { emphasis: "subtle" });
			loadingVoiceRef.current = loading;
			setLanguageDownload({ lang: nextLang, progress: 0 });
			const progressReady = new Promise<void>((resolve) => {
				requestAnimationFrame(() => {
					setLanguageDownload((current) =>
						current ? { ...current, progress: LANGUAGE_PROGRESS_MAX } : current,
					);
					window.setTimeout(resolve, LANGUAGE_PROGRESS_DURATION_MS);
				});
			});

			try {
				await Promise.all([languagePromise, progressReady]);
			} catch {
				setLanguageDownload(null);
				setIsChangingLanguage(false);
				if (mountedRef.current) play("error", { emphasis: "subtle" });
				return;
			} finally {
				if (loadingVoiceRef.current === loading) loading.release();
			}
			await new Promise<void>((resolve) =>
				window.setTimeout(resolve, LANGUAGE_PROGRESS_HOLD_MS),
			);
			setLanguageDownload({ lang: nextLang, progress: 100 });
			await new Promise<void>((resolve) =>
				window.setTimeout(resolve, LANGUAGE_COMPLETION_DISPLAY_MS),
			);
			setLanguageDownload(null);
			if (mountedRef.current) play("success", { emphasis: "subtle" });
		}
		setIsChangingLanguage(false);
		trackEvent("lang_toggle", { lang: nextLang, source: "settings" });
		const nextPath = replaceLangInPath(location.pathname, nextLang);
		await navigate({
			to: nextPath as never,
			search: location.search as never,
			hash: location.hash,
			replace: true,
		});
	}

	function handleVolumeChange(event: ChangeEvent<HTMLInputElement>) {
		const nextVolume = updateSoundVolume(Number(event.target.value));
		setVolumeState(nextVolume);
	}

	async function toggleMuted() {
		if (volume > 0) {
			setVolumeState(updateSoundVolume(0));
			trackEvent("sound_volume_change", { volume: 0, muted: true });
			return;
		}

		const restoredVolume = getStoredLastAudibleVolume() || DEFAULT_SOUND_VOLUME;
		setVolumeState(updateSoundVolume(restoredVolume));
		if ((await unlockSound()) && mountedRef.current) play("toggle");
		trackEvent("sound_volume_change", {
			volume: restoredVolume,
			muted: false,
		});
	}

	return (
		<div className="space-y-8">
			{languageDownload && (
				<output
					aria-atomic="true"
					aria-live="polite"
					className="border-accent bg-accent/10 text-accent-fg animate-fade-in block rounded-xl border-2 px-3 py-2 text-sm font-semibold"
				>
					{getLanguageDownloadLabel(languageDownload.lang)}{" "}
					<AnimatedNumber
						value={`${languageDownload.progress}%`}
						reserve="100%"
						duration={
							languageDownload.progress === 100
								? LANGUAGE_COMPLETION_ANIMATION_MS
								: undefined
						}
						animation={
							languageDownload.progress === 100 ? "odometer" : "countup"
						}
					/>
				</output>
			)}
			<div>
				<h2
					id="settings-general-title"
					className="text-fg text-base font-semibold"
				>
					{t.settings.general}
				</h2>
				<p className="text-fg-muted mt-1 text-sm leading-relaxed">
					{t.settings.generalDescription}
				</p>
			</div>

			<div className="grid gap-6 sm:grid-cols-2 sm:gap-y-2">
				<div className="min-w-0 space-y-2 sm:row-span-2 sm:grid sm:grid-rows-subgrid sm:space-y-0">
					<label
						htmlFor="settings-language"
						className="text-fg inline-flex items-center gap-2 text-sm font-semibold"
					>
						<Language size={18} aria-hidden="true" />
						{t.settings.language}
					</label>
					<select
						id="settings-language"
						name="language"
						value={lang}
						disabled={isChangingLanguage}
						onChange={handleLanguageChange}
						className="border-border bg-surface text-fg focus-visible:ring-accent min-h-11 w-full cursor-pointer rounded-lg border-2 px-3 text-base transition-[border-color,box-shadow,background-color] focus-visible:ring-2 focus-visible:outline-none"
					>
						{languageOptions.map((option) => (
							<option key={option.value} value={option.value}>
								{option.label}
							</option>
						))}
					</select>
				</div>

				<div className="min-w-0 space-y-2 sm:row-span-2 sm:grid sm:grid-rows-subgrid sm:space-y-0">
					<div className="flex items-center justify-between gap-1">
						<label
							htmlFor="settings-volume"
							className="text-fg inline-flex items-center gap-2 text-sm font-semibold"
						>
							<VolumeIcon volume={volume} />
							{t.settings.volume}
						</label>
						<output
							htmlFor="settings-volume"
							className="bg-code text-fg-secondary shrink-0 rounded-md px-1.5 py-1 text-center font-mono text-xs tabular-nums"
						>
							<AnimatedNumber
								value={String(volume)}
								reserve="100"
								suffix="%"
								animation="checked"
							/>
						</output>
					</div>
					<div className="flex items-center gap-2 sm:gap-3">
						<button
							type="button"
							onClick={toggleMuted}
							className="border-border bg-surface text-fg-secondary hover:border-accent hover:text-accent-fg focus-visible:ring-accent inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors focus-visible:ring-2 focus-visible:outline-none active:scale-[0.96]"
							aria-label={volume > 0 ? t.settings.mute : t.settings.unmute}
							aria-pressed={volume === 0}
						>
							<VolumeIcon volume={volume} />
						</button>
						<input
							id="settings-volume"
							name="sound-volume"
							type="range"
							min="0"
							max="100"
							step="1"
							value={volume}
							aria-label={t.settings.volume}
							aria-valuetext={`${volume}%`}
							onChange={handleVolumeChange}
							onPointerUp={(event) =>
								commitVolume(Number(event.currentTarget.value))
							}
							onKeyUp={handleVolumeKeyUp}
							className="accent-accent h-11 min-w-0 flex-1 cursor-pointer"
						/>
					</div>
				</div>
			</div>

			<div className="space-y-2">
				<div className="flex items-center justify-between gap-4">
					<label
						htmlFor="settings-text-size"
						className="text-fg inline-flex items-center gap-2 text-sm font-semibold"
					>
						<Text size={18} aria-hidden="true" />
						{t.settings.textSize}
					</label>
					<output
						htmlFor="settings-text-size"
						aria-hidden="true"
						className="bg-code text-fg-secondary min-w-12 rounded-md px-2 py-1 text-center font-mono text-xs tabular-nums"
					>
						<AnimatedNumber
							value={String(textSize)}
							reserve={String(MAX_TEXT_SIZE)}
							suffix="%"
							animation="checked"
						/>
					</output>
				</div>
				<input
					id="settings-text-size"
					data-ruido="select"
					data-ruido-emphasis="subtle"
					name="text-size"
					type="range"
					min={MIN_TEXT_SIZE}
					max={MAX_TEXT_SIZE}
					step={5}
					value={textSize}
					aria-valuetext={`${textSize}%`}
					onChange={(event) => {
						const value = event.currentTarget.valueAsNumber;
						setTextSize(value);
						updateTextSize(value);
					}}
					className="accent-accent focus-visible:ring-accent h-11 w-full cursor-pointer rounded-md focus-visible:ring-2 focus-visible:outline-none"
				/>
			</div>

			<div className="border-border flex items-center justify-between gap-3 border-t pt-4 sm:hidden">
				<span className="text-fg-muted text-sm">{t.settings.version}</span>
				<code className="bg-code text-fg-secondary shrink-0 rounded-md px-2 py-1 font-mono text-xs">
					{APP_VERSION}
				</code>
			</div>
		</div>
	);
}
