import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "ece",
	lastmod: "2026-08-08",
	name: "Estrutura de Computadores",
	translations: {
		gl: "Estrutura de Computadores",
		es: "Estructura de Computadores",
		en: "Computer Organization",
	},
	degree: "Grao en Enxeñaría informática",
	degreeAbbreviation: "GEI",
	course: 2,
	courseCode: "202314",
	icon: "💻",
	contentPolicy: "authorized-exams",
	acknowledgments:
		"Exámenes y soluciones originales proporcionadas por el profesorado de la asignatura.",
	topics: [
		{
			key: "rendimiento",
			label: "Rendimiento",
			translations: { gl: "Rendemento", es: "Rendimiento", en: "Performance" },
			icon: "⚡",
		},
		{
			key: "segmentacion",
			label: "Segmentación",
			translations: {
				gl: "Segmentación",
				es: "Segmentación",
				en: "Pipelining",
			},
			icon: "🔄",
		},
		{
			key: "cache",
			label: "Memoria caché",
			translations: {
				gl: "Memoria caché",
				es: "Memoria caché",
				en: "Cache Memory",
			},
			icon: "💾",
		},
		{
			key: "memoria-virtual",
			label: "Memoria virtual",
			translations: {
				gl: "Memoria virtual",
				es: "Memoria virtual",
				en: "Virtual Memory",
			},
			icon: "📄",
		},
		{
			key: "buses",
			label: "Buses y E/S",
			translations: {
				gl: "Buses e E/S",
				es: "Buses y E/S",
				en: "Buses and I/O",
			},
			icon: "🔌",
		},
		{
			key: "raid",
			label: "RAID y almacenamiento",
			translations: {
				gl: "RAID e almacenamento",
				es: "RAID y almacenamiento",
				en: "RAID and Storage",
			},
			icon: "🗄️",
		},
	],
	exams: [
		{
			id: "2026-01",
			title: "Enero 2026",
			translations: {
				gl: "Xaneiro 2026",
				es: "Enero 2026",
				en: "January 2026",
			},
			durationMinutes: 90,
			hasPdf: false,
		},
	],
};
