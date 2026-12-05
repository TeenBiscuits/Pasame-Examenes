import {
	type RefObject,
	useCallback,
	useLayoutEffect,
	useRef,
	useState,
} from "react";

export function useCompactScore(
	anchorRef: RefObject<HTMLDivElement | null>,
	hasScore: boolean,
	pinChips = false,
) {
	const [compact, setCompact] = useState(false);
	const scrollFrame = useRef(0);

	useLayoutEffect(() => {
		const anchor = anchorRef.current;
		const header = anchor?.nextElementSibling;
		const compactRow = header?.querySelector("[data-compact-score]");
		const target =
			compactRow ??
			(pinChips ? header?.querySelector("[data-question-nav]") : null);
		if (!anchor || !(header instanceof HTMLElement) || !target) {
			setCompact(false);
			return;
		}

		let stickyTop = 0;
		const update = () =>
			setCompact(hasScore && anchor.getBoundingClientRect().top <= stickyTop);
		const measure = () => {
			const offset = Math.max(
				0,
				target.getBoundingClientRect().top - header.getBoundingClientRect().top,
			);
			// Let the expanded content scroll away while the compact row and navigation stick.
			header.style.setProperty("--player-header-offset", `${offset}px`);
			stickyTop = Number.parseFloat(getComputedStyle(header).top);
			update();
		};

		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(header);
		window.addEventListener("resize", measure);
		window.addEventListener("scroll", update, { passive: true });
		return () => {
			observer.disconnect();
			window.removeEventListener("resize", measure);
			window.removeEventListener("scroll", update);
			header.style.removeProperty("--player-header-offset");
		};
	}, [anchorRef, hasScore, pinChips]);

	const scrollToQuestionNav = useCallback(() => {
		cancelAnimationFrame(scrollFrame.current);
		// Read the scroll range after React has replaced the question card.
		scrollFrame.current = requestAnimationFrame(() => {
			const anchor = anchorRef.current;
			const header = anchor?.nextElementSibling;
			const scroller = document.scrollingElement;
			if (!anchor || !header || !scroller) return;

			const style = getComputedStyle(header);
			const stickyTop = Number.parseFloat(style.top);
			if (!Number.isFinite(stickyTop)) return;
			const anchorTop = anchor.getBoundingClientRect().top + window.scrollY;
			const target = Math.ceil(anchorTop - stickyTop);
			const max = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
			const offset =
				Number.parseFloat(style.getPropertyValue("--player-header-offset")) ||
				0;
			const needsExpandedScore =
				header.querySelector("[data-compact-score]") && target > max;
			const top = needsExpandedScore ? target - offset : target;
			window.scrollTo({
				top: Math.max(0, Math.min(top, max)),
				behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
					? "instant"
					: "smooth",
			});
		});
	}, [anchorRef]);

	useLayoutEffect(() => () => cancelAnimationFrame(scrollFrame.current), []);

	return { compact, scrollToQuestionNav };
}
