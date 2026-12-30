import { play } from "@anaarsonist/ruido";
import { getRouteApi, useParams } from "@tanstack/react-router";
import { MorphIcon } from "morphicons/react";
import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useMemo,
	useReducer,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import {
	AngleLeftSquare,
	AngleRightSquare,
	Exit,
	Shuffle,
	Trash5,
	Trophy,
} from "reicon-react";
import { TextMorph } from "torph/react";
import AnimatedNumber from "../components/AnimatedNumber";
import CommandShortcut from "../components/CommandShortcut";
import Disclaimer from "../components/Disclaimer";
import { compactModalDialogClass, ModalHeader } from "../components/Modal";
import { PracticeTopicLoading } from "../components/PracticeTopicLoading";
import QuestionCard from "../components/QuestionCard";
import QuestionNavChips from "../components/QuestionNavChips";
import ScoreProgress from "../components/ScoreProgress";
import SimulatorLayout from "../components/SimulatorLayout";
import type { Question, Topic } from "../data/types";
import { useCompactScore } from "../hooks/useCompactScore";
import {
	filterQuestionsByExamSelection,
	useExamSelection,
} from "../hooks/useExamSelection";
import { usePracticeSession } from "../hooks/usePracticeSession";
import { usePracticeTopicNavigation } from "../hooks/usePracticeTopicNavigation";
import { useTopicQuestions } from "../hooks/useTopicQuestions";
import { useFormatPoints, useT } from "../i18n/hooks";
import { closeDialog, showDialog, useDialogDismiss } from "../lib/dialog";
import {
	computeQuestionResults,
	getPendingSelfGradePoints,
	getQuestionScore,
	isAutomaticallyCorrect,
	isFullySelfGraded,
	isSelfGradedQuestion,
	type QuestionResult,
} from "../lib/grading";
import {
	useCommandHandlers,
	useKeyboardCommands,
} from "../lib/keyboard-commands";
import { LangLink as Link } from "../lib/lang-link";
import { roundPoints } from "../lib/points";
import { readPracticeDraft } from "../lib/practice-draft";
import { practiceResultIcons } from "../lib/practice-result-icons";
import {
	isRandomOrderEnabled,
	setRandomOrderEnabled,
	shuffleTopicQuestions,
	subscribeToRandomOrder,
} from "../lib/random-questions";
import { playQuestionNavigation } from "../lib/sound";
import { track } from "../lib/umami";
import { getSubject } from "../subjects";

const subscribeToHydration = () => () => {};

const practiceRouteApi = getRouteApi("/$lang/$subjectId_/practice_/$topic");

interface PracticePlayerProps {
	randomOrderEnabled: boolean;
	subject: NonNullable<ReturnType<typeof getSubject>>;
	topic: string;
	questions: Question[];
	megatopicLabel: string | undefined;
	topicInfo: Topic | undefined;
	currentIndex: number;
	setCurrentIndex: (i: number) => void;
	answers: Record<string, string>;
	selfGrades: Record<string, "correct" | "incorrect">;
	submitted: boolean;
	checkedQuestions: Record<string, boolean>;
	totalPoints: number;
	direction: "next" | "prev" | undefined;
	setDirection: (d: "next" | "prev" | undefined) => void;
	scrollToHeaderRef: React.MutableRefObject<() => void>;
	showLeftFade: boolean;
	showRightFade: boolean;
	navRef: React.RefObject<HTMLDivElement | null>;
	scrollToNav: (index: number) => void;
	onAnswer: (questionId: string, answer: string) => void;
	onSelfGrade: (questionId: string, grade: "correct" | "incorrect") => void;
	onSubmit: () => void;
	onCheckQuestion: (questionId: string) => void;
	onClearAnswer: (questionId: string) => void;
}

type PracticeSubject = PracticePlayerProps["subject"];

type HoveredPracticeControl = "prev" | "next" | "clear" | null;

type PracticeHoverAction =
	| { type: "enter"; control: Exclude<HoveredPracticeControl, null> }
	| { type: "leave"; control: Exclude<HoveredPracticeControl, null> };

function practiceHoverReducer(
	state: HoveredPracticeControl,
	action: PracticeHoverAction,
): HoveredPracticeControl {
	if (action.type === "enter") return action.control;
	return state === action.control ? null : state;
}

interface PracticePlayerHeaderProps {
	randomOrderEnabled: boolean;
	subject: PracticeSubject;
	topic: string;
	topicInfo: PracticePlayerProps["topicInfo"];
	headerAnchorRef: React.RefObject<HTMLDivElement | null>;
	scrollToQuestionNav: () => void;
	questions: Question[];
	answers: Record<string, string>;
	checkedQuestions: Record<string, boolean>;
	currentIndex: number;
	setCurrentIndex: (i: number) => void;
	totalPoints: number;
	questionResults: ReturnType<typeof computeQuestionResults>;
	setDirection: (d: "next" | "prev" | undefined) => void;
	showLeftFade: boolean;
	showRightFade: boolean;
	navRef: React.RefObject<HTMLDivElement | null>;
	scrollToNav: (index: number) => void;
	scoreSummary: React.ReactNode;
	submitted: boolean;
	requestSubmit: () => void;
}

function PracticePlayerHeader({
	randomOrderEnabled,
	subject,
	topic,
	topicInfo,
	headerAnchorRef,
	scrollToQuestionNav,
	questions,
	answers,
	checkedQuestions,
	currentIndex,
	setCurrentIndex,
	totalPoints,
	questionResults,
	setDirection,
	showLeftFade,
	showRightFade,
	navRef,
	scrollToNav,
	scoreSummary,
	submitted,
	requestSubmit,
}: PracticePlayerHeaderProps) {
	const formatPoints = useFormatPoints();
	const t = useT();

	return (
		<>
			<div>
				<Link
					sound="back"
					to={`/${subject.id}`}
					activeOptions={{ exact: true }}
					data-tour="practice-back"
					className="text-accent-fg focus-visible:ring-accent inline-flex items-center gap-1.5 rounded-md text-sm hover:underline focus-visible:ring-2 focus-visible:outline-none"
					onClick={() =>
						track("nav_click", { target: "subject_home", from: "practice" })
					}
				>
					<Exit size={16} aria-hidden="true" className="shrink-0" />
					{t.practice.backToTopics}
				</Link>
			</div>
			<div
				ref={headerAnchorRef}
				className="h-0 scroll-mt-[env(safe-area-inset-top)] sm:scroll-mt-14"
				aria-hidden="true"
			/>
			<div className="sticky-player-header bg-surface border-border sticky z-40 -mx-4 mb-4 border-b px-4 pt-2 pb-3 sm:mb-6">
				<h1 className="type-section text-fg min-w-0">
					{topicInfo?.icon} {topicInfo?.label || topic}
				</h1>
				<div className="mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
					<p className="text-fg-muted text-sm">
						{questions.length} {t.subjectCard.questions} &middot;{" "}
						{formatPoints(totalPoints)} {t.practice.pointsTotal}
					</p>
					<div className="ml-auto flex flex-wrap items-center gap-1">
						<button
							data-ruido="toggle"
							data-ruido-emphasis="subtle"
							type="button"
							aria-pressed={randomOrderEnabled}
							onClick={() =>
								setRandomOrderEnabled(subject.id, !randomOrderEnabled)
							}
							className={`inline-flex items-center gap-1.5 rounded px-1 py-1 text-sm hover:text-accent-fg focus-visible:ring-accent focus-visible:ring-2 focus-visible:outline-none ${randomOrderEnabled ? "text-accent-fg" : "text-fg-muted"}`}
						>
							<Shuffle
								className="size-4 shrink-0"
								weight={randomOrderEnabled ? "Filled" : "Outline"}
								aria-hidden="true"
							/>
							<span className="sm:hidden">
								{randomOrderEnabled
									? t.practice.questionsShuffledShort
									: t.practice.shuffleQuestionsShort}
							</span>
							<span className="hidden sm:inline">
								{randomOrderEnabled
									? t.practice.questionsShuffled
									: t.practice.shuffleQuestions}
							</span>
						</button>
					</div>
				</div>
				{scoreSummary && <div className="mt-3">{scoreSummary}</div>}
				<QuestionNavChips
					submit={{
						label: t.practice.submitShort,
						disabled: submitted,
						onClick: requestSubmit,
					}}
					questions={questions}
					answers={answers}
					currentIndex={currentIndex}
					navRef={navRef}
					showLeftFade={showLeftFade}
					showRightFade={showRightFade}
					checkedQuestions={checkedQuestions}
					questionResults={questionResults}
					dataTour="practice-nav"
					eventName="practice_navigate"
					eventData={{ subjectId: subject.id, topic: topic || "" }}
					className={scoreSummary ? "mt-2 mb-0" : "mt-4 mb-0"}
					onSelectIndex={(i, dir) => {
						setDirection(dir);
						setCurrentIndex(i);
						scrollToQuestionNav();
						scrollToNav(i);
					}}
				/>
			</div>
		</>
	);
}

interface PracticeScoreSummaryProps {
	submitted: boolean;
	allTextGraded: boolean;
	pendingTextCount: number;
	pendingTextPoints: number;
	checkedCount: number;
	questionsLength: number;
	gradedScore: number;
	totalPoints: number;
	compact: boolean;
}

interface PracticeScoreSummaryPanelProps {
	completed: boolean;
	submitted: boolean;
	compact: boolean;
	gradedScore: number;
	totalPoints: number;
	statusLabel: React.ReactNode;
	pointsLabel: string;
	scoreLabel: string;
	runningScoreLabel: string;
}

function PracticeScoreSummaryPanel({
	completed,
	submitted,
	compact,
	gradedScore,
	totalPoints,
	statusLabel,
	pointsLabel,
	scoreLabel,
	runningScoreLabel,
}: PracticeScoreSummaryPanelProps) {
	const formatPoints = useFormatPoints();
	return (
		<div
			className={`relative rounded-lg border-2 transition-colors duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none min-h-24 p-3 pb-7 sm:p-4 sm:pb-8 ${completed ? "border-correct-border bg-correct-bg" : "border-pending-border bg-pending-bg"}`}
		>
			<div
				className={`text-fg flex flex-wrap items-center gap-2 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${compact ? "pointer-events-none -translate-y-1 opacity-0" : "translate-y-0 opacity-100"}`}
			>
				<Trophy
					size={18}
					weight={submitted ? "Filled" : "Outline"}
					aria-hidden="true"
					className="shrink-0"
				/>
				<p className="font-semibold">
					{submitted ? scoreLabel : runningScoreLabel}
				</p>
				<p className="ml-auto text-lg font-bold whitespace-nowrap tabular-nums">
					<AnimatedNumber
						value={formatPoints(gradedScore)}
						reserve={formatPoints(Math.ceil(totalPoints) + 0.88)}
					/>
					<span className="text-fg-muted mx-1 text-sm font-medium">/</span>
					{formatPoints(totalPoints)}
					<span className="text-fg-muted ml-1 text-sm font-medium">
						{pointsLabel}
					</span>
				</p>
			</div>
			<p
				className={`mt-1 text-sm transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${compact ? "pointer-events-none translate-y-1 opacity-0" : "translate-y-0 opacity-100"} ${completed ? "text-correct-fg" : "text-pending-fg"}`}
			>
				{statusLabel}
			</p>
		</div>
	);
}

function PracticeScoreSummary({
	submitted,
	allTextGraded,
	pendingTextCount,
	pendingTextPoints,
	checkedCount,
	questionsLength,
	gradedScore,
	totalPoints,
	compact,
}: PracticeScoreSummaryProps) {
	const t = useT();
	const completed = submitted && allTextGraded;
	const statusLabel = submitted ? (
		pendingTextCount > 0 ? (
			t.practice.selfGradeHint
		) : (
			t.practice.allSelfGraded
		)
	) : (
		<>
			<AnimatedNumber
				value={String(checkedCount)}
				reserve={String(questionsLength)}
				animation="checked"
			/>
			{` ${t.exam.outOf} ${questionsLength} ${t.practice.checked}`}
		</>
	);

	return (
		<ScoreProgress
			score={gradedScore}
			totalPoints={totalPoints}
			pendingPoints={pendingTextPoints}
			colorClassName={completed ? "text-correct-fg" : "text-pending-fg"}
			compact={compact}
			submitted={submitted}
		>
			<PracticeScoreSummaryPanel
				completed={completed}
				submitted={submitted}
				compact={compact}
				gradedScore={gradedScore}
				totalPoints={totalPoints}
				statusLabel={statusLabel}
				pointsLabel={t.practice.points}
				scoreLabel={t.practice.score}
				runningScoreLabel={t.practice.runningScore}
			/>
		</ScoreProgress>
	);
}

interface PracticeControlsProps {
	subject: PracticeSubject;
	topic: string;
	questions: Question[];
	currentQuestion: Question;
	currentIndex: number;
	setCurrentIndex: (i: number) => void;
	answers: Record<string, string>;
	checkedQuestions: Record<string, boolean>;
	submitted: boolean;
	setDirection: (d: "next" | "prev" | undefined) => void;
	scrollToNav: (index: number) => void;
	scrollToQuestionNav: () => void;
	scrollToHeader: () => void;
	onSubmit: () => void;
	submitDialogRef: React.RefObject<HTMLDialogElement | null>;
	requestSubmit: () => void;
	onCheckQuestion: (questionId: string) => void;
	onClearAnswer: (questionId: string) => void;
}

function dispatchPracticeHover(
	event: React.PointerEvent<HTMLButtonElement>,
	dispatchHover: (action: PracticeHoverAction) => void,
	action: PracticeHoverAction,
) {
	if (event.pointerType === "mouse") dispatchHover(action);
}

function usePracticeControlsState({
	subject,
	topic,
	questions,
	currentQuestion,
	currentIndex,
	setCurrentIndex,
	answers,
	checkedQuestions,
	submitted,
	setDirection,
	scrollToNav,
	scrollToQuestionNav,
	scrollToHeader,
	onSubmit,
	submitDialogRef,
	requestSubmit,
	onCheckQuestion,
	onClearAnswer,
}: PracticeControlsProps) {
	const t = useT();
	useDialogDismiss(submitDialogRef);
	const [hoveredControl, dispatchHover] = useReducer(
		practiceHoverReducer,
		null,
	);

	const navigateQuestion = (
		dir: "prev" | "next",
		source: "arrow" | "keyboard" = "arrow",
	) => {
		const nextIndex =
			dir === "prev"
				? Math.max(0, currentIndex - 1)
				: Math.min(questions.length - 1, currentIndex + 1);
		if (nextIndex === currentIndex) return;
		playQuestionNavigation(dir);
		setDirection(dir);
		track("practice_navigate", {
			subjectId: subject.id,
			topic: topic || "",
			direction: dir,
			fromIndex: currentIndex,
			toIndex: nextIndex,
			source,
		});
		setCurrentIndex(nextIndex);
		scrollToNav(nextIndex);
		scrollToQuestionNav();
	};

	const navigateToBoundary = (boundary: "first" | "last") => {
		const nextIndex = boundary === "first" ? 0 : questions.length - 1;
		if (nextIndex === currentIndex) return;
		const direction = nextIndex > currentIndex ? "next" : "prev";
		playQuestionNavigation(direction);
		setDirection(direction);
		track("practice_navigate", {
			subjectId: subject.id,
			topic: topic || "",
			direction,
			fromIndex: currentIndex,
			toIndex: nextIndex,
			source: "keyboard",
		});
		setCurrentIndex(nextIndex);
		scrollToNav(nextIndex);
		scrollToQuestionNav();
	};

	const canCheckQuestion =
		!!(
			answers[currentQuestion.id] ||
			currentQuestion.type === "text" ||
			currentQuestion.type === "multiple-text"
		) &&
		!submitted &&
		!checkedQuestions[currentQuestion.id];
	const canClearAnswer =
		Boolean(answers[currentQuestion.id]?.trim()) &&
		!submitted &&
		!checkedQuestions[currentQuestion.id];

	const clearCurrentAnswer = () => {
		play("close", { emphasis: "subtle" });
		track("practice_clear_answer", {
			questionId: currentQuestion.id,
			subjectId: subject.id,
			topic: topic || "",
		});
		onClearAnswer(currentQuestion.id);
	};
	const checkCurrentQuestion = () => onCheckQuestion(currentQuestion.id);
	const confirmSubmit = () => {
		closeDialog(submitDialogRef.current, () => {
			onSubmit();
			scrollToHeader();
		});
	};

	useCommandHandlers("practice-controls", {
		"previous-question":
			currentIndex > 0 ? () => navigateQuestion("prev", "keyboard") : undefined,
		"next-question":
			currentIndex < questions.length - 1
				? () => navigateQuestion("next", "keyboard")
				: undefined,
		"first-question":
			currentIndex > 0 ? () => navigateToBoundary("first") : undefined,
		"last-question":
			currentIndex < questions.length - 1
				? () => navigateToBoundary("last")
				: undefined,
		"check-question": canCheckQuestion ? checkCurrentQuestion : undefined,
		"clear-answer": canClearAnswer ? clearCurrentAnswer : undefined,
		"submit-session": !submitted ? requestSubmit : undefined,
	});

	return {
		t,
		hoveredControl,
		dispatchHover,
		currentIndex,
		questions,
		canCheckQuestion,
		canClearAnswer,
		navigateQuestion,
		clearCurrentAnswer,
		checkCurrentQuestion,
		confirmSubmit,
	};
}

interface PracticeNavigationButtonProps {
	direction: "prev" | "next";
	label: string;
	disabled: boolean;
	hovered: boolean;
	dispatchHover: (action: PracticeHoverAction) => void;
	onClick: () => void;
	buttonRef: React.RefObject<HTMLButtonElement | null>;
}

function PracticeNavigationButton({
	direction,
	label,
	disabled,
	hovered,
	dispatchHover,
	onClick,
	buttonRef,
}: PracticeNavigationButtonProps) {
	return (
		<button
			type="button"
			ref={buttonRef}
			aria-label={label}
			className={`border-border text-fg-secondary enabled:hover:bg-surface focus-visible:ring-accent flex min-w-0 items-center justify-center gap-1.5 rounded-lg border px-2 py-3 text-sm sm:px-4 transition focus-visible:ring-2 focus-visible:outline-none active:scale-95 disabled:opacity-30 sm:py-2 ${direction === "prev" ? "sm:order-1 sm:me-auto" : "sm:order-3 sm:ms-auto"}`}
			onPointerEnter={(event) =>
				dispatchPracticeHover(event, dispatchHover, {
					type: "enter",
					control: direction,
				})
			}
			onPointerLeave={(event) =>
				dispatchPracticeHover(event, dispatchHover, {
					type: "leave",
					control: direction,
				})
			}
			onClick={onClick}
			disabled={disabled}
		>
			{direction === "next" && (
				<span className="min-w-0 truncate">{label}</span>
			)}
			{direction === "prev" ? (
				<AngleLeftSquare
					size={18}
					weight={hovered ? "Filled" : "Outline"}
					aria-hidden="true"
					className="shrink-0"
				/>
			) : (
				<AngleRightSquare
					size={18}
					weight={hovered ? "Filled" : "Outline"}
					aria-hidden="true"
					className="shrink-0"
				/>
			)}
			{direction === "prev" && (
				<span className="min-w-0 truncate">{label}</span>
			)}
		</button>
	);
}

interface PracticeActionButtonsProps {
	questionResult: QuestionResult;
	canCheckQuestion: boolean;
	canClearAnswer: boolean;
	hoveredControl: HoveredPracticeControl;
	dispatchHover: (action: PracticeHoverAction) => void;
	onClear: () => void;
	onCheck: () => void;
	t: ReturnType<typeof useT>;
}

function PracticeActionButtons({
	questionResult,
	canCheckQuestion,
	canClearAnswer,
	hoveredControl,
	dispatchHover,
	onClear,
	onCheck,
	t,
}: PracticeActionButtonsProps) {
	const { assignments } = useKeyboardCommands();
	const [morphingLabel, setMorphingLabel] = useState(false);
	const checkLabel = questionResult
		? t.practice.checkResult[questionResult]
		: t.practice.check;
	const checkIcon =
		questionResult ?? (canCheckQuestion ? "check" : "checkDisabled");
	const checkColors = questionResult
		? {
				correct: "bg-correct-bg text-correct-fg",
				incorrect: "bg-incorrect-bg text-incorrect-fg",
				pending: "bg-pending-bg text-pending-fg",
			}[questionResult]
		: "bg-info text-on-info enabled:hover:bg-info-hover disabled:border disabled:border-border disabled:bg-transparent disabled:text-fg-secondary disabled:opacity-30";

	return (
		<div
			className="col-span-2 grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-2 sm:order-2 sm:flex"
			data-tour="practice-actions"
		>
			<button
				type="button"
				aria-label={t.practice.clear}
				disabled={!canClearAnswer}
				className="border-border text-fg-muted enabled:hover:text-fg-secondary enabled:hover:bg-surface focus-visible:ring-accent flex min-w-0 items-center justify-center gap-1.5 rounded-lg border px-2 py-3 text-sm sm:px-4 transition focus-visible:ring-2 focus-visible:outline-none active:scale-95 disabled:bg-transparent disabled:text-fg-secondary disabled:opacity-30 sm:py-2"
				onPointerEnter={(event) =>
					dispatchPracticeHover(event, dispatchHover, {
						type: "enter",
						control: "clear",
					})
				}
				onPointerLeave={(event) =>
					dispatchPracticeHover(event, dispatchHover, {
						type: "leave",
						control: "clear",
					})
				}
				onClick={onClear}
			>
				<Trash5
					size={18}
					weight={hoveredControl === "clear" ? "Filled" : "Outline"}
					aria-hidden="true"
					className="shrink-0"
				/>
				<span className="min-w-0 truncate">{t.practice.clear}</span>
				<CommandShortcut
					className="hidden min-[744px]:inline-block"
					assignment={assignments["clear-answer"]}
				/>
			</button>
			<button
				type="button"
				aria-label={checkLabel}
				disabled={!canCheckQuestion}
				className={`focus-visible:ring-info-fg flex min-w-0 items-center justify-center gap-1.5 rounded-lg px-2 py-3 text-sm transition focus-visible:ring-2 focus-visible:outline-none enabled:active:scale-95 motion-reduce:transition-none sm:px-4 sm:py-2 ${checkColors}`}
				onClick={onCheck}
			>
				<MorphIcon
					icon={practiceResultIcons[checkIcon]}
					size={18}
					reducedMotion="user"
					className="shrink-0"
				/>
				<span className="relative min-w-0 overflow-hidden" aria-hidden="true">
					<span
						className={`block truncate ${morphingLabel ? "invisible" : ""}`}
					>
						{checkLabel}
					</span>
					<span
						className={`absolute inset-0 whitespace-nowrap ${morphingLabel ? "" : "invisible"}`}
					>
						<TextMorph
							onAnimationStart={() => setMorphingLabel(true)}
							onAnimationComplete={() => setMorphingLabel(false)}
							onAnimationCancel={() => setMorphingLabel(false)}
						>
							{checkLabel}
						</TextMorph>
					</span>
				</span>
				<CommandShortcut
					className="hidden min-[744px]:inline-block"
					assignment={assignments["check-question"]}
				/>
			</button>
		</div>
	);
}

function PracticeControls({
	questionResult,
	...props
}: PracticeControlsProps & {
	questionResult: QuestionResult;
}) {
	const {
		t,
		hoveredControl,
		dispatchHover,
		currentIndex,
		questions,
		canCheckQuestion,
		canClearAnswer,
		navigateQuestion,
		clearCurrentAnswer,
		checkCurrentQuestion,
		confirmSubmit,
	} = usePracticeControlsState(props);
	const { submitDialogRef } = props;
	const prevBtnRef = useRef<HTMLButtonElement>(null);
	const nextBtnRef = useRef<HTMLButtonElement>(null);

	return (
		<div
			className="mt-2.5 grid grid-cols-2 items-center gap-2 sm:mt-6 sm:flex"
			data-tour="practice-nav-btns"
		>
			<PracticeActionButtons
				questionResult={questionResult}
				canCheckQuestion={canCheckQuestion}
				canClearAnswer={canClearAnswer}
				hoveredControl={hoveredControl}
				dispatchHover={dispatchHover}
				onClear={clearCurrentAnswer}
				onCheck={checkCurrentQuestion}
				t={t}
			/>
			<PracticeNavigationButton
				direction="prev"
				label={t.practice.previous}
				disabled={currentIndex === 0}
				hovered={hoveredControl === "prev"}
				dispatchHover={dispatchHover}
				onClick={() => navigateQuestion("prev")}
				buttonRef={prevBtnRef}
			/>
			<PracticeNavigationButton
				direction="next"
				label={t.practice.next}
				disabled={currentIndex === questions.length - 1}
				hovered={hoveredControl === "next"}
				dispatchHover={dispatchHover}
				onClick={() => navigateQuestion("next")}
				buttonRef={nextBtnRef}
			/>
			<dialog
				ref={submitDialogRef}
				closedby="any"
				className={`${compactModalDialogClass} p-6`}
				aria-labelledby="practice-submit-title"
				aria-describedby="practice-submit-description"
			>
				<div>
					<ModalHeader
						titleId="practice-submit-title"
						closeLabel={t.footer.close}
						onClose={() => closeDialog(submitDialogRef.current)}
					>
						{t.practice.submitModalTitle}
					</ModalHeader>
					<p
						id="practice-submit-description"
						className="text-fg-secondary mb-6 text-sm"
					>
						{t.practice.submitModalBody}
					</p>
					<div className="flex gap-3">
						<button
							data-ruido="close"
							type="button"
							onClick={() => closeDialog(submitDialogRef.current)}
							className="border-border text-fg-secondary hover:bg-surface focus-visible:ring-accent flex-1 rounded-lg border px-4 py-2 text-sm focus-visible:ring-2 focus-visible:outline-none"
						>
							{t.exam.submitModalCancel}
						</button>
						<button
							data-ruido="tap"
							data-ruido-emphasis="subtle"
							type="button"
							onClick={confirmSubmit}
							className="bg-accent text-on-accent hover:bg-accent-hover focus-visible:ring-accent flex-1 rounded-lg px-4 py-2 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
						>
							{t.practice.submitShort}
						</button>
					</div>
				</div>
			</dialog>
		</div>
	);
}

function PracticePlayer({
	randomOrderEnabled,
	subject,
	topic,
	questions,
	megatopicLabel,
	topicInfo,
	currentIndex,
	setCurrentIndex,
	answers,
	selfGrades,
	submitted,
	checkedQuestions,
	totalPoints,
	direction,
	setDirection,
	showLeftFade,
	showRightFade,
	navRef,
	scrollToNav,
	onAnswer,
	onSelfGrade,
	onSubmit,
	onCheckQuestion,
	onClearAnswer,
	scrollToHeaderRef,
}: PracticePlayerProps) {
	const currentQuestion = questions[currentIndex];
	const headerAnchorRef = useRef<HTMLDivElement>(null);
	const questionBodyRef = useRef<HTMLDivElement>(null);
	const submitDialogRef = useRef<HTMLDialogElement>(null);
	const requestSubmit = () => {
		if (!submitDialogRef.current?.open) showDialog(submitDialogRef.current);
	};
	const disclaimerRef = useRef<HTMLDivElement>(null);

	const scrollToHeader = useCallback(() => {
		headerAnchorRef.current?.scrollIntoView({ block: "start" });
	}, []);

	useEffect(() => {
		scrollToHeaderRef.current = scrollToHeader;
		return () => {
			scrollToHeaderRef.current = () => {};
		};
	}, [scrollToHeaderRef, scrollToHeader]);

	useEffect(() => {
		const frame = requestAnimationFrame(() => {
			// A restored scroll position takes priority when returning to the topic.
			if (window.scrollY === 0) scrollToHeader();
		});
		return () => cancelAnimationFrame(frame);
	}, [scrollToHeader]);

	const examsById = useMemo(
		() => new Map(subject.exams.map((exam) => [exam.id, exam])),
		[subject.exams],
	);
	const currentExam = currentQuestion
		? examsById.get(currentQuestion.examId)
		: undefined;
	const examTitle = currentExam?.title;

	const checkedCount = useMemo(
		() => questions.filter(({ id }) => checkedQuestions[id]).length,
		[checkedQuestions, questions],
	);
	const hasScoreSummary = submitted || checkedCount > 0;

	const questionResults = useMemo(
		() =>
			hasScoreSummary
				? computeQuestionResults(
						questions,
						answers,
						checkedQuestions,
						selfGrades,
						submitted,
					)
				: {},
		[
			hasScoreSummary,
			questions,
			answers,
			checkedQuestions,
			selfGrades,
			submitted,
		],
	);

	const pendingTextCount = useMemo(
		() =>
			hasScoreSummary
				? questions.filter(
						(q) =>
							isSelfGradedQuestion(q) &&
							!isAutomaticallyCorrect(q, answers[q.id]) &&
							(checkedQuestions[q.id] || submitted) &&
							!isFullySelfGraded(q, selfGrades),
					).length
				: 0,
		[
			hasScoreSummary,
			questions,
			answers,
			checkedQuestions,
			selfGrades,
			submitted,
		],
	);

	const pendingTextPoints = useMemo(
		() =>
			hasScoreSummary
				? questions
						.filter(
							(q) =>
								isSelfGradedQuestion(q) &&
								!isAutomaticallyCorrect(q, answers[q.id]) &&
								(checkedQuestions[q.id] || submitted),
						)
						.reduce(
							(sum, q) => sum + getPendingSelfGradePoints(q, selfGrades),
							0,
						)
				: 0,
		[
			hasScoreSummary,
			questions,
			answers,
			checkedQuestions,
			selfGrades,
			submitted,
		],
	);

	const hasSelfGradedQuestions = useMemo(
		() => questions.some(isSelfGradedQuestion),
		[questions],
	);
	const allTextGraded = !hasSelfGradedQuestions || pendingTextCount === 0;

	const gradedScore = useMemo(() => {
		if (!hasScoreSummary) return 0;
		let score = 0;
		for (const q of questions) {
			if (!submitted && !checkedQuestions[q.id]) continue;
			score += getQuestionScore(q, answers[q.id], selfGrades);
		}
		return roundPoints(score);
	}, [
		answers,
		checkedQuestions,
		hasScoreSummary,
		questions,
		selfGrades,
		submitted,
	]);

	const { compact: scoreCompact, scrollToQuestionNav } = useCompactScore(
		headerAnchorRef,
		hasScoreSummary,
		questionBodyRef,
		disclaimerRef,
		!submitted && checkedCount > 0,
	);

	return (
		<SimulatorLayout>
			<PracticePlayerHeader
				randomOrderEnabled={randomOrderEnabled}
				subject={subject}
				topic={topic}
				topicInfo={topicInfo}
				headerAnchorRef={headerAnchorRef}
				scrollToQuestionNav={scrollToQuestionNav}
				questions={questions}
				answers={answers}
				checkedQuestions={checkedQuestions}
				currentIndex={currentIndex}
				setCurrentIndex={setCurrentIndex}
				totalPoints={totalPoints}
				questionResults={questionResults}
				setDirection={setDirection}
				showLeftFade={showLeftFade}
				showRightFade={showRightFade}
				navRef={navRef}
				scrollToNav={scrollToNav}
				submitted={submitted}
				requestSubmit={requestSubmit}
				scoreSummary={
					hasScoreSummary ? (
						<PracticeScoreSummary
							submitted={submitted}
							allTextGraded={allTextGraded}
							pendingTextCount={pendingTextCount}
							pendingTextPoints={pendingTextPoints}
							checkedCount={checkedCount}
							questionsLength={questions.length}
							gradedScore={gradedScore}
							totalPoints={totalPoints}
							compact={scoreCompact}
						/>
					) : null
				}
			/>

			<div
				ref={questionBodyRef}
				className="flex min-h-(--question-body-min-height) flex-col justify-between sm:justify-start"
			>
				<div data-tour="practice-card">
					<QuestionCard
						key={currentQuestion.id}
						question={currentQuestion}
						index={currentIndex}
						total={questions.length}
						topicLabel={topicInfo?.label || topic || ""}
						megatopicLabel={megatopicLabel}
						examTitle={examTitle}
						subjectId={subject.id}
						topicKey={topic || undefined}
						examId={currentQuestion?.examId}
						mode="practice"
						onAnswer={onAnswer}
						savedAnswer={answers[currentQuestion.id]}
						showResult={submitted || !!checkedQuestions[currentQuestion.id]}
						selfGrade={selfGrades[currentQuestion.id]}
						selfGrades={selfGrades}
						onSelfGrade={onSelfGrade}
						direction={direction}
					/>
				</div>

				<PracticeControls
					questionResult={questionResults[currentQuestion.id]}
					submitDialogRef={submitDialogRef}
					requestSubmit={requestSubmit}
					subject={subject}
					topic={topic}
					questions={questions}
					currentQuestion={currentQuestion}
					currentIndex={currentIndex}
					setCurrentIndex={setCurrentIndex}
					answers={answers}
					checkedQuestions={checkedQuestions}
					submitted={submitted}
					setDirection={setDirection}
					scrollToNav={scrollToNav}
					scrollToQuestionNav={scrollToQuestionNav}
					scrollToHeader={scrollToHeader}
					onSubmit={onSubmit}
					onCheckQuestion={onCheckQuestion}
					onClearAnswer={onClearAnswer}
				/>
			</div>

			<Disclaimer
				ref={disclaimerRef}
				subjectId={subject.id}
				questionId={currentQuestion.id}
				questionType={currentQuestion.type}
				exam={currentExam}
			/>
		</SimulatorLayout>
	);
}

type PracticeSession = ReturnType<typeof usePracticeSession>;
type PracticeTopicNavigation = ReturnType<typeof usePracticeTopicNavigation>;

interface PracticeTopicContentProps {
	randomOrderEnabled: boolean;
	subject: PracticeSubject | undefined;
	topic: string | undefined;
	topicInfo: PracticePlayerProps["topicInfo"];
	questions: Question[];
	megatopicLabel: string | undefined;
	status: ReturnType<typeof useTopicQuestions>["status"];
	retry: () => void;
	session: PracticeSession;
	navigation: PracticeTopicNavigation;
}

function PracticeTopicContent({
	randomOrderEnabled,
	subject,
	topic,
	topicInfo,
	questions,
	megatopicLabel,
	status,
	retry,
	session,
	navigation,
}: PracticeTopicContentProps) {
	const t = useT();
	const {
		currentIndex,
		setCurrentIndex,
		answers,
		selfGrades,
		submitted,
		checkedQuestions,
		handleAnswer,
		handleSubmit,
		handleSelfGrade,
		handleCheckQuestion,
	} = session;
	const {
		direction,
		showLeftFade,
		showRightFade,
		setDirection,
		navRef,
		scrollToNav,
		scrollToHeaderRef,
	} = navigation;
	const handleClearAnswer = useCallback(
		(questionId: string) => {
			handleAnswer(questionId, "");
		},
		[handleAnswer],
	);

	const isLoading = status === "loading";
	const isReady = status === "ready";
	const isError = status === "error";
	const emptyState = (
		<div className="mx-auto max-w-3xl px-4 py-8 text-center sm:py-16">
			<p className="text-fg-muted">{t.practice.noQuestions}</p>
			<Link
				to={subject ? `/${subject.id}` : "/"}
				className="text-accent-fg mt-4 inline-block hover:underline"
				onClick={() => {
					track("nav_click", { target: "home", from: "practice_empty" });
				}}
			>
				{t.practice.backToHome}
			</Link>
		</div>
	);
	const errorState = (
		<div className="mx-auto max-w-3xl px-4 py-8 text-center sm:py-16">
			<p role="alert" className="text-fg-muted">
				{t.practice.loadError}
			</p>
			<button
				data-ruido="tap"
				data-ruido-emphasis="subtle"
				type="button"
				className="bg-accent text-on-accent enabled:hover:bg-accent-hover focus-visible:ring-accent mt-4 rounded-lg px-4 py-2 font-medium transition focus-visible:ring-2 focus-visible:outline-none active:scale-[0.96]"
				onClick={retry}
			>
				{t.practice.retry}
			</button>
		</div>
	);
	const totalPoints = useMemo(
		() =>
			roundPoints(
				questions.reduce((sum, question) => sum + question.points, 0),
			),
		[questions],
	);
	const player =
		isReady && questions.length > 0 && subject ? (
			<PracticePlayer
				randomOrderEnabled={randomOrderEnabled}
				subject={subject}
				topic={topic || ""}
				questions={questions}
				megatopicLabel={megatopicLabel}
				topicInfo={topicInfo}
				currentIndex={currentIndex}
				setCurrentIndex={setCurrentIndex}
				answers={answers}
				selfGrades={selfGrades}
				submitted={submitted}
				checkedQuestions={checkedQuestions}
				totalPoints={totalPoints}
				direction={direction}
				setDirection={setDirection}
				showLeftFade={showLeftFade}
				showRightFade={showRightFade}
				navRef={navRef}
				scrollToNav={scrollToNav}
				onAnswer={handleAnswer}
				onSelfGrade={handleSelfGrade}
				onSubmit={handleSubmit}
				onCheckQuestion={handleCheckQuestion}
				onClearAnswer={handleClearAnswer}
				scrollToHeaderRef={scrollToHeaderRef}
			/>
		) : isError ? (
			errorState
		) : isReady || !subject ? (
			emptyState
		) : null;

	return (
		<PracticeTopicLoading
			subjectId={subject?.id}
			topic={topic}
			question={questions[currentIndex]}
			loading={isLoading}
		>
			{player}
		</PracticeTopicLoading>
	);
}

export default function PracticeTopic() {
	const { subjectId, topic } = useParams({ strict: false });
	return (
		<PracticeTopicSession
			key={JSON.stringify([subjectId, topic])}
			subjectId={subjectId}
			topic={topic}
		/>
	);
}

function PracticeTopicSession({
	subjectId,
	topic,
}: {
	subjectId?: string;
	topic?: string;
}) {
	const [draft] = useState(() => readPracticeDraft(subjectId, topic));
	const savedOrder = useRef(draft?.order);
	const { questions: initialQuestions, megatopicLabel: initialMegatopicLabel } =
		practiceRouteApi.useLoaderData();
	const initialTopicData = useMemo(
		() => ({
			questions: initialQuestions,
			megatopicLabel: initialMegatopicLabel,
		}),
		[initialMegatopicLabel, initialQuestions],
	);
	const subject = subjectId ? getSubject(subjectId) : undefined;
	const { selectedExamIds } = useExamSelection(subject);
	const topicInfo = useMemo(
		() => subject?.topics.find((currentTopic) => currentTopic.key === topic),
		[subject, topic],
	);
	const {
		questions: allTopicQuestions,
		megatopicLabel,
		status,
		retry,
	} = useTopicQuestions(subject, topic, initialTopicData);
	const catalogQuestions = useMemo(() => {
		const availableSources = new Set(
			subject?.exams.filter((exam) => !exam.deleteRights).map(({ id }) => id),
		);
		return allTopicQuestions.filter(({ examId }) =>
			availableSources.has(examId),
		);
	}, [allTopicQuestions, subject]);
	const filteredQuestions = useMemo(
		() => filterQuestionsByExamSelection(catalogQuestions, selectedExamIds),
		[catalogQuestions, selectedExamIds],
	);
	const storageReady = useSyncExternalStore(
		subscribeToHydration,
		() => true,
		() => false,
	);
	const randomOrderEnabled = useSyncExternalStore(
		useCallback(
			(onChange: () => void) =>
				subjectId ? subscribeToRandomOrder(subjectId, onChange) : () => {},
			[subjectId],
		),
		() => !!subjectId && isRandomOrderEnabled(subjectId),
		() => false,
	);
	const shuffledInput = useRef<Question[] | null>(null);
	const [shuffledQuestions, setShuffledQuestions] = useState<{
		source: Question[];
		order: Question[];
	} | null>(null);
	useLayoutEffect(() => {
		if (!storageReady || !subjectId || !topic || status !== "ready") return;
		if (!randomOrderEnabled) {
			shuffledInput.current = null;
			savedOrder.current = undefined;
			return;
		}
		if (shuffledInput.current === filteredQuestions) return;
		shuffledInput.current = filteredQuestions;
		const order = savedOrder.current;
		savedOrder.current = undefined;
		setShuffledQuestions({
			source: filteredQuestions,
			order: shuffleTopicQuestions(filteredQuestions, subjectId, topic, order),
		});
	}, [
		filteredQuestions,
		randomOrderEnabled,
		status,
		storageReady,
		subjectId,
		topic,
	]);
	const questions =
		randomOrderEnabled && shuffledQuestions?.source === filteredQuestions
			? shuffledQuestions.order
			: filteredQuestions;
	const session = usePracticeSession(
		questions,
		subject?.id || "",
		topic || "",
		draft,
		storageReady &&
			status === "ready" &&
			(!randomOrderEnabled || shuffledQuestions?.source === filteredQuestions),
		catalogQuestions,
	);
	const navigation = usePracticeTopicNavigation({
		subject,
		topicInfo,
		questionsLength: questions.length,
	});

	return (
		<PracticeTopicContent
			randomOrderEnabled={randomOrderEnabled}
			subject={subject}
			topic={topic}
			topicInfo={topicInfo}
			questions={questions}
			megatopicLabel={megatopicLabel}
			status={status}
			retry={retry}
			session={session}
			navigation={navigation}
		/>
	);
}
