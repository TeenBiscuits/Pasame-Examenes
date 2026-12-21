import { FilePdf, LinkSquare, TriangleWarning } from "reicon-react";
import type { Exam, QuestionType } from "../data/types";
import { useT } from "../i18n/hooks";
import { buildQuestionReportUrl } from "../lib/question-report";
import { track } from "../lib/umami";

function getOriginalMaterial(
	exam: Exam | undefined,
	subjectId: string,
): { href: string; kind: "pdf" | "link" } | null {
	if (!exam) return null;

	if (exam.hasPdf !== false) {
		return {
			href: `/exams/${subjectId}/Exam-${exam.id}.pdf`,
			kind: "pdf",
		};
	}

	if (exam.originalUrl) {
		return { href: exam.originalUrl, kind: "link" };
	}

	return null;
}

export default function Disclaimer({
	ref,
	subjectId,
	questionId,
	questionType,
	exam,
}: {
	ref?: React.Ref<HTMLDivElement>;
	subjectId: string;
	questionId: string;
	questionType: QuestionType;
	exam?: Exam;
}) {
	const t = useT();
	const originalMaterial = getOriginalMaterial(exam, subjectId);

	return (
		<div ref={ref} className="border-border mt-8 border-t pt-6">
			<p className="text-fg-muted text-xs leading-relaxed">
				{t.disclaimer.text}{" "}
				<a
					data-ruido="tap"
					data-ruido-emphasis="subtle"
					href={buildQuestionReportUrl(
						subjectId,
						questionId,
						questionType,
						t.questionCard.reportIssueTitle,
					)}
					target="_blank"
					rel="noopener noreferrer"
					className="text-fg-muted hover:text-incorrect-fg focus-visible:ring-incorrect-fg rounded text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none"
					onClick={() => {
						track("report_issue", {
							subjectId,
							source: "disclaimer",
						});
					}}
				>
					<TriangleWarning
						size={12}
						aria-hidden="true"
						className="mr-1 inline-block align-[-0.15em]"
					/>
					{t.disclaimer.reportLink}
				</a>
				{t.disclaimer.postLinkText}
				{originalMaterial && (
					<>
						{" "}
						{t.disclaimer.originalMaterialPrefix}{" "}
						<a
							data-ruido="tap"
							data-ruido-emphasis="subtle"
							href={originalMaterial.href}
							target="_blank"
							rel="noopener noreferrer"
							className="text-fg-muted hover:text-fg-secondary focus-visible:ring-accent rounded text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none"
						>
							{originalMaterial.kind === "pdf" ? (
								<FilePdf
									size={12}
									aria-hidden="true"
									className="mr-1 inline-block align-[-0.15em]"
								/>
							) : (
								<LinkSquare
									size={12}
									aria-hidden="true"
									className="mr-1 inline-block align-[-0.15em]"
								/>
							)}
							{t.disclaimer.originalMaterialLink}
						</a>
					</>
				)}
			</p>
		</div>
	);
}
