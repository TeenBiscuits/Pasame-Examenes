import { lazy, Suspense, useState } from "react";
import type { AnimatedNumberAnimation } from "./AnimatedNumberMorph";

const AnimatedNumberMorph = lazy(() => import("./AnimatedNumberMorph"));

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
	animation?: AnimatedNumberAnimation;
	duration?: number;
}) {
	const [initialValue] = useState(value);
	const [hasChanged, setHasChanged] = useState(false);

	if (!hasChanged && value !== initialValue) {
		setHasChanged(true);
	}

	if (!hasChanged) {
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
					<span>{value}</span>
					{suffix}
				</span>
			</span>
		);
	}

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
				<Suspense fallback={<span>{value}</span>}>
					<AnimatedNumberMorph
						value={value}
						animation={animation}
						duration={duration}
					/>
				</Suspense>
				{suffix}
			</span>
		</span>
	);
}
