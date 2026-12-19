export const themeOrder = [
	"system",
	"solarized-light",
	"light",
	"princess",
	"dark",
	"latte",
	"frappe",
	"macchiato",
	"mocha",
	"oxocarbon",
	"tokyo-night",
	"solarized-dark",
] as const;
export type Theme = (typeof themeOrder)[number];
export type ConcreteTheme = Exclude<Theme, "system">;

export type ColorScheme = "system" | "light" | "dark";

export const lightThemeOrder = [
	"light",
	"princess",
	"latte",
	"solarized-light",
] as const;
export const darkThemeOrder = [
	"dark",
	"frappe",
	"macchiato",
	"mocha",
	"oxocarbon",
	"tokyo-night",
	"solarized-dark",
] as const;

export type ThemeAppearance = "light" | "dark";

export const themeAppearance: Record<ConcreteTheme, ThemeAppearance> = {
	light: "light",
	dark: "dark",
	princess: "light",
	latte: "light",
	frappe: "dark",
	macchiato: "dark",
	mocha: "dark",
	oxocarbon: "dark",
	"tokyo-night": "dark",
	"solarized-light": "light",
	"solarized-dark": "dark",
};

// Header and footer use `surface-alt`, which is also the browser chrome color.
// Keep these values in sRGB: Safari and installed web apps are stricter than
// page CSS when parsing `theme-color` metadata.
export const themeSurfaceAlt: Record<ConcreteTheme, string> = {
	light: "#ffffff",
	dark: "#1f2937",
	princess: "#fefbfb",
	latte: "#dce0e8",
	frappe: "#232634",
	macchiato: "#181926",
	mocha: "#11111b",
	oxocarbon: "#262626",
	"tokyo-night": "#16161e",
	"solarized-light": "#eee8d5",
	"solarized-dark": "#073642",
};
