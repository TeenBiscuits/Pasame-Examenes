import {
	type CSSProperties,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";
import FloatingEmoji from "./FloatingEmoji";

function pseudo(i: number, salt: number): number {
	const x = Math.sin(i * 9301 + salt * 49297) * 233280;
	return x - Math.floor(x);
}

interface HeroProps {
	emojis: string[];
	children: ReactNode;
	className?: string;
	compact?: boolean;
}

const mobilePositions: ReadonlyArray<readonly [number, number]> = [
	[16, 16],
	[83, 82],
	[84, 23],
	[19, 84],
	[9, 47],
	[91, 56],
	[52, 10],
	[49, 93],
];

function desktopPosition(index: number, count: number) {
	const zone = index % 4;
	const zoneSize = Math.ceil((count - zone) / 4);
	const progress = zoneSize > 1 ? Math.floor(index / 4) / (zoneSize - 1) : 0.5;
	const variation = pseudo(index, 1);
	const sideInset = 7 + (Math.floor(index / 4) % 2) * 7;

	switch (zone) {
		case 0:
			return [24 + progress * 52, 12 + variation * 13];
		case 1:
			return [76 - progress * 52, 77 + variation * 12];
		case 2:
			return [sideInset, 30 + progress * 40];
		default:
			return [100 - sideInset, 33 + progress * 40];
	}
}

function emojiStyle(index: number, count: number): CSSProperties {
	const [x, y] = desktopPosition(index, count);
	const mobilePosition = mobilePositions[index];
	const rotation = (pseudo(index, 3) - 0.5) * 32;

	return {
		"--hero-emoji-x": `${x}%`,
		"--hero-emoji-y": `${y}%`,
		"--hero-emoji-mobile-x": mobilePosition && `${mobilePosition[0]}%`,
		"--hero-emoji-mobile-y": mobilePosition && `${mobilePosition[1]}%`,
		"--hero-emoji-scale": 0.86 + pseudo(index, 5) * 0.14,
		transform: `translate(-50%, -50%) rotate(${rotation.toFixed(1)}deg)`,
		animationDelay: `${-(pseudo(index, 4) * 8).toFixed(2)}s`,
	} as CSSProperties;
}

export default function Hero({
	emojis,
	children,
	className = "",
	compact = false,
}: HeroProps) {
	const sectionRef = useRef<HTMLElement>(null);
	const [offscreen, setOffscreen] = useState(false);

	useEffect(() => {
		const element = sectionRef.current;
		if (!element || typeof IntersectionObserver === "undefined") return;
		const observer = new IntersectionObserver(([entry]) => {
			setOffscreen(!entry?.isIntersecting);
		});
		observer.observe(element);
		return () => observer.disconnect();
	}, []);

	const placementOffset = Math.floor(pseudo(0, 11) * emojis.length);
	const spacing = compact ? "py-16 md:py-[50px]" : "py-24 sm:py-28 lg:py-32";

	return (
		<section
			ref={sectionRef}
			className={`relative w-full overflow-hidden ${className}`}
		>
			<div
				className={`hero-emoji-field pointer-events-none absolute inset-y-0 z-0 mx-auto ${compact ? "hero-emoji-field--compact" : ""}`}
				data-offscreen={offscreen ? "true" : undefined}
				aria-hidden="true"
			>
				{emojis.map((_, slot) => {
					const emoji = emojis[(slot + placementOffset) % emojis.length];

					return (
						<FloatingEmoji
							// biome-ignore lint/suspicious/noArrayIndexKey: The decorative slots are fixed and emojis can repeat.
							key={`${emoji}-${slot}`}
							emoji={emoji}
							style={emojiStyle(slot, emojis.length)}
						/>
					);
				})}
			</div>
			<div
				className={`pointer-events-none relative z-10 mx-auto max-w-6xl px-4 text-center select-none ${spacing}`}
			>
				{children}
			</div>
		</section>
	);
}
