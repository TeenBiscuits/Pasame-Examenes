import { type ReactNode, useId, useRef } from "react";
import { Eye, FileDownload, FileText } from "reicon-react";
import type { Topic } from "../data/types";
import { useT } from "../i18n/hooks";
import { closeDialog, showDialog, useDialogDismiss } from "../lib/dialog";
import { isIndexableSubject } from "../subjects/visibility";
import { ModalHeader, wideModalDialogClass } from "./Modal";

const actionClass =
	"text-fg-muted hover:text-accent-fg focus-visible:ring-accent inline-flex items-center gap-1.5 rounded px-2 py-1 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none";

function WuolahDownload({
	href,
	label,
	description,
	topicLabel,
}: {
	href: string;
	label: string;
	description: ReactNode;
	topicLabel?: string;
}) {
	return (
		<div className="bg-accent/10 mb-2 flex basis-full flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-lg px-3 py-2 sm:flex-nowrap">
			<p className="text-fg-secondary text-sm">{description}</p>
			<a
				href={href}
				target="_blank"
				rel="sponsored noopener"
				className="text-accent-fg hover:underline focus-visible:ring-accent inline-flex items-center gap-1.5 rounded px-2 py-1 text-sm font-semibold focus-visible:ring-2 focus-visible:outline-none sm:shrink-0 sm:whitespace-nowrap"
				aria-label={topicLabel ? `${label}: ${topicLabel}` : undefined}
				data-ruido="tap"
				data-ruido-emphasis="subtle"
			>
				<FileDownload className="size-4 shrink-0" aria-hidden="true" />
				{label}
			</a>
		</div>
	);
}

export default function TopicPdfButton({
	subjectId,
	topics,
	wuolahUrl,
}: {
	subjectId: string;
	wuolahUrl?: string;
	topics: readonly Pick<Topic, "key" | "label" | "icon" | "wuolahUrl">[];
}) {
	const t = useT().topicPdf;
	const dialogRef = useRef<HTMLDialogElement>(null);
	const titleId = useId();
	const descriptionId = useId();
	useDialogDismiss(dialogRef);

	if (!isIndexableSubject(subjectId) || !topics.length) return null;

	const support = (
		<>
			{t.wuolahSponsored} · <strong>{t.wuolahSupport}</strong>
		</>
	);
	const title = topics.length === 1 ? t.single : t.multiple;
	const topicList = (
		<ul className="divide-border divide-y">
			{topics.map((topic) => {
				const filename = `${subjectId}-${topic.key}.pdf`;
				const href = `/pdfs/${subjectId}/${filename}`;
				return (
					<li
						key={topic.key}
						className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2"
					>
						<span className="text-fg min-w-0 text-sm font-medium">
							<span aria-hidden="true">{topic.icon}</span> {topic.label}
						</span>
						<div className="ml-auto flex flex-wrap items-center">
							<a
								href={href}
								target="_blank"
								rel="noopener"
								className={actionClass}
								aria-label={`${t.view}: ${topic.label}`}
								data-ruido="tap"
								data-ruido-emphasis="subtle"
							>
								<Eye className="size-4 shrink-0" aria-hidden="true" />
								{t.view}
							</a>
							<a
								href={href}
								download={filename}
								className={actionClass}
								aria-label={`${t.download}: ${topic.label}`}
								data-ruido="tap"
								data-ruido-emphasis="subtle"
							>
								<FileDownload className="size-4 shrink-0" aria-hidden="true" />
								{t.download}
							</a>
						</div>
						{topic.wuolahUrl && (
							<WuolahDownload
								href={topic.wuolahUrl}
								label={t.wuolahDownload}
								description={support}
								topicLabel={topic.label}
							/>
						)}
					</li>
				);
			})}
		</ul>
	);
	return (
		<>
			<button
				data-ruido="open"
				data-ruido-emphasis="subtle"
				type="button"
				className={actionClass}
				aria-label={title}
				aria-haspopup="dialog"
				onClick={() => showDialog(dialogRef.current)}
			>
				<FileText className="size-4 shrink-0" aria-hidden="true" />
				{topics.length === 1 ? "PDF" : "PDFs"}
			</button>
			<dialog
				ref={dialogRef}
				closedby="any"
				className={wideModalDialogClass}
				aria-labelledby={titleId}
				aria-describedby={descriptionId}
			>
				<ModalHeader
					titleId={titleId}
					closeLabel={t.close}
					onClose={() => closeDialog(dialogRef.current)}
				>
					<FileText className="size-5 shrink-0" aria-hidden="true" />
					{title}
				</ModalHeader>
				<p id={descriptionId} className="text-fg-secondary mb-3 text-sm">
					{t.solutionsAtEnd}
				</p>
				{wuolahUrl && (
					<WuolahDownload
						href={wuolahUrl}
						label={t.wuolahDownloadAll}
						description={support}
					/>
				)}
				{wuolahUrl ? (
					<details className="mt-3">
						<summary className="text-fg-secondary hover:text-accent-fg focus-visible:ring-accent cursor-pointer rounded py-2 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none">
							{t.individualDownloads}
						</summary>
						{topicList}
					</details>
				) : (
					topicList
				)}
			</dialog>
		</>
	);
}
