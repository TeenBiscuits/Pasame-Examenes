import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "iesede",
	lastmod: "2026-10-17",
	name: "Internet y Sistemas Distribuidos",
	translations: {
		gl: "Internet e Sistemas Distribuídos",
		es: "Internet y Sistemas Distribuidos",
		en: "Internet and Distributed Systems",
	},
	degree: "Grao en Enxeñaría informática",
	degreeAbbreviation: "GEI",
	course: 3,
	courseCode: "200188",
	icon: "🌐",
	contentPolicy: "community-practice",
	acknowledgments:
		"Las preguntas y respuestas incluidas en esta plataforma son ejercicios originales creados por estudiantes anónimos a partir del temario oficial. No se reproducen exámenes oficiales, enunciados originales ni materiales docentes protegidos del profesorado o de la institución. Si se detecta alguna coincidencia sustancial no autorizada, puede notificarse para su revisión y retirada.",
	topics: [
		{
			key: "general",
			label: "General",
			translations: { gl: "Xeral", es: "General", en: "General" },
			icon: "📚",
		},
	],
	exams: [
		{
			id: "recopilatorio",
			title: "Recopilatorio",
			translations: {
				gl: "Compilación",
				es: "Recopilatorio",
				en: "Compilation",
			},
			durationMinutes: 120,
			hasPdf: false,
		},
		{
			id: "recopilacion_012026",
			title: "Enero 2026",
			translations: {
				gl: "Xaneiro 2026",
				es: "Enero 2026",
				en: "January 2026",
			},
			durationMinutes: 120,
			hasPdf: false,
		},
	],
};
