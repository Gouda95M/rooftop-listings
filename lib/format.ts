import type { Language } from './types';

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

const localeFor = (language: Language) => (language === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US');

export function formatPrice(value: number, language: Language) {
  return `$${new Intl.NumberFormat(localeFor(language), { maximumFractionDigits: 0 }).format(value)}`;
}

export function formatPriceShort(value: number, language: Language) {
  const compact = value >= 1_000_000
    ? `$${(value / 1_000_000).toFixed(2).replace(/\.?0+$/, '')}M`
    : `$${Math.round(value / 1000)}k`;
  return compact;
}

export function formatNumber(value: number, language: Language) {
  return new Intl.NumberFormat(localeFor(language)).format(value);
}

export function formatArea(value: number, language: Language) {
  return `${formatNumber(value, language)} m²`;
}

export function formatDate(iso: string, language: Language) {
  return new Intl.DateTimeFormat(localeFor(language), {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso));
}

export function localized<T extends { en: string; ar: string }>(text: T, language: Language) {
  return text[language] || text.en;
}
