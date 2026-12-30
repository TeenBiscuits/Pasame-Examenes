export function discardSessionDraft(key: string) {
	try {
		sessionStorage.removeItem(key);
	} catch {
		/* Browser storage can be unavailable. */
	}
}

function keepAvailable<T>(entries: Record<string, T>, available: Set<string>) {
	return Object.keys(entries).every((id) => available.has(id))
		? entries
		: Object.fromEntries(
				Object.entries(entries).filter(([id]) => available.has(id)),
			);
}

export function pruneSessionAnswers<
	T extends {
		currentQuestionId: string | null;
		answers: Record<string, string>;
		selfGrades: Record<string, "correct" | "incorrect">;
		checkedQuestions?: Record<string, boolean>;
	},
>(state: T, questions: readonly { id: string }[]): T {
	const available = new Set(questions.map(({ id }) => id));
	const currentQuestionId =
		state.currentQuestionId && available.has(state.currentQuestionId)
			? state.currentQuestionId
			: null;
	const answers = keepAvailable(state.answers, available);
	const selfGrades = keepAvailable(state.selfGrades, available);
	const checkedQuestions = state.checkedQuestions
		? keepAvailable(state.checkedQuestions, available)
		: undefined;
	if (
		currentQuestionId === state.currentQuestionId &&
		answers === state.answers &&
		selfGrades === state.selfGrades &&
		checkedQuestions === state.checkedQuestions
	) {
		return state;
	}
	return { ...state, currentQuestionId, answers, selfGrades, checkedQuestions };
}
