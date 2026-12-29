import { useParams } from "@tanstack/react-router";
import {
	memo,
	type ReactNode,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import {
	ArrowLeft,
	ArrowRightUp,
	Copyright,
	EyeSlash,
	FilePdf,
	FilePlus,
	Filter,
	Globe,
	Restart,
	Shuffle,
} from "reicon-react";
import AddExamModal, {
	type AddExamModalHandle,
} from "../components/AddExamModal";
import BadgeTooltip, { BadgeTooltipBubble } from "../components/BadgeTooltip";
import ContentPolicyIcon from "../components/ContentPolicyIcon";
import CopyrightReportModal, {
	type CopyrightReportModalHandle,
} from "../components/CopyrightReportModal";
import ExamSourceSelector from "../components/ExamSourceSelector";
import { examIcons } from "../components/exam-icons";
import HandwrittenHint from "../components/HandwrittenHint";
import Hero from "../components/Hero";
import HeroCount from "../components/HeroCount";
import { compactModalDialogClass, ModalHeader } from "../components/Modal";
import TopicCard from "../components/TopicCard";
import TopicPdfButton from "../components/TopicPdfButton";
import { clearTopicProgress, getTopicProgress } from "../data/store";
import type { SubjectMeta, Topic } from "../data/types";
import { useExamSelection } from "../hooks/useExamSelection";
import { useFormatPoints, useT } from "../i18n/hooks";
import { getExamType, hasAuthorizedExamContent } from "../lib/content-policy";
import {
	getSelectedSubjectBuildStats,
	type SubjectBuildStats,
	type TopicBuildStats,
} from "../lib/content-stats";
import {
	closeDialog,
	showDialog,
	useDialogClose,
	useDialogDismiss,
} from "../lib/dialog";
import type { ExamQuestionStats } from "../lib/exam-stats";
import { LangLink as Link } from "../lib/lang-link";
import {
	isRandomOrderEnabled,
	setRandomOrderEnabled,
	subscribeToRandomOrder,
} from "../lib/random-questions";
import { track } from "../lib/umami";
import { getSubject } from "../subjects";

const subscribeToHydration = () => () => {};

export default function SubjectHome({
	buildStats,
}: {
	buildStats: SubjectBuildStats;
}) {
	const { subjectId } = useParams({ strict: false });
	const t = useT();
	const examModalRef = useRef<AddExamModalHandle>(null);
	const copyrightModalRef = useRef<CopyrightReportModalHandle>(null);
	const [resetProgressMounted, setResetProgressMounted] = useState(false);
	const [resetProgressOpenRequest, setResetProgressOpenRequest] = useState(0);
	const [examSourcesMounted, setExamSourcesMounted] = useState(false);
	const [examSourcesOpenRequest, setExamSourcesOpenRequest] = useState(0);
	const subject = subjectId ? getSubject(subjectId) : undefined;
	const { selectionReady, selectedExamIds, setSelectedExamIds } =
		useExamSelection(subject);
	const questionsLoaded = !!subject;
	const [progressRevision, setProgressRevision] = useState(0);
	const storageReady = useSyncExternalStore(
		subscribeToHydration,
		() => true,
		() => false,
	);
	const examStats = useMemo(
		() => new Map(Object.entries(buildStats.examStats)),
		[buildStats.examStats],
	);
	const allExamSourcesSelected =
		selectedExamIds.length ===
		(subject?.exams.filter((exam) => !exam.deleteRights).length ?? 0);
	const selectedStats = useMemo(
		() =>
			allExamSourcesSelected
				? {
						questionCount: buildStats.questionCount,
						repeatedQuestionCount: buildStats.repeatedQuestionCount,
						topicStats: buildStats.topicStats,
					}
				: getSelectedSubjectBuildStats(buildStats, selectedExamIds),
		[allExamSourcesSelected, buildStats, selectedExamIds],
	);
	const progress = useMemo(() => {
		if (progressRevision < 0 || !subject || !questionsLoaded || !storageReady) {
			return {};
		}
		return getTopicProgress(
			subject.id,
			Object.entries(selectedStats.topicStats).map(([topic, stats]) => ({
				topic,
				points: stats.points,
			})),
		);
	}, [
		progressRevision,
		subject,
		questionsLoaded,
		storageReady,
		selectedStats.topicStats,
	]);
	if (!subject) {
		return <SubjectNotFound />;
	}

	const hasAuthorizedExams = hasAuthorizedExamContent(subject);
	const currentSubjectId = subject.id;
	const descriptionTemplate = hasAuthorizedExams
		? t.subjectHome.description
		: t.subjectHome.communityDescription;
	const description = descriptionTemplate
		.split(/(\{count\}|\{exams\})/)
		.map((part) => {
			if (part === "{count}") {
				return (
					<HeroCount
						key={`${currentSubjectId}:${part}:${selectionReady}`}
						ready={selectionReady}
						value={String(selectedStats.questionCount)}
						reserve={String(buildStats.questionCount)}
						onceKey={`subject-hero-count:${currentSubjectId}:questions`}
					/>
				);
			}
			if (part === "{exams}") {
				return (
					<HeroCount
						key={`${currentSubjectId}:${part}:${selectionReady}`}
						ready={selectionReady}
						value={String(selectedExamIds.length)}
						reserve={String(examStats.size)}
						animation="heroCount"
						onceKey={`subject-hero-count:${currentSubjectId}:sources`}
					/>
				);
			}
			return part;
		});

	function handleResetTopicProgress() {
		const clearedCount = clearTopicProgress(currentSubjectId);
		track("reset_topic_progress", {
			subjectId: currentSubjectId,
			clearedCount,
		});
		if (clearedCount > 0) {
			setProgressRevision((revision) => revision + 1);
		}
	}

	return (
		<div>
			{questionsLoaded && null}
			<SubjectHeader subject={subject} description={description} />
			<div className="mx-auto max-w-6xl px-4 pb-8">
				{examSourcesMounted && (
					<ExamSourceSelector
						subject={subject}
						selectedExamIds={selectedExamIds}
						onChange={setSelectedExamIds}
						openRequest={examSourcesOpenRequest}
						onCloseComplete={() => setExamSourcesMounted(false)}
						examStats={examStats}
					/>
				)}
				<TopicsSection
					subject={subject}
					topicStats={selectedStats.topicStats}
					progress={progress}
					allExamSourcesSelected={allExamSourcesSelected}
					onOpenExamSources={() => {
						setExamSourcesMounted(true);
						setExamSourcesOpenRequest((current) => current + 1);
					}}
					onResetProgress={() => {
						track("reset_topic_progress_modal_open", {
							subjectId: currentSubjectId,
						});
						setResetProgressMounted(true);
						setResetProgressOpenRequest((current) => current + 1);
					}}
				/>
				<ExamSimulationsSection
					subject={subject}
					hasAuthorizedExams={hasAuthorizedExams}
					selectedExamIds={selectedExamIds}
					examStats={examStats}
					onAddExam={() => examModalRef.current?.open()}
					onReportCopyright={() => copyrightModalRef.current?.open()}
				/>

				<AddExamModal
					ref={examModalRef}
					onClose={() => {}}
					subjectId={subject.id}
					subjectName={subject.name}
				/>
				<CopyrightReportModal
					ref={copyrightModalRef}
					onClose={() => {}}
					subjectId={subject.id}
					subjectName={subject.name}
				/>
				{resetProgressMounted && (
					<ResetTopicProgressDialog
						openRequest={resetProgressOpenRequest}
						onCloseComplete={() => setResetProgressMounted(false)}
						onConfirm={handleResetTopicProgress}
					/>
				)}

				<PdfLinksSection
					subject={subject}
					hasAuthorizedExams={hasAuthorizedExams}
				/>
				<OriginalContentLinksSection subject={subject} />
				<ContentNotes subject={subject} />
			</div>
		</div>
	);
}

function ResetTopicProgressDialog({
	openRequest,
	onCloseComplete,
	onConfirm,
}: {
	openRequest: number;
	onCloseComplete: () => void;
	onConfirm: () => void;
}) {
	const t = useT();
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		if (openRequest > 0) showDialog(dialogRef.current);
	}, [openRequest]);

	useDialogDismiss(dialogRef);
	useDialogClose(dialogRef, onCloseComplete);

	return (
		<dialog
			ref={dialogRef}
			closedby="any"
			className={`${compactModalDialogClass} p-6`}
			aria-labelledby="reset-topic-progress-title"
		>
			<ModalHeader
				titleId="reset-topic-progress-title"
				closeLabel={t.subjectHome.resetTopicProgressCancel}
				onClose={() => closeDialog(dialogRef.current)}
			>
				<Restart
					className="size-5 shrink-0"
					weight="Filled"
					aria-hidden="true"
				/>
				{t.subjectHome.resetTopicProgress}
			</ModalHeader>
			<p className="text-fg-secondary mb-6 text-sm">
				{t.subjectHome.resetTopicProgressConfirm}
			</p>
			<div className="flex gap-3">
				<button
					data-ruido="close"
					type="button"
					onClick={() => closeDialog(dialogRef.current)}
					className="border-border text-fg-secondary hover:bg-surface focus-visible:ring-accent flex-1 rounded-lg border px-4 py-2 text-sm transition-[background-color,border-color,color,scale] duration-150 ease-out focus-visible:ring-2 focus-visible:outline-none active:scale-[0.96]"
				>
					{t.subjectHome.resetTopicProgressCancel}
				</button>
				<button
					data-ruido="tap"
					data-ruido-emphasis="subtle"
					type="button"
					onClick={() => closeDialog(dialogRef.current, onConfirm)}
					className="bg-danger text-on-danger hover:bg-danger-hover focus-visible:ring-danger-fg flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-[background-color,color,scale] duration-150 ease-out focus-visible:ring-2 focus-visible:outline-none active:scale-[0.96]"
				>
					{t.subjectHome.resetTopicProgressAction}
				</button>
			</div>
		</dialog>
	);
}

function SubjectNotFound() {
	const t = useT();

	return (
		<div className="mx-auto max-w-6xl px-4 py-16 text-center">
			<h1 className="text-fg mb-4 text-2xl font-semibold">
				{t.subjectHome.notFound}
			</h1>
			<Link
				to="/"
				className="text-accent-fg hover:underline"
				onClick={() => {
					track("nav_click", { target: "home", reason: "subject_not_found" });
				}}
			>
				{t.subjectHome.returnHome}
			</Link>
		</div>
	);
}

function SubjectHeader({
	subject,
	description,
}: {
	subject: SubjectMeta;
	description: ReactNode;
}) {
	const t = useT();

	return (
		<Hero emojis={subject.topics.map((tp) => tp.icon)} compact>
			<nav
				aria-label={t.subjectHome.returnHome}
				className="absolute inset-x-4 top-2 flex items-center gap-1 text-left"
			>
				<Link
					to="/"
					sound="back"
					className="peer text-fg-secondary hover:text-fg focus-visible:ring-accent pointer-events-auto inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md bg-surface px-2 text-sm font-medium hover:underline focus-visible:ring-2 focus-visible:outline-none"
					onClick={() => track("nav_click", { target: "home" })}
				>
					<ArrowLeft aria-hidden="true" className="size-4" />
					{t.subjectHome.returnHome}
				</Link>
				<HandwrittenHint
					text={t.subjectHome.moreSubjectsHint}
					className="-rotate-4"
				/>
			</nav>
			<p className="text-fg-muted mb-3 flex items-center justify-center gap-2 font-mono text-xs tracking-widest uppercase">
				<ContentPolicyIcon subject={subject} className="size-4" svgOnly />
				<span>
					{subject.courseCode} &middot;{" "}
					<abbr className="no-underline sm:hidden" title={subject.degree}>
						{subject.degreeAbbreviation ?? subject.degree}
					</abbr>
					<span className="hidden sm:inline">{subject.degree}</span> &middot;{" "}
					{t.subjectCard.course.replace("{course}", String(subject.course))}
				</span>
			</p>
			<h1 className="type-display text-fg mx-auto mb-4 max-w-[22ch]">
				{subject.name}
			</h1>
			<p className="hero-subtitle text-fg-secondary mx-auto font-semibold text-balance">
				{description}
			</p>
		</Hero>
	);
}

function RandomOrderDialog({
	subjectId,
	randomOrderEnabled,
	openRequest,
	onCloseComplete,
}: {
	subjectId: string;
	randomOrderEnabled: boolean;
	openRequest: number;
	onCloseComplete: () => void;
}) {
	const t = useT();
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		if (openRequest > 0) showDialog(dialogRef.current);
	}, [openRequest]);

	useDialogDismiss(dialogRef);
	useDialogClose(dialogRef, onCloseComplete);

	return (
		<dialog
			ref={dialogRef}
			closedby="any"
			className={`${compactModalDialogClass} p-6`}
			aria-labelledby="random-questions-title"
			aria-describedby="random-questions-description"
		>
			<ModalHeader
				titleId="random-questions-title"
				closeLabel={t.subjectHome.resetTopicProgressCancel}
				onClose={() => closeDialog(dialogRef.current)}
			>
				<Shuffle
					className="size-5 shrink-0"
					weight={randomOrderEnabled ? "Filled" : "Outline"}
					aria-hidden="true"
				/>
				{t.subjectHome.randomQuestions}
			</ModalHeader>
			<p
				id="random-questions-description"
				className="text-fg-secondary mb-6 text-sm"
			>
				{t.subjectHome.randomQuestionsDescription}
			</p>
			<div className="flex gap-3">
				<button
					data-ruido="close"
					type="button"
					onClick={() => closeDialog(dialogRef.current)}
					className="border-border text-fg-secondary hover:bg-surface focus-visible:ring-accent flex-1 rounded-lg border px-4 py-2 text-sm focus-visible:ring-2 focus-visible:outline-none"
				>
					{t.subjectHome.resetTopicProgressCancel}
				</button>
				<button
					data-ruido="close"
					type="button"
					onClick={() => {
						setRandomOrderEnabled(subjectId, !randomOrderEnabled);
						closeDialog(dialogRef.current);
					}}
					className="bg-accent text-on-accent focus-visible:ring-accent flex-1 rounded-lg px-4 py-2 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
				>
					{randomOrderEnabled
						? t.subjectHome.randomQuestionsDisable
						: t.subjectHome.randomQuestionsEnable}
				</button>
			</div>
		</dialog>
	);
}

function TopicsSection({
	subject,
	topicStats,
	progress,
	allExamSourcesSelected,
	onOpenExamSources,
	onResetProgress,
}: {
	subject: SubjectMeta;
	topicStats: Record<string, TopicBuildStats>;
	progress: ReturnType<typeof getTopicProgress>;
	allExamSourcesSelected: boolean;
	onOpenExamSources: () => void;
	onResetProgress: () => void;
}) {
	const t = useT();
	const [randomOrderMounted, setRandomOrderMounted] = useState(false);
	const [randomOrderOpenRequest, setRandomOrderOpenRequest] = useState(0);
	const randomOrderEnabled = useSyncExternalStore(
		useCallback(
			(onChange: () => void) => subscribeToRandomOrder(subject.id, onChange),
			[subject.id],
		),
		() => isRandomOrderEnabled(subject.id),
		() => false,
	);

	const filterLabel = hasAuthorizedExamContent(subject)
		? t.subjectHome.filterByExam
		: t.subjectHome.filterByCompilation;
	const topicKeysWithQuestions = new Set<string>();
	for (const [topicKey, stats] of Object.entries(topicStats)) {
		if (stats.questionCount > 0) {
			topicKeysWithQuestions.add(topicKey);
		}
	}
	const topicIndices = new Map(
		subject.topics.map((topic, index) => [topic.key, index]),
	);
	const topicsWithQuestions =
		subject.id === "espain"
			? subject.topics
			: subject.topics.filter((topic) => topicKeysWithQuestions.has(topic.key));
	const renderTopicCard = (topic: Topic) => {
		const stats = topicStats[topic.key] ?? { questionCount: 0, points: 0 };

		return (
			<TopicCard
				key={topic.key}
				subjectId={subject.id}
				topic={topic}
				topicIndex={topicIndices.get(topic.key) ?? 0}
				questionCount={stats.questionCount}
				pointsCount={stats.points}
				progress={progress[topic.key]}
			/>
		);
	};

	return (
		<>
			<div className="mb-4 flex flex-wrap items-center justify-between gap-2">
				<h2 className="type-section text-fg">
					{t.subjectHome.practiceByTopic}
				</h2>
				<div className="flex items-center gap-1">
					<button
						data-ruido="open"
						type="button"
						onClick={onOpenExamSources}
						className="text-fg-muted hover:text-accent-fg focus-visible:ring-accent inline-flex items-center gap-1.5 rounded p-1 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
					>
						<Filter
							className="size-4"
							weight={allExamSourcesSelected ? "Outline" : "Filled"}
							aria-hidden="true"
						/>
						<span className="md:hidden">{t.subjectHome.filterShort}</span>
						<span className="hidden md:inline">{filterLabel}</span>
					</button>
					<TopicPdfButton
						showDesktopLabel
						subjectId={subject.id}
						topics={subject.topics}
						wuolahUrl={subject.wuolahUrl}
					/>
					<button
						data-ruido="open"
						type="button"
						onClick={() => {
							setRandomOrderMounted(true);
							setRandomOrderOpenRequest((current) => current + 1);
						}}
						className="text-fg-muted hover:text-accent-fg focus-visible:ring-accent rounded p-1 transition-colors focus-visible:ring-2 focus-visible:outline-none"
						aria-label={t.subjectHome.randomQuestions}
						aria-pressed={randomOrderEnabled}
						aria-haspopup="dialog"
						title={t.subjectHome.randomQuestions}
					>
						<Shuffle
							className="size-4 shrink-0"
							weight={randomOrderEnabled ? "Filled" : "Outline"}
							aria-hidden="true"
						/>
					</button>
					<button
						data-ruido="warning"
						type="button"
						onClick={onResetProgress}
						className="text-fg-muted hover:text-incorrect-fg focus-visible:ring-accent rounded p-1 transition-colors focus-visible:ring-2 focus-visible:outline-none"
						aria-label={t.subjectHome.resetTopicProgress}
						title={t.subjectHome.resetTopicProgress}
					>
						<Restart className="size-4" weight="Filled" aria-hidden="true" />
					</button>
				</div>
			</div>
			{randomOrderMounted && (
				<RandomOrderDialog
					subjectId={subject.id}
					randomOrderEnabled={randomOrderEnabled}
					openRequest={randomOrderOpenRequest}
					onCloseComplete={() => setRandomOrderMounted(false)}
				/>
			)}
			{subject.megatopics ? (
				<>
					{subject.megatopics.map((megatopic) => {
						const megatopicKeys = new Set(megatopic.topics);
						const megatopicTopics = subject.topics.filter(
							(topic) =>
								megatopicKeys.has(topic.key) &&
								topicKeysWithQuestions.has(topic.key),
						);
						if (megatopicTopics.length === 0) return null;
						return (
							<div key={megatopic.key} className="mb-8">
								<h2 className="text-fg-secondary mt-2 mb-3 text-lg leading-normal font-semibold">
									{megatopic.label}
								</h2>
								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
									{megatopicTopics.map(renderTopicCard)}
								</div>
							</div>
						);
					})}
					<UngroupedTopics
						subject={subject}
						topics={topicsWithQuestions}
						renderTopicCard={renderTopicCard}
					/>
				</>
			) : (
				<div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{topicsWithQuestions.map(renderTopicCard)}
				</div>
			)}
		</>
	);
}

function UngroupedTopics({
	subject,
	topics,
	renderTopicCard,
}: {
	subject: SubjectMeta;
	topics: Topic[];
	renderTopicCard: (topic: Topic) => ReactNode;
}) {
	const groupedKeys = new Set(subject.megatopics?.flatMap((mt) => mt.topics));
	const ungroupedTopics = topics.filter((topic) => !groupedKeys.has(topic.key));

	if (ungroupedTopics.length === 0) return null;

	return (
		<div className="mb-10">
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{ungroupedTopics.map(renderTopicCard)}
			</div>
		</div>
	);
}

function ExamSimulationsSection({
	subject,
	hasAuthorizedExams,
	selectedExamIds,
	examStats,
	onAddExam,
	onReportCopyright,
}: {
	subject: SubjectMeta;
	hasAuthorizedExams: boolean;
	selectedExamIds: readonly string[];
	examStats: ReadonlyMap<string, ExamQuestionStats>;
	onAddExam: () => void;
	onReportCopyright: () => void;
}) {
	const t = useT();
	const selectedExamIdSet = new Set(selectedExamIds);

	return (
		<>
			<h2 className="type-section text-fg mb-4">
				{hasAuthorizedExams
					? t.subjectHome.examSimulations
					: t.subjectHome.practiceSimulations}
			</h2>
			<div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{subject.exams.map((exam) =>
					exam.deleteRights ? (
						<RemovedExamCard key={exam.id} title={exam.title} />
					) : (
						<ExamCard
							key={exam.id}
							subject={subject}
							exam={exam}
							stats={examStats.get(exam.id)}
							isFilteredOut={!selectedExamIdSet.has(exam.id)}
						/>
					),
				)}
				<ExamActionButtons
					subjectId={subject.id}
					onAddExam={onAddExam}
					onReportCopyright={onReportCopyright}
				/>
			</div>
		</>
	);
}

function RemovedExamCard({ title }: { title: string }) {
	const t = useT();

	return (
		<div className="flex min-h-[122px] flex-col rounded-xl">
			<div className="border-danger-border bg-danger-light flex flex-1 flex-col rounded-t-xl border-x-2 border-t-2 border-dashed px-4 pt-4 pb-1">
				<div className="flex items-start justify-between gap-4">
					<Copyright className="text-danger-fg size-7" aria-hidden="true" />
				</div>
				<h3 className="type-card-title text-fg mt-3">{title}</h3>
			</div>
			<div className="border-danger-border bg-danger-light text-danger-fg flex shrink-0 flex-wrap items-center rounded-b-xl border-x-2 border-b-2 border-dashed px-4 py-1 text-sm">
				<span>{t.subjectHome.copyrightRemoved}</span>
			</div>
		</div>
	);
}

const ExamCard = memo(function ExamCard({
	subject,
	exam,
	stats,
	isFilteredOut,
}: {
	subject: SubjectMeta;
	exam: SubjectMeta["exams"][number];
	stats: ExamQuestionStats | undefined;
	isFilteredOut: boolean;
}) {
	const formatPoints = useFormatPoints();
	const t = useT();
	const ExamIcon = examIcons[getExamType(subject, exam)];
	const badgeLabels = [
		isFilteredOut ? t.subjectHome.excludedFromPractice : "",
		hasAuthorizedExamContent(subject) ? t.contentPolicy.officialExam : "",
	]
		.filter(Boolean)
		.join(" · ");

	return (
		<Link
			sound="card"
			to={`/${subject.id}/exam/${exam.id}`}
			rel="nofollow"
			className="interactive-card group/exam focus-visible:ring-accent flex min-h-[122px] flex-col rounded-xl hover:shadow-md focus-visible:ring-2 focus-visible:outline-none"
			onClick={() => {
				track("exam_card_click", {
					subjectId: subject.id,
					examId: exam.id,
				});
			}}
		>
			<div className="border-border bg-surface-alt flex flex-1 flex-col rounded-t-xl border-x-2 border-t-2 px-4 pt-4 pb-1">
				<div className="flex items-start justify-between gap-4">
					<div className="text-3xl leading-none" aria-hidden="true">
						<ExamIcon className="size-7" aria-hidden="true" />
					</div>
					<div className="group/badges relative flex items-center gap-1">
						{isFilteredOut && (
							<BadgeTooltip label={t.subjectHome.excludedFromPractice}>
								<span
									className="border-border bg-surface text-fg-muted inline-flex size-6 shrink-0 items-center justify-center rounded border"
									role="img"
									aria-label={t.subjectHome.excludedFromPractice}
								>
									<EyeSlash className="size-4" aria-hidden="true" />
								</span>
							</BadgeTooltip>
						)}
						<ContentPolicyIcon subject={subject} variant="verified" />
						{badgeLabels && (
							<BadgeTooltipBubble
								label={badgeLabels}
								className="pointer-events-none group-focus-visible/exam:visible group-hover/badges:hidden"
							/>
						)}
					</div>
				</div>
				<h3 className="type-card-title text-fg mt-3">{exam.title}</h3>
			</div>
			<div className="bg-card-footer border-card-footer-border text-fg flex shrink-0 flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-b-xl border-x-2 border-b-2 px-4 py-1 text-sm">
				<span>
					{stats
						? t.exam.questionSummary
								.replace("{questions}", String(stats.questionCount))
								.replace("{points}", formatPoints(stats.points))
						: "..."}
				</span>
				<span>
					{exam.durationMinutes} {t.exam.minutes}
				</span>
			</div>
		</Link>
	);
});

function ExamActionButtons({
	subjectId,
	onAddExam,
	onReportCopyright,
}: {
	subjectId: string;
	onAddExam: () => void;
	onReportCopyright: () => void;
}) {
	const t = useT();

	return (
		<div className="grid grid-cols-2 gap-4">
			<button
				data-ruido="tap"
				data-ruido-emphasis="subtle"
				type="button"
				onClick={() => {
					onAddExam();
					track("add_exam_modal_open", { subjectId });
				}}
				className="interactive-card border-border text-fg-muted hover:text-accent-fg hover:border-accent hover:bg-accent-light/30 block h-full min-h-[122px] min-w-0 w-full rounded-xl border-2 border-dashed p-4 hover:shadow-md"
			>
				<div className="flex h-full flex-col items-center justify-center gap-2">
					<FilePlus className="size-8" aria-hidden="true" />
					<span className="text-sm font-medium">{t.subjectHome.addExam}</span>
				</div>
			</button>
			<button
				data-ruido="tap"
				data-ruido-emphasis="subtle"
				type="button"
				onClick={() => {
					onReportCopyright();
					track("copyright_report_modal_open", { subjectId });
				}}
				className="interactive-card border-danger-border text-danger-fg bg-danger-light hover:text-fg hover:border-danger-fg hover:bg-danger-light block h-full min-h-[122px] min-w-0 w-full rounded-xl border-2 border-dashed p-4 hover:shadow-md"
			>
				<div className="flex h-full flex-col items-center justify-center gap-2">
					<Copyright className="text-danger-fg size-8" aria-hidden="true" />
					<span className="text-sm font-medium">
						{t.subjectHome.reportCopyright}
					</span>
				</div>
			</button>
		</div>
	);
}

function PdfLinksSection({
	subject,
	hasAuthorizedExams,
}: {
	subject: SubjectMeta;
	hasAuthorizedExams: boolean;
}) {
	const t = useT();
	const pdfExams = subject.exams.filter(
		(exam) => !exam.deleteRights && exam.hasPdf !== false,
	);

	if (pdfExams.length === 0) return null;

	return (
		<ResourceLinksShell
			title={
				hasAuthorizedExams
					? t.subjectHome.originalExams
					: t.subjectHome.sourceMaterials
			}
			description={
				hasAuthorizedExams
					? t.subjectHome.examDocsDescription
					: t.subjectHome.sourceMaterialsDescription
			}
		>
			{pdfExams.map((exam) => (
				<a
					data-ruido="tap"
					data-ruido-emphasis="subtle"
					key={exam.id}
					href={`/exams/${subject.id}/Exam-${exam.id}.pdf`}
					target="_blank"
					rel="noopener noreferrer"
					className="text-accent-fg bg-accent-light border-accent-border hover:bg-accent-light focus-visible:ring-accent inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition duration-150 focus-visible:ring-2 focus-visible:outline-none active:scale-95"
					onClick={() => {
						track("pdf_view", {
							file: `Exam-${exam.id}.pdf`,
							subjectId: subject.id,
							examId: exam.id,
						});
					}}
				>
					<FilePdf className="size-4" aria-hidden="true" /> {exam.title}{" "}
					{t.subjectHome.pdf}{" "}
					<ArrowRightUp weight="Filled" className="size-3.5" />
				</a>
			))}
		</ResourceLinksShell>
	);
}

function OriginalContentLinksSection({ subject }: { subject: SubjectMeta }) {
	const t = useT();
	const originalExams = subject.exams.filter(
		(exam) => !exam.deleteRights && exam.originalUrl != null,
	);

	if (originalExams.length === 0) return null;

	return (
		<ResourceLinksShell
			title={t.subjectHome.originalContent}
			description={t.subjectHome.originalContentDescription}
		>
			{originalExams.map((exam) => (
				<a
					data-ruido="tap"
					data-ruido-emphasis="subtle"
					key={exam.id}
					href={exam.originalUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="text-accent-fg bg-accent-light border-accent-border hover:bg-accent-light focus-visible:ring-accent inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition duration-150 focus-visible:ring-2 focus-visible:outline-none active:scale-95"
					onClick={() => {
						track("original_content_open", {
							subjectId: subject.id,
							examId: exam.id,
						});
					}}
				>
					<Globe className="size-4" aria-hidden="true" /> {exam.title}{" "}
					{t.subjectHome.original}{" "}
					<ArrowRightUp weight="Filled" className="size-3.5" />
				</a>
			))}
		</ResourceLinksShell>
	);
}

function ResourceLinksShell({
	title,
	description,
	children,
}: {
	title: string;
	description: string;
	children: ReactNode;
}) {
	return (
		<div className="bg-surface border-border mb-10 rounded-xl border p-6">
			<h3 className="text-fg mb-2 font-semibold">{title}</h3>
			<p className="text-fg-secondary mb-4 text-sm">{description}</p>
			<div className="flex flex-wrap gap-4">{children}</div>
		</div>
	);
}

function ContentNotes({ subject }: { subject: SubjectMeta }) {
	const t = useT();
	const specificLicense = subject.contentLicense;
	const hasAcknowledgments = Boolean(subject.acknowledgments);
	const hasSpecificLicense = Boolean(specificLicense);
	const contentWidthClass =
		hasAcknowledgments && hasSpecificLicense ? "max-w-prose" : "max-w-[70ch]";

	if (!hasAcknowledgments && !hasSpecificLicense) return null;

	return (
		<aside
			aria-labelledby="subject-legal-notes-title"
			className="border-border text-fg-muted mt-10 border-t pt-5 text-base leading-relaxed"
		>
			<h2 id="subject-legal-notes-title" className="sr-only">
				{t.subjectHome.legalInformation}
			</h2>
			<div
				className={
					hasAcknowledgments && hasSpecificLicense
						? "grid gap-5 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] sm:gap-8"
						: "block"
				}
			>
				{hasAcknowledgments ? (
					<div className={contentWidthClass}>
						<h3 className="text-fg-secondary mb-2 text-base leading-normal font-semibold">
							{t.subjectHome.acknowledgments}
						</h3>
						<p className="leading-relaxed">{subject.acknowledgments}</p>
					</div>
				) : null}
				{specificLicense ? (
					<div className={contentWidthClass}>
						<h3 className="text-fg-secondary mb-2 text-base leading-normal font-semibold">
							{t.subjectHome.contentLicense}
						</h3>
						<p>
							<a
								data-ruido="tap"
								data-ruido-emphasis="subtle"
								href={specificLicense.url}
								target="_blank"
								rel="noopener noreferrer"
								className="text-accent-fg focus-visible:ring-accent rounded underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
							>
								{specificLicense.name}
							</a>{" "}
							<code className="text-fg-muted text-xs">
								({specificLicense.spdxId})
							</code>
						</p>
						{specificLicense.notice ? (
							<p className="mt-2 leading-relaxed">{specificLicense.notice}</p>
						) : null}
					</div>
				) : null}
			</div>
		</aside>
	);
}
