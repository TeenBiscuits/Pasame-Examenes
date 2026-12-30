export function discardSessionDraft(key: string) {
	try {
		sessionStorage.removeItem(key);
	} catch {
		/* Browser storage can be unavailable. */
	}
}

function keepAvailable<T>(
	entries: Record<string, T>,
	isAvailable: (id: string) => boolean,
) {
	return Object.keys(entries).every(isAvailable)
		? entries
		: Object.fromEntries(
				Object.entries(entries).filter(([id]) => isAvailable(id)),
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
	const hasQuestion = (id: string) => available.has(id);
	const answers = keepAvailable(state.answers, hasQuestion);
	// Part self-grades use the question ID followed by a numeric part index.
	const selfGrades = keepAvailable(state.selfGrades, (id) => {
		if (hasQuestion(id)) return true;
		const part = /^(.*):\d+$/.exec(id);
		return part !== null && hasQuestion(part[1]);
	});
	const checkedQuestions = state.checkedQuestions
		? keepAvailable(state.checkedQuestions, hasQuestion)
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
