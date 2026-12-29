export default function HandwrittenHint({
	text,
	className,
	direction = "left",
}: {
	text: string;
	className: string;
	direction?: "left" | "up";
}) {
	return (
		<span
			aria-hidden="true"
			className={`handwritten-hint text-accent-fg pointer-events-none invisible inline-flex items-center gap-1 text-left peer-hover:visible peer-focus-visible:visible ${className}`}
		>
			<svg
				aria-hidden="true"
				viewBox="0 0 42 23"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.7"
				strokeLinecap="round"
				strokeLinejoin="round"
				className="w-6 shrink-0 sm:w-10"
			>
				<path
					pathLength="1"
					d={
						direction === "up"
							? "M40 17C24 21 9 17 6 4"
							: "M40 6C30 17 17 20 3 12"
					}
				/>
				<path
					pathLength="1"
					d={direction === "up" ? "M3 11 6 4l8 3" : "M12 9 3 12l5 8"}
				/>
			</svg>
			<span
				className={`handwritten-hint-text ${direction === "up" ? "translate-y-1" : ""}`}
			>
				{text}
			</span>
		</span>
	);
}
