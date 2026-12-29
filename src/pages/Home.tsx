import { play } from "@anaarsonist/ruido";
import { useRef, useSyncExternalStore } from "react";
import { Book, Trash5 } from "reicon-react";
import AddSubjectModal, {
	type AddSubjectModalHandle,
} from "../components/AddSubjectModal";
import FaqSection from "../components/FaqSection";
import HandwrittenHint from "../components/HandwrittenHint";
import Hero from "../components/Hero";
import HeroCount from "../components/HeroCount";
import { SearchIntroductionPill } from "../components/SearchIntroduction";
import StudyQuote from "../components/StudyQuote";
import SubjectCard from "../components/SubjectCard";
import { useT } from "../i18n/hooks";
import type { HomeSubjectBuildStats } from "../lib/content-stats";
import { LangLink } from "../lib/lang-link";
import {
	clearRecentSubjects,
	getRecentSubjects,
	getServerRecentSubjects,
	recordSubjectClick,
	subscribeToRecentSubjects,
} from "../lib/recent";
import { track } from "../lib/umami";
import { subjects } from "../subjects";
import { isIndexableSubject } from "../subjects/visibility";

const MAX_SLOTS = 3;
const publicSubjectCount = subjects.filter(({ id }) =>
	isIndexableSubject(id),
).length;

function HomeSubtitle() {
	const t = useT();
	const [beforeOpenSource, afterOpenSource] =
		t.home.subtitleOpenSource.split("{openSource}");

	return (
		<p className="hero-subtitle text-fg-secondary mx-auto min-h-[3lh] min-[430px]:min-h-[2lh]">
			<span className="font-semibold">
				{t.home.subtitleBeforeCount}{" "}
				<HeroCount value={String(publicSubjectCount)} />{" "}
				<span className="whitespace-nowrap">
					{t.home.subtitleAfterCount}{" "}
					<span className="relative inline-block h-[0.75em] w-[1.1em] align-[-0.1em]">
						<img
							src="/fic-mark.svg"
							alt="Facultade de Informática da Coruña"
							width={24}
							height={24}
							className="home-hero-mark home-hero-mark--fic absolute top-[30%] left-0 size-[1.1em] -translate-y-1/2"
						/>
					</span>
				</span>
			</span>
			<span className="relative block font-semibold">
				{beforeOpenSource}
				<span className="relative inline-block">
					<a
						href="https://github.com/TeenBiscuits/Pasame-Examenes"
						className="peer text-fg focus-visible:ring-accent pointer-events-auto rounded-sm font-bold whitespace-nowrap hover:underline focus-visible:ring-2 focus-visible:outline-none"
						onClick={() =>
							track("nav_click", { target: "github", location: "home_hero" })
						}
					>
						{t.home.openSource}
						<span
							aria-hidden="true"
							className="relative ms-1 inline-block h-[0.75em] w-[1.2em] align-[-0.1em]"
						>
							<span className="home-hero-mark home-hero-mark--github absolute top-1/2 left-0 size-[1.2em] -translate-y-1/2 bg-current [mask:url(/github-invertocat.svg)_center/contain_no-repeat]" />
						</span>
					</a>
					<HandwrittenHint
						text={t.home.starHint}
						className="absolute top-full left-[calc(100%-1.25em)] mt-2.5 gap-2 whitespace-nowrap"
						direction="up"
					/>
				</span>
				{afterOpenSource}
			</span>
		</p>
	);
}

function TrashIcon() {
	return <Trash5 className="size-4" weight="Filled" />;
}

function PlaceholderCard() {
	return (
		<div
			className="border-border flex h-full w-full items-center rounded-xl border-2 border-dashed p-5"
			aria-hidden="true"
		>
			<div className="invisible flex items-center gap-3">
				<span className="text-2xl">&nbsp;</span>
				<span className="text-base font-semibold">&nbsp;</span>
			</div>
		</div>
	);
}

function slotClassName(i: number, isPlaceholder: boolean): string | undefined {
	if (isPlaceholder) {
		if (i >= 2) return "hidden lg:block";
		return "hidden sm:block";
	}
	if (i >= 2) return "block sm:hidden lg:block";
	return undefined;
}

export default function Home({
	subjectStats,
}: {
	subjectStats: Record<string, HomeSubjectBuildStats>;
}) {
	const t = useT();
	const modalRef = useRef<AddSubjectModalHandle>(null);
	const recentIds = useSyncExternalStore(
		subscribeToRecentSubjects,
		getRecentSubjects,
		getServerRecentSubjects,
	);
	const recentSubjects = recentIds
		.map((id) => subjects.find((s) => s.id === id))
		.filter((s): s is NonNullable<typeof s> => s != null);

	function handleClearRecent() {
		play("warning");
		clearRecentSubjects();
		track("clear_recent_subjects", { count: recentSubjects.length });
	}

	const slots = Array.from({ length: MAX_SLOTS }, (_, i) => {
		const subject = recentSubjects[i];
		return subject
			? { type: "subject" as const, subject }
			: { type: "placeholder" as const };
	});

	return (
		<div className="relative">
			<Hero emojis={subjects.map((s) => s.icon)}>
				<div className="relative max-[430px]:top-[2.175rem] min-[430px]:max-sm:top-[1.375rem]">
					<SearchIntroductionPill />
					<h1 className="type-display text-fg mx-auto mb-4 max-w-[22ch] lg:text-[5rem]">
						{t.home.title}
					</h1>
					<HomeSubtitle />
				</div>
			</Hero>
			<div className="mx-auto max-w-6xl px-4 text-center">
				{recentSubjects.length > 0 && (
					<div className="mb-6 text-left">
						<div className="mb-3 flex items-center justify-between">
							<h2 className="text-fg-muted text-sm font-semibold tracking-wide uppercase">
								{t.home.recentlyVisited}
							</h2>
							<button
								type="button"
								onClick={handleClearRecent}
								className="text-fg-muted hover:text-incorrect-fg rounded p-1 transition-colors"
								aria-label={t.home.clearRecent}
								title={t.home.clearRecent}
							>
								<TrashIcon />
							</button>
						</div>
						<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
							{slots.map((slot, i) => (
								<div
									key={
										slot.type === "subject"
											? slot.subject.id
											: `placeholder-${i}`
									}
									className={slotClassName(i, slot.type === "placeholder")}
								>
									{slot.type === "subject" ? (
										<LangLink
											sound="card"
											to={`/${slot.subject.id}`}
											onClick={() => {
												recordSubjectClick(slot.subject.id);
												track("subject_card_click", {
													subjectId: slot.subject.id,
													location: "recent",
												});
											}}
											className="interactive-card border-border bg-surface-alt flex h-full w-full items-center gap-3 rounded-xl border-2 px-5 py-4 hover:shadow-md"
										>
											<span className="shrink-0 text-4xl" aria-hidden="true">
												{slot.subject.icon}
											</span>
											<span className="text-fg min-w-0 text-base font-semibold wrap-break-word">
												{slot.subject.name}
											</span>
										</LangLink>
									) : (
										<PlaceholderCard />
									)}
								</div>
							))}
						</div>
						<hr className="border-border mt-6" />
					</div>
				)}

				<div className="grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
					{subjects.map((subject) => (
						<div key={subject.id}>
							<SubjectCard subject={subject} stats={subjectStats[subject.id]} />
						</div>
					))}
					<div>
						<button
							data-ruido="open"
							type="button"
							onClick={() => {
								modalRef.current?.open();
								track("add_subject_modal_open");
							}}
							className="interactive-card border-border text-fg-muted hover:text-accent-fg hover:border-accent hover:bg-accent-light/30 block h-full min-h-[160px] w-full cursor-pointer rounded-xl border-2 border-dashed p-5 hover:shadow-md"
						>
							<div className="flex h-full flex-col items-center justify-center gap-2">
								<span className="text-4xl leading-none font-light">
									<Book className="size-8" aria-hidden="true" />
								</span>
								<span className="text-sm font-medium">{t.home.addSubject}</span>
							</div>
						</button>
					</div>
				</div>

				<FaqSection />

				<AddSubjectModal ref={modalRef} onClose={() => {}} />
			</div>
			<StudyQuote quote={t.home.quote} />
		</div>
	);
}
