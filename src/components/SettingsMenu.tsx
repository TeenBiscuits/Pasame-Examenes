import { useCallback, useState } from "react";
import { Gear } from "reicon-react";
import { useT } from "../i18n/hooks";
import { useCommandHandlers } from "../lib/keyboard-commands";
import { captureException, track } from "../lib/umami";
import type { SettingsTab } from "./SettingsDialogContent";

const loadSettingsDialogContent = () => import("./SettingsDialogContent");

function preloadSettingsDialog() {
	void loadSettingsDialogContent().catch(captureException);
}

export default function SettingsMenu() {
	const t = useT();
	const [Content, setContent] = useState<
		typeof import("./SettingsDialogContent")["default"] | null
	>(null);
	const [open, setOpen] = useState(false);
	const [openRequest, setOpenRequest] = useState(0);
	const [activeTab, setActiveTab] = useState<SettingsTab>("general");

	const openDialog = useCallback(() => {
		void loadSettingsDialogContent()
			.then((module) => {
				if (!module) return;
				setContent(() => module.default);
				setOpen(true);
				setOpenRequest((current) => current + 1);
				track("modal_open", { modal: "settings" });
			})
			.catch(captureException);
	}, []);

	const handleCloseComplete = useCallback(() => {
		setOpen(false);
		setContent(null);
	}, []);

	useCommandHandlers("settings", {
		"open-settings": openDialog,
	});

	return (
		<>
			<button
				data-ruido="open"
				type="button"
				className="border-border hover:bg-surface group focus-visible:ring-accent relative inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border transition-[background-color,scale] duration-150 focus-visible:ring-2 focus-visible:outline-none active:scale-[0.96]"
				onPointerEnter={preloadSettingsDialog}
				onFocus={preloadSettingsDialog}
				onClick={openDialog}
				aria-label={t.settings.open}
				aria-haspopup="dialog"
				aria-expanded={open}
			>
				<Gear size={22} aria-hidden="true" />
			</button>

			{Content && (
				<Content
					openRequest={openRequest}
					activeTab={activeTab}
					onSelectTab={setActiveTab}
					onCloseComplete={handleCloseComplete}
				/>
			)}
		</>
	);
}
