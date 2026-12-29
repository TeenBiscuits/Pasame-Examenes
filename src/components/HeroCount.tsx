import { useEffect, useState } from "react";
import AnimatedNumberMorph from "./AnimatedNumberMorph";

export default function HeroCount({
	value,
	reserve = value,
	animation = "sequentialCount",
	ready = true,
}: {
	value: string;
	reserve?: string;
	animation?: "heroCount" | "sequentialCount";
	ready?: boolean;
}) {
	const [started, setStarted] = useState(false);

	useEffect(() => {
		if (!ready) return;
		const timer = window.setTimeout(() => setStarted(true), 180);
		return () => window.clearTimeout(timer);
	}, [ready]);

	return (
		<strong className="text-fg font-bold tabular-nums">
			<span className="sr-only">{value}</span>
			<span aria-hidden="true" className="inline-flex motion-reduce:hidden">
				<span
					className="text-right"
					style={{ minWidth: `${reserve.length}ch` }}
				>
					{ready ? (
						<AnimatedNumberMorph
							value={started ? value : "0"}
							animation={animation}
						/>
					) : (
						value
					)}
				</span>
			</span>
			<span aria-hidden="true" className="hidden motion-reduce:inline">
				{value}
			</span>
		</strong>
	);
}
