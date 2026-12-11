import { useFormatForDisplay } from "@tanstack/react-hotkeys";
import type { CommandAssignment } from "../lib/commands";

export default function CommandShortcut({
	assignment,
	className = "",
}: {
	assignment: CommandAssignment;
	className?: string;
}) {
	const formatForDisplay = useFormatForDisplay();
	const shortcut =
		assignment.type === "sequence"
			? formatForDisplay(assignment.sequence)
			: assignment.hotkeys
					.map((hotkey) => formatForDisplay(hotkey))
					.join(" / ");

	if (!shortcut) return null;

	return (
		<kbd
			title={shortcut}
			aria-hidden="true"
			className={`max-w-28 shrink-0 truncate rounded border border-current/25 bg-current/10 px-1 py-0.5 font-mono text-[0.625rem] leading-none ${className}`}
		>
			{shortcut}
		</kbd>
	);
}
