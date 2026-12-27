import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { AngleRight, Eye, FileDownload, FileText } from "reicon-react";
import type { Topic } from "../data/types";
import { useT } from "../i18n/hooks";
import {
	closeDialog,
	showDialog,
	useDialogClose,
	useDialogDismiss,
} from "../lib/dialog";
import { playCardHover } from "../lib/sound";
import { track } from "../lib/umami";
import { isIndexableSubject } from "../subjects/visibility";
import { ModalHeader, wideModalDialogClass } from "./Modal";

const actionClass =
	"text-fg-muted hover:text-accent-fg focus-visible:ring-accent inline-flex items-center gap-1.5 rounded px-2 py-1 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none";

function WuolahDownload({
	href,
	subjectId,
	topic,
	label,
	description,
	topicLabel,
}: {
	href: string;
	subjectId: string;
	topic: string;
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
				onClick={() =>
					track("wuolah_click", { subjectId, scope: "topic", topic })
				}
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

function TopicPdfDialog({
	subjectId,
	topics,
	wuolahUrl,
	title,
	openRequest,
	onCloseComplete,
}: {
	subjectId: string;
	wuolahUrl?: string;
	topics: readonly Pick<Topic, "key" | "label" | "icon" | "wuolahUrl">[];
	title: string;
	openRequest: number;
	onCloseComplete: () => void;
}) {
	const t = useT().topicPdf;
	const dialogRef = useRef<HTMLDialogElement>(null);
	const titleId = useId();
	const descriptionId = useId();
	const downloadsId = useId();

	useEffect(() => {
		if (openRequest > 0) showDialog(dialogRef.current);
	}, [openRequest]);

	useDialogDismiss(dialogRef);
	useDialogClose(dialogRef, onCloseComplete);

	const support = (
		<>
			<strong>{t.wuolahSupport}</strong> · {t.wuolahSponsored}
		</>
	);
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
								onClick={() =>
									track("pdf_view", { subjectId, topic: topic.key })
								}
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
								onClick={() =>
									track("pdf_download", { subjectId, topic: topic.key })
								}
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
								subjectId={subjectId}
								topic={topic.key}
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
			{wuolahUrl ? (
				<>
					<a
						href={wuolahUrl}
						target="_blank"
						rel="sponsored noopener"
						onClick={() =>
							track("wuolah_click", { subjectId, scope: "subject" })
						}
						data-ruido="tap"
						data-ruido-emphasis="subtle"
						onPointerEnter={(event) => playCardHover(event.pointerType)}
						className="interactive-card group border-accent/20 bg-accent/5 hover:border-accent/40 hover:bg-accent/10 focus-visible:ring-accent block overflow-hidden rounded-xl border hover:shadow-md focus-visible:ring-2 focus-visible:outline-none"
					>
						<img
							src={`/pdf-previews/${subjectId}.webp`}
							alt=""
							width={960}
							height={312}
							loading="lazy"
							decoding="async"
							className="block aspect-[2/1] w-full object-cover object-top sm:aspect-auto sm:h-auto"
						/>
						<div className="border-accent/15 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t px-3 py-2.5 text-sm sm:flex-nowrap">
							<span className="text-fg-secondary">{support}</span>
							<span className="text-accent-fg inline-flex items-center gap-1.5 font-semibold group-hover:underline sm:shrink-0">
								<FileDownload className="size-4 shrink-0" aria-hidden="true" />
								{t.wuolahDownloadAll}
							</span>
						</div>
					</a>
					<iframe
						src="https://github.com/sponsors/TeenBiscuits/card"
						title="GitHub Sponsors · TeenBiscuits"
						sandbox="allow-top-navigation-by-user-activation allow-popups allow-popups-to-escape-sandbox"
						width={600}
						height={225}
						loading="lazy"
						className="mx-auto mt-4 mb-4 block w-full max-w-[600px] border-0 min-[375px]:max-sm:mb-1 min-[375px]:max-sm:h-48 sm:h-28 md:mb-1 md:h-20"
					/>
					<details className="group">
						<summary
							aria-labelledby={downloadsId}
							className="text-fg-muted hover:text-accent-fg focus-visible:ring-accent flex cursor-pointer list-none items-center gap-x-3 rounded pb-2 text-sm focus-visible:ring-2 focus-visible:outline-none [&::-webkit-details-marker]:hidden"
						>
							<span
								id={downloadsId}
								className="inline-flex items-center gap-1.5 font-medium"
							>
								<AngleRight
									className="size-4 shrink-0 group-open:rotate-90 motion-safe:transition-transform"
									aria-hidden="true"
								/>
								{t.individualDownloads}
							</span>
							<span
								id={descriptionId}
								className="text-fg-muted ml-auto text-right text-xs"
							>
								{t.solutionsAtEnd}
							</span>
						</summary>
						{topicList}
					</details>
				</>
			) : (
				<>
					{topicList}
					<p
						id={descriptionId}
						className="text-fg-muted mt-3 text-right text-xs"
					>
						{t.solutionsAtEnd}
					</p>
				</>
			)}
		</dialog>
	);
}

export default function TopicPdfButton({
	subjectId,
	topics,
	wuolahUrl,
	showDesktopLabel = false,
}: {
	subjectId: string;
	wuolahUrl?: string;
	showDesktopLabel?: boolean;
	topics: readonly Pick<Topic, "key" | "label" | "icon" | "wuolahUrl">[];
}) {
	const t = useT().topicPdf;
	const [mounted, setMounted] = useState(false);
	const [openRequest, setOpenRequest] = useState(0);

	if (!isIndexableSubject(subjectId) || !topics.length) return null;

	const title = topics.length === 1 ? t.single : t.multiple;
	return (
		<>
			<button
				data-ruido="open"
				data-ruido-emphasis="subtle"
				type="button"
				className={actionClass}
				aria-label={showDesktopLabel ? undefined : title}
				aria-haspopup="dialog"
				onClick={() => {
					setMounted(true);
					setOpenRequest((current) => current + 1);
				}}
			>
				<FileText className="size-4 shrink-0" aria-hidden="true" />
				{showDesktopLabel ? (
					<>
						<span className="md:hidden">PDF</span>
						<span className="hidden md:inline">{t.downloadAsPdf}</span>
					</>
				) : (
					"PDF"
				)}
			</button>
			{mounted && (
				<TopicPdfDialog
					subjectId={subjectId}
					topics={topics}
					wuolahUrl={wuolahUrl}
					title={title}
					openRequest={openRequest}
					onCloseComplete={() => setMounted(false)}
				/>
			)}
		</>
	);
}
