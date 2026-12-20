import i18next, { type i18n as I18nInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';
import ar from '@/locales/ar.json';
import en from '@/locales/en.json';
import type { Language } from './types';

export { LANGUAGES, LANGUAGE_COOKIE, applyDocumentLanguage, isLanguage } from './locale';

export function createI18n(language: Language = 'en'): I18nInstance {
  const instance = i18next.createInstance();

  instance.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    lng: language,
    fallbackLng: 'en',
    initImmediate: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });

  return instance;
}
