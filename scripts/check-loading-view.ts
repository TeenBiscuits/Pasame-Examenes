import assert from "node:assert/strict";
import { dirname, resolve } from "node:path";
import * as ast from "typescript/ast/is";
import { API } from "typescript/sync";

const root = resolve(import.meta.dirname, "..");
using api = new API();
const config = api.parseConfigFile(resolve(root, "tsconfig.json"));
assert.deepEqual(config.errors, []);
using resolver = api.createModuleResolver(config.options);
const visited = new Set<string>();
const forbiddenFiles = new Set([
	resolve(root, "src/components/QuestionCard.tsx"),
	resolve(root, "src/lib/markdown.tsx"),
	resolve(root, "src/lib/MarkdownSyntaxHighlighter.tsx"),
]);

function checkStaticImports(file: string, chain: string[]) {
	if (visited.has(file)) return;
	visited.add(file);
	assert(!forbiddenFiles.has(file), `Loading view imports question rendering: ${chain.join(" → ")}`);
	using parsed = api.createSourceFileFromFile(file);
	const source = parsed.sourceFile;
	for (const statement of source.statements) {
		if (!ast.isImportDeclaration(statement) && !ast.isExportDeclaration(statement)) continue;
		if (!statement.moduleSpecifier || !ast.isStringLiteral(statement.moduleSpecifier)) continue;
		if (ast.isImportDeclaration(statement)) {
			const clause = statement.importClause;
			if (clause?.isTypeOnly) continue;
			if (clause && !clause.name && clause.namedBindings && ast.isNamedImports(clause.namedBindings) && clause.namedBindings.elements.length > 0 && clause.namedBindings.elements.every((element) => element.isTypeOnly)) continue;
		} else {
			if (statement.isTypeOnly) continue;
			if (statement.exportClause && ast.isNamedExports(statement.exportClause) && statement.exportClause.elements.length > 0 && statement.exportClause.elements.every((element) => element.isTypeOnly)) continue;
		}
		const name = statement.moduleSpecifier.text;
		assert(!/^(react-markdown|remark-|rehype-|katex|react-syntax-highlighter|refractor)/.test(name), `Loading view imports ${name}: ${chain.join(" → ")}`);
		const resolved = resolver.resolveModuleName(name, dirname(file)).resolvedModule;
		if (resolved && !resolved.isExternalLibraryImport && /\.[cm]?tsx?$/.test(resolved.resolvedFileName)) {
			checkStaticImports(resolved.resolvedFileName, [...chain, name]);
		}
	}
}

checkStaticImports(resolve(root, "src/routes/$lang.$subjectId_.practice_.$topic.tsx"), ["practice route"]);
console.log(`Loading view has no eager question/Markdown dependencies (${visited.size} local modules checked).`);

const { createElement } = await import("react");
const { renderToStaticMarkup } = await import("react-dom/server");
const { I18nContext } = await import("../src/i18n/context-value");
const { es } = await import("../src/i18n/es");
const { default: SimulatorPreview } = await import("../src/components/SimulatorPreview");
const render = (questionType: import("../src/data/types").QuestionType) => renderToStaticMarkup(
	createElement(I18nContext.Provider, { value: { t: es, lang: "es", setLang: async () => {} } },
		createElement(SimulatorPreview, { questionType, optionCount: 5, textPartCount: 3 })),
);

for (const type of ["mc", "text", "multiple-text", "fill", "table-fill", "matching", "trace", "state-table"] as const) {
	const html = render(type);
	assert(html.includes(`data-question-type="${type}"`));
	assert(html.includes('aria-hidden="true"'));
	assert(!/<(button|input|textarea|select|a)(\s|>)/.test(html), `${type}: loading placeholders must be inert`);
	switch (type) {
		case "mc": assert.equal(html.match(/data-loading-option=/g)?.length, 5); break;
		case "multiple-text": assert.equal(html.match(/data-loading-part=/g)?.length, 3); break;
		case "text": assert(html.includes("height:120px")); break;
		case "fill": assert.equal(html.match(/height:34px/g)?.length, 2); break;
		case "table-fill":
		case "trace":
		case "state-table": assert.equal(html.match(/<td /g)?.length, 6); break;
		case "matching": assert.equal(html.match(/height:36px/g)?.length, 9); break;
	}
}
console.log("All question loading views render without question code; option and part counts are preserved.");
