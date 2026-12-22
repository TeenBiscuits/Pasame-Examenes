import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "esei",
	wuolahUrl:
		"https://wuolah.com/apuntes/sistemas-inteligentes/explorar/creadores/pablopl?utm_source=wuolah&utm_medium=referral&utm_content=upload&communityId=10587&f_course=2&documentId=14712481&utm_campaign=share-copy&utm_term=modal-share-copy",
	lastmod: "2026-07-25",
	name: "Sistemas Intelixentes",
	translations: {
		gl: "Sistemas Intelixentes",
		es: "Sistemas Inteligentes",
		en: "Intelligent Systems",
	},
	degree: "Grao en Enxeñaría informática",
	degreeAbbreviation: "GEI",
	course: 2,
	courseCode: "202322",
	icon: "🧠",
	contentPolicy: "community-practice",
	acknowledgments:
		"Las preguntas y respuestas incluidas en esta plataforma son ejercicios originales creados por estudiantes anónimos a partir del temario oficial. No se reproducen exámenes oficiales, enunciados originales ni materiales docentes protegidos del profesorado o de la institución. Si se detecta alguna coincidencia sustancial no autorizada, puede notificarse para su revisión y retirada.",
	topics: [
		{
			key: "t1",
			label: "Tema 1: Introducción",
			translations: {
				gl: "Tema 1: Introdución",
				es: "Tema 1: Introducción",
				en: "Topic 1: Introduction",
			},
			icon: "👋",
		},
		{
			key: "t2",
			label: "Tema 2: Búsqueda",
			translations: {
				gl: "Tema 2: Busca",
				es: "Tema 2: Búsqueda",
				en: "Topic 2: Search",
			},
			icon: "🔍",
		},
		{
			key: "t3",
			label: "Tema 3: Representación",
			translations: {
				gl: "Tema 3: Representación",
				es: "Tema 3: Representación",
				en: "Topic 3: Representation",
			},
			icon: "🧩",
		},
		{
			key: "t4",
			label: "Tema 4: Razonamiento",
			translations: {
				gl: "Tema 4: Razoamento",
				es: "Tema 4: Razonamiento",
				en: "Topic 4: Reasoning",
			},
			icon: "⚖️",
		},
		{
			key: "t5",
			label: "Tema 5: Planificación",
			translations: {
				gl: "Tema 5: Planificación",
				es: "Tema 5: Planificación",
				en: "Topic 5: Planning",
			},
			icon: "📅",
		},
		{
			key: "t6",
			label: "Tema 6: Introducción a los sistemas subsimbólicos",
			translations: {
				gl: "Tema 6: Introdución aos sistemas subsimbólicos",
				es: "Tema 6: Introducción a los sistemas subsimbólicos",
				en: "Topic 6: Introduction to Subsymbolic Systems",
			},
			icon: "🧠",
		},
		{
			key: "t7",
			label: "Tema 7: Redes Neuronales Artificiales: modelos y características",
			translations: {
				gl: "Tema 7: Redes neuronais artificiais: modelos e características",
				es: "Tema 7: Redes Neuronales Artificiales: modelos y características",
				en: "Topic 7: Artificial Neural Networks: Models and Characteristics",
			},
			icon: "🔬",
		},
		{
			key: "t8",
			label: "Tema 8: Entrenamiento de Redes Neuronales Artificiales",
			translations: {
				gl: "Tema 8: Adestramento de redes neuronais artificiais",
				es: "Tema 8: Entrenamiento de Redes Neuronales Artificiales",
				en: "Topic 8: Training Artificial Neural Networks",
			},
			icon: "🚀",
		},
		{
			key: "t9",
			label: "Tema 9: Sistemas autoorganizativos",
			translations: {
				gl: "Tema 9: Sistemas autoorganizativos",
				es: "Tema 9: Sistemas autoorganizativos",
				en: "Topic 9: Self-Organizing Systems",
			},
			icon: "🗺️",
		},
		{
			key: "t10",
			label: "Tema 10: Computación Evolutiva",
			translations: {
				gl: "Tema 10: Computación evolutiva",
				es: "Tema 10: Computación Evolutiva",
				en: "Topic 10: Evolutionary Computation",
			},
			icon: "🧬",
		},
	],
	megatopics: [
		{
			key: "simbolica",
			label: "Simbólica",
			translations: { gl: "Simbólica", es: "Simbólica", en: "Symbolic" },
			topics: ["t1", "t2", "t3", "t4", "t5"],
		},
		{
			key: "subsimbolica",
			label: "Subsimbólica",
			translations: {
				gl: "Subsimbólica",
				es: "Subsimbólica",
				en: "Subsymbolic",
			},
			topics: ["t6", "t7", "t8", "t9", "t10"],
		},
	],
	exams: [
		{
			id: "2026-06",
			title: "Junio 2026",
			translations: { gl: "Xuño 2026", es: "Junio 2026", en: "June 2026" },
			durationMinutes: 120,
			hasPdf: false,
		},
		{
			id: "2025-07",
			title: "Julio 2025",
			translations: { gl: "Xullo 2025", es: "Julio 2025", en: "July 2025" },
			durationMinutes: 120,
			hasPdf: false,
		},
		{
			id: "2025-05",
			title: "Mayo 2025",
			translations: { gl: "Maio 2025", es: "Mayo 2025", en: "May 2025" },
			durationMinutes: 120,
			hasPdf: false,
		},
		{
			id: "2024",
			title: "2024",
			translations: { gl: "2024", es: "2024", en: "2024" },
			durationMinutes: 120,
			hasPdf: false,
		},
		{
			id: "2023",
			title: "2023",
			translations: { gl: "2023", es: "2023", en: "2023" },
			durationMinutes: 120,
			hasPdf: false,
		},
	],
};
