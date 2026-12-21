import type { Ref } from "react";
import { FilePlus, Ghost, PlusCircle2, SadSquare } from "reicon-react";
import { useT } from "../i18n/hooks";
import {
	getIndexedSubject,
	getSubjectInitialism,
	type searchCatalog,
} from "../lib/catalog-search";
import { LangLink } from "../lib/lang-link";
import type { AddSubjectModalHandle } from "./AddSubjectModal";
import { examIcons } from "./exam-icons";

const resultRowClass =
	"flex min-h-16 items-center gap-3 rounded-lg px-4 py-3 text-lg leading-snug sm:text-xl";

const resultCardClass = `${resultRowClass} border-border hover:bg-surface aria-selected:bg-accent-light aria-selected:text-accent-fg border`;

type SearchResult = ReturnType<typeof searchCatalog>[number];
type RequestedSubject = NonNullable<
	Parameters<AddSubjectModalHandle["open"]>[0]
>;

export interface CatalogSearchGroup {
	subjectPath: string;
	matches: SearchResult[];
	canAddExam: boolean;
}

interface CatalogSearchResultsProps {
	listId: string;
	listRef: Ref<HTMLDivElement>;
	groups: CatalogSearchGroup[];
	status: string;
	optionCount: number;
	activeIndex: number;
	hasQuery: boolean;
	onSelectResult: () => void;
	onAddSubject: () => void;
	onAddExam: () => void;
	onUnavailableSubject: (subject: RequestedSubject) => void;
}

export default function CatalogSearchResults({
	listId,
	listRef,
	groups,
	status,
	optionCount,
	activeIndex,
	hasQuery,
	onSelectResult,
	onAddSubject,
	onAddExam,
	onUnavailableSubject,
}: CatalogSearchResultsProps) {
	const translations = useT();
	const t = translations.search;
	let resultIndex = 0;

	return (
		<>
			<p
				className={
					status
						? `${resultRowClass} text-fg-muted mx-2 mt-2 shrink-0 font-semibold`
						: "sr-only"
				}
				role="status"
			>
				{status && (
					<span
						className="grid size-9 shrink-0 place-items-center"
						aria-hidden="true"
					>
						<Ghost size={30} />
					</span>
				)}
				{status}
			</p>
			<div
				ref={listRef}
				id={listId}
				role="listbox"
				hidden={!optionCount}
				aria-label={t.open}
				className="min-h-0 flex-auto overflow-y-auto overscroll-contain p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
			>
				{groups.map(({ subjectPath, matches, canAddExam }) => {
					const first = matches[0];
					if (first?.kind === "unavailableSubject" && first.courseCode) {
						const index = resultIndex++;
						const { title, courseCode } = first;
						return (
							<button
								data-ruido="open"
								key={first.path}
								type="button"
								id={`${listId}-${index}`}
								role="option"
								tabIndex={-1}
								aria-selected={index === activeIndex}
								aria-haspopup="dialog"
								onClick={() =>
									onUnavailableSubject({
										title,
										courseCode,
										initialism: getSubjectInitialism(title).toUpperCase(),
									})
								}
								className={`${resultCardClass} not-first:mt-4 w-full cursor-pointer text-start font-semibold`}
							>
								<SadSquare
									size={30}
									className="text-fg-muted mx-0.75 shrink-0"
									aria-hidden="true"
								/>
								{title}
							</button>
						);
					}
					const hasParent = first?.kind !== "subject";
					const parentIndex = resultIndex;
					const groupStart = parentIndex + Number(hasParent);
					const examOptionIndex = groupStart + matches.length;
					resultIndex = examOptionIndex + Number(canAddExam);
					const subject = getIndexedSubject(subjectPath);
					const subjectTitle = subject?.title;
					return (
						// biome-ignore lint/a11y/useSemanticElements: An ARIA group labels listbox options.
						<div
							key={
								first?.kind === "subject" ? first.path : `group-${subjectPath}`
							}
							role="group"
							aria-label={subjectTitle}
							className="space-y-2 not-first:mt-4"
						>
							{hasParent && (
								<LangLink
									id={`${listId}-${parentIndex}`}
									to={subjectPath}
									role="option"
									tabIndex={-1}
									data-search-parent
									aria-selected={activeIndex === parentIndex}
									onClick={onSelectResult}
									className={`${resultRowClass} border-fg-muted/60 text-fg hover:bg-surface aria-selected:bg-accent-light aria-selected:text-accent-fg border border-dashed font-semibold`}
								>
									<span
										aria-hidden="true"
										className="grid size-9 shrink-0 place-items-center text-3xl"
									>
										{subject?.icon}
									</span>
									{subjectTitle}
								</LangLink>
							)}
							{matches.map((result, offset) => {
								const isSubject = result.kind === "subject";
								const ExamIcon = result.examType && examIcons[result.examType];
								const index = groupStart + offset;
								return (
									<LangLink
										key={result.path}
										id={`${listId}-${index}`}
										to={result.path}
										role="option"
										tabIndex={-1}
										aria-selected={index === activeIndex}
										onClick={onSelectResult}
										className={`${resultCardClass} ${isSubject ? "font-semibold" : "ms-5"}`}
									>
										<span
											aria-hidden="true"
											className="grid size-9 shrink-0 place-items-center text-3xl"
										>
											{ExamIcon ? <ExamIcon size={30} /> : result.icon}
										</span>
										<span className="min-w-0 flex-1 wrap-break-word">
											{result.title}
										</span>
										{(result.kind === "topic" || result.kind === "exam") && (
											<span className="text-fg-muted shrink-0 text-sm">
												{result.kind === "exam" &&
												result.examType !== "official"
													? t.compilation
													: t[result.kind]}
											</span>
										)}
									</LangLink>
								);
							})}
							{canAddExam && (
								<div className="ms-5">
									<button
										data-ruido="select"
										data-ruido-emphasis="subtle"
										type="button"
										id={`${listId}-${examOptionIndex}`}
										role="option"
										tabIndex={-1}
										aria-selected={activeIndex === examOptionIndex}
										onClick={onAddExam}
										className={`${resultCardClass} w-full cursor-pointer text-start`}
									>
										<FilePlus
											size={30}
											className="shrink-0"
											aria-hidden="true"
										/>
										{translations.subjectHome.addExam}
									</button>
								</div>
							)}
						</div>
					);
				})}
				{hasQuery && (
					<div className={groups.length ? "mt-4" : undefined}>
						<button
							data-ruido="select"
							data-ruido-emphasis="subtle"
							type="button"
							id={`${listId}-${optionCount - 1}`}
							role="option"
							tabIndex={-1}
							aria-selected={activeIndex === optionCount - 1}
							onClick={onAddSubject}
							className={`${resultCardClass} w-full cursor-pointer text-start`}
						>
							<PlusCircle2 size={30} className="shrink-0" aria-hidden="true" />
							{translations.home.addSubject}
						</button>
					</div>
				)}
			</div>
		</>
	);
}
