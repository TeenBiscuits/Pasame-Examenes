import type { ExamAttempt } from "./types";

const attemptsCache = new Map<
	string,
	{ raw: string | null; attempts: ExamAttempt[] }
>();
const seenScoreCache = new Map<string, number | undefined>();
let storageListenerBound = false;

function ensureStorageListener() {
	if (storageListenerBound || typeof window === "undefined") return;
	storageListenerBound = true;
	window.addEventListener("storage", (event) => {
		if (event.key === null) {
			attemptsCache.clear();
			seenScoreCache.clear();
			return;
		}
		if (event.key.startsWith("exam-attempts:")) {
			attemptsCache.delete(event.key.slice("exam-attempts:".length));
		} else if (event.key.startsWith("topic-progress-seen:")) {
			seenScoreCache.delete(event.key);
		}
	});
}

function getAttempts(subjectId: string): ExamAttempt[] {
	ensureStorageListener();
	try {
		const raw = localStorage.getItem(`exam-attempts:${subjectId}`);
		const cached = attemptsCache.get(subjectId);
		if (cached && cached.raw === raw) return cached.attempts;
		const parsed: unknown = raw ? JSON.parse(raw) : [];
		const attempts = Array.isArray(parsed) ? (parsed as ExamAttempt[]) : [];
		attemptsCache.set(subjectId, { raw, attempts });
		return attempts;
	} catch {
		return [];
	}
}

function seenScoreKey(subjectId: string, topic: string) {
	return `topic-progress-seen:${subjectId}:${topic}`;
}

function getSeenScore(subjectId: string, topic: string, fallback: number) {
	ensureStorageListener();
	const key = seenScoreKey(subjectId, topic);
	if (seenScoreCache.has(key)) {
		const cached = seenScoreCache.get(key);
		return cached === undefined ? fallback : cached;
	}
	try {
		const value = localStorage.getItem(key);
		const parsed =
			value === null || !Number.isFinite(Number(value))
				? undefined
				: Number(value);
		seenScoreCache.set(key, parsed);
		return parsed === undefined ? fallback : parsed;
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
			const key = seenScoreKey(subjectId, topic);
			localStorage.setItem(key, String(score));
			seenScoreCache.set(key, score);
		}
	} catch {
		/* Progress can still be displayed when browser storage is unavailable. */
	}
}

export function saveAttempt(subjectId: string, attempt: ExamAttempt) {
	try {
		const attempts = [...getAttempts(subjectId)];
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
		const raw = JSON.stringify(attempts);
		localStorage.setItem(`exam-attempts:${subjectId}`, raw);
		attemptsCache.set(subjectId, { raw, attempts });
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
			const raw = JSON.stringify(remainingAttempts);
			localStorage.setItem(`exam-attempts:${subjectId}`, raw);
			attemptsCache.set(subjectId, { raw, attempts: remainingAttempts });
		} else {
			localStorage.removeItem(`exam-attempts:${subjectId}`);
			attemptsCache.set(subjectId, { raw: null, attempts: [] });
		}

		for (const { topic } of practiceAttempts) {
			if (topic) {
				const key = seenScoreKey(subjectId, topic);
				localStorage.removeItem(key);
				seenScoreCache.delete(key);
			}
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
