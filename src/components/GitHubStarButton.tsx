import { useEffect, useState } from "react";
import { Star } from "reicon-react";
import { useT } from "../i18n/hooks";
import { track } from "../lib/umami";

import AnimatedNumber from "./AnimatedNumber";

const REPO = "TeenBiscuits/Pasame-Examenes";
const count = __GITHUB_STAR_COUNT__;

function formatCount(n: number): string {
	if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
	return String(n);
}

function AnimatedStarCount({ count }: { count: number }) {
	const [started, setStarted] = useState(false);
	useEffect(() => {
		const frame = requestAnimationFrame(() => setStarted(true));
		return () => cancelAnimationFrame(frame);
	}, []);

	return (
		<AnimatedNumber
			value={formatCount(started ? count : 0)}
			reserve={formatCount(count)}
			animation="stars"
		/>
	);
}

function StarIcon({ className }: { className?: string }) {
	return (
		<Star
			size={16}
			weight="Filled"
			aria-hidden="true"
			className={className}
			color=""
		/>
	);
}

export default function GitHubStarButton({
	location = "header",
}: {
	location?: "header" | "search-introduction";
}) {
	const t = useT();
	const inIntroduction = location === "search-introduction";

	const href = `https://github.com/${REPO}`;

	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			data-cuelume-hover="sparkle"
			data-cuelume-navigate
			className={`border-border text-fg-secondary hover:bg-surface focus-visible:ring-accent inline-flex min-w-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 text-xs font-medium no-underline transition-colors focus-visible:ring-2 focus-visible:outline-none active:scale-[0.96] sm:px-3 ${inIntroduction ? "h-11" : "h-10"}`}
			onClick={() => track("github_star_click", { location })}
			aria-label={inIntroduction ? undefined : t.header.starOnGithub}
		>
			{inIntroduction && <span>{t.search.introductionStar}</span>}
			<StarIcon className="text-github-star" />
			{!inIntroduction && (
				<span className="hidden sm:inline">{t.header.star}</span>
			)}
			{count !== null && (
				<span className={inIntroduction ? undefined : "hidden sm:inline"}>
					<AnimatedStarCount count={count} />
				</span>
			)}
		</a>
	);
}
