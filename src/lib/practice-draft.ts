export interface PracticeState {
	currentQuestionId: string | null;
	answers: Record<string, string>;
	selfGrades: Record<string, "correct" | "incorrect">;
	submitted: boolean;
	checkedQuestions: Record<string, boolean>;
}

interface PracticeDraft {
	state: PracticeState;
	order: string[];
	attemptId: string;
}

const savedThisDocument = new Set<string>();

function draftKey(subjectId: string, topic: string) {
	return `practice-draft:v1:${subjectId}:${topic}`;
}

export function readPracticeDraft(subjectId?: string, topic?: string) {
	if (!subjectId || !topic || typeof window === "undefined") return null;
	// Opening a topic normally starts a fresh attempt, including after submission.
	const [navigation] = performance.getEntriesByType(
		"navigation",
	) as PerformanceNavigationTiming[];
	const key = draftKey(subjectId, topic);
	if (
		navigation?.type !== "reload" ||
		new URL(navigation.name).pathname !== window.location.pathname ||
		savedThisDocument.has(key)
	) {
		return null;
	}

	try {
		const raw = sessionStorage.getItem(key);
		if (!raw) return null;
		const draft = JSON.parse(raw) as PracticeDraft;
		if (
			!draft?.state ||
			!(
				draft.state.currentQuestionId === null ||
				typeof draft.state.currentQuestionId === "string"
			) ||
			!draft.state.answers ||
			!draft.state.selfGrades ||
			!draft.state.checkedQuestions ||
			typeof draft.state.submitted !== "boolean" ||
			!Array.isArray(draft.order) ||
			typeof draft.attemptId !== "string"
		) {
			return null;
		}
		return draft;
	} catch {
		return null;
	}
}

export function savePracticeDraft(
	subjectId: string,
	topic: string,
	draft: PracticeDraft,
) {
	const key = draftKey(subjectId, topic);
	savedThisDocument.add(key);
	try {
		sessionStorage.setItem(key, JSON.stringify(draft));
		return true;
	} catch {
		return false;
	}
}
