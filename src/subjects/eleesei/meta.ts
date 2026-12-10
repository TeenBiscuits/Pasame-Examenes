import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "eleesei",
	lastmod: "2026-12-10",
	name: "Lexislación e Seguridade Informática",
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
			icon: "🛡️",
		},
		{ key: "trilogia", label: "Trilogía", icon: "🔎" },
		{ key: "ocultacion", label: "Ocultación", icon: "🎭" },
		{ key: "sniffing", label: "Sniffing", icon: "📡" },
		{ key: "dos", label: "Denial of Service (DoS)", icon: "🚧" },
		{
			key: "monitorizacion",
			label: "Monitorización y filtrado",
			icon: "📊",
		},
		{ key: "certificadoras", label: "Certificadoras", icon: "📜" },
		{ key: "legislacion", label: "Legislación", icon: "⚖️" },
	],
	exams: [
		{
			id: "daypo-seguridad",
			title: "Recopilatorio de Seguridad (v2025)",
			durationMinutes: 165,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/lsi-seguridad-v2025.html",
		},
		{
			id: "daypo-legislacion",
			title: "Recopilatorio de Legislación (v2025)",
			durationMinutes: 60,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/lsi-legislacion-v2025.html",
		},
	],
};
