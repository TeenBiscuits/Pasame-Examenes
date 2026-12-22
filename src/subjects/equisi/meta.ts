import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "equisi",
	wuolahUrl:
		"https://wuolah.com/apuntes/gestion-de-infraestructuras/explorar/creadores/pablopl?utm_source=wuolah&utm_medium=referral&utm_content=upload&communityId=10587&f_course=3&documentId=14712523&utm_campaign=share-copy&utm_term=modal-share-copy",
	lastmod: "2026-07-25",
	name: "Xestión de Infraestruturas",
	translations: {
		gl: "Xestión de Infraestruturas",
		es: "Gestión de Infraestructuras",
		en: "Infrastructure Management",
	},
	degree: "Grao en Enxeñaría informática",
	degreeAbbreviation: "GEI",
	course: 3,
	courseCode: "200190",
	icon: "🏗️",
	contentPolicy: "community-practice",
	acknowledgments:
		"Las preguntas y respuestas incluidas en esta plataforma son ejercicios originales creados por estudiantes anónimos a partir del temario oficial. No se reproducen exámenes oficiales, enunciados originales ni materiales docentes protegidos del profesorado o de la institución. Si se detecta alguna coincidencia sustancial no autorizada, puede notificarse para su revisión y retirada.",
	topics: [
		{
			key: "modulo-i",
			label: "Módulo I: Sinais e Comunicacións",
			translations: {
				gl: "Módulo I: Sinais e Comunicacións",
				es: "Módulo I: Señales y Comunicaciones",
				en: "Module I: Signals and Communications",
			},
			icon: "📡",
		},
		{
			key: "modulo-ii",
			label: "Módulo II: Infraestruturas TI",
			translations: {
				gl: "Módulo II: Infraestruturas TI",
				es: "Módulo II: Infraestructuras TI",
				en: "Module II: IT Infrastructure",
			},
			icon: "🖥️",
		},
	],
	exams: [
		{
			id: "2024-07",
			title: "Xullo 2024",
			translations: { gl: "Xullo 2024", es: "Julio 2024", en: "July 2024" },
			durationMinutes: 45,
		},
		{
			id: "daypo-modulo-i",
			title: "Daypo Módulo I",
			translations: {
				gl: "Daypo Módulo I",
				es: "Daypo Módulo I",
				en: "Daypo Module I",
			},
			durationMinutes: 120,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/xi-udc-modulo-i.html",
		},
		{
			id: "daypo-modulo-ii",
			title: "Daypo Módulo II",
			translations: {
				gl: "Daypo Módulo II",
				es: "Daypo Módulo II",
				en: "Daypo Module II",
			},
			durationMinutes: 120,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/xi-udc-modulo-ii.html",
		},
		{
			id: "megarecopilacion",
			title: "Megarecopilación Test XI",
			translations: {
				gl: "Megacompilación Test XI",
				es: "Megarecopilación Test XI",
				en: "Mega Compilation Test XI",
			},
			durationMinutes: 90,
		},
	],
};
