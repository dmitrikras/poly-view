import i18n from 'i18next';
import HttpBackend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from './languages';

export { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE, type LanguageCode } from './languages';

const syncDocumentLanguage = (language: string) => {
	document.documentElement.lang = language;
	document.documentElement.dir = i18n.dir(language);
};

i18n.on('languageChanged', syncDocumentLanguage);

void i18n
	.use(HttpBackend)
	.use(LanguageDetector)
	.use(initReactI18next)
	.init({
		fallbackLng: DEFAULT_LANGUAGE,
		supportedLngs: SUPPORTED_LANGUAGES.map(({ code }) => code),
		load: 'languageOnly',
		backend: { loadPath: '/locales/{{lng}}/{{ns}}.json' },
		detection: {
			order: ['localStorage', 'navigator'],
			lookupLocalStorage: 'language',
			caches: ['localStorage']
		},
		interpolation: { escapeValue: false }
	});

export default i18n;
