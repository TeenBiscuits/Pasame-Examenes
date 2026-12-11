import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "_template",
	lastmod: "2026-07-25",
	name: "Template Subject",
	translations: {
		gl: "Materia de exemplo",
		es: "Asignatura de ejemplo",
		en: "Template Subject",
	},
	degree: "Grao en Enxeñaría informática",
	degreeAbbreviation: "GEI",
	course: 1,
	courseCode: "TMP101",
	icon: "📝",
	contentPolicy: "community-practice",
	acknowledgments:
		"Questions provided by the Template Department. Answers by Prof. Example.",
	contentLicense: {
		spdxId: "LicenseRef-Template-Example",
		name: "Template Example Content License",
		url: "https://github.com/TeenBiscuits/Pasame-Examenes/blob/main/LICENSES/LicenseRef-Template-Example.txt",
		notice:
			"Example-only license for demonstrating subject-specific content licensing.",
	},
	topics: [
		{
			key: "topic-1",
			label: "Foundations",
			translations: { gl: "Fundamentos", es: "Fundamentos", en: "Foundations" },
			icon: "📌",
		},
		{
			key: "topic-2",
			label: "Data and Reasoning",
			translations: {
				gl: "Datos e razoamento",
				es: "Datos y razonamiento",
				en: "Data and Reasoning",
			},
			icon: "🔍",
		},
		{
			key: "syntax-highlighting",
			label: "Code Rendering",
			translations: {
				gl: "Renderizado de código",
				es: "Renderizado de código",
				en: "Code Rendering",
			},
			icon: "💻",
		},
		{
			key: "markdown-complete",
			label: "Markdown Coverage",
			translations: {
				gl: "Cobertura de Markdown",
				es: "Cobertura de Markdown",
				en: "Markdown Coverage",
			},
			icon: "✍️",
		},
		{
			key: "lorem-ipsum",
			label: "Long-form Text",
			translations: {
				gl: "Texto longo",
				es: "Texto largo",
				en: "Long-form Text",
			},
			icon: "📖",
		},
		{
			key: "visual-assets",
			label: "Images and Solutions",
			translations: {
				gl: "Imaxes e solucións",
				es: "Imágenes y soluciones",
				en: "Images and Solutions",
			},
			icon: "🖼️",
		},
		{
			key: "question-types",
			label: "Question Types",
			translations: {
				gl: "Tipos de preguntas",
				es: "Tipos de preguntas",
				en: "Question Types",
			},
			icon: "🧪",
		},
	],
	megatopics: [
		{
			key: "group-a",
			label: "Group A",
			translations: { gl: "Grupo A", es: "Grupo A", en: "Group A" },
			topics: ["topic-1"],
		},
		{
			key: "group-b",
			label: "Group B",
			translations: { gl: "Grupo B", es: "Grupo B", en: "Group B" },
			topics: ["topic-2"],
		},
		{
			key: "rendering-tests",
			label: "Rendering Fixtures",
			translations: {
				gl: "Exemplos de renderizado",
				es: "Ejemplos de renderizado",
				en: "Rendering Fixtures",
			},
			topics: ["syntax-highlighting", "markdown-complete", "visual-assets"],
		},
		{
			key: "long-form",
			label: "Long-form Content",
			translations: {
				gl: "Contido longo",
				es: "Contenido largo",
				en: "Long-form Content",
			},
			topics: ["lorem-ipsum"],
		},
		{
			key: "assessment",
			label: "Assessment Fixtures",
			translations: {
				gl: "Exemplos de avaliación",
				es: "Ejemplos de evaluación",
				en: "Assessment Fixtures",
			},
			topics: ["question-types"],
		},
	],
	exams: [
		{
			id: "2024",
			title: "2024 Exam",
			translations: {
				gl: "Exame de 2024",
				es: "Examen de 2024",
				en: "2024 Exam",
			},
			durationMinutes: 5,
			hasPdf: false,
		},
		{
			id: "2025-01",
			title: "January 2025",
			translations: {
				gl: "Xaneiro 2025",
				es: "Enero 2025",
				en: "January 2025",
			},
			durationMinutes: 15,
			hasPdf: false,
		},
		{
			id: "2023",
			title: "2023 Exam",
			translations: {
				gl: "Exame de 2023",
				es: "Examen de 2023",
				en: "2023 Exam",
			},
			durationMinutes: 0,
			hasPdf: false,
			deleteRights: true,
		},
		{
			id: "code-rendering",
			title: "Code Rendering Lab",
			translations: {
				gl: "Laboratorio de renderizado de código",
				es: "Laboratorio de renderizado de código",
				en: "Code Rendering Lab",
			},
			durationMinutes: 30,
			hasPdf: false,
		},
		{
			id: "markdown-complete",
			title: "Markdown Coverage Exam",
			translations: {
				gl: "Exame de cobertura de Markdown",
				es: "Examen de cobertura de Markdown",
				en: "Markdown Coverage Exam",
			},
			durationMinutes: 20,
			hasPdf: false,
		},
		{
			id: "lorem-ipsum",
			title: "Long-form Reading Exam",
			translations: {
				gl: "Exame de lectura longa",
				es: "Examen de lectura larga",
				en: "Long-form Reading Exam",
			},
			durationMinutes: 25,
			hasPdf: false,
		},
		{
			id: "visual-assets",
			title: "Visual Assets Exam",
			translations: {
				gl: "Exame con recursos visuais",
				es: "Examen con recursos visuales",
				en: "Visual Assets Exam",
			},
			durationMinutes: 20,
			hasPdf: false,
		},
		{
			id: "question-types",
			title: "Question Types Exam",
			translations: {
				gl: "Exame de tipos de preguntas",
				es: "Examen de tipos de preguntas",
				en: "Question Types Exam",
			},
			durationMinutes: 15,
			hasPdf: false,
		},
	],
};

void meta;
