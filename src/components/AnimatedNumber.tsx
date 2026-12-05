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

export default function AnimatedNumber({
	value,
	reserve = value,
	suffix = "",
	animation = "odometer",
	duration,
}: {
	value: string;
	reserve?: string;
	suffix?: string;
	animation?: keyof typeof animations;
	duration?: number;
}) {
	return (
		<span className="relative inline-grid whitespace-nowrap tabular-nums align-baseline">
			<span className="invisible" aria-hidden="true">
				{reserve}
				{suffix}
			</span>
			<span className="sr-only">
				{value}
				{suffix}
			</span>
			<span aria-hidden="true" className="absolute inset-0 text-right">
				<TextMorph
					as="span"
					{...animations[animation]}
					duration={duration ?? animations[animation].duration}
					respectReducedMotion
				>
					{value}
				</TextMorph>
				{suffix}
			</span>
		</span>
	);
}
