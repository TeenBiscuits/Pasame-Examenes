import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  type Expression,
  type PropertyName,
  type SourceFile,
  SyntaxKind,
} from "typescript/ast";
import * as ast from "typescript/ast/is";
import { API } from "typescript/sync";
import type { QuestionSummary } from "../src/data/types";

interface TopicStats {
	questionCount: number;
	points: number;
}

interface GeneratedSubjectBuildStats {
	topicFirstQuestions: Record<string, QuestionSummary[]>;
	questionCount: number;
	repeatedQuestionCount: number;
	topicStats: Record<string, TopicStats>;
	examStats: Record<string, TopicStats>;
	topicStatsByExam: Record<string, Record<string, TopicStats>>;
	repeatedQuestionCountByExam: Record<string, number>;
}

using api = new API();
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const subjectsDir = resolve(root, "src", "subjects");
const outPath = resolve(subjectsDir, "questionSummaries.generated.ts");

function propertyName(node: PropertyName): string | undefined {
  if (ast.isIdentifier(node) || ast.isStringLiteral(node)) return node.text;
  return undefined;
}

function stringValue(node: Expression): string | undefined {
  if (ast.isStringLiteral(node) || ast.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }
  return undefined;
}

function numberValue(node: Expression): number | undefined {
  if (ast.isNumericLiteral(node)) return Number(node.text);
  if (
    ast.isBinaryExpression(node) &&
    node.operatorToken.kind === SyntaxKind.SlashToken
  ) {
    const left = numberValue(node.left);
    const right = numberValue(node.right);
    if (left !== undefined && right !== undefined) return left / right;
  }
  return undefined;
}

function isQuestionType(value: string | undefined): value is QuestionSummary["type"] {
  return value !== undefined && [
    "mc", "text", "multiple-text", "matching", "fill", "table-fill", "trace", "state-table",
  ].includes(value);
}

function parseQuestion(
  node: Expression,
  sourcePath: string,
): QuestionSummary {
  if (!ast.isObjectLiteralExpression(node)) {
    throw new Error(`Expected a question object in ${sourcePath}`);
  }

  const values = new Map<string, Expression>();
  for (const property of node.properties) {
    if (!ast.isPropertyAssignment(property)) continue;
    const name = propertyName(property.name);
    if (name) values.set(name, property.initializer);
  }

  const id = values.get("id") && stringValue(values.get("id")!);
  const examId = values.get("examId") && stringValue(values.get("examId")!);
  const topic = values.get("topic") && stringValue(values.get("topic")!);
  const type = values.get("type") && stringValue(values.get("type")!);
  const points = values.get("points") && numberValue(values.get("points")!);
  const repeatedNode = values.get("repeated");
  const repeated = repeatedNode?.kind === SyntaxKind.TrueKeyword;

  if (!id || !examId || !topic || !isQuestionType(type) || points === undefined) {
    throw new Error(
      `Question summary fields must be literals in ${sourcePath}`,
    );
  }

  const options = values.get("options");
  const textParts = values.get("textParts");
  return {
    id, examId, topic, type, points,
    ...(repeated ? { repeated } : {}),
    ...(options && ast.isArrayLiteralExpression(options) ? { optionCount: options.elements.length } : {}),
    ...(textParts && ast.isArrayLiteralExpression(textParts) ? { textPartCount: textParts.elements.length } : {}),
  };
}

function findQuestionArray(source: SourceFile, name: string) {
  for (const statement of source.statements) {
    if (!ast.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (
        ast.isIdentifier(declaration.name) &&
        declaration.name.text === name &&
        declaration.initializer &&
        ast.isArrayLiteralExpression(declaration.initializer)
      ) {
        return declaration.initializer;
      }
    }
  }

}

function parseQuestions(sourcePath: string, name = "questions"): QuestionSummary[] {
  using parsed = api.createSourceFileFromFile(sourcePath);
  const source = parsed.sourceFile;
  const array = findQuestionArray(source, name);
  if (!array) throw new Error(`Could not find ${name} in ${sourcePath}`);

  const imports = new Map<string, { path: string; name: string }>();
  for (const statement of source.statements) {
    if (!ast.isImportDeclaration(statement)) continue;
    const modulePath = stringValue(statement.moduleSpecifier);
    const bindings = statement.importClause?.namedBindings;
    if (!modulePath?.startsWith("./") || !bindings || !ast.isNamedImports(bindings)) {
      continue;
    }

    for (const binding of bindings.elements) {
      imports.set(binding.name.text, {
        path: resolve(dirname(sourcePath), `${modulePath}.ts`),
        name: binding.propertyName?.text ?? binding.name.text,
      });
    }
  }

  return array.elements.flatMap((element) => {
    if (!ast.isSpreadElement(element)) return [parseQuestion(element, sourcePath)];
    const imported = ast.isIdentifier(element.expression)
      ? imports.get(element.expression.text)
      : undefined;
    if (!imported || name !== "questions") {
      throw new Error(`Expected an imported question array in ${sourcePath}`);
    }
    return parseQuestions(imported.path, imported.name);
  });
}

function addPoints(
	stats: Record<string, TopicStats>,
	key: string,
	points: number,
) {
	let current = stats[key];
	if (!current) {
		current = { questionCount: 0, points: 0 };
		stats[key] = current;
	}
	current.questionCount += 1;
	current.points += points;
}

function buildStats(questions: QuestionSummary[]): GeneratedSubjectBuildStats {
	const topicFirstQuestions: Record<string, QuestionSummary[]> = {};
	const topicStats: Record<string, TopicStats> = {};
	const examStats: Record<string, TopicStats> = {};
	const topicStatsByExam: Record<string, Record<string, TopicStats>> = {};
	const repeatedQuestionCountByExam: Record<string, number> = {};

	for (const question of questions) {
		const previews = (topicFirstQuestions[question.topic] ??= []);
		if (!previews.some((preview) => preview.examId === question.examId)) {
			previews.push(question);
		}
		addPoints(topicStats, question.topic, question.points);
		addPoints(examStats, question.examId, question.points);
		const examTopics = (topicStatsByExam[question.examId] ??= {});
		addPoints(examTopics, question.topic, question.points);
		if (question.repeated) {
			repeatedQuestionCountByExam[question.examId] =
				(repeatedQuestionCountByExam[question.examId] ?? 0) + 1;
		}
	}

	return {
		topicFirstQuestions,
		questionCount: questions.length,
		repeatedQuestionCount: questions.filter((question) => question.repeated)
			.length,
		topicStats,
		examStats,
		topicStatsByExam,
		repeatedQuestionCountByExam,
	};
}

const summaries: Record<string, QuestionSummary[]> = {};
for (const entry of readdirSync(subjectsDir, { withFileTypes: true })) {
	if (!entry.isDirectory()) continue;
  const questionsPath = resolve(subjectsDir, entry.name, "questions.ts");
  if (!existsSync(questionsPath)) continue;
  summaries[entry.name] = parseQuestions(questionsPath);
}

const contentStats: Record<string, GeneratedSubjectBuildStats> = {};
for (const [subjectId, questions] of Object.entries(summaries)) {
	contentStats[subjectId] = buildStats(questions);
}

const output = [
	'import type { QuestionSummary } from "../data/types";',
	"",
	`export const questionSummariesBySubject = ${JSON.stringify(summaries, null, 2)} as const satisfies Record<string, readonly QuestionSummary[]>;`,
	"",
	"const questionSummaryMap = new Map(Object.entries(questionSummariesBySubject));",
	"",
	"export function getQuestionSummaries(subjectId: string) {",
	"\treturn questionSummaryMap.get(subjectId) ?? [];",
	"}",
].join("\n");

writeFileSync(outPath, output);

const statsPath = resolve(subjectsDir, "contentStats.generated.ts");
const statsOutput = [
	'import type { GeneratedSubjectBuildStats } from "../lib/content-stats";',
	"",
	`export const contentStatsBySubject: Record<string, GeneratedSubjectBuildStats> = ${JSON.stringify(contentStats, null, 2)};`,
	"",
].join("\n");
writeFileSync(statsPath, statsOutput);

const homeStats: Record<string, { questionCount: number }> = {};
const perSubjectStatsDir = resolve(root, "src", "subject-stats");
mkdirSync(perSubjectStatsDir, { recursive: true });
const subjectIds = Object.keys(contentStats).sort();
for (const subjectId of subjectIds) {
	const subjectStats = contentStats[subjectId];
	homeStats[subjectId] = { questionCount: subjectStats.questionCount };
	const subjectStatsPath = resolve(
		perSubjectStatsDir,
		`${subjectId}.generated.ts`,
	);
	writeFileSync(
		subjectStatsPath,
		[
			'import type { GeneratedSubjectBuildStats } from "../lib/content-stats";',
			"",
			`export const subjectContentStats: GeneratedSubjectBuildStats = ${JSON.stringify(subjectStats, null, 2)};`,
			"",
		].join("\n"),
	);
}

const homeStatsPath = resolve(subjectsDir, "homeStats.generated.ts");
writeFileSync(
	homeStatsPath,
	[
		`export const homeQuestionCountBySubject: Record<string, { questionCount: number }> = ${JSON.stringify(homeStats, null, 2)};`,
		"",
	].join("\n"),
);

const loaderPath = resolve(subjectsDir, "contentStatsLoader.generated.ts");
const loaderEntries = subjectIds
	.map(
		(subjectId) =>
			`\t${JSON.stringify(subjectId)}: () => import("../subject-stats/${subjectId}.generated").then((m) => m.subjectContentStats),`,
	)
	.join("\n");
writeFileSync(
	loaderPath,
	[
		'import type { GeneratedSubjectBuildStats } from "../lib/content-stats";',
		"",
		"const loaders: Record<string, () => Promise<GeneratedSubjectBuildStats>> = {",
		loaderEntries,
		"};",
		"",
		"const resolvedCache = new Map<string, GeneratedSubjectBuildStats>();",
		"const pendingCache = new Map<string, Promise<GeneratedSubjectBuildStats | undefined>>();",
		"",
		"export function getCachedSubjectContentStats(subjectId: string): GeneratedSubjectBuildStats | undefined {",
		"\treturn resolvedCache.get(subjectId);",
		"}",
		"",
		"export function loadSubjectContentStats(subjectId: string): Promise<GeneratedSubjectBuildStats | undefined> {",
		"\tconst cached = resolvedCache.get(subjectId);",
		"\tif (cached) return Promise.resolve(cached);",
		"\tconst existing = pendingCache.get(subjectId);",
		"\tif (existing) return existing;",
		"\tconst loader = loaders[subjectId];",
		"\tif (!loader) return Promise.resolve(undefined);",
		"\tconst promise = loader()",
		"\t\t.then((stats) => {",
		"\t\t\tresolvedCache.set(subjectId, stats);",
		"\t\t\treturn stats;",
		"\t\t})",
		"\t\t.finally(() => {",
		"\t\t\tpendingCache.delete(subjectId);",
		"\t\t});",
		"\tpendingCache.set(subjectId, promise);",
		"\treturn promise;",
		"}",
		"",
	].join("\n"),
);

console.log(
	`✓ Generated question summaries, compact content stats, and per-subject stats modules for ${subjectIds.length} subjects → ${outPath}`,
);
