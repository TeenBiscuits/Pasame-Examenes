import type { Exam, SubjectMeta } from "../data/types";

export function hasAuthorizedExamContent(subject: SubjectMeta): boolean {
	return subject.contentPolicy === "authorized-exams";
}

export function isDaypoExam(exam: Pick<Exam, "originalUrl">): boolean {
	return /^https?:\/\/(?:www\.)?daypo\.com(?:[/:?#]|$)/i.test(
		exam.originalUrl ?? "",
	);
}

export function getExamType(
	subject: SubjectMeta,
	exam: Pick<Exam, "originalUrl">,
) {
	if (isDaypoExam(exam)) return "daypo";
	return hasAuthorizedExamContent(subject) ? "official" : "compilation";
}
