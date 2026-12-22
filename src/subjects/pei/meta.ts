import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "pei",
	wuolahUrl:
		"https://wuolah.com/apuntes/programacion-integrativa/explorar/creadores/pablopl?utm_source=wuolah&utm_medium=referral&utm_content=upload&communityId=10587&f_course=3&documentId=14712441&utm_campaign=share-copy&utm_term=modal-share-copy",
	lastmod: "2026-07-25",
	name: "Programación Integrativa",
	translations: {
		gl: "Programación Integrativa",
		es: "Programación Integrativa",
		en: "Integrative Programming",
	},
	degree: "Grao en Enxeñaría informática",
	degreeAbbreviation: "GEI",
	course: 3,
	courseCode: "200214",
	icon: "🔗",
	contentPolicy: "community-practice",
	acknowledgments:
		"Preguntas recopiladas por el alumnado de la asignatura de forma anónima.",
	topics: [
		{
			key: "pandas",
			label: "Pandas y Datos Estructurados",
			translations: {
				gl: "Pandas e datos estruturados",
				es: "Pandas y Datos Estructurados",
				en: "Pandas and Structured Data",
			},
			icon: "🐼",
		},
		{
			key: "poo",
			label: "POO en Python",
			translations: {
				gl: "POO en Python",
				es: "POO en Python",
				en: "Object-Oriented Programming in Python",
			},
			icon: "🧱",
		},
		{
			key: "scripting",
			label: "Scripting y Regex",
			translations: {
				gl: "Scripting e Regex",
				es: "Scripting y Regex",
				en: "Scripting and Regular Expressions",
			},
			icon: "💻",
		},
		{
			key: "django-apis",
			label: "Django, APIs e Integración",
			translations: {
				gl: "Django, APIs e integración",
				es: "Django, APIs e Integración",
				en: "Django, APIs and Integration",
			},
			icon: "🌐",
		},
		{
			key: "conceptos",
			label: "Conceptos y Test",
			translations: {
				gl: "Conceptos e test",
				es: "Conceptos y Test",
				en: "Concepts and Quizzes",
			},
			icon: "📝",
		},
	],
	exams: [
		{
			id: "recopilacion",
			title: "Recopilación",
			translations: {
				gl: "Compilación",
				es: "Recopilación",
				en: "Compilation",
			},
			durationMinutes: 120,
			hasPdf: false,
		},
	],
};
