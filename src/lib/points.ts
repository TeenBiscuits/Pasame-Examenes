export function roundPoints(points: number) {
	return Math.round((points + Number.EPSILON) * 1000) / 1000;
}

const pointFormatters = {
	es: new Intl.NumberFormat("es", {
		maximumFractionDigits: 2,
		useGrouping: false,
	}),
	gl: new Intl.NumberFormat("gl", {
		maximumFractionDigits: 2,
		useGrouping: false,
	}),
	en: new Intl.NumberFormat("en", {
		maximumFractionDigits: 2,
		useGrouping: false,
	}),
};

export function getPointFormatter(lang: keyof typeof pointFormatters) {
	return pointFormatters[lang].format;
}
