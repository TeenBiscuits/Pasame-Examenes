import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "ibe",
	lastmod: "2026-12-16",
	name: "Informática Básica",
	translations: {
		gl: "Informática Básica",
		es: "Informática Básica",
		en: "Computer Science Preliminaries",
	},
	degree: "Grao en Enxeñaría informática",
	degreeAbbreviation: "GEI",
	course: 1,
	courseCode: "202304",
	icon: "💻",
	contentPolicy: "community-practice",
	acknowledgments:
		"Las preguntas y respuestas incluidas en esta plataforma son ejercicios originales creados por estudiantes a partir del temario oficial. No se reproducen exámenes oficiales, enunciados originales ni materiales docentes protegidos del profesorado o de la institución. Si se detecta alguna coincidencia sustancial no autorizada, puede notificarse para su revisión y retirada.",
	topics: [
		{
			key: "bloque-1",
			label: "Arquitectura de computadores",
			translations: {
				gl: "Arquitectura de computadores",
				es: "Arquitectura de computadores",
				en: "Computer Architecture",
			},
			icon: "💻",
		},
		{
			key: "bloque-2",
			label: "Sistemas operativos",
			translations: {
				gl: "Sistemas operativos",
				es: "Sistemas operativos",
				en: "Operating Systems",
			},
			icon: "⚙️",
		},
		{
			key: "bloque-3",
			label: "Bases de datos",
			translations: {
				gl: "Bases de datos",
				es: "Bases de datos",
				en: "Databases",
			},
			icon: "🗃️",
		},
		{
			key: "bloque-4",
			label: "Redes de comunicacións",
			translations: {
				gl: "Redes de comunicacións",
				es: "Redes de comunicaciones",
				en: "Communication Networks",
			},
			icon: "🌐",
		},
	],
	exams: [
		{
			id: "2025-01",
			title: "Enero 2025",
			translations: {
				gl: "Xaneiro 2025",
				es: "Enero 2025",
				en: "January 2025",
			},
			durationMinutes: 90,
			hasPdf: false,
		},
		{
			id: "2022-01-bloque-4",
			title: "Enero 2022 Bloque 4",
			translations: {
				gl: "Xaneiro 2022 Bloque 4",
				es: "Enero 2022 Bloque 4",
				en: "January 2022 Block 4",
			},
			durationMinutes: 30,
			hasPdf: false,
		},
		{
			id: "final-bloque-1",
			title: "Final Bloque 1",
			translations: {
				gl: "Final Bloque 1",
				es: "Final Bloque 1",
				en: "Block 1 Final",
			},
			durationMinutes: 45,
			hasPdf: false,
		},
	],
};
