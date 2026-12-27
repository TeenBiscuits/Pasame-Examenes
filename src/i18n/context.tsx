import {
	type ReactNode,
	use,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { I18nContext, type Lang } from "./context-value";
import type { Translations } from "./en";
import { getLoadedTranslations, loadTranslations } from "./translation-loader";

export type { Lang } from "./context-value";

function I18nProviderInner({
	children,
	initialLang,
	initialTranslations,
}: {
	children: ReactNode;
	initialLang: Lang;
	initialTranslations: Translations;
}) {
	const [state, setState] = useState(() => ({
		lang: initialLang,
		translations: initialTranslations,
	}));
	const pendingLanguageRef = useRef<{
		lang: Lang;
		routeLang: Lang;
	} | null>(null);
	const activeState = useMemo(() => {
		const pendingLanguage = pendingLanguageRef.current;
		const canUseState =
			state.lang === initialLang ||
			(pendingLanguage?.lang === state.lang &&
				pendingLanguage.routeLang === initialLang);

		return canUseState
			? state
			: { lang: initialLang, translations: initialTranslations };
	}, [initialLang, initialTranslations, state]);

	useEffect(() => {
		if (state.lang === initialLang) {
			pendingLanguageRef.current = null;
			return;
		}

		const pendingLanguage = pendingLanguageRef.current;
		if (
			pendingLanguage?.lang === state.lang &&
			pendingLanguage.routeLang === initialLang
		) {
			return;
		}

		let active = true;
		void loadTranslations(initialLang).then((translations) => {
			if (active) setState({ lang: initialLang, translations });
		});

		return () => {
			active = false;
		};
	}, [initialLang, state.lang]);

	const setLang = useCallback(
		async (l: Lang) => {
			const translations = await loadTranslations(l);
			pendingLanguageRef.current = { lang: l, routeLang: initialLang };
			setState({ lang: l, translations });
			try {
				localStorage.setItem("lang", l);
			} catch {
				/* localStorage unavailable */
			}
		},
		[initialLang],
	);

	const value = useMemo(
		() => ({
			t: activeState.translations,
			lang: activeState.lang,
			setLang,
		}),
		[activeState, setLang],
	);

	return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

function SuspendedI18nProvider({
	children,
	initialLang,
}: {
	children: ReactNode;
	initialLang: Lang;
}) {
	const [initialTranslationsPromise] = useState(() =>
		loadTranslations(initialLang),
	);
	const initialTranslations = use(initialTranslationsPromise);
	return (
		<I18nProviderInner
			initialLang={initialLang}
			initialTranslations={initialTranslations}
		>
			{children}
		</I18nProviderInner>
	);
}

export function I18nProvider({
	children,
	initialLang = "es",
}: {
	children: ReactNode;
	initialLang?: Lang;
}) {
	const cached = getLoadedTranslations(initialLang);
	if (cached) {
		return (
			<I18nProviderInner initialLang={initialLang} initialTranslations={cached}>
				{children}
			</I18nProviderInner>
		);
	}
	return (
		<SuspendedI18nProvider initialLang={initialLang}>
			{children}
		</SuspendedI18nProvider>
	);
}
