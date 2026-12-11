import { ClipboardList, DocText, FileCheck } from "reicon-react";
import type { getExamType } from "../lib/content-policy";

export const examIcons = {
	daypo: ClipboardList,
	official: FileCheck,
	compilation: DocText,
} satisfies Record<ReturnType<typeof getExamType>, typeof DocText>;
