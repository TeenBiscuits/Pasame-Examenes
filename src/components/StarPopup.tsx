import { useCallback, useEffect, useRef, useState } from "react";
import { StarSparkle } from "reicon-react";
import { useT } from "../i18n/hooks";
import {
	closeDialog,
	showDialog,
	useDialogClose,
	useDialogDismiss,
} from "../lib/dialog";
import {
	claimStarPopupMilestone,
	STAR_POPUP_MILESTONE_EVENT,
	shouldShowRandomStarPopup,
	writeStarPopupDismissed,
} from "../lib/star-popup";
import { track } from "../lib/umami";
import { compactModalDialogClass } from "./Modal";

const REPO_URL = "https://github.com/TeenBiscuits/Pasame-Examenes";

function StarIcon() {
	return <StarSparkle size={20} weight="Filled" aria-hidden="true" />;
}

function StarPopupDialog({
	trigger,
	onFinish,
	onClosed,
}: {
	trigger: "first_questions" | "random";
	onFinish: (clickedStar: boolean, dialog: HTMLDialogElement | null) => void;
	onClosed: () => void;
}) {
	const t = useT();
	const dialogRef = useRef<HTMLDialogElement>(null);

	useDialogDismiss(dialogRef, () => onFinish(false, dialogRef.current));
	useDialogClose(dialogRef, () => {
		onFinish(false, null);
		onClosed();
	});

	useEffect(() => {
		const dialog = dialogRef.current;
		if (dialog && !dialog.open) {
			showDialog(dialog);
			track("star_popup_show", { trigger });
		}
	}, [trigger]);

	return (
		<dialog
			ref={dialogRef}
			closedby="any"
			className={`${compactModalDialogClass} p-6`}
			aria-labelledby="star-popup-title"
		>
			<div className="text-center">
				<div className="bg-reward-light text-github-star mx-auto mb-4 flex size-12 items-center justify-center rounded-full">
					<StarIcon />
				</div>

				<h2
					id="star-popup-title"
					className="text-fg mb-2 text-lg font-semibold"
				>
					{t.starPopup.title}
				</h2>
				<p className="text-fg-secondary mb-6 text-sm">{t.starPopup.subtitle}</p>

				<div className="flex flex-col gap-2">
					<a
						data-ruido="tap"
						data-ruido-emphasis="subtle"
						href={REPO_URL}
						target="_blank"
						rel="noopener noreferrer"
						onClick={() => onFinish(true, dialogRef.current)}
						className="bg-reward text-on-reward hover:bg-reward-hover inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold no-underline transition-[background-color,scale] duration-150 ease-out active:scale-[0.96]"
					>
						<StarIcon />
						{t.starPopup.starButton}
					</a>
					<button
						data-ruido="close"
						type="button"
						onClick={() => onFinish(false, dialogRef.current)}
						className="text-fg-muted hover:text-fg-secondary hover:bg-surface cursor-pointer rounded-lg px-4 py-2 text-sm transition-[background-color,color,scale] duration-150 ease-out active:scale-[0.96]"
					>
						{t.starPopup.dismiss}
					</button>
				</div>
			</div>
		</dialog>
	);
}

export default function StarPopup() {
	const openRef = useRef<boolean | null>(null);
	const [trigger, setTrigger] = useState<"first_questions" | "random">(
		"random",
	);
	const triggerRef = useRef<"first_questions" | "random">("random");
	const [mounted, setMounted] = useState(false);

	const finish = useCallback(
		(clickedStar: boolean, dialog: HTMLDialogElement | null) => {
			if (!openRef.current) return;
			openRef.current = false;
			writeStarPopupDismissed();
			if (dialog) closeDialog(dialog, () => setMounted(false));
			track(clickedStar ? "star_popup_click" : "star_popup_dismiss", {
				trigger: triggerRef.current,
			});
		},
		[],
	);

	useEffect(() => {
		const showMilestone = () => {
			if (!claimStarPopupMilestone()) return;
			triggerRef.current = "first_questions";
			setTrigger("first_questions");
			openRef.current = true;
			setMounted(true);
		};
		window.addEventListener(STAR_POPUP_MILESTONE_EVENT, showMilestone);

		if (openRef.current === null) {
			openRef.current = shouldShowRandomStarPopup();
		}
		if (openRef.current) {
			setMounted(true);
		}
		return () => {
			window.removeEventListener(STAR_POPUP_MILESTONE_EVENT, showMilestone);
		};
	}, []);

	if (!mounted) return null;

	return (
		<StarPopupDialog
			trigger={trigger}
			onFinish={finish}
			onClosed={() => setMounted(false)}
		/>
	);
}
