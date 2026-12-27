import type { Question } from "../data/types";
import {
	containsMathSyntax,
	loadMathPlugins,
	loadSyntaxHighlighter,
} from "./markdown-preload";

const FENCED_CODE_RE = /```[\w-]+[\s\S]*?```/;

function scanValueFeatures(
	value: unknown,
	features: { hasMath: boolean; hasCode: boolean },
) {
	if (features.hasMath && features.hasCode) return;
	if (typeof value === "string") {
		if (!features.hasMath && containsMathSyntax(value)) {
			features.hasMath = true;
		}
		if (!features.hasCode && FENCED_CODE_RE.test(value)) {
			features.hasCode = true;
		}
		return;
	}
	if (Array.isArray(value)) {
		for (const item of value) {
			scanValueFeatures(item, features);
			if (features.hasMath && features.hasCode) return;
		}
		return;
	}
	if (value && typeof value === "object") {
		for (const nested of Object.values(value)) {
			scanValueFeatures(nested, features);
			if (features.hasMath && features.hasCode) return;
		}
	}
}

export async function preloadSimulatorDependencies(
	questions: Question[],
	kind?: "practice" | "exam",
): Promise<void> {
	// Never block route transitions on the optional onboarding tour.
	void import("./tour").then(({ preloadTour }) => preloadTour(kind));

	const firstQuestionFeatures = { hasMath: false, hasCode: false };
	if (questions[0]) {
		scanValueFeatures(questions[0], firstQuestionFeatures);
	}

	const allFeatures = { ...firstQuestionFeatures };
	for (let i = 1; i < questions.length; i++) {
		scanValueFeatures(questions[i], allFeatures);
		if (allFeatures.hasMath && allFeatures.hasCode) break;
	}

	if (allFeatures.hasCode) {
		void loadSyntaxHighlighter();
	}

	if (firstQuestionFeatures.hasMath) {
		await loadMathPlugins();
	} else if (allFeatures.hasMath) {
		void loadMathPlugins();
	}
}
