import { useEffect, useState } from "react";
import AnimatedNumberMorph from "./AnimatedNumberMorph";

const seenCounts = new Set<string>();

function wasCountSeen(key: string) {
	if (seenCounts.has(key)) return true;
	try {
		return localStorage.getItem(key) === "1";
	} catch {
		return false;
	}
}

function markCountSeen(key: string) {
	seenCounts.add(key);
	try {
		localStorage.setItem(key, "1");
	} catch {
		// Keep the in-memory record when storage is unavailable.
	}
}

export default function HeroCount({
	value,
	reserve = value,
	animation = "sequentialCount",
	onceKey,
}: {
	value: string;
	reserve?: string;
	animation?: "heroCount" | "sequentialCount";
	onceKey?: string;
}) {
	const [phase, setPhase] = useState(onceKey ? "static" : "waiting");
	const [initialValue] = useState(value);

	useEffect(() => {
		if (onceKey) {
			if (
				wasCountSeen(onceKey) ||
				matchMedia("(prefers-reduced-motion: reduce)").matches
			) {
				return;
			}
			setPhase("waiting");
		}

		const timer = window.setTimeout(() => {
			if (onceKey) {
				if (wasCountSeen(onceKey)) {
					setPhase("static");
					return;
				}
				markCountSeen(onceKey);
			}
			setPhase("started");
		}, 180);
		return () => window.clearTimeout(timer);
	}, [onceKey]);

	const animate = phase !== "static" && (!onceKey || value === initialValue);
	const count = phase === "waiting" ? "0" : value;

	return (
		<strong className="text-fg font-bold tabular-nums">
			<span className="sr-only">{value}</span>
			<span aria-hidden="true" className="inline-flex motion-reduce:hidden">
				<span
					className="text-right"
					style={{ minWidth: `${reserve.length}ch` }}
				>
					{animate ? (
						<AnimatedNumberMorph value={count} animation={animation} />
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
