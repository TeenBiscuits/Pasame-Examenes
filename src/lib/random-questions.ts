import type { Question } from "../data/types";

function preferenceKey(subjectId: string) {
	return `random-questions:v1:${subjectId}`;
}

export function isRandomOrderEnabled(subjectId: string) {
	try {
		return localStorage.getItem(preferenceKey(subjectId)) === "true";
	} catch {
		return false;
	}
}

export function setRandomOrderEnabled(subjectId: string, enabled: boolean) {
	try {
		localStorage.setItem(preferenceKey(subjectId), String(enabled));
	} catch {
		/* Storage unavailable. */
	}
}

export function shuffleTopicQuestions(
	questions: Question[],
	subjectId: string,
	topic: string,
) {
	if (questions.length < 2) return questions;

	const shuffled = [...questions];
	for (let index = shuffled.length - 1; index > 0; index--) {
		const other = Math.floor(Math.random() * (index + 1));
		[shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
	}

	const key = `random-question-order:v1:${subjectId}:${topic}`;
	const serializeOrder = () => JSON.stringify(shuffled.map(({ id }) => id));
	try {
		if (sessionStorage.getItem(key) === serializeOrder()) {
			const other = 1 + Math.floor(Math.random() * (shuffled.length - 1));
			[shuffled[0], shuffled[other]] = [shuffled[other], shuffled[0]];
		}
		sessionStorage.setItem(key, serializeOrder());
	} catch {
		/* The shuffled order still works without storage. */
	}
	return shuffled;
}
