import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "cepe",
	wuolahUrl:
		"https://wuolah.com/apuntes/concurrencia-y-paralelismo/explorar/creadores/pablopl?utm_source=wuolah&utm_medium=referral&utm_content=upload&communityId=10587&f_course=2&documentId=14712360&utm_campaign=share-copy&utm_term=modal-share-copy",
	lastmod: "2026-08-09",
	name: "Concorrencia e Paralelismo",
	translations: {
		gl: "Concorrencia e Paralelismo",
		es: "Concurrencia y Paralelismo",
		en: "Concurrency and Parallelism",
	},
	degree: "Grao en Enxeñaría informática",
	degreeAbbreviation: "GEI",
	course: 2,
	courseCode: "202320",
	icon: "⚡",
	contentPolicy: "authorized-exams",
	acknowledgments:
		"Exámenes y soluciones originales proporcionadas por el profesorado de la asignatura.",
	topics: [
		{
			key: "concurrencia-mutex",
			label: "Mutex y Condiciones",
			translations: {
				gl: "Mutex e condicións",
				es: "Mutex y Condiciones",
				en: "Mutexes and Condition Variables",
			},
			icon: "🔒",
		},
		{
			key: "concurrencia-erlang",
			label: "Erlang",
			translations: { gl: "Erlang", es: "Erlang", en: "Erlang" },
			icon: "🧵",
		},
		{
			key: "paralelismo-teoria",
			label: "Preguntas Teóricas",
			translations: {
				gl: "Preguntas teóricas",
				es: "Preguntas Teóricas",
				en: "Theory Questions",
			},
			icon: "📖",
		},
		{
			key: "paralelismo-mpi",
			label: "Ejercicios de MPI",
			translations: {
				gl: "Exercicios de MPI",
				es: "Ejercicios de MPI",
				en: "MPI Exercises",
			},
			icon: "🔄",
		},
	],
	megatopics: [
		{
			key: "concurrencia",
			label: "Concurrencia",
			translations: {
				gl: "Concorrencia",
				es: "Concurrencia",
				en: "Concurrency",
			},
			topics: ["concurrencia-mutex", "concurrencia-erlang"],
		},
		{
			key: "paralelismo",
			label: "Paralelismo",
			translations: { gl: "Paralelismo", es: "Paralelismo", en: "Parallelism" },
			topics: ["paralelismo-teoria", "paralelismo-mpi"],
		},
	],
	exams: [
		{
			id: "2025-07",
			title: "Julio 2025",
			translations: { gl: "Xullo 2025", es: "Julio 2025", en: "July 2025" },
			durationMinutes: 180,
		},
		{
			id: "2025-06",
			title: "Junio 2025",
			translations: { gl: "Xuño 2025", es: "Junio 2025", en: "June 2025" },
			durationMinutes: 180,
			hasPdf: true,
		},
		{
			id: "2024-07",
			title: "Julio 2024",
			translations: { gl: "Xullo 2024", es: "Julio 2024", en: "July 2024" },
			durationMinutes: 180,
			hasPdf: true,
		},
		{
			id: "2024-06",
			title: "Junio 2024",
			translations: { gl: "Xuño 2024", es: "Junio 2024", en: "June 2024" },
			durationMinutes: 180,
			hasPdf: true,
		},
	],
};
