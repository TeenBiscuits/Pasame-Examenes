import { memo, useEffect, useRef, useState } from "react";
import { markTopicProgressSeen } from "../data/store";
import type { Topic } from "../data/types";
import { useFormatPoints, useT } from "../i18n/hooks";
import { LangLink as Link } from "../lib/lang-link";
import { track } from "../lib/umami";
import AnimatedNumber from "./AnimatedNumber";

interface TopicCardProps {
	subjectId: string;
	topic: Topic;
	topicIndex: number;
	questionCount: number;
	pointsCount: number;
	progress?: { attempted: number; total: number; seen: number };
}

// Presentation order only: topic metadata should never choose a card color.
const topicCardVariants = [
	{
		lower: "bg-topic-blue-bg/60",
		lowerBorder: "border-topic-blue-border",
		track: "bg-topic-blue-border/20",
		progress: "text-topic-blue-border",
	},
	{
		lower: "bg-topic-indigo-bg/60",
		lowerBorder: "border-topic-indigo-border",
		track: "bg-topic-indigo-border/20",
		progress: "text-topic-indigo-border",
	},
	{
		lower: "bg-topic-green-bg/60",
		lowerBorder: "border-topic-green-border",
		track: "bg-topic-green-border/20",
		progress: "text-topic-green-border",
	},
	{
		lower: "bg-topic-purple-bg/60",
		lowerBorder: "border-topic-purple-border",
		track: "bg-topic-purple-border/20",
		progress: "text-topic-purple-border",
	},
	{
		lower: "bg-topic-pink-bg/60",
		lowerBorder: "border-topic-pink-border",
		track: "bg-topic-pink-border/20",
		progress: "text-topic-pink-border",
	},
	{
		lower: "bg-topic-amber-bg/60",
		lowerBorder: "border-topic-amber-border",
		track: "bg-topic-amber-border/20",
		progress: "text-topic-amber-border",
	},
	{
		lower: "bg-topic-red-bg/60",
		lowerBorder: "border-topic-red-border",
		track: "bg-topic-red-border/20",
		progress: "text-topic-red-border",
	},
	{
		lower: "bg-topic-cyan-bg/60",
		lowerBorder: "border-topic-cyan-border",
		track: "bg-topic-cyan-border/20",
		progress: "text-topic-cyan-border",
	},
	{
		lower: "bg-topic-orange-bg/60",
		lowerBorder: "border-topic-orange-border",
		track: "bg-topic-orange-border/20",
		progress: "text-topic-orange-border",
	},
] as const;

const TopicCard = memo(function TopicCard({
	subjectId,
	topic,
	topicIndex,
	questionCount,
	pointsCount,
	progress,
}: TopicCardProps) {
	const formatPoints = useFormatPoints();
	const t = useT();
	const variantIndex =
		((topicIndex % topicCardVariants.length) + topicCardVariants.length) %
		topicCardVariants.length;
	const variant = topicCardVariants[variantIndex];
	const trackRef = useRef<HTMLDivElement>(null);
	const [revealedScore, setRevealedScore] = useState<number>();
	const { attempted = 0, total = 0, seen = 0 } = progress ?? {};
	const pending = total > 0 && attempted > seen;
	const revealed = revealedScore === attempted;
	const progressValue = total > 0 ? Math.min(attempted / total, 1) : 0;
	const fill =
		pending && !revealed && total > 0
			? Math.min(seen / total, 1)
			: progressValue;

	useEffect(() => {
		const track = trackRef.current;
		if (!pending || revealed || !track) return;

		let frame = 0;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry?.isIntersecting) return;
			observer.disconnect();
			frame = requestAnimationFrame(() => {
				setRevealedScore(attempted);
				markTopicProgressSeen(subjectId, topic.key, attempted);
			});
		});
		observer.observe(track);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [attempted, pending, revealed, subjectId, topic.key]);

	return (
		<Link
			sound="card"
			to={`/${subjectId}/practice/${topic.key}`}
			rel="nofollow"
			className="interactive-card focus-visible:ring-accent flex h-full min-h-[142px] flex-col rounded-(--topic-card-radius) [--topic-card-radius:var(--radius-xl)] [--topic-card-border:2px] [--topic-card-padding:--spacing(2)] [--topic-card-inner-radius:max(0px,calc(var(--topic-card-radius)-var(--topic-card-border)-var(--topic-card-padding)))] hover:shadow-md focus-visible:ring-2 focus-visible:outline-none"
			onClick={() => {
				track("topic_card_click", { subjectId, topic: topic.key });
			}}
		>
			<div className="border-border bg-surface-alt flex flex-1 flex-col rounded-t-(--topic-card-radius) border-x-(length:--topic-card-border) border-t-(length:--topic-card-border) p-(--topic-card-padding)">
				<div className="flex items-start justify-between gap-4">
					<span className="text-3xl leading-none" aria-hidden="true">
						{topic.icon}
					</span>
					<span className="bg-code text-fg-secondary inline-flex shrink-0 items-center rounded-(--topic-card-inner-radius) px-2 py-1 text-xs font-semibold whitespace-nowrap tabular-nums">
						{questionCount}{" "}
						{questionCount === 1
							? t.subjectCard.question
							: t.subjectCard.questions}
					</span>
				</div>
				<h3
					className="type-card-title text-fg mt-2 min-w-0"
					title={topic.label}
				>
					{topic.label}
				</h3>
			</div>
			<div
				className={`${variant.lower} ${variant.lowerBorder} text-fg-muted shrink-0 rounded-b-(--topic-card-radius) border-x-(length:--topic-card-border) border-b-(length:--topic-card-border) p-(--topic-card-padding) text-sm`}
			>
				<div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
					<span>
						{formatPoints(pointsCount)} {t.subjectCard.points}
					</span>
					<span className="tabular-nums">
						{progress ? (
							<AnimatedNumber
								value={String(Math.round(fill * 100))}
								reserve="100"
								suffix="%"
								duration={600}
							/>
						) : (
							<span className="invisible" aria-hidden="true">
								100%
							</span>
						)}
					</span>
				</div>
				<div
					ref={trackRef}
					className={`${variant.track} ${variant.progress} relative mt-2 h-1.5 overflow-hidden rounded-full`}
					role="progressbar"
					aria-label={topic.label}
					aria-valuenow={Math.round(progressValue * 100)}
				>
					<div
						className="absolute inset-y-0 left-0 rounded-full bg-current transition-[width] duration-[600ms] ease-out motion-reduce:transition-none"
						style={{ width: `${fill * 100}%` }}
					/>
				</div>
			</div>
		</Link>
	);
});

export default TopicCard;
