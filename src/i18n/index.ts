// Sayt tillari. Özbekça — asosiy (manzil "/"), qolganlari "/en/", "/ru/", "/ar/".
import uz, { type Dict } from './uz';
import en from './en';
import ru from './ru';
import ar from './ar';

export const LANGS = ['uz', 'en', 'ru', 'ar'] as const;
export type Lang = (typeof LANGS)[number];

const dicts: Record<Lang, Dict> = { uz, en, ru, ar };

export const LANG_INFO: Record<Lang, { name: string; short: string; ogLocale: string; dir: 'ltr' | 'rtl'; ogImage: string }> = {
  uz: { name: 'Özbekça', short: 'UZ', ogLocale: 'uz_UZ', dir: 'ltr', ogImage: '/og.jpg' },
  en: { name: 'English', short: 'EN', ogLocale: 'en_US', dir: 'ltr', ogImage: '/og-en.jpg' },
  ru: { name: 'Русский', short: 'RU', ogLocale: 'ru_RU', dir: 'ltr', ogImage: '/og-ru.jpg' },
  ar: { name: 'العربية', short: 'AR', ogLocale: 'ar_AR', dir: 'rtl', ogImage: '/og-ar.jpg' },
};

/** Sahifa manzilidan til: /en/… → en, qolgani → uz. */
export function langFromUrl(url: URL): Lang {
  const first = url.pathname.split('/').filter(Boolean)[0];
  return (LANGS as readonly string[]).includes(first ?? '') ? (first as Lang) : 'uz';
}

export const homePath = (lang: Lang) => (lang === 'uz' ? '/' : `/${lang}/`);

export function useT(url: URL) {
  const lang = langFromUrl(url);
  return { lang, t: dicts[lang], info: LANG_INFO[lang] };
}
