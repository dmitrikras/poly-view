import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import translation from '../../public/locales/en/translation.json';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from '@/services/i18n/languages';

export const testI18n = i18n.createInstance();

await testI18n.use(initReactI18next).init({
	lng: DEFAULT_LANGUAGE,
	fallbackLng: DEFAULT_LANGUAGE,
	supportedLngs: SUPPORTED_LANGUAGES.map(({ code }) => code),
	resources: { [DEFAULT_LANGUAGE]: { translation } },
	interpolation: { escapeValue: false }
});
