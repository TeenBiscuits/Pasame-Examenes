import { play } from "@anaarsonist/ruido";
import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useReducer,
	useRef,
} from "react";
import { saveAttempt } from "../data/store";
import type { Question } from "../data/types";
import { getQuestionScore, isSelfGradedQuestion } from "../lib/grading";
import {
	type PracticeState,
	type readPracticeDraft,
	savePracticeDraft,
} from "../lib/practice-draft";
import { pruneSessionAnswers } from "../lib/session-draft";
import {
	notifyStarPopupMilestone,
	recordStarPopupQuestions,
} from "../lib/star-popup";
import { track } from "../lib/umami";

const getNow = () => Date.now();

type PracticeAction =
	| { type: "PRUNE"; questions: Question[] }
	| { type: "SET_CURRENT_QUESTION"; questionId: string }
	| { type: "ANSWER"; questionId: string; answer: string }
	| { type: "SELF_GRADE"; questionId: string; grade: "correct" | "incorrect" }
	| { type: "SUBMIT" }
	| { type: "CHECK_QUESTION"; questionId: string };

function reducer(state: PracticeState, action: PracticeAction): PracticeState {
	switch (action.type) {
		case "PRUNE":
			return pruneSessionAnswers(state, action.questions);
		case "SET_CURRENT_QUESTION":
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
		case "CHECK_QUESTION":
			return {
				...state,
				checkedQuestions: {
					...state.checkedQuestions,
					[action.questionId]: true,
				},
			};
	}
}

export function usePracticeSession(
	questions: Question[],
	subjectId: string,
	topic: string,
	draft: ReturnType<typeof readPracticeDraft>,
	ready: boolean,
	catalogQuestions: Question[],
) {
	const [state, dispatch] = useReducer(
		reducer,
		draft?.state ?? {
			currentQuestionId: null,
			answers: {},
			selfGrades: {},
			submitted: false,
			checkedQuestions: {},
		},
	);

	const attemptIdRef = useRef(draft?.attemptId ?? "");
	const correctStreakRef = useRef(0);

	const currentIndex = Math.max(
		0,
		questions.findIndex(({ id }) => id === state.currentQuestionId),
	);

	useLayoutEffect(() => {
		if (!ready || !subjectId || !topic) return;
		const pruned = pruneSessionAnswers(state, catalogQuestions);
		if (pruned !== state)
			dispatch({ type: "PRUNE", questions: catalogQuestions });
		const saved = savePracticeDraft(subjectId, topic, {
			state: {
				...pruned,
				currentQuestionId:
					questions[currentIndex]?.id ?? pruned.currentQuestionId,
			},
			order: questions.map(({ id }) => id),
			attemptId: attemptIdRef.current,
		});
		if (
			saved ||
			(currentIndex === 0 &&
				!state.submitted &&
				Object.keys(state.answers).length === 0 &&
				Object.keys(state.checkedQuestions).length === 0)
		) {
			return;
		}
		const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
			event.preventDefault();
			event.returnValue = true;
		};
		window.addEventListener("beforeunload", warnBeforeLeaving);
		return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
	}, [
		catalogQuestions,
		currentIndex,
		questions,
		ready,
		state,
		subjectId,
		topic,
	]);

	const setCurrentIndex = useCallback(
		(index: number) => {
			const nextIndex = Math.max(0, Math.min(index, questions.length - 1));
			const question = questions[nextIndex];
			if (!question || nextIndex === currentIndex) return;
			dispatch({ type: "SET_CURRENT_QUESTION", questionId: question.id });
			notifyStarPopupMilestone();
		},
		[currentIndex, questions],
	);

	const handleAnswer = useCallback((questionId: string, answer: string) => {
		dispatch({ type: "ANSWER", questionId, answer });
	}, []);

	const handleSubmit = useCallback(() => {
		if (state.submitted || attemptIdRef.current) return;

		const id = getNow().toString();
		attemptIdRef.current = id;
		let score = 0;
		for (const q of questions) {
			score += getQuestionScore(q, state.answers[q.id] || "", state.selfGrades);
		}
		const answeredCount = questions.filter(({ id }) =>
			state.answers[id]?.trim(),
		).length;
		track("practice_submit", {
			subjectId,
			topic,
			score,
			maxScore: questions.reduce((s, q) => s + q.points, 0),
			questionsCount: questions.length,
			answered: answeredCount,
		});
		saveAttempt(subjectId, {
			id,
			examId: "practice",
			mode: "practice",
			topic,
			date: new Date().toISOString(),
			score,
			maxScore: questions.reduce((s, q) => s + q.points, 0),
			answers: state.answers,
		});
		dispatch({ type: "SUBMIT" });
		play("notify", { emphasis: "strong", delay: 0.3 });
		recordStarPopupQuestions(
			subjectId,
			questions.filter((q) => state.answers[q.id]?.trim()).map((q) => q.id),
		);
		notifyStarPopupMilestone();
	}, [
		subjectId,
		topic,
		questions,
		state.answers,
		state.selfGrades,
		state.submitted,
	]);

	const allQuestionsChecked =
		questions.length > 0 &&
		questions.every((question) => state.checkedQuestions[question.id]);

	useEffect(() => {
		if (ready && allQuestionsChecked) handleSubmit();
	}, [ready, allQuestionsChecked, handleSubmit]);

	const handleSelfGrade = useCallback(
		(questionId: string, grade: "correct" | "incorrect") => {
			track("practice_self_grade", { subjectId, topic, questionId, grade });
			dispatch({ type: "SELF_GRADE", questionId, grade });
			recordStarPopupQuestions(subjectId, [questionId]);
			let score = 0;
			const nextGrades = { ...state.selfGrades, [questionId]: grade };
			for (const q of questions) {
				score += getQuestionScore(q, state.answers[q.id] || "", nextGrades);
			}
			saveAttempt(subjectId, {
				id: attemptIdRef.current || getNow().toString(),
				examId: "practice",
				mode: "practice",
				topic,
				date: new Date().toISOString(),
				score,
				maxScore: questions.reduce((s, q) => s + q.points, 0),
				answers: state.answers,
			});
		},
		[subjectId, topic, questions, state.answers, state.selfGrades],
	);

	const handleCheckQuestion = useCallback(
		(questionId: string) => {
			if (state.submitted || state.checkedQuestions[questionId]) return;
			const question = questions.find((q) => q.id === questionId);
			if (!question) return;

			if (!isSelfGradedQuestion(question)) {
				const correct =
					getQuestionScore(question, state.answers[questionId]) ===
					question.points;
				if (correct) {
					const streak = ++correctStreakRef.current;
					play("success", {
						emphasis:
							streak >= 3 ? "strong" : streak === 2 ? "normal" : "subtle",
						pitch: Math.min(streak - 1, 5),
					});
				} else {
					correctStreakRef.current = 0;
					play("error", { emphasis: "subtle" });
				}
			} else {
				play("open", { emphasis: "subtle" });
			}
			track("practice_check_question", { subjectId, topic, questionId });
			dispatch({ type: "CHECK_QUESTION", questionId });
			if (state.answers[questionId]?.trim()) {
				recordStarPopupQuestions(subjectId, [questionId]);
			}
		},
		[
			subjectId,
			topic,
			questions,
			state.answers,
			state.checkedQuestions,
			state.submitted,
		],
	);

	return {
		...state,
		currentIndex,
		setCurrentIndex,
		handleAnswer,
		handleSubmit,
		handleSelfGrade,
		handleCheckQuestion,
		dispatch,
	};
}
