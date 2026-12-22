import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "equispe",
	wuolahUrl:
		"https://wuolah.com/apuntes/gestion-de-procesos-de-negocio/explorar/creadores/pablopl?utm_source=wuolah&utm_medium=referral&utm_content=upload&communityId=10587&f_course=3&documentId=14712525&utm_campaign=share-copy&utm_term=modal-share-copy",
	lastmod: "2026-07-25",
	name: "Xestión de Proxectos",
	translations: {
		gl: "Xestión de Proxectos",
		es: "Gestión de Proyectos",
		en: "Project Management",
	},
	degree: "Grao en Enxeñaría informática",
	degreeAbbreviation: "GEI",
	course: 3,
	courseCode: "202323",
	icon: "📋",
	contentPolicy: "community-practice",
	acknowledgments:
		"Las preguntas y respuestas incluidas en esta plataforma son ejercicios originales creados por estudiantes anónimos a partir del temario oficial. No se reproducen exámenes oficiales, enunciados originales ni materiales docentes protegidos del profesorado o de la institución. Si se detecta alguna coincidencia sustancial no autorizada, puede notificarse para su revisión y retirada.",
	topics: [
		{
			key: "teoria",
			label: "Teoría",
			translations: { gl: "Teoría", es: "Teoría", en: "Theory" },
			icon: "📖",
		},
		{
			key: "practica",
			label: "Práctica",
			translations: { gl: "Práctica", es: "Práctica", en: "Practice" },
			icon: "🛠️",
		},
	],
	exams: [
		{
			id: "2026-01",
			title: "Xaneiro 2026",
			translations: {
				gl: "Xaneiro 2026",
				es: "Enero 2026",
				en: "January 2026",
			},
			durationMinutes: 180,
		},
		{
			id: "2024-01",
			title: "Xaneiro 2024",
			translations: {
				gl: "Xaneiro 2024",
				es: "Enero 2024",
				en: "January 2024",
			},
			durationMinutes: 120,
		},
		{
			id: "daypo-tipo-udc",
			title: "Daypo Tipo UDC",
			translations: {
				gl: "Daypo tipo UDC",
				es: "Daypo Tipo UDC",
				en: "Daypo UDC-Style Test",
			},
			durationMinutes: 90,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/xp-examen-tipo-udc.html",
		},
		{
			id: "daypo-teoria",
			title: "Daypo Teoría",
			translations: {
				gl: "Daypo teoría",
				es: "Daypo Teoría",
				en: "Daypo Theory",
			},
			durationMinutes: 60,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/xp-teoria.html",
		},
		{
			id: "daypo-practica",
			title: "Daypo Práctica",
			translations: {
				gl: "Daypo práctica",
				es: "Daypo Práctica",
				en: "Daypo Practice",
			},
			durationMinutes: 90,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/xp-practica.html",
		},
	],
};
