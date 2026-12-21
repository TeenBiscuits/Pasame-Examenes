import assert from "node:assert/strict";
import type { Question } from "../src/data/types";
import { getQuestionScore } from "../src/lib/grading";

const question = {
	id: "state-table-example",
	examId: "example",
	topic: "memoria",
	type: "state-table",
	points: 2,
	question: "Completa los estados.",
	correctAnswer: [],
	stateTables: [
		{
			rowHeader: "Marco",
			columns: [{ label: "1" }, { label: "2" }, { label: "3" }],
			rows: [{ label: "Marco 1", answers: ["", "2", "3"] }],
		},
	],
} satisfies Question;

const strict: Question = { ...question, stateTableScoring: "all-or-nothing" };
const correct = JSON.stringify(["", "2", "3"]);
const wrongValue = JSON.stringify(["", "2", "4"]);
const filledBlank = JSON.stringify(["1", "2", "3"]);

assert.equal(getQuestionScore(strict, correct), 2, "All correct earns full credit");
assert.equal(getQuestionScore(strict, wrongValue), 0, "One wrong value invalidates the response");
assert.equal(getQuestionScore(strict, filledBlank), 0, "An incorrectly filled blank invalidates the response");
assert.equal(getQuestionScore(question, wrongValue), 1, "One of two scored cells earns half credit");
assert.equal(getQuestionScore(question, filledBlank), (2 / 3) * question.points, "An incorrectly filled blank counts as an error");

console.log("State table grading checks passed.");
