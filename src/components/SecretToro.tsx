import { useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef } from "react";
import { useLang } from "../i18n/hooks";
import { track } from "../lib/umami";

const RUN_SPEED = 1.8;

function toroTransform(x: number, direction: -1 | 1): string {
	return `translateX(${x}px) scaleX(${direction === -1 ? 1 : -1})`;
}

export default function SecretToro() {
	const containerRef = useRef<HTMLDivElement>(null);
	const toroRef = useRef<HTMLButtonElement>(null);
	const xRef = useRef<number | null>(null);
	const directionRef = useRef<-1 | 1>(-1);
	const clickCountRef = useRef(0);
	const runningRef = useRef(false);
	const animationFrameRef = useRef<number | null>(null);
	const navigate = useNavigate();
	const { lang } = useLang();

	const ensurePositioned = useCallback(() => {
		const container = containerRef.current;
		const toro = toroRef.current;
		if (!container || !toro) return;
		if (xRef.current === null) {
			xRef.current = Math.max(0, container.clientWidth - toro.offsetWidth);
			toro.style.left = "0px";
			toro.style.right = "auto";
			toro.style.transform = toroTransform(xRef.current, directionRef.current);
		}
	}, []);

	useEffect(() => {
		const onResize = () => {
			if (xRef.current === null) return;
			const container = containerRef.current;
			const toro = toroRef.current;
			if (!container || !toro) return;
			xRef.current = Math.max(0, container.clientWidth - toro.offsetWidth);
			toro.style.transform = toroTransform(xRef.current, directionRef.current);
		};

		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);

	function moveToro() {
		const container = containerRef.current;
		const toro = toroRef.current;
		if (!container || !toro) return;

		const width = toro.offsetWidth;
		let nextX = (xRef.current ?? 0) + directionRef.current * RUN_SPEED;

		if (nextX + width < 0) {
			nextX = container.clientWidth;
		}
		if (nextX > container.clientWidth) {
			nextX = -width;
		}

		xRef.current = nextX;
		toro.style.transform = toroTransform(nextX, directionRef.current);
		animationFrameRef.current = requestAnimationFrame(moveToro);
	}

	const setToroElement = useCallback((element: HTMLButtonElement | null) => {
		if (element === null) {
			runningRef.current = false;
			if (animationFrameRef.current !== null) {
				cancelAnimationFrame(animationFrameRef.current);
				animationFrameRef.current = null;
			}
		}
		toroRef.current = element;
	}, []);

	function startToroRunning() {
		ensurePositioned();
		if (runningRef.current) return;
		runningRef.current = true;
		animationFrameRef.current = requestAnimationFrame(moveToro);
	}

	function handleToroClick() {
		ensurePositioned();
		const nextClickCount = clickCountRef.current + 1;
		clickCountRef.current = nextClickCount;
		const wasRunning = runningRef.current;
		directionRef.current = wasRunning
			? directionRef.current === -1
				? 1
				: -1
			: -1;
		if (toroRef.current && xRef.current !== null) {
			toroRef.current.style.transform = toroTransform(
				xRef.current,
				directionRef.current,
			);
		}
		startToroRunning();

		track("secret_toro_click", { count: nextClickCount });
		if (nextClickCount >= 3) {
			navigate({ to: `/${lang}/espain` as never });
		}
	}

	function handlePointerEnter() {
		if (runningRef.current) return;
		startToroRunning();
	}

	return (
		<div
			ref={containerRef}
			className="pointer-events-none absolute inset-x-0 top-0 z-10 h-7 -translate-y-full overflow-hidden"
			aria-hidden="false"
		>
			<button
				data-ruido="tap"
				data-ruido-emphasis="subtle"
				ref={setToroElement}
				type="button"
				aria-label="Toro de Osborne"
				title="Toro de Osborne"
				onPointerEnter={handlePointerEnter}
				onClick={handleToroClick}
				className="focus-visible:ring-accent pointer-events-auto absolute inset-y-0 right-0 h-7 w-9 cursor-pointer touch-none rounded-full p-0 select-none focus-visible:ring-2 focus-visible:outline-none motion-reduce:transition-none"
			>
				<span
					aria-hidden="true"
					className="pointer-events-none block size-full"
					style={{
						backgroundColor: "var(--color-border)",
						mask: "url('/toro.svg') center / contain no-repeat",
						WebkitMask: "url('/toro.svg') center / contain no-repeat",
					}}
				/>
			</button>
		</div>
	);
}
