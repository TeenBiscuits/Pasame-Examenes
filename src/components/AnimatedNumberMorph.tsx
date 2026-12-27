import { countup } from "torph/plugins/countup";
import { odometer } from "torph/plugins/odometer";
import { slot } from "torph/plugins/slot";
import { TextMorph } from "torph/react";

const animations = {
	checked: { plugins: [odometer()], duration: 160 },
	totals: { plugins: [odometer()], duration: 200 },
	odometer: { plugins: [odometer()], duration: 420 },
	countdown: { plugins: [slot({ direction: "down" })], duration: 220 },
	countup: { plugins: [countup({ time: 280, steps: 10 })], duration: 100 },
	stars: { plugins: [odometer()], duration: 1_200 },
};

export type AnimatedNumberAnimation = keyof typeof animations;

export default function AnimatedNumberMorph({
	value,
	animation = "odometer",
	duration,
}: {
	value: string;
	animation?: AnimatedNumberAnimation;
	duration?: number;
}) {
	return (
		<TextMorph
			as="span"
			{...animations[animation]}
			duration={duration ?? animations[animation].duration}
			respectReducedMotion
		>
			{value}
		</TextMorph>
	);
}
