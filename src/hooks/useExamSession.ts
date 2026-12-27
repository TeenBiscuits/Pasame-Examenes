import { play } from "@anaarsonist/ruido";
import { useCallback, useReducer, useRef } from "react";
import type { Question } from "../data/types";
import { getQuestionScore } from "../lib/grading";
import {
	notifyStarPopupMilestone,
	recordStarPopupQuestions,
} from "../lib/star-popup";
import { track } from "../lib/umami";

const getNow = () => Date.now();

interface ExamState {
	currentIndex: number;
	answers: Record<string, string>;
	selfGrades: Record<string, "correct" | "incorrect">;
	submitted: boolean;
	started: boolean;
}

type ExamAction =
	| { type: "SET_CURRENT_INDEX"; index: number }
	| { type: "ANSWER"; questionId: string; answer: string }
	| { type: "SELF_GRADE"; questionId: string; grade: "correct" | "incorrect" }
	| { type: "SUBMIT"; elapsed: number }
	| { type: "START" };

function reducer(state: ExamState, action: ExamAction): ExamState {
	switch (action.type) {
		case "SET_CURRENT_INDEX":
			return { ...state, currentIndex: action.index };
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
			return { ...state, started: true };
	}
}

export function useExamSession(
	questions: Question[],
	subjectId: string,
	examId: string,
	initialTimeLeft: number,
	t: { exam: { submitConfirm: string } },
) {
	const [state, dispatch] = useReducer(reducer, {
		currentIndex: 0,
		answers: {},
		selfGrades: {},
		submitted: false,
		started: false,
	});

	const startTimeRef = useRef(0);
	const timeLeftRef = useRef(initialTimeLeft);
	const timeUpTrackedRef = useRef(false);

	const setCurrentIndex = useCallback(
		(index: number) => {
			if (index === state.currentIndex) return;
			dispatch({ type: "SET_CURRENT_INDEX", index });
			notifyStarPopupMilestone();
		},
		[state.currentIndex],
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
		dispatch({ type: "START" });
		play("open");
		startTimeRef.current = getNow();
	}, [subjectId, examId, questions, initialTimeLeft]);

	const handleSubmit = useCallback(
		(skipConfirm = false) => {
			if (!skipConfirm && !window.confirm(t.exam.submitConfirm)) return;

			const elapsed = Math.floor((getNow() - startTimeRef.current) / 1000);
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
		[subjectId, examId, questions, state.answers, state.selfGrades, t],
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
		initialTimeLeft,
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
