import { type KeyboardEvent, useId, useRef, useState } from "react";
import {
	Backspace,
	FilePlus,
	HelpCircle,
	PlusCircle2,
	Search,
	XSquare,
} from "reicon-react";
import { useT } from "../i18n/hooks";
import {
	catalogSearchIndex,
	findContributionSubject,
	getSubjectInitialism,
	searchCatalog,
} from "../lib/catalog-search";
import {
	closeDialog,
	showDialog,
	useDialogClose,
	useDialogDismiss,
} from "../lib/dialog";
import {
	useCommandHandlers,
	useKeyboardCommands,
} from "../lib/keyboard-commands";
import { LangLink } from "../lib/lang-link";
import AddExamModal, { type AddExamModalHandle } from "./AddExamModal";
import AddSubjectModal, { type AddSubjectModalHandle } from "./AddSubjectModal";
import CommandShortcut from "./CommandShortcut";
import { examIcons } from "./exam-icons";

const fieldActionClass =
	"text-fg-muted hover:text-fg hover:bg-surface focus-visible:ring-accent grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg p-0 hover:shadow-sm focus-visible:ring-2 focus-visible:outline-none";

const resultCardClass =
	"border-border hover:bg-surface aria-selected:bg-accent-light aria-selected:text-accent-fg flex min-h-16 items-center gap-3 rounded-lg border px-4 py-3 text-lg leading-snug sm:text-xl";

type SearchResult = ReturnType<typeof searchCatalog>[number];

function groupResults(results: SearchResult[]) {
	const groups = new Map<string, SearchResult[]>();

	for (const result of results) {
		const subjectPath = result.path.split("/", 2).join("/");
		const group = groups.get(subjectPath) ?? [];
		if (result.kind === "subject") group.unshift(result);
		else group.push(result);
		groups.set(subjectPath, group);
	}

	return groups;
}

export default function SearchDialog() {
	const translations = useT();
	const t = translations.search;
	const { assignments } = useKeyboardCommands();
	const listId = useId();
	const dialogRef = useRef<HTMLDialogElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLDivElement>(null);
	const addSubjectRef = useRef<AddSubjectModalHandle>(null);
	const unavailableSubjectRef = useRef<AddSubjectModalHandle>(null);
	const addExamRef = useRef<AddExamModalHandle>(null);
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [active, setActive] = useState(-1);
	const groups = groupResults(searchCatalog(query));
	const resultCount = [...groups.values()].reduce(
		(count, matches) => count + matches.length,
		0,
	);
	const contributionSubject = findContributionSubject(query);
	const hasQuery = Boolean(query.trim());
	if (contributionSubject && !groups.has(contributionSubject.path)) {
		groups.set(contributionSubject.path, []);
	}
	const optionCount =
		resultCount + Number(Boolean(contributionSubject)) + Number(hasQuery);
	const activeIndex = Math.min(active, optionCount - 1);
	const status = hasQuery && !resultCount ? t.empty : "";

	useDialogDismiss(dialogRef);
	useDialogClose(dialogRef, () => {
		setOpen(false);
		setQuery("");
		setActive(-1);
	});

	function openSearch() {
		if (!dialogRef.current?.open) {
			showDialog(dialogRef.current);
			setOpen(true);
		}
		inputRef.current?.focus();
	}

	useCommandHandlers("search", { "open-search": openSearch });

	function updateQuery(value: string) {
		setQuery(value);
		setActive(-1);
		if (listRef.current) listRef.current.scrollTop = 0;
	}

	function handleInputKey(event: KeyboardEvent<HTMLInputElement>) {
		if (event.nativeEvent.isComposing || !optionCount) return;
		const options =
			listRef.current?.querySelectorAll<HTMLElement>('[role="option"]');

		if (event.key === "Enter") {
			event.preventDefault();
			options?.[Math.max(0, activeIndex)]?.click();
		}
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			const next =
				event.key === "ArrowDown"
					? (activeIndex + 1) % optionCount
					: activeIndex < 1
						? optionCount - 1
						: activeIndex - 1;
			setActive(next);
			options?.[next]?.scrollIntoView({ block: "nearest" });
		}
	}

	let resultIndex = 0;

	return (
		<>
			<button
				type="button"
				className="border-border hover:bg-surface focus-visible:ring-accent inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border focus-visible:ring-2 focus-visible:outline-none sm:w-auto sm:px-3"
				onClick={openSearch}
				aria-label={t.open}
				aria-haspopup="dialog"
				aria-expanded={open}
			>
				<Search size={24} aria-hidden="true" />
				<span className="hidden sm:inline">{t.open}</span>
				<CommandShortcut
					assignment={assignments["open-search"]}
					className="hidden sm:inline-block"
				/>
			</button>
			<dialog
				ref={dialogRef}
				closedby="any"
				aria-label={t.open}
				className="safe-area-top bg-surface-alt text-fg border-border fixed inset-x-0 top-0 bottom-auto mx-auto my-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden backdrop:bg-black/50 open:flex sm:top-(--search-dialog-top) sm:h-auto sm:max-h-[calc(100dvh_-_var(--search-dialog-top)_-_1rem)] sm:w-[min(36rem,calc(100%_-_2rem))] sm:rounded-xl sm:border sm:shadow-xl sm:[--search-dialog-top:clamp(1rem,16dvh,8rem)]"
				onKeyDown={(event) => event.stopPropagation()}
			>
				<div className="border-border flex shrink-0 items-center gap-3 border-b px-4 py-2">
					<Search
						size={24}
						className="text-fg-muted shrink-0"
						aria-hidden="true"
					/>
					<input
						ref={inputRef}
						type="text"
						inputMode="search"
						role="combobox"
						aria-label={t.placeholder}
						aria-autocomplete="list"
						aria-expanded={optionCount > 0}
						aria-controls={listId}
						aria-activedescendant={
							activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined
						}
						placeholder={t.placeholder}
						autoComplete="off"
						maxLength={200}
						value={query}
						onChange={(event) => updateQuery(event.target.value)}
						onKeyDown={handleInputKey}
						className="placeholder:text-fg-muted min-w-0 flex-1 bg-transparent py-2 text-base outline-none"
					/>
					<div className="-me-2.5 flex shrink-0 items-center gap-1">
						{query && (
							<button
								type="button"
								aria-label={t.clear}
								onClick={() => {
									inputRef.current?.focus();
									updateQuery("");
								}}
								className={fieldActionClass}
							>
								<Backspace size={24} aria-hidden="true" />
							</button>
						)}
						<button
							type="button"
							aria-label={t.close}
							onClick={() => closeDialog(dialogRef.current)}
							className={fieldActionClass}
						>
							<XSquare size={24} aria-hidden="true" />
						</button>
					</div>
				</div>
				<p
					className={status ? "text-fg-muted px-4 py-5 text-sm" : "sr-only"}
					role="status"
				>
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
					{[...groups].map(([subjectPath, matches]) => {
						const first = matches[0];
						if (first?.kind === "unavailableSubject" && first.courseCode) {
							const index = resultIndex++;
							const { title, courseCode } = first;
							return (
								<button
									key={first.path}
									type="button"
									id={`${listId}-${index}`}
									role="option"
									tabIndex={-1}
									aria-selected={index === activeIndex}
									aria-haspopup="dialog"
									onClick={() =>
										unavailableSubjectRef.current?.open({
											title,
											courseCode,
											initialism: getSubjectInitialism(title).toUpperCase(),
										})
									}
									className={`${resultCardClass} not-first:mt-4 w-full cursor-pointer text-start font-semibold`}
								>
									<HelpCircle
										size={30}
										className="text-fg-muted mx-0.75 shrink-0"
										aria-hidden="true"
									/>
									{title}
								</button>
							);
						}
						const canAddExam = subjectPath === contributionSubject?.path;
						const groupStart = resultIndex;
						const examOptionIndex = groupStart + matches.length;
						resultIndex = examOptionIndex + Number(canAddExam);
						const subject = catalogSearchIndex.find(
							(entry) => entry.path === subjectPath,
						);
						const subjectTitle = subject?.title;
						return (
							// biome-ignore lint/a11y/useSemanticElements: An ARIA group labels listbox options.
							<div
								key={subjectPath}
								role="group"
								aria-label={subjectTitle}
								className="space-y-2 not-first:mt-4"
							>
								{first?.kind !== "subject" && (
									<div className="border-fg-muted/60 text-fg flex min-h-16 items-center gap-3 rounded-lg border border-dashed px-4 py-3 text-lg leading-snug font-semibold sm:text-xl">
										<span
											aria-hidden="true"
											className="grid size-9 shrink-0 place-items-center text-3xl"
										>
											{subject?.icon}
										</span>
										{subjectTitle}
									</div>
								)}
								{matches.map((result, offset) => {
									const isSubject = result.kind === "subject";
									const ExamIcon =
										result.examType && examIcons[result.examType];
									const index = groupStart + offset;
									return (
										<LangLink
											key={result.path}
											id={`${listId}-${index}`}
											to={result.path}
											role="option"
											tabIndex={-1}
											aria-selected={index === activeIndex}
											onClick={() => closeDialog(dialogRef.current)}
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
											type="button"
											id={`${listId}-${examOptionIndex}`}
											role="option"
											tabIndex={-1}
											aria-selected={activeIndex === examOptionIndex}
											onClick={() => addExamRef.current?.open()}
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
						<div className={groups.size ? "mt-4" : undefined}>
							<button
								type="button"
								id={`${listId}-${optionCount - 1}`}
								role="option"
								tabIndex={-1}
								aria-selected={activeIndex === optionCount - 1}
								onClick={() => addSubjectRef.current?.open()}
								className={`${resultCardClass} w-full cursor-pointer text-start`}
							>
								<PlusCircle2
									size={30}
									className="shrink-0"
									aria-hidden="true"
								/>
								{translations.home.addSubject}
							</button>
						</div>
					)}
				</div>
			</dialog>
			<AddSubjectModal
				ref={addSubjectRef}
				onClose={() => inputRef.current?.focus()}
			/>
			<AddSubjectModal
				ref={unavailableSubjectRef}
				onClose={() => inputRef.current?.focus()}
			/>
			{contributionSubject && (
				<AddExamModal
					ref={addExamRef}
					subjectId={contributionSubject.path.slice(1)}
					subjectName={contributionSubject.title}
					onClose={() => inputRef.current?.focus()}
				/>
			)}
		</>
	);
}
