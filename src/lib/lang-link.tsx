import { play } from "@anaarsonist/ruido";
import type { ActiveOptions } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import type { AnchorHTMLAttributes } from "react";
import { useLang } from "../i18n/hooks";

type LangLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
	to: string;
	sound?: "card" | "back";
	activeOptions?: ActiveOptions;
	preload?: false | "intent" | "viewport" | "render";
	preloadDelay?: number;
};

export function LangLink({
	to: path,
	sound,
	onClick,
	onPointerEnter,
	...props
}: LangLinkProps) {
	const { lang } = useLang();
	const to = `/${lang}${path}`;
	return (
		<Link
			data-ruido={sound ? undefined : "tap"}
			data-ruido-emphasis="subtle"
			{...props}
			onPointerEnter={(event) => {
				if (sound === "card" && event.pointerType === "mouse") {
					play("select", { emphasis: "subtle", volume: 0.45 });
				}
				onPointerEnter?.(event);
			}}
			onClick={(event) => {
				if (sound && !event.defaultPrevented) {
					play(sound === "back" ? "close" : "tap");
				}
				onClick?.(event);
			}}
			to={to as never}
		/>
	);
}
