import type { ReactNode } from "react";

export default function BadgeTooltip({
	label,
	children,
}: {
	label: string;
	children: ReactNode;
}) {
	return (
		<span className="group/badge relative inline-flex">
			{children}
			<span
				aria-hidden="true"
				className="invisible absolute right-0 bottom-full z-10 pb-2 group-hover/badge:visible"
			>
				<span className="border-border bg-surface-alt text-fg block rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shadow-md">
					{label}
				</span>
				<span className="border-border bg-surface-alt absolute right-2 bottom-1 size-2 rotate-45 border-r border-b" />
			</span>
		</span>
	);
}
