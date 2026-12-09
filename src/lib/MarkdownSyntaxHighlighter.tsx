import type { SyntaxHighlighterProps } from "react-syntax-highlighter";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import c from "react-syntax-highlighter/dist/esm/languages/prism/c";
import cpp from "react-syntax-highlighter/dist/esm/languages/prism/cpp";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import go from "react-syntax-highlighter/dist/esm/languages/prism/go";
import java from "react-syntax-highlighter/dist/esm/languages/prism/java";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import markup from "react-syntax-highlighter/dist/esm/languages/prism/markup";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import rust from "react-syntax-highlighter/dist/esm/languages/prism/rust";
import sql from "react-syntax-highlighter/dist/esm/languages/prism/sql";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/prism-light";

const registeredLanguages = {
	bash,
	c,
	cpp,
	css,
	go,
	java,
	javascript,
	json,
	markup,
	python,
	rust,
	sql,
	typescript,
} as const;

for (const [name, grammar] of Object.entries(registeredLanguages)) {
	SyntaxHighlighter.registerLanguage(name, grammar);
}

export default function MarkdownSyntaxHighlighter(
	props: SyntaxHighlighterProps,
) {
	return <SyntaxHighlighter {...props} />;
}
