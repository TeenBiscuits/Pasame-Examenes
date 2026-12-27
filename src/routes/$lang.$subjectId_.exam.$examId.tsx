import { createFileRoute } from "@tanstack/react-router";
import { isLang } from "../i18n/context-value";
import { preloadSimulatorDependencies } from "../lib/route-preloads";
import { createPageHead } from "../seo/head";
import { buildExamMeta } from "../seo/meta";
import { getQuestionsByExam } from "../subjects";
import { examRouteData } from "./-route-data";

export const Route = createFileRoute("/$lang/$subjectId_/exam/$examId")({
	pendingMs: 120,
	pendingMinMs: 150,
	loader: async ({ params }) => {
		const routeData = await examRouteData(params.subjectId, params.examId);
		void getQuestionsByExam(params.subjectId, params.examId)
			.then((questions) => preloadSimulatorDependencies(questions, "exam"))
			.catch(() => {});
		return routeData;
	},
	head: async ({ params, loaderData }) => {
		if (!loaderData) return {};
		const lang = isLang(params.lang) ? params.lang : "es";
		return createPageHead(
			await buildExamMeta(
				lang,
				loaderData.subject,
				loaderData.exam,
				loaderData.stats,
			),
			false,
		);
	},
});
