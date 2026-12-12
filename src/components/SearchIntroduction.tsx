import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useRef,
	useState,
} from "react";
import { ArrowRight, Search4 } from "reicon-react";
import englishCaptions from "../assets/search-introduction/search-introduction.en.vtt?url&no-inline";
import spanishCaptions from "../assets/search-introduction/search-introduction.es.vtt?url&no-inline";
import galicianCaptions from "../assets/search-introduction/search-introduction.gl.vtt?url&no-inline";
import desktopVideo from "../assets/search-introduction/search-introduction.mp4?url";
import desktopPoster from "../assets/search-introduction/search-introduction.webp?url";
import mobileVideo from "../assets/search-introduction/search-introduction-mobile.mp4?url";
import mobilePoster from "../assets/search-introduction/search-introduction-mobile.webp?url";
import { useLang, useT } from "../i18n/hooks";
import { closeDialog, showDialog } from "../lib/dialog";
import { useKeyboardCommands } from "../lib/keyboard-commands";
import GitHubStarButton from "./GitHubStarButton";
import { ModalHeader, wideModalDialogClass } from "./Modal";

const SEEN_KEY = "search-introduction-acknowledged";
const SearchIntroductionContext = createContext<(() => void) | null>(null);
let seenInThisPage = false;

function markIntroductionSeen() {
	if (seenInThisPage) return;
	seenInThisPage = true;
	try {
		localStorage.setItem(SEEN_KEY, "true");
	} catch {
		// The in-memory flag prevents repeats during this visit.
	}
}

export function SearchIntroductionPill() {
	const t = useT();
	const openIntroduction = useContext(SearchIntroductionContext);

	return (
		<button
			type="button"
			aria-haspopup="dialog"
			onClick={openIntroduction ?? undefined}
			className="border-border bg-surface-alt text-fg hover:bg-surface focus-visible:ring-accent after:border-fg-muted/60 pointer-events-auto absolute bottom-full left-1/2 mb-3 inline-flex min-h-8 w-max max-w-full -translate-x-1/2 cursor-pointer items-center justify-center gap-2 rounded-full border px-4 py-1 text-xs font-medium transition-colors after:pointer-events-none after:absolute after:-inset-px after:rounded-full after:border focus-visible:ring-2 focus-visible:outline-none motion-safe:after:animate-ping-subtle sm:px-5 sm:text-sm"
		>
			<Search4 size={16} className="shrink-0" aria-hidden="true" />
			<span>{t.search.introductionPill}</span>
			<ArrowRight size={15} className="shrink-0" aria-hidden="true" />
		</button>
	);
}

export default function SearchIntroduction({
	children,
}: {
	children: ReactNode;
}) {
	const t = useT();
	const { lang } = useLang();
	const { invokeCommand } = useKeyboardCommands();
	const dialogRef = useRef<HTMLDialogElement>(null);
	const videoRef = useRef<HTMLVideoElement>(null);
	const [isPortraitVideo, setIsPortraitVideo] = useState<boolean | null>(null);
	const [isOpen, setIsOpen] = useState(false);

	const openIntroduction = useCallback(() => {
		setIsPortraitVideo(window.matchMedia("(width < 40rem)").matches);
		setIsOpen(true);
		showDialog(dialogRef.current);
	}, []);

	useEffect(() => {
		if (seenInThisPage) return;

		try {
			if (localStorage.getItem(SEEN_KEY)) return;
		} catch {
			// The page can still show the introduction with storage disabled.
		}

		openIntroduction();
	}, [openIntroduction]);

	function dismissIntroduction() {
		markIntroductionSeen();
		closeDialog(dialogRef.current);
	}

	function startSearching() {
		markIntroductionSeen();
		closeDialog(dialogRef.current, () => {
			invokeCommand("open-search");
		});
	}

	return (
		<SearchIntroductionContext.Provider value={openIntroduction}>
			{children}
			{/* biome-ignore lint/a11y/useKeyWithClickEvents: The close button provides the keyboard equivalent. */}
			<dialog
				ref={dialogRef}
				closedby="closerequest"
				className={`${wideModalDialogClass} max-sm:max-h-[calc(100svh-max(0.5rem,env(safe-area-inset-top))-max(0.5rem,env(safe-area-inset-bottom)))]! max-sm:p-4`}
				aria-labelledby="search-introduction-title"
				aria-describedby="search-introduction-description"
				onCancel={(event) => {
					event.preventDefault();
					closeDialog(event.currentTarget);
				}}
				onClick={(event) => {
					if (event.target !== event.currentTarget) return;
					const { left, right, top, bottom } =
						event.currentTarget.getBoundingClientRect();
					if (
						event.clientX < left ||
						event.clientX > right ||
						event.clientY < top ||
						event.clientY > bottom
					) {
						dismissIntroduction();
					}
				}}
				onClose={() => {
					videoRef.current?.pause();
					setIsOpen(false);
				}}
			>
				<ModalHeader
					titleId="search-introduction-title"
					closeLabel={t.footer.close}
					onClose={dismissIntroduction}
				>
					{t.search.introductionTitle}
				</ModalHeader>
				{isPortraitVideo !== null && (
					<video
						key={lang}
						ref={videoRef}
						controls
						onPlay={markIntroductionSeen}
						playsInline
						preload="none"
						poster={isPortraitVideo ? mobilePoster : desktopPoster}
						src={isPortraitVideo ? mobileVideo : desktopVideo}
						className={`bg-surface mx-auto block rounded-lg ${isPortraitVideo ? "aspect-[9/16] w-[min(100%,33svh)]" : "aspect-video w-full"}`}
						aria-labelledby="search-introduction-title"
						aria-describedby="search-introduction-description"
					>
						<track
							kind="captions"
							src={spanishCaptions}
							srcLang="es"
							label="Español"
						/>
						<track
							kind="captions"
							src={galicianCaptions}
							srcLang="gl"
							label="Galego"
							default={lang === "gl"}
						/>
						<track
							kind="captions"
							src={englishCaptions}
							srcLang="en"
							label="English"
							default={lang === "en"}
						/>
					</video>
				)}
				<p
					id="search-introduction-description"
					className="text-fg-muted mt-4 text-sm"
				>
					{t.search.introductionDescription}
				</p>
				<div className="mt-4 flex flex-col gap-2 sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-4">
					<button
						type="button"
						onClick={startSearching}
						className="bg-accent text-on-accent hover:bg-accent-hover focus-visible:ring-accent flex min-h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none sm:w-fit"
					>
						<Search4 size={18} aria-hidden="true" />
						{t.search.introductionStart}
					</button>
					{isOpen && <GitHubStarButton location="search-introduction" />}
				</div>
			</dialog>
		</SearchIntroductionContext.Provider>
	);
}
