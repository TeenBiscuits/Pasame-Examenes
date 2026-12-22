import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "eleesei",
	wuolahUrl:
		"https://wuolah.com/apuntes/legislacion-y-seguridad-informatica/explorar/creadores/pablopl?utm_source=wuolah&utm_medium=referral&utm_content=upload&communityId=10587&f_course=3&documentId=14712409&utm_campaign=share-copy&utm_term=modal-share-copy",
	lastmod: "2026-12-10",
	name: "Lexislación e Seguridade Informática",
	translations: {
		gl: "Lexislación e Seguridade Informática",
		es: "Legislación y Seguridad Informática",
		en: "Computer Security and Legislation",
	},
	degree: "Grao en Enxeñaría informática",
	degreeAbbreviation: "GEI",
	course: 3,
	courseCode: "614G01024",
	icon: "🔐",
	contentPolicy: "community-practice",
	acknowledgments:
		"Recopilatorios de práctica publicados en Daypo por Daniel Barbeyto Torres, con correcciones editoriales en Pásame Exámenes.",
	topics: [
		{
			key: "fundamentos",
			label: "Fundamentos y categorías de ataques",
			translations: {
				gl: "Fundamentos e categorías de ataques",
				es: "Fundamentos y categorías de ataques",
				en: "Attack Fundamentals and Categories",
			},
			icon: "🛡️",
		},
		{
			key: "trilogia",
			label: "Trilogía",
			translations: { gl: "Triloxía", es: "Trilogía", en: "Trilogy" },
			icon: "🔎",
		},
		{
			key: "ocultacion",
			label: "Ocultación",
			translations: { gl: "Ocultación", es: "Ocultación", en: "Concealment" },
			icon: "🎭",
		},
		{
			key: "sniffing",
			label: "Sniffing",
			translations: { gl: "Sniffing", es: "Sniffing", en: "Sniffing" },
			icon: "📡",
		},
		{
			key: "dos",
			label: "Denial of Service (DoS)",
			translations: {
				gl: "Denial of Service (DoS)",
				es: "Denial of Service (DoS)",
				en: "Denial of Service (DoS)",
			},
			icon: "🚧",
		},
		{
			key: "monitorizacion",
			label: "Monitorización y filtrado",
			translations: {
				gl: "Monitorización e filtrado",
				es: "Monitorización y filtrado",
				en: "Monitoring and Filtering",
			},
			icon: "📊",
		},
		{
			key: "certificadoras",
			label: "Certificadoras",
			translations: {
				gl: "Autoridades de certificación",
				es: "Certificadoras",
				en: "Certificate Authorities",
			},
			icon: "📜",
		},
		{
			key: "legislacion",
			label: "Legislación",
			translations: { gl: "Lexislación", es: "Legislación", en: "Legislation" },
			icon: "⚖️",
		},
	],
	exams: [
		{
			id: "daypo-seguridad",
			title: "Recopilatorio de Seguridad (v2025)",
			translations: {
				gl: "Compilación de seguridade (v2025)",
				es: "Recopilatorio de Seguridad (v2025)",
				en: "Security Compilation (v2025)",
			},
			durationMinutes: 165,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/lsi-seguridad-v2025.html",
		},
		{
			id: "daypo-legislacion",
			title: "Recopilatorio de Legislación (v2025)",
			translations: {
				gl: "Compilación de lexislación (v2025)",
				es: "Recopilatorio de Legislación (v2025)",
				en: "Legislation Compilation (v2025)",
			},
			durationMinutes: 60,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/lsi-legislacion-v2025.html",
		},
	],
};
