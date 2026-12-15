import type { TraceColumn, TraceTable } from "../data/types";

export function readTraceAnswer(answer: string | undefined): string[] {
	try {
		const parsed: unknown = JSON.parse(answer || "[]");
		return Array.isArray(parsed)
			? parsed.map((value) => (typeof value === "string" ? value : ""))
			: [];
	} catch {
		return [];
	}
}

function normalizeTraceValue(value: string, format: TraceColumn["format"]) {
	const text = value.trim().toLowerCase();
	if (format === "hex" && /^(?:0x)?[0-9a-f]+$/.test(text)) {
		return text.replace(/^0x/, "").replace(/^0+(?=[0-9a-f])/, "");
	}
	return text;
}

export function traceCellMatches(
	value: string,
	expected: string,
	column: TraceColumn,
): boolean {
	return (
		normalizeTraceValue(value, column.format) ===
		normalizeTraceValue(expected, column.format)
	);
}

export function getTraceFraction(tables: TraceTable[], answers: string[]) {
	let index = 0;
	let weight = 0;
	let earned = 0;
	for (const table of tables) {
		let total = 0;
		let correct = 0;
		for (const row of table.rows) {
			if (!row.answers) continue;
			for (const [columnIndex, column] of table.columns.entries()) {
				const value = answers[index++] ?? "";
				const expected = row.answers[columnIndex] ?? "";
				if (!expected && !value.trim()) continue;
				total++;
				if (traceCellMatches(value, expected, column)) correct++;
			}
		}
		const tableWeight = table.weight ?? 1;
		weight += tableWeight;
		if (total > 0) earned += (correct / total) * tableWeight;
	}
	return weight > 0 ? earned / weight : 0;
}
