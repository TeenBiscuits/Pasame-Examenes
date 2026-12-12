import { ClipboardList, DocText, MemoCheck } from "reicon-react";
import type { getExamType } from "../lib/content-policy";

export const examIcons = {
	daypo: ClipboardList,
	official: MemoCheck,
	compilation: DocText,
} satisfies Record<ReturnType<typeof getExamType>, typeof DocText>;
