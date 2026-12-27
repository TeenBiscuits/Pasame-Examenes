import { bind, play } from "@anaarsonist/ruido";
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { Backspace, Search4, XSquare } from "reicon-react";
import { useT } from "../i18n/hooks";
import { findContributionSubject, searchCatalog } from "../lib/catalog-search";
import {
	closeDialog,
	showDialog,
	useDialogClose,
	useDialogDismiss,
} from "../lib/dialog";
import AddExamModal, { type AddExamModalHandle } from "./AddExamModal";
import AddSubjectModal, { type AddSubjectModalHandle } from "./AddSubjectModal";
import CatalogSearchResults, {
	type CatalogSearchGroup,
} from "./CatalogSearchResults";

const fieldActionClass =
	"text-fg-muted hover:bg-surface hover:text-fg focus-visible:ring-accent inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-[color,background-color,scale] duration-150 ease-out focus-visible:ring-2 focus-visible:outline-none active:scale-[0.96]";

type SearchResult = ReturnType<typeof searchCatalog>[number];

function groupResults(
	results: SearchResult[],
	contributionSubjectPath?: string,
) {
	const subjects: CatalogSearchGroup[] = [];
	const unavailableSubjects: CatalogSearchGroup[] = [];
	const content = new Map<string, SearchResult[]>();

	for (const result of results) {
		const subjectPath = result.path.split("/", 2).join("/");
		if (result.kind === "subject") {
			subjects.push({ subjectPath, matches: [result], canAddExam: false });
		} else if (result.kind === "unavailableSubject") {
			unavailableSubjects.push({
				subjectPath,
				matches: [result],
				canAddExam: false,
			});
		} else {
			const matches = content.get(subjectPath) ?? [];
			matches.push(result);
			content.set(subjectPath, matches);
		}
	}
	if (contributionSubjectPath && !content.has(contributionSubjectPath)) {
		content.set(contributionSubjectPath, []);
	}

	return [
		...subjects,
		...Array.from(content, ([subjectPath, matches]) => ({
			subjectPath,
			matches,
			canAddExam: subjectPath === contributionSubjectPath,
		})),
		...unavailableSubjects,
	];
}

export default function SearchDialogContent({
	openRequest,
	onCloseComplete,
}: {
	openRequest: number;
	onCloseComplete: () => void;
}) {
	const t = useT().search;
	const listId = useId();
	const dialogRef = useRef<HTMLDialogElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLDivElement>(null);
	const addSubjectRef = useRef<AddSubjectModalHandle>(null);
	const unavailableSubjectRef = useRef<AddSubjectModalHandle>(null);
	const addExamRef = useRef<AddExamModalHandle>(null);
	const [query, setQuery] = useState("");
	const [active, setActive] = useState(-1);
	const results = searchCatalog(query);
	const contributionSubject = findContributionSubject(query);
	const groups = groupResults(results, contributionSubject?.path);
	const hasQuery = Boolean(query.trim());
	const parentCount = groups.filter(
		({ matches }) =>
			matches[0]?.kind !== "subject" &&
			matches[0]?.kind !== "unavailableSubject",
	).length;
	const optionCount =
		results.length +
		parentCount +
		Number(Boolean(contributionSubject)) +
		Number(hasQuery);
	const activeIndex = Math.min(active, optionCount - 1);
	const status = hasQuery && !results.length ? t.empty : "";

	useEffect(() => {
		const dialog = dialogRef.current;
		if (dialog) return bind(dialog);
	}, []);

	useEffect(() => {
		if (openRequest <= 0) return;
		if (!dialogRef.current?.open) {
			showDialog(dialogRef.current);
			play("open");
		}
		inputRef.current?.focus();
	}, [openRequest]);

	useDialogDismiss(dialogRef);
	useDialogClose(dialogRef, () => {
		setQuery("");
		setActive(-1);
		onCloseComplete();
	});

	function dismissSearch() {
		closeDialog(dialogRef.current);
	}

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
			const selected =
				activeIndex >= 0
					? options?.[activeIndex]
					: listRef.current?.querySelector<HTMLElement>(
							'[role="option"]:not([data-search-parent])',
						);
			selected?.click();
		}
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			const next =
				event.key === "ArrowDown"
					? (activeIndex + 1) % optionCount
					: activeIndex < 1
						? optionCount - 1
						: activeIndex - 1;
			play("select", { emphasis: "subtle" });
			setActive(next);
			options?.[next]?.scrollIntoView({ block: "nearest" });
		}
	}

	return (
		<>
			<dialog
				ref={dialogRef}
				closedby="any"
				aria-label={t.open}
				className="safe-area-top bg-surface-alt text-fg border-border fixed inset-x-0 top-0 bottom-auto mx-auto my-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden backdrop:bg-black/50 open:flex sm:top-(--search-dialog-top) sm:h-auto sm:max-h-[calc(100dvh_-_var(--search-dialog-top)_-_1rem)] sm:w-[min(36rem,calc(100%_-_2rem))] sm:rounded-xl sm:border sm:shadow-xl sm:[--search-dialog-top:clamp(1rem,16dvh,8rem)]"
				onKeyDown={(event) => event.stopPropagation()}
			>
				<div
					className={`border-border flex shrink-0 items-center gap-3 px-4 py-2 sm:px-4.5 ${optionCount ? "border-b" : ""}`}
				>
					<Search4
						size={24}
						className="text-fg-muted shrink-0"
						aria-hidden="true"
					/>
					<input
						data-ruido="type"
						data-ruido-emphasis="subtle"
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
					<div className="-me-2.5 flex shrink-0 items-center">
						{query && (
							<button
								data-ruido="tap"
								data-ruido-emphasis="subtle"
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
							data-ruido="close"
							type="button"
							aria-label={t.close}
							onClick={dismissSearch}
							className={fieldActionClass}
						>
							<XSquare size={24} aria-hidden="true" />
						</button>
					</div>
				</div>
				<CatalogSearchResults
					listId={listId}
					listRef={listRef}
					groups={groups}
					status={status}
					optionCount={optionCount}
					activeIndex={activeIndex}
					hasQuery={hasQuery}
					onSelectResult={dismissSearch}
					onAddSubject={() => addSubjectRef.current?.open()}
					onAddExam={() => addExamRef.current?.open()}
					onUnavailableSubject={(subject) =>
						unavailableSubjectRef.current?.open(subject)
					}
				/>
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
