import { classic, type TorphPlugin } from "torph";
import { countup } from "torph/plugins/countup";
import { odometer } from "torph/plugins/odometer";
import { slot } from "torph/plugins/slot";
import { TextMorph } from "torph/react";

const sequentialCountDuration = 1_200;
const sequentialCountInterval = 30;

const sequentialCount: TorphPlugin = {
	...classic(),
	name: "sequential-count",
	tween(from, to) {
		const start = Number(from);
		const end = Number(to);
		const steps = Math.abs(end - start);
		if (
			!Number.isSafeInteger(start) ||
			!Number.isSafeInteger(end) ||
			steps === 0
		) {
			return [];
		}

		const direction = Math.sign(end - start);
		const frames: { value: string; at: number }[] = [];
		let previous = start;

		for (
			let at = sequentialCountInterval;
			at < sequentialCountDuration;
			at += sequentialCountInterval
		) {
			const progress = at / sequentialCountDuration;
			const current = start + direction * Math.floor(steps * progress ** 2);
			if (current !== previous) {
				frames.push({ value: String(current), at });
				previous = current;
			}
		}

		frames.push({ value: to, at: sequentialCountDuration });
		return frames;
	},
};

const animations = {
	checked: { plugins: [odometer()], duration: 160 },
	totals: { plugins: [odometer()], duration: 200 },
	odometer: { plugins: [odometer()], duration: 420 },
	countdown: { plugins: [slot({ direction: "down" })], duration: 220 },
	countup: { plugins: [countup({ time: 280, steps: 10 })], duration: 100 },
	heroCount: { plugins: [countup({ time: 1_450, steps: 10 })], duration: 220 },
	sequentialCount: { plugins: [sequentialCount], duration: 20 },
	stars: { plugins: [odometer()], duration: 1_200 },
};

export type AnimatedNumberAnimation = keyof typeof animations;

export default function AnimatedNumberMorph({
	value,
	animation = "odometer",
	duration,
	onAnimationComplete,
}: {
	value: string;
	animation?: AnimatedNumberAnimation;
	duration?: number;
	onAnimationComplete?: () => void;
}) {
	return (
		<TextMorph
			as="span"
			{...animations[animation]}
			duration={duration ?? animations[animation].duration}
			onAnimationComplete={onAnimationComplete}
			respectReducedMotion
		>
			{value}
		</TextMorph>
	);
}
