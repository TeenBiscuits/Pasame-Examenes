import type { ExamAttempt } from "./types";

function getAttempts(subjectId: string): ExamAttempt[] {
	try {
		const data = localStorage.getItem(`exam-attempts:${subjectId}`);
		return data ? JSON.parse(data) : [];
	} catch {
		return [];
	}
}

function seenScoreKey(subjectId: string, topic: string) {
	return `topic-progress-seen:${subjectId}:${topic}`;
}

function getSeenScore(subjectId: string, topic: string, fallback: number) {
	try {
		const value = localStorage.getItem(seenScoreKey(subjectId, topic));
		return value === null || !Number.isFinite(Number(value))
			? fallback
			: Number(value);
	} catch {
		return fallback;
	}
}

export function markTopicProgressSeen(
	subjectId: string,
	topic: string,
	score: number,
) {
	try {
		const seen = getSeenScore(subjectId, topic, -Infinity);
		if (score > seen) {
			localStorage.setItem(seenScoreKey(subjectId, topic), String(score));
		}
	} catch {
		/* Progress can still be displayed when browser storage is unavailable. */
	}
}

export function saveAttempt(subjectId: string, attempt: ExamAttempt) {
	try {
		const attempts = getAttempts(subjectId);
		if (attempt.mode === "practice" && attempt.topic) {
			const topic = attempt.topic;
			const previousBest = attempts.reduce(
				(best, saved) =>
					saved.mode === "practice" && saved.topic === topic
						? Math.max(best, saved.score)
						: best,
				0,
			);
			if (attempt.score > previousBest) {
				// Existing progress is the baseline when the first new best is saved.
				if (getSeenScore(subjectId, topic, -Infinity) === -Infinity) {
					markTopicProgressSeen(subjectId, topic, previousBest);
				}
			}
		}
		attempts.push(attempt);
		localStorage.setItem(
			`exam-attempts:${subjectId}`,
			JSON.stringify(attempts),
		);
	} catch (e) {
		console.error("Failed to save attempt", e);
	}
}

export function clearTopicProgress(subjectId: string): number {
	try {
		const attempts = getAttempts(subjectId);
		const practiceAttempts = attempts.filter(
			(attempt) => attempt.mode === "practice",
		);

		if (practiceAttempts.length === 0) {
			return 0;
		}

		const remainingAttempts = attempts.filter(
			(attempt) => attempt.mode !== "practice",
		);
		if (remainingAttempts.length > 0) {
			localStorage.setItem(
				`exam-attempts:${subjectId}`,
				JSON.stringify(remainingAttempts),
			);
		} else {
			localStorage.removeItem(`exam-attempts:${subjectId}`);
		}

		for (const { topic } of practiceAttempts) {
			if (topic) localStorage.removeItem(seenScoreKey(subjectId, topic));
		}

		return practiceAttempts.length;
	} catch (e) {
		console.error("Failed to clear topic progress", e);
		return 0;
	}
}

export function getTopicProgress(
	subjectId: string,
	questions: { topic: string; points: number }[],
) {
	const attempts = getAttempts(subjectId).filter((a) => a.mode === "practice");
	const progress: Record<
		string,
		{ attempted: number; total: number; seen: number }
	> = {};

	// Initialize totals
	for (const q of questions) {
		if (!progress[q.topic]) {
			progress[q.topic] = { attempted: 0, total: 0, seen: 0 };
		}
		progress[q.topic].total += q.points;
	}

	// Calculate attempted from max score per topic across attempts
	const topicScores: Record<string, number> = {};
	for (const a of attempts) {
		if (a.topic) {
			if (a.score > (topicScores[a.topic] ?? 0)) {
				topicScores[a.topic] = a.score;
			}
		}
	}

	for (const [topic, score] of Object.entries(topicScores)) {
		if (progress[topic]) {
			progress[topic].attempted = score;
			progress[topic].seen = Math.min(
				score,
				getSeenScore(subjectId, topic, score),
			);
		}
	}

	return progress;
}
