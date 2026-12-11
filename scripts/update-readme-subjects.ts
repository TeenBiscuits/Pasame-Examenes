import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ficComputerEngineeringSubjects } from "../src/data/fic-computer-engineering";
import type { SubjectMeta } from "../src/data/types";
import { isIndexableSubject } from "../src/subjects/visibility";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const subjectsDir = resolve(root, "src", "subjects");
const readmePath = resolve(root, "README.md");

const START_MARKER = "<!-- SUBJECTS_TABLE:START -->";
const END_MARKER = "<!-- SUBJECTS_TABLE:END -->";

const COVERAGE_START = "<!-- SUBJECT_COVERAGE:START -->";
const COVERAGE_END = "<!-- SUBJECT_COVERAGE:END -->";

function buildCoverage(subjects: SubjectMeta[]): string {
  const available = subjects.filter(
    (subject) => subject.degreeAbbreviation === "GEI",
  );
  const availableCodes = new Set(available.map((subject) => subject.courseCode));
  const availableTitles = new Set(
    available.flatMap(({ name, translations }) => [name, ...Object.values(translations)]),
  );

  const rows = [1, 2, 3, 4, null].map((course) => {
    const official = ficComputerEngineeringSubjects.filter((subject) => subject.course === course);
    const count = official.filter(
      ({ courseCode, titles }) =>
        availableCodes.has(courseCode) ||
        Object.values(titles).some((title) => availableTitles.has(title)),
    ).length;
    const label = course === null ? "Otras materias" : `${course}.º`;
    const ratio = official.length ? count / official.length : 0;
    const filled = Math.round(ratio * 20);
    const bar = "█".repeat(filled) + "░".repeat(20 - filled);
    return `| ${label} | \`${bar}\` | ${count} / ${official.length} | ${Math.round(ratio * 100)} % |`;
  });

  return [
    COVERAGE_START,
    "",
    "| Curso | Cobertura | Disponibles / total | Porcentaje |",
    "| --- | --- | ---: | ---: |",
    ...rows,
    "",
    COVERAGE_END,
  ].join("\n");
}

function replaceSection(readme: string, start: string, end: string, content: string): string {
  const begin = readme.indexOf(start);
  const finish = readme.indexOf(end, begin + start.length);
  if (begin < 0 || finish < 0) {
    throw new Error(`README markers ${start} and ${end} were not found`);
  }
  return readme.slice(0, begin) + content + readme.slice(finish + end.length);
}

function examSummary(subject: SubjectMeta): string {
  const exams = subject.exams.filter((exam) => !exam.deleteRights);
  const years = [
    ...new Set(
      exams
        .map((exam) => exam.title)
        .flatMap((value) => value.match(/20\d{2}/g) ?? []),
    ),
  ].sort();

  if (years.length === 0) return String(exams.length);
  if (years.length === 1) return `${exams.length} (${years[0]})`;
  return `${exams.length} (${years[0]} a ${years.at(-1)})`;
}

async function loadSubjects(): Promise<SubjectMeta[]> {
  const entries = readdirSync(subjectsDir, { withFileTypes: true });
  const subjectIds = entries
    .filter(
      (entry) =>
        entry.isDirectory() &&
        isIndexableSubject(entry.name) &&
        existsSync(resolve(subjectsDir, entry.name, "meta.ts")),
    )
    .map((entry) => entry.name)
    .sort();

  const subjects: SubjectMeta[] = [];
  for (const subjectId of subjectIds) {
    const modulePath = resolve(subjectsDir, subjectId, "meta.ts");
    const module = (await import(modulePath)) as { meta: SubjectMeta };
    subjects.push(module.meta);
  }
  return subjects.sort(
    (a, b) => a.course - b.course || a.name.localeCompare(b.name, "gl"),
  );
}

function buildTable(subjects: SubjectMeta[]): string {
  const rows = subjects.map(
    (subject) =>
      `| ${subject.icon} ${subject.name} | ${subject.degree} | ${subject.course}º | ${examSummary(subject)} |`,
  );

  return [
    START_MARKER,
    "",
    "| Asignatura | Grado | Curso | Exámenes |",
    "| --- | --- | ---: | ---: |",
    ...rows,
    "",
    END_MARKER,
  ].join("\n");
}

async function main() {
  const readme = readFileSync(readmePath, "utf-8");
  const subjects = await loadSubjects();
  const withCoverage = replaceSection(readme, COVERAGE_START, COVERAGE_END, buildCoverage(subjects));
  const updated = replaceSection(withCoverage, START_MARKER, END_MARKER, buildTable(subjects));
  writeFileSync(readmePath, updated, "utf-8");
  console.log(`Updated README coverage chart and table with ${subjects.length} subjects`);
}

main().catch((error) => {
  console.error("Failed to update README subject coverage and table:", error);
  process.exit(1);
});
