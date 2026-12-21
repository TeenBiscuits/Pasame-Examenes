import type { QuestionType } from "../data/types";

// GitHub expects the exact option from .github/ISSUE_TEMPLATE/report-question.yml.
const reportQuestionTypes: Record<QuestionType, string> = {
	mc: "Opción múltiple (mc)",
	text: "Texto (text)",
	"multiple-text": "Texto con varias partes (multiple-text)",
	matching: "Emparejamiento (matching)",
	fill: "Rellenar huecos (fill)",
	"table-fill": "Rellenar tablas (table-fill)",
	trace: "Traza (trace)",
	"state-table": "Tabla de estados (state-table)",
};

export function buildQuestionReportUrl(
	subjectId: string,
	questionId: string,
	questionType: QuestionType,
	reportTitle: string,
): string {
	const base = "https://github.com/TeenBiscuits/Pasame-Examenes/issues/new";
	const params = new URLSearchParams({
		template: "report-question.yml",
		title: `[${reportTitle}] ${questionId}`,
		subject: subjectId,
		"question-id": questionId,
		"question-type": reportQuestionTypes[questionType],
	});
	return `${base}?${params}`;
}
