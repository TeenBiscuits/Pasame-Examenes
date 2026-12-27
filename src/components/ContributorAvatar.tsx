import { Blobatar } from "@blobatar/react";
import "blobatar/motion.css";
import type { DragEvent } from "react";
import { BLOBATAR_TONE } from "../lib/blobatar";

export default function ContributorAvatar({
	username,
	size,
	animated = false,
	title,
	className,
}: {
	username: string;
	size: number;
	animated?: boolean;
	title?: string;
	className?: string;
}) {
	return (
		<Blobatar
			name={username}
			size={size}
			tone={BLOBATAR_TONE}
			animate={animated ? "always" : undefined}
			title={title}
			className={className}
			draggable={false}
			onDragStart={(event: DragEvent<Element>) => event.preventDefault()}
		/>
	);
}
