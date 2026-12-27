import { play } from "@anaarsonist/ruido";
import {
	type CSSProperties,
	type PointerEvent as ReactPointerEvent,
	useEffect,
	useRef,
	useState,
} from "react";
import { startEmojiDragSound } from "../lib/emoji-drag-sound";

interface FloatingEmojiProps {
	emoji: string;
	style: CSSProperties;
}

interface DragState {
	active: boolean;
	moved: boolean;
	startX: number;
	startY: number;
	centerX: number;
	lastTime: number;
	offsetX: number;
	offsetY: number;
}

const SPRING_MS = 500;
function panAt(clientX: number) {
	return Math.max(-1, Math.min(1, (clientX / window.innerWidth) * 2 - 1));
}

const SPRING_EASING = "cubic-bezier(0.18, 0.89, 0.32, 1.28)";

export default function FloatingEmoji({ emoji, style }: FloatingEmojiProps) {
	const drag = useRef<DragState>({
		active: false,
		moved: false,
		startX: 0,
		startY: 0,
		centerX: 0,
		lastTime: 0,
		offsetX: 0,
		offsetY: 0,
	});
	const heldSound = useRef<ReturnType<typeof startEmojiDragSound> | null>(null);
	const [offset, setOffset] = useState({ x: 0, y: 0 });
	const [flying, setFlying] = useState(false);
	const [pressed, setPressed] = useState(false);
	const baseTransform = style.transform as string | undefined;

	useEffect(() => {
		if (!pressed) return;
		const stopSound = () => {
			heldSound.current?.stop();
			heldSound.current = null;
		};
		const cancelOnBlur = () => {
			if (!drag.current.active) return;
			drag.current.active = false;
			stopSound();
			setPressed(false);
			setOffset({ x: 0, y: 0 });
		};
		window.addEventListener("blur", cancelOnBlur);
		return () => {
			window.removeEventListener("blur", cancelOnBlur);
		};
	}, [pressed]);

	useEffect(() => {
		return () => {
			heldSound.current?.stop();
			heldSound.current = null;
		};
	}, []);

	function handlePointerDown(e: ReactPointerEvent<HTMLSpanElement>) {
		if (!e.isPrimary || e.button !== 0 || drag.current.active) return;
		const bounds = e.currentTarget.getBoundingClientRect();
		const centerX = bounds.left + bounds.width / 2;
		drag.current = {
			active: true,
			moved: false,
			startX: e.clientX,
			startY: e.clientY,
			centerX,
			lastTime: e.timeStamp,
			offsetX: 0,
			offsetY: 0,
		};
		heldSound.current = startEmojiDragSound(panAt(centerX));
		setFlying(false);
		setPressed(true);
		try {
			e.currentTarget.setPointerCapture(e.pointerId);
		} catch {
			/* noop */
		}
	}

	function handlePointerMove(e: ReactPointerEvent<HTMLSpanElement>) {
		if (!e.isPrimary || !drag.current.active) return;
		const dx = e.clientX - drag.current.startX;
		const dy = e.clientY - drag.current.startY;
		if (!drag.current.moved && (Math.abs(dx) > 3 || Math.abs(dy) > 3)) {
			drag.current.moved = true;
			play("open", {
				emphasis: "subtle",
				pitch: 2,
				pan: panAt(drag.current.centerX + dx),
			});
		}
		const distance = Math.hypot(
			dx - drag.current.offsetX,
			dy - drag.current.offsetY,
		);
		const elapsed = Math.max(1, e.timeStamp - drag.current.lastTime);
		heldSound.current?.move(
			distance / elapsed,
			panAt(drag.current.centerX + dx),
		);
		drag.current.lastTime = e.timeStamp;
		drag.current.offsetX = dx;
		drag.current.offsetY = dy;
		setOffset({ x: dx, y: dy });
	}

	function endDrag(e: ReactPointerEvent<HTMLSpanElement>) {
		if (!e.isPrimary || !drag.current.active) return;
		const cancelled = e.type !== "pointerup";
		const pan = panAt(drag.current.centerX + drag.current.offsetX);
		drag.current.active = false;
		if (cancelled || !drag.current.moved) heldSound.current?.stop();
		else heldSound.current?.release();
		heldSound.current = null;
		try {
			e.currentTarget.releasePointerCapture(e.pointerId);
		} catch {
			/* noop */
		}
		setPressed(false);
		if (cancelled) {
			setFlying(false);
			setOffset({ x: 0, y: 0 });
			return;
		}
		if (drag.current.moved) {
			play("tap", { emphasis: "subtle", pitch: 3, pan });
			setFlying(true);
			setOffset({ x: 0, y: 0 });
			window.setTimeout(() => setFlying(false), SPRING_MS);
		} else {
			play("tap", { emphasis: "subtle", pan });
			if (offset.x !== 0 || offset.y !== 0) {
				setOffset({ x: 0, y: 0 });
			}
		}
	}

	const dragging = offset.x !== 0 || offset.y !== 0;

	let transform = baseTransform ?? "";
	if (dragging) {
		transform = `translate(${offset.x}px, ${offset.y}px) ${baseTransform ?? ""}`;
	}
	if (pressed) {
		transform += " scale(1.08)";
	}

	const isAnimating = pressed || dragging || flying;

	return (
		<span
			className={`floating-emoji-mark floating-emoji-interactive cursor-grab touch-none select-none active:cursor-grabbing ${
				isAnimating ? "will-change-transform" : ""
			}`}
			style={{
				...style,
				transform,
				transition: flying
					? `transform ${SPRING_MS}ms ${SPRING_EASING}`
					: pressed && !dragging
						? "transform 0.14s cubic-bezier(0.23, 1, 0.32, 1)"
						: undefined,
				animationPlayState: dragging || flying ? "paused" : undefined,
			}}
			onPointerDown={handlePointerDown}
			onPointerMove={handlePointerMove}
			onPointerUp={endDrag}
			onPointerCancel={endDrag}
			onLostPointerCapture={endDrag}
		>
			{emoji}
		</span>
	);
}
