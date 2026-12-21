import type { SubjectMeta } from "../../data/types";

export const meta: SubjectMeta = {
	id: "cgv",
	lastmod: "2026-12-21",
	name: "Computación Gráfica e Visualización",
	translations: {
		gl: "Computación Gráfica e Visualización",
		es: "Computación Gráfica y Visualización",
		en: "Computer Graphics and Visualization",
	},
	degree: "Grao en Enxeñaría informática",
	degreeAbbreviation: "GEI",
	course: 4,
	courseCode: "201769",
	icon: "🖥️",
	contentPolicy: "community-practice",
	topics: [
		{
			key: "dibujo",
			label: "Temas 2 e 3. Debuxo en 2D e 3D",
			translations: {
				gl: "Temas 2 e 3. Debuxo en 2D e 3D",
				es: "Temas 2 y 3. Dibujo en 2D y 3D",
				en: "Topics 2 and 3. 2D and 3D Drawing",
			},
			icon: "✏️",
		},
		{
			key: "transformaciones",
			label: "Tema 4. Transformacións",
			translations: {
				gl: "Tema 4. Transformacións",
				es: "Tema 4. Transformaciones",
				en: "Topic 4. Transformations",
			},
			icon: "🔄",
		},
		{
			key: "modelado",
			label: "Tema 5. Modelado de obxectos",
			translations: {
				gl: "Tema 5. Modelado de obxectos",
				es: "Tema 5. Modelado de objetos",
				en: "Topic 5. Object Modeling",
			},
			icon: "🧊",
		},
		{
			key: "recorte",
			label: "Tema 6. Recorte",
			translations: {
				gl: "Tema 6. Recorte",
				es: "Tema 6. Recorte",
				en: "Topic 6. Clipping",
			},
			icon: "✂️",
		},
		{
			key: "superficie-visible",
			label: "Tema 7. Detección de superficie visible",
			translations: {
				gl: "Tema 7. Detección de superficie visible",
				es: "Tema 7. Detección de superficie visible",
				en: "Topic 7. Visible Surface Detection",
			},
			icon: "👁️",
		},
		{
			key: "iluminacion",
			label: "Tema 8. Iluminación e sombreado",
			translations: {
				gl: "Tema 8. Iluminación e sombreado",
				es: "Tema 8. Iluminación y sombreado",
				en: "Topic 8. Lighting and Shading",
			},
			icon: "💡",
		},
	],
	exams: [
		{
			id: "daypo-cgv-1",
			title: "Computacion Grafica",
			translations: {
				gl: "Computacion Grafica",
				es: "Computacion Grafica",
				en: "Computacion Grafica",
			},
			durationMinutes: 60,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/computacion-grafica-1.html",
		},
		{
			id: "daypo-cgv-2",
			title: "TEST CGV",
			translations: {
				gl: "TEST CGV",
				es: "TEST CGV",
				en: "TEST CGV",
			},
			durationMinutes: 110,
			hasPdf: false,
			originalUrl: "https://www.daypo.com/143485.html",
		},
	],
};
