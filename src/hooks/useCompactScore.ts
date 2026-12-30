import {
	type RefObject,
	useCallback,
	useLayoutEffect,
	useRef,
	useState,
} from "react";

function getQuestionNavScrollTop(anchor: HTMLDivElement, stickyTop: number) {
	return Math.max(
		0,
		Math.ceil(anchor.getBoundingClientRect().top + window.scrollY - stickyTop),
	);
}

export function useCompactScore(
	anchorRef: RefObject<HTMLDivElement | null>,
	hasScore: boolean,
	bodyRef: RefObject<HTMLDivElement | null>,
	disclaimerRef: RefObject<HTMLDivElement | null>,
	compactOnFirstCorrection = false,
) {
	const [compact, setCompact] = useState<boolean | null>(null);
	const scrollFrame = useRef(0);
	const hadScore = useRef(false);

	useLayoutEffect(() => {
		const anchor = anchorRef.current;
		const header = anchor?.nextElementSibling;
		const compactRow = header?.querySelector("[data-compact-score]");
		const target = compactRow ?? header?.querySelector("[data-question-nav]");
		const body = bodyRef.current;
		const disclaimer = disclaimerRef.current;
		if (
			!anchor ||
			!(header instanceof HTMLElement) ||
			!target ||
			!body ||
			!disclaimer
		) {
			setCompact(null);
			return;
		}

		let stickyTop = 0;
		let updateFrame = 0;
		let measureFrame = 0;
		const update = () => {
			const nextCompact = hasScore
				? anchor.getBoundingClientRect().top <= stickyTop
				: null;
			setCompact((prev) => (prev === nextCompact ? prev : nextCompact));
		};
		const scheduleUpdate = () => {
			if (updateFrame) return;
			updateFrame = requestAnimationFrame(() => {
				updateFrame = 0;
				update();
			});
		};
		const measure = () => {
			const topMargin = compactRow
				? 0
				: Number.parseFloat(getComputedStyle(target).marginTop) || 0;
			const offset = Math.max(
				0,
				target.getBoundingClientRect().top -
					header.getBoundingClientRect().top -
					topMargin,
			);
			// Let the expanded content scroll away while the compact row and navigation stick.
			header.style.setProperty("--player-header-offset", `${offset}px`);
			stickyTop = Number.parseFloat(getComputedStyle(header).top);
			if (Number.isFinite(stickyTop)) {
				const bodyOffset =
					body.getBoundingClientRect().top - anchor.getBoundingClientRect().top;
				const disclaimerRect = disclaimer.getBoundingClientRect();
				const disclaimerMargin = Number.parseFloat(
					getComputedStyle(disclaimer).marginTop,
				);
				const desktop = window.matchMedia("(min-width: 640px)").matches;
				const topOffset = bodyOffset + stickyTop;
				const desktopOffset =
					topOffset + disclaimerMargin + disclaimerRect.height;
				body.style.setProperty(
					"--question-body-min-height",
					desktop
						? `calc(100dvh - ${desktopOffset}px)`
						: `calc(100dvh - ${topOffset}px - env(safe-area-inset-bottom) - 0.5rem)`,
				);
			}
			update();
		};

		measure();
		if (!hadScore.current && compactOnFirstCorrection && compactRow) {
			const top = getQuestionNavScrollTop(anchor, stickyTop);
			// Align before painting so only the compact row animates into view.
			if (window.scrollY < top) {
				window.scrollTo({ top, behavior: "instant" });
			}
			update();
		}
		hadScore.current = hasScore;

		const observer = new ResizeObserver(() => {
			// Measuring also writes layout styles. Wait until resize delivery ends.
			if (measureFrame) return;
			measureFrame = requestAnimationFrame(() => {
				measureFrame = 0;
				measure();
			});
		});
		observer.observe(header);
		observer.observe(disclaimer);
		window.addEventListener("resize", measure);
		window.addEventListener("scroll", scheduleUpdate, { passive: true });
		return () => {
			cancelAnimationFrame(updateFrame);
			cancelAnimationFrame(measureFrame);
			observer.disconnect();
			window.removeEventListener("resize", measure);
			window.removeEventListener("scroll", scheduleUpdate);
			header.style.removeProperty("--player-header-offset");
			body.style.removeProperty("--question-body-min-height");
		};
	}, [anchorRef, bodyRef, compactOnFirstCorrection, disclaimerRef, hasScore]);

	const scrollToQuestionNav = useCallback(() => {
		cancelAnimationFrame(scrollFrame.current);
		// Read the scroll range after React has replaced the question card.
		scrollFrame.current = requestAnimationFrame(() => {
			const anchor = anchorRef.current;
			const header = anchor?.nextElementSibling;
			if (!anchor || !header) return;

			const stickyTop = Number.parseFloat(getComputedStyle(header).top);
			if (!Number.isFinite(stickyTop)) return;
			window.scrollTo({
				top: getQuestionNavScrollTop(anchor, stickyTop),
				behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
					? "instant"
					: "smooth",
			});
		});
	}, [anchorRef]);

	useLayoutEffect(() => () => cancelAnimationFrame(scrollFrame.current), []);

	return {
		compact: compact ?? (hasScore && compactOnFirstCorrection),
		scrollToQuestionNav,
	};
}
