import type { ReactNode } from "react";
import { Trophy } from "reicon-react";
import { useFormatPoints } from "../i18n/hooks";
import AnimatedNumber from "./AnimatedNumber";

interface ScoreProgressProps {
	score: number;
	totalPoints: number;
	pendingPoints: number;
	colorClassName: string;
	compact: boolean;
	submitted: boolean;
	children: ReactNode;
}

export default function ScoreProgress({
	score,
	totalPoints,
	pendingPoints,
	colorClassName,
	compact,
	submitted,
	children,
}: ScoreProgressProps) {
	const formatPoints = useFormatPoints();
	const progress =
		totalPoints > 0 ? Math.min(1, Math.max(0, score / totalPoints)) : 0;
	const potentialProgress =
		totalPoints > 0
			? Math.min(1, Math.max(progress, (score + pendingPoints) / totalPoints))
			: 0;
	const fill = (
		<>
			<div
				className="absolute inset-0 origin-left rounded-full bg-current transition-transform duration-200 ease-out motion-reduce:transition-none"
				style={{ transform: `scaleX(${progress})` }}
			/>
			<div
				className="absolute inset-0 opacity-60 transition-[clip-path] duration-200 ease-out motion-reduce:transition-none"
				style={{
					backgroundImage:
						"repeating-linear-gradient(135deg, currentColor 0 3px, transparent 3px 6px)",
					clipPath: `inset(0 ${(1 - potentialProgress) * 100}% 0 ${progress * 100}%)`,
				}}
			/>
		</>
	);
	const track = `h-2 overflow-hidden rounded-full bg-current/15 ${colorClassName}`;

	return (
		<div className="relative" data-score-summary>
			{children}
			<div
				className={`pointer-events-none absolute inset-x-4 bottom-4 transition-opacity duration-200 motion-reduce:transition-none ${track} ${compact ? "opacity-0" : "opacity-100"}`}
				aria-hidden="true"
			>
				{fill}
			</div>
			<div
				data-compact-score
				className={`pointer-events-none absolute inset-x-0 bottom-0 flex h-12 items-center gap-2 px-3 transition-opacity duration-200 motion-reduce:transition-none ${compact ? "opacity-100 starting:opacity-0" : "opacity-0"}`}
				aria-hidden="true"
			>
				<Trophy
					size={18}
					weight={submitted ? "Filled" : "Outline"}
					className="shrink-0"
				/>
				<div className={`relative min-w-0 flex-1 ${track}`}>{fill}</div>
				<span className="text-fg shrink-0 text-sm font-bold whitespace-nowrap tabular-nums">
					<AnimatedNumber
						value={formatPoints(score)}
						suffix={`/${formatPoints(totalPoints)}`}
					/>
				</span>
			</div>
		</div>
	);
}
