import { play } from "@anaarsonist/ruido";
import { useCallback, useLayoutEffect, useReducer, useRef } from "react";
import type { Question } from "../data/types";
import { getQuestionScore } from "../lib/grading";
import { discardSessionDraft, pruneSessionAnswers } from "../lib/session-draft";
import {
	notifyStarPopupMilestone,
	recordStarPopupQuestions,
} from "../lib/star-popup";
import { track } from "../lib/umami";

const getNow = () => Date.now();

interface ExamState {
	currentQuestionId: string | null;
	startedAt: number;
	deadline: number;
	answers: Record<string, string>;
	selfGrades: Record<string, "correct" | "incorrect">;
	submitted: boolean;
	started: boolean;
}

type ExamAction =
	| { type: "PRUNE"; questions: Question[] }
	| { type: "SET_CURRENT_INDEX"; questionId: string }
	| { type: "ANSWER"; questionId: string; answer: string }
	| { type: "SELF_GRADE"; questionId: string; grade: "correct" | "incorrect" }
	| { type: "SUBMIT"; elapsed: number }
	| { type: "START"; startedAt: number; deadline: number };

function reducer(state: ExamState, action: ExamAction): ExamState {
	switch (action.type) {
		case "PRUNE":
			return pruneSessionAnswers(state, action.questions);
		case "SET_CURRENT_INDEX":
			return { ...state, currentQuestionId: action.questionId };
		case "ANSWER":
			return {
				...state,
				answers: { ...state.answers, [action.questionId]: action.answer },
			};
		case "SELF_GRADE":
			return {
				...state,
				selfGrades: { ...state.selfGrades, [action.questionId]: action.grade },
			};
		case "SUBMIT":
			return { ...state, submitted: true };
		case "START":
			return {
				...state,
				started: true,
				startedAt: action.startedAt,
				deadline: action.deadline,
			};
	}
}

const openedExamDrafts = new Set<string>();
const emptyExam: ExamState = {
	currentQuestionId: null,
	startedAt: 0,
	deadline: 0,
	answers: {},
	selfGrades: {},
	submitted: false,
	started: false,
};

export function remainingExamSeconds(deadline: number) {
	return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
}

function readExamDraft(key: string): ExamState {
	if (typeof window === "undefined" || openedExamDrafts.has(key))
		return emptyExam;
	const [navigation] = performance.getEntriesByType(
		"navigation",
	) as PerformanceNavigationTiming[];
	if (
		navigation?.type !== "reload" ||
		new URL(navigation.name).pathname !== location.pathname
	)
		return emptyExam;
	try {
		const raw = sessionStorage.getItem(key);
		if (raw) {
			const draft = JSON.parse(raw) as ExamState;
			if (
				draft?.started === true &&
				Number.isFinite(draft.startedAt) &&
				Number.isFinite(draft.deadline) &&
				draft.deadline >= draft.startedAt &&
				draft.answers &&
				draft.selfGrades &&
				typeof draft.submitted === "boolean"
			) {
				return draft;
			}
		}
	} catch {
		/* The exam can start normally when storage is unavailable. */
	}
	return emptyExam;
}

export function useExamSession(
	questions: Question[],
	subjectId: string,
	examId: string,
	initialTimeLeft: number,
	t: { exam: { submitConfirm: string } },
	ready: boolean,
) {
	const key = `exam-draft:v1:${subjectId}:${examId}`;
	const [state, dispatch] = useReducer(reducer, key, readExamDraft);
	const currentIndex = Math.max(
		0,
		questions.findIndex(({ id }) => id === state.currentQuestionId),
	);
	const timeLeftRef = useRef(
		state.started ? remainingExamSeconds(state.deadline) : initialTimeLeft,
	);
	const timeUpTrackedRef = useRef(false);

	useLayoutEffect(() => {
		if (!subjectId || !examId) return;
		openedExamDrafts.add(key);
		if (!state.started) {
			discardSessionDraft(key);
			return;
		}
		const pruned = ready ? pruneSessionAnswers(state, questions) : state;
		if (pruned !== state) dispatch({ type: "PRUNE", questions });
		try {
			sessionStorage.setItem(
				key,
				JSON.stringify({
					...pruned,
					currentQuestionId: ready
						? (questions[currentIndex]?.id ?? null)
						: pruned.currentQuestionId,
				}),
			);
		} catch {
			const warn = (event: BeforeUnloadEvent) => {
				event.preventDefault();
				event.returnValue = true;
			};
			window.addEventListener("beforeunload", warn);
			return () => window.removeEventListener("beforeunload", warn);
		}
	}, [currentIndex, examId, key, questions, ready, state, subjectId]);

	const setCurrentIndex = useCallback(
		(index: number) => {
			const question = questions[index];
			if (!question || index === currentIndex) return;
			dispatch({ type: "SET_CURRENT_INDEX", questionId: question.id });
			notifyStarPopupMilestone();
		},
		[currentIndex, questions],
	);

	const handleAnswer = useCallback((questionId: string, answer: string) => {
		dispatch({ type: "ANSWER", questionId, answer });
	}, []);

	const handleStart = useCallback(() => {
		timeLeftRef.current = initialTimeLeft;
		timeUpTrackedRef.current = false;
		track("exam_start", {
			subjectId,
			examId,
			questionsCount: questions.length,
			totalPoints: questions.reduce((s, q) => s + q.points, 0),
		});
		const startedAt = getNow();
		dispatch({
			type: "START",
			startedAt,
			deadline: startedAt + initialTimeLeft * 1000,
		});
		play("open");
	}, [subjectId, examId, questions, initialTimeLeft]);

	const handleSubmit = useCallback(
		(skipConfirm = false) => {
			if (!skipConfirm && !window.confirm(t.exam.submitConfirm)) return;

			const elapsed = Math.floor(
				(Math.min(getNow(), state.deadline) - state.startedAt) / 1000,
			);
			let score = 0;
			for (const q of questions) {
				score += getQuestionScore(
					q,
					state.answers[q.id] || "",
					state.selfGrades,
				);
			}
			const answeredCount = Object.values(state.answers).filter(
				(a) => a && a.trim() !== "",
			).length;
			track("exam_submit", {
				subjectId,
				examId,
				score,
				maxScore: questions.reduce((s, q) => s + q.points, 0),
				timeSpent: elapsed,
				questionsCount: questions.length,
				answered: answeredCount,
			});
			dispatch({ type: "SUBMIT", elapsed });
			play("success", { emphasis: "strong" });
			recordStarPopupQuestions(
				subjectId,
				questions.filter((q) => state.answers[q.id]?.trim()).map((q) => q.id),
			);
			notifyStarPopupMilestone();
		},
		[
			subjectId,
			examId,
			questions,
			state.answers,
			state.selfGrades,
			state.deadline,
			state.startedAt,
			t,
		],
	);

	const handleSelfGrade = useCallback(
		(questionId: string, grade: "correct" | "incorrect") => {
			track("exam_self_grade", { subjectId, examId, questionId, grade });
			dispatch({ type: "SELF_GRADE", questionId, grade });
			recordStarPopupQuestions(subjectId, [questionId]);
		},
		[subjectId, examId],
	);

	const handleTimeTick = useCallback((remaining: number) => {
		timeLeftRef.current = remaining;
	}, []);

	const handleTimeUpTracked = useCallback(() => {
		if (timeUpTrackedRef.current) return;
		timeUpTrackedRef.current = true;
		track("exam_time_up", {
			subjectId,
			examId,
			questionsCount: questions.length,
		});
	}, [subjectId, examId, questions.length]);

	return {
		...state,
		currentIndex,
		timeLeftRef,
		setCurrentIndex,
		handleAnswer,
		handleStart,
		handleSubmit,
		handleSelfGrade,
		handleTimeTick,
		handleTimeUpTracked,
		dispatch,
	};
}
