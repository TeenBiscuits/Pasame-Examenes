import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "ece",
	wuolahUrl:
		"https://wuolah.com/apuntes/estructura-de-computadores-2/explorar/creadores/pablopl?utm_source=wuolah&utm_medium=referral&utm_content=upload&communityId=10587&f_course=2&documentId=14712375&utm_campaign=share-copy&utm_term=modal-share-copy",
	lastmod: "2026-12-15",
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
		"Los PDF de los exámenes originales son obra del Grupo de Arquitectura de Computadores (GAC) de la Facultade de Informática da Coruña (FIC).",
	topics: [
		{
			key: "rendimiento",
			label: "Rendimiento",
			translations: { gl: "Rendemento", es: "Rendimiento", en: "Performance" },
			icon: "⚡",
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
	],
	exams: [
		{
			id: "2026-07",
			title: "Julio 2026",
			translations: {
				gl: "Xullo 2026",
				es: "Julio 2026",
				en: "July 2026",
			},
			durationMinutes: 180,
			hasPdf: true,
		},
		{
			id: "2026-01",
			title: "Enero 2026",
			translations: {
				gl: "Xaneiro 2026",
				es: "Enero 2026",
				en: "January 2026",
			},
			durationMinutes: 90,
			hasPdf: true,
		},
		{
			id: "2025-07",
			title: "Junio 2025",
			translations: {
				gl: "Xuño 2025",
				es: "Junio 2025",
				en: "June 2025",
			},
			durationMinutes: 180,
			hasPdf: true,
		},
		{
			id: "2025-01",
			title: "Enero 2025",
			translations: {
				gl: "Xaneiro 2025",
				es: "Enero 2025",
				en: "January 2025",
			},
			durationMinutes: 90,
			hasPdf: true,
		},
		{
			id: "2024-07",
			title: "Junio 2024",
			translations: {
				gl: "Xuño 2024",
				es: "Junio 2024",
				en: "June 2024",
			},
			durationMinutes: 180,
			hasPdf: true,
		},
		{
			id: "2024-01",
			title: "Enero 2024",
			translations: {
				gl: "Xaneiro 2024",
				es: "Enero 2024",
				en: "January 2024",
			},
			durationMinutes: 90,
			hasPdf: true,
		},
		{
			id: "2023-07",
			title: "Junio 2023",
			translations: {
				gl: "Xuño 2023",
				es: "Junio 2023",
				en: "June 2023",
			},
			durationMinutes: 180,
			hasPdf: true,
		},
		{
			id: "2023-01",
			title: "Enero 2023",
			translations: {
				gl: "Xaneiro 2023",
				es: "Enero 2023",
				en: "January 2023",
			},
			durationMinutes: 90,
			hasPdf: true,
		},
	],
};
