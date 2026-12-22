import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "bede",
	wuolahUrl:
		"https://wuolah.com/apuntes/bases-de-datos/explorar/creadores/pablopl?utm_source=wuolah&utm_medium=referral&utm_content=upload&communityId=10587&f_course=2&documentId=14712260&utm_campaign=share-copy&utm_term=modal-share-copy",
	lastmod: "2026-07-25",
	name: "Bases de Datos",
	translations: { gl: "Bases de Datos", es: "Bases de Datos", en: "Databases" },
	degree: "Grao en Enxeñaría informática",
	degreeAbbreviation: "GEI",
	course: 2,
	courseCode: "202315",
	icon: "🗃️",
	contentPolicy: "community-practice",
	acknowledgments:
		"Las preguntas y respuestas incluidas en esta plataforma son ejercicios originales creados por estudiantes a partir del temario oficial. No se reproducen exámenes oficiales, enunciados originales ni materiales docentes protegidos del profesorado o de la institución. Si se detecta alguna coincidencia sustancial no autorizada, puede notificarse para su revisión y retirada.",
	topics: [
		{
			key: "modelado-normalizacion",
			wuolahUrl:
				"https://wuolah.com/apuntes/bases-de-datos/preguntas-resueltas-examenes-preguntas-modelado-normalizacion-resueltas-solucio-14712261",
			label: "Modelado y Normalización",
			translations: {
				gl: "Modelado e normalización",
				es: "Modelado y Normalización",
				en: "Modeling and Normalization",
			},
			icon: "🧩",
		},
		{
			key: "recuperacion-concurrencia",
			wuolahUrl:
				"https://wuolah.com/apuntes/bases-de-datos/preguntas-resueltas-examenes-preguntas-recuperacion-concurrencia-resueltas-solu-14712262",
			label: "Recuperación y Concurrencia",
			translations: {
				gl: "Recuperación e concorrencia",
				es: "Recuperación y Concurrencia",
				en: "Recovery and Concurrency",
			},
			icon: "🔄",
		},
		{
			key: "ficheros",
			wuolahUrl:
				"https://wuolah.com/apuntes/bases-de-datos/preguntas-resueltas-examenes-preguntas-ficheros-resueltas-soluciones-final-pdf-14712260",
			label: "Ficheros",
			translations: { gl: "Ficheiros", es: "Ficheros", en: "Files" },
			icon: "📁",
		},
	],
	exams: [
		{
			id: "recopilatorio-mayo-2026",
			title: "Recopilatorio Mayo 2026",
			translations: {
				gl: "Compilación de Maio 2026",
				es: "Recopilatorio Mayo 2026",
				en: "May 2026 Compilation",
			},
			durationMinutes: 120,
			hasPdf: false,
		},
		{
			id: "recopilatorio-mayo-2022",
			title: "Recopilatorio Mayo 2022",
			translations: {
				gl: "Compilación de Maio 2022",
				es: "Recopilatorio Mayo 2022",
				en: "May 2022 Compilation",
			},
			durationMinutes: 120,
			hasPdf: false,
		},
		{
			id: "daypo-preguntas",
			title: "Daypo Preguntas",
			translations: {
				gl: "Preguntas de Daypo",
				es: "Daypo Preguntas",
				en: "Daypo Questions",
			},
			durationMinutes: 120,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/bd-preguntas-examen-udc.html",
		},
	],
};
