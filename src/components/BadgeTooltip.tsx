import type { ReactNode } from "react";

export function BadgeTooltipBubble({
	label,
	className,
}: {
	label: string;
	className: string;
}) {
	return (
		<span
			aria-hidden="true"
			className={`invisible absolute right-0 bottom-full z-10 w-max max-w-[min(16rem,calc(100vw-4rem))] pb-2 ${className}`}
		>
			<span className="border-border bg-surface-alt text-fg block rounded-md border px-2.5 py-1.5 text-xs font-medium shadow-md">
				{label}
			</span>
			<span className="border-border bg-surface-alt absolute right-2 bottom-1 size-2 rotate-45 border-r border-b" />
		</span>
	);
}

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
			<BadgeTooltipBubble label={label} className="group-hover/badge:visible" />
		</span>
	);
}
