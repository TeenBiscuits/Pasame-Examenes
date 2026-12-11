import { ficComputerEngineeringSubjects } from "../data/fic-computer-engineering";
import type { TitleTranslations } from "../data/types";
import { subjects } from "../subjects";
import { isIndexableSubject } from "../subjects/visibility";

interface SearchEntry {
	kind: "subject" | "topic" | "exam" | "unavailableSubject";
	path: string;
	title: string;
	aliases: string[];
	initialisms: string[];
	icon?: string;
	courseCode?: string;
}

function normalizeSearchText(text: string) {
	return text
		.toLowerCase()
		.normalize("NFD")
		.replace(/\p{M}/gu, "")
		.replace(/[^\p{L}\p{N}]+/gu, " ")
		.trim();
}

const initialsIgnoredWords = new Set([
	"a",
	"an",
	"and",
	"da",
	"das",
	"de",
	"del",
	"do",
	"dos",
	"e",
	"el",
	"la",
	"las",
	"los",
	"o",
	"of",
	"os",
	"the",
	"y",
]);

export function getSubjectInitialism(title: string) {
	return normalizeSearchText(title)
		.split(" ")
		.filter((word) => !initialsIgnoredWords.has(word))
		.map((word) => word[0])
		.join("");
}

function entry(
	kind: SearchEntry["kind"],
	path: string,
	original: string,
	titles: TitleTranslations,
	icon?: string,
): SearchEntry {
	const aliases = [
		...new Set([original, ...Object.values(titles)].map(normalizeSearchText)),
	];
	return {
		kind,
		path,
		title: original,
		icon,
		aliases,
		initialisms:
			kind === "subject" || kind === "unavailableSubject"
				? [
						...new Set(
							aliases
								.map(getSubjectInitialism)
								.filter((value) => value.length > 1),
						),
					]
				: [],
	};
}

const availableSubjects = subjects.filter(({ id }) => isIndexableSubject(id));

export const catalogSearchIndex = availableSubjects.flatMap(
	({ id, name, translations, topics, exams, icon }) => [
		entry("subject", `/${id}`, name, translations, icon),
		...topics.map(({ key, label, icon: topicIcon, translations: titles }) =>
			entry("topic", `/${id}/practice/${key}`, label, titles, topicIcon),
		),
		...exams.map(({ id: examId, title, translations: titles }) =>
			entry("exam", `/${id}/exam/${examId}`, title, titles),
		),
	],
);

const indexedSubjects = new Map(
	catalogSearchIndex
		.filter(({ kind }) => kind === "subject")
		.map((subject) => [subject.path, subject]),
);

const availableCourseCodes = new Set(
	availableSubjects.map(({ courseCode }) => courseCode),
);
const availableTitles = new Set(
	availableSubjects.flatMap(({ name, translations }) =>
		[name, ...Object.values(translations)].map(normalizeSearchText),
	),
);

const unavailableSubjects = ficComputerEngineeringSubjects
	.filter(
		({ courseCode, titles }) =>
			!availableCourseCodes.has(courseCode) &&
			!Object.values(titles).some((title) =>
				availableTitles.has(normalizeSearchText(title)),
			),
	)
	.map(({ courseCode, titles }) => ({
		...entry("unavailableSubject", `/${courseCode}`, titles.gl, titles),
		courseCode,
	}));

const subjectCandidates = [...indexedSubjects.values(), ...unavailableSubjects];
const searchIndex = [...catalogSearchIndex, ...unavailableSubjects];

function matchesPartialTitle(titleWord: string, queryWord: string) {
	if (titleWord.startsWith(queryWord)) return true;
	if (queryWord.length < 4 || titleWord.length <= queryWord.length)
		return false;

	// Allow one omitted letter in a partial title, such as "trio" for "trilogía".
	const prefix = titleWord.slice(0, queryWord.length + 1);
	return [...prefix].some(
		(_, index) =>
			prefix.slice(0, index) + prefix.slice(index + 1) === queryWord,
	);
}

function matchesSubjectWord(subject: SearchEntry, word: string) {
	return (
		subject.initialisms.includes(word) ||
		subject.aliases.some((alias) =>
			alias.split(" ").some((part) => part.startsWith(word)),
		)
	);
}

export function findContributionSubject(query: string) {
	const normalized = normalizeSearchText(query.slice(0, 200));
	if (!normalized) return undefined;

	const words = normalized.split(" ");
	const meaningfulWords = words.filter(
		(word) => !initialsIgnoredWords.has(word),
	);
	const initials = words.join("");
	const ranked = subjectCandidates
		.map((subject) => ({
			subject,
			score:
				subject.initialisms.includes(initials) ||
				subject.aliases.includes(normalized)
					? words.length * 2 + 2
					: meaningfulWords.filter(
							(word) => word.length > 1 && matchesSubjectWord(subject, word),
						).length *
							2 +
						Number(
							subject.aliases.some((alias) =>
								` ${normalized} `.includes(` ${alias} `),
							),
						),
		}))
		.filter(({ score }) => score > 0)
		.sort((a, b) => b.score - a.score);
	const [best, next] = ranked;
	if (!best || best.score === next?.score || best.subject.kind !== "subject")
		return undefined;

	const subject = best.subject;
	return !subject.initialisms.includes(initials) &&
		words.some((word) => !matchesSubjectWord(subject, word))
		? subject
		: undefined;
}

function matchesSubjectAndTitle(item: SearchEntry, words: string[]) {
	if ((item.kind !== "topic" && item.kind !== "exam") || words.length < 2)
		return false;

	const subject = indexedSubjects.get(item.path.split("/", 2).join("/"));
	if (!subject) return false;

	const titleQuery = words.filter((word) => !matchesSubjectWord(subject, word));
	if (!titleQuery.length || titleQuery.length === words.length) return false;

	return item.aliases.some((alias) => {
		const titleWords = alias.split(" ");
		return titleQuery.every((word) =>
			titleWords.some((part) => matchesPartialTitle(part, word)),
		);
	});
}

function scoreMatch(alias: string, query: string, words: string[]) {
	if (alias === query) return 4;
	if (alias.startsWith(query)) return 3;
	const titleWords = alias.split(" ");
	if (words.every((word) => titleWords.some((part) => part.startsWith(word)))) {
		return 2;
	}
	return words.every((word) => alias.includes(word)) ? 1 : 0;
}

export function searchCatalog(query: string) {
	const normalized = normalizeSearchText(query.slice(0, 200));
	if (!normalized) return [];

	const words = normalized.split(" ");
	const initials = words.join("");
	return searchIndex
		.map((item) => ({
			item,
			score: Math.max(
				item.initialisms.includes(initials) ? 5 : 0,
				...item.aliases.map((alias) => scoreMatch(alias, normalized, words)),
				matchesSubjectAndTitle(item, words) ? 2 : 0,
			),
		}))
		.filter(({ score }) => score > 0)
		.sort((a, b) => b.score - a.score)
		.slice(0, 20)
		.map(({ item }) => item);
}
