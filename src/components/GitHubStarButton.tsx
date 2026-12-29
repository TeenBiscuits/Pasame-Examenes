import { Star } from "reicon-react";
import { useT } from "../i18n/hooks";
import { track } from "../lib/umami";

const REPO = "TeenBiscuits/Pasame-Examenes";
const count = __GITHUB_STAR_COUNT__;
const roundedCount = count === null ? null : count - (count % 2);

function formatCount(n: number): string {
	if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
	return String(n);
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
			data-ruido="tap"
			data-ruido-emphasis="subtle"
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className={`border-border text-fg-secondary hover:bg-surface focus-visible:ring-accent inline-flex min-w-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 text-xs font-medium no-underline transition-colors focus-visible:ring-2 focus-visible:outline-none active:scale-[0.96] sm:px-3 ${inIntroduction ? "h-11" : "h-10"}`}
			onClick={() => track("github_star_click", { location })}
			aria-label={inIntroduction ? undefined : t.header.starOnGithub}
		>
			{inIntroduction && <span>{t.search.introductionStar}</span>}
			<StarIcon className="text-github-star" />
			{inIntroduction && count !== null && (
				<span className="tabular-nums">{formatCount(count)}</span>
			)}
			{!inIntroduction && (
				<span className="hidden whitespace-nowrap tabular-nums sm:inline">
					{roundedCount === null
						? t.header.starOnGithub
						: t.header.githubStarCount.replace("{count}", String(roundedCount))}
				</span>
			)}
		</a>
	);
}
