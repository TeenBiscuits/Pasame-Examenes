import { useCallback, useState } from "react";
import { Search4 } from "reicon-react";
import { useT } from "../i18n/hooks";
import {
	useCommandHandlers,
	useKeyboardCommands,
} from "../lib/keyboard-commands";
import { captureException } from "../lib/umami";
import CommandShortcut from "./CommandShortcut";

const loadSearchDialogContent = () => import("./SearchDialogContent");

export function preloadSearchDialog() {
	void loadSearchDialogContent().catch(captureException);
}

export default function SearchDialog() {
	const t = useT().search;
	const { assignments } = useKeyboardCommands();
	const [Content, setContent] = useState<
		typeof import("./SearchDialogContent")["default"] | null
	>(null);
	const [open, setOpen] = useState(false);
	const [openRequest, setOpenRequest] = useState(0);

	const openSearch = useCallback(() => {
		void loadSearchDialogContent()
			.then((module) => {
				if (!module) return;
				setContent(() => module.default);
				setOpen(true);
				setOpenRequest((current) => current + 1);
			})
			.catch(captureException);
	}, []);

	const handleCloseComplete = useCallback(() => {
		setOpen(false);
		setContent(null);
	}, []);

	useCommandHandlers("search", { "open-search": openSearch });

	return (
		<>
			<button
				type="button"
				className="border-border hover:bg-surface focus-visible:ring-accent inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none sm:w-auto sm:px-3 lg:min-w-64 lg:justify-start lg:font-medium"
				onPointerEnter={preloadSearchDialog}
				onFocus={preloadSearchDialog}
				onClick={openSearch}
				aria-label={t.open}
				aria-haspopup="dialog"
				aria-expanded={open}
			>
				<Search4 size={24} aria-hidden="true" />
				<span className="hidden sm:inline">{t.open}</span>
				<CommandShortcut
					assignment={assignments["open-search"]}
					className="hidden sm:inline-block lg:ms-auto"
				/>
			</button>
			{Content && (
				<Content
					openRequest={openRequest}
					onCloseComplete={handleCloseComplete}
				/>
			)}
		</>
	);
}
