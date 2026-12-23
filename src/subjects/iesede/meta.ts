import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "iesede",
	wuolahUrl:
		"https://wuolah.com/apuntes/internet-y-sistemas-distribuidos/explorar/creadores/pablopl?utm_source=wuolah&utm_medium=referral&utm_content=upload&communityId=10587&f_course=3&documentId=14712399&utm_campaign=share-copy&utm_term=modal-share-copy",
	lastmod: "2026-12-23",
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
			key: "jdbc",
			label: "JDBC",
			translations: { gl: "JDBC", es: "JDBC", en: "JDBC" },
			icon: "🗄️",
		},
		{
			key: "capa-modelo",
			label: "Capa Modelo",
			translations: { gl: "Capa Modelo", es: "Capa Modelo", en: "Model Layer" },
			icon: "🧩",
		},
		{
			key: "xml-y-json",
			label: "XML y JSON",
			translations: { gl: "XML e JSON", es: "XML y JSON", en: "XML and JSON" },
			icon: "📄",
		},
		{
			key: "servicios-web-rest",
			label: "Servicios Web REST",
			translations: {
				gl: "Servizos Web REST",
				es: "Servicios Web REST",
				en: "REST Web Services",
			},
			icon: "🔗",
		},
		{
			key: "servicios-rpc",
			label: "Servicios RPC",
			translations: {
				gl: "Servizos RPC",
				es: "Servicios RPC",
				en: "RPC Services",
			},
			icon: "📡",
		},
		{
			key: "aplicaciones-web",
			label: "Aplicaciones Web",
			translations: {
				gl: "Aplicacións Web",
				es: "Aplicaciones Web",
				en: "Web Applications",
			},
			icon: "💻",
		},
	],
	exams: [
		{
			id: "gran-recopilatorio",
			title: "Gran Recopilatorio",
			translations: {
				gl: "Gran Compilación",
				es: "Gran Recopilatorio",
				en: "Grand Compilation",
			},
			durationMinutes: 120,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/isd-udc-1.html",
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
		{
			id: "preguntas-tipo-examen",
			title: "Preguntas Tipo Examen",
			translations: {
				gl: "Preguntas Tipo Exame",
				es: "Preguntas Tipo Examen",
				en: "Exam-Style Questions",
			},
			durationMinutes: 20,
			hasPdf: false,
		},
	],
};
