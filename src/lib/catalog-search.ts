import { ficComputerEngineeringSubjects } from "../data/fic-computer-engineering";
import type { TitleTranslations } from "../data/types";
import { subjects } from "../subjects";
import { isIndexableSubject } from "../subjects/visibility";
import { getExamType } from "./content-policy";

interface SearchEntry {
	kind: "subject" | "topic" | "exam" | "unavailableSubject";
	path: string;
	title: string;
	aliases: string[];
	initialisms: ReadonlySet<string>;
	megatopicAliases?: string[];
	icon?: string;
	courseCode?: string;
	examType?: ReturnType<typeof getExamType>;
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
	searchAliases: string[] = [],
): SearchEntry {
	const aliases = [
		...new Set(
			[original, ...Object.values(titles), ...searchAliases].map(
				normalizeSearchText,
			),
		),
	];
	return {
		kind,
		path,
		title: original,
		icon,
		aliases,
		initialisms: new Set(
			kind === "subject" || kind === "unavailableSubject"
				? aliases.map(getSubjectInitialism).filter((value) => value.length > 1)
				: [],
		),
	};
}

const excludedSearchCourseCodes = new Set([
	// Trabajos de fin de grado.
	"200217",
	"200218",
	"200220",
	"200222",
	"201781",
	// Prácticas en Empresa.
	"200224",
	"200227",
]);

const availableSubjects = subjects.filter(
	({ id, courseCode }) =>
		isIndexableSubject(id) &&
		!(courseCode && excludedSearchCourseCodes.has(courseCode)),
);

export const catalogSearchIndex = availableSubjects.flatMap<SearchEntry>(
	(subject) => {
		const { id, name, translations, topics, megatopics, exams, icon } = subject;
		return [
			entry("subject", `/${id}`, name, translations, icon),
			...topics.map(
				({ key, label, icon: topicIcon, translations: titles }) =>
					({
						...entry(
							"topic",
							`/${id}/practice/${key}`,
							label,
							titles,
							topicIcon,
						),
						megatopicAliases: megatopics
							?.filter((megatopic) => megatopic.topics.includes(key))
							.flatMap(({ label, translations }) =>
								[label, ...Object.values(translations)].map(
									normalizeSearchText,
								),
							),
					}) satisfies SearchEntry,
			),
			...exams
				.filter((exam) => !exam.deleteRights)
				.map((exam) => {
					const item = entry(
						"exam",
						`/${id}/exam/${exam.id}`,
						exam.title,
						exam.translations,
					);
					const examType = getExamType(subject, exam);
					if (examType === "daypo") {
						item.aliases.push(
							...item.aliases
								.filter((alias) => !alias.split(" ").includes("daypo"))
								.map((alias) => `${alias} daypo`),
						);
					}
					item.examType = examType;
					return item;
				}),
		];
	},
);

const indexedSubjects = new Map(
	catalogSearchIndex
		.filter(({ kind }) => kind === "subject")
		.map((subject) => [subject.path, subject]),
);

export function getIndexedSubject(path: string) {
	return indexedSubjects.get(path);
}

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
			!excludedSearchCourseCodes.has(courseCode) &&
			!availableCourseCodes.has(courseCode) &&
			!Object.values(titles).some((title) =>
				availableTitles.has(normalizeSearchText(title)),
			),
	)
	.map(({ courseCode, titles, searchAliases }) => ({
		...entry(
			"unavailableSubject",
			`/${courseCode}`,
			titles.gl,
			titles,
			undefined,
			searchAliases,
		),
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
		subject.initialisms.has(word) ||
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
				subject.initialisms.has(initials) ||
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
	// Prefer a unique available subject if an unavailable one shares its initials.
	const bestScore = ranked[0]?.score;
	const availableMatches = ranked.filter(
		({ subject, score }) => score === bestScore && subject.kind === "subject",
	);
	const [match] = availableMatches;
	if (!match || availableMatches.length !== 1) return undefined;

	const { subject } = match;
	return !subject.initialisms.has(initials) &&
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

function matchesMegatopic(item: SearchEntry, query: string, words: string[]) {
	if (!item.megatopicAliases?.length) return false;

	const subject = indexedSubjects.get(item.path.split("/", 2).join("/"));
	if (!subject || subject.aliases.includes(query)) return false;

	return item.megatopicAliases.some((alias) => {
		const groupWords = alias.split(" ");
		const matchesGroup = (word: string) =>
			groupWords.some((part) => part.startsWith(word));

		return (
			words.some(matchesGroup) &&
			words.every(
				(word) => matchesGroup(word) || matchesSubjectWord(subject, word),
			)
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

function matchesUnavailableSubject(
	item: SearchEntry,
	query: string,
	words: string[],
) {
	return (
		item.kind === "unavailableSubject" &&
		(words.some((word) => item.initialisms.has(word)) ||
			item.aliases.some((alias) => ` ${query} `.includes(` ${alias} `)))
	);
}

const resultPriority: Record<SearchEntry["kind"], number> = {
	subject: 0,
	topic: 1,
	exam: 1,
	unavailableSubject: 2,
};

const examSearchTerms = new Set([
	"examen",
	"examenes",
	"recopilatorio",
	"recopilatorios",
	"exame",
	"exames",
	"recompilacion",
	"recompilacions",
	"exam",
	"exams",
	"compilation",
	"compilations",
]);

function findExamSearchSubjects(words: string[]) {
	const subjectWords = words.filter((word) => !examSearchTerms.has(word));
	if (!subjectWords.length || subjectWords.length === words.length) return [];

	const title = subjectWords.join(" ");
	const initials = subjectWords.join("");
	const subjects = [...indexedSubjects.values()];
	const exactMatches = subjects.filter(
		(subject) =>
			subject.aliases.includes(title) || subject.initialisms.has(initials),
	);
	if (exactMatches.length) return exactMatches;

	return subjects.filter((subject) =>
		subject.aliases.some((alias) => scoreMatch(alias, title, subjectWords) > 0),
	);
}

export function searchCatalog(query: string) {
	const normalized = normalizeSearchText(query.slice(0, 200));
	if (!normalized) return [];

	const words = normalized.split(" ");
	const examSubjects = findExamSearchSubjects(words);
	if (examSubjects.length) {
		const subjectPaths = new Set(examSubjects.map(({ path }) => path));
		return catalogSearchIndex.filter(
			(item) =>
				item.kind === "exam" &&
				subjectPaths.has(item.path.split("/", 2).join("/")),
		);
	}

	const initials = words.join("");
	return searchIndex
		.map((item) => ({
			item,
			score: Math.max(
				item.initialisms.has(initials) ? 5 : 0,
				...item.aliases.map((alias) => scoreMatch(alias, normalized, words)),
				matchesSubjectAndTitle(item, words) ? 2 : 0,
				matchesMegatopic(item, normalized, words) ? 2 : 0,
				matchesUnavailableSubject(item, normalized, words) ? 1 : 0,
			),
		}))
		.filter(({ score }) => score > 0)
		.sort(
			(a, b) =>
				resultPriority[a.item.kind] - resultPriority[b.item.kind] ||
				b.score - a.score,
		)
		.slice(0, 20)
		.map(({ item }) => item);
}
