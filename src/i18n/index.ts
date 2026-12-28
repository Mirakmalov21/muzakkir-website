// Sayt tillari. Inglizça — asosiy (manzil "/"), qolganlari "/ar/", "/tr/", "/ru/", "/uz/". Tartib ilovadagidek.
// Eski "/en/" manzili "/" ga ötkazadi (astro.config.mjs → redirects).
import uz, { type Dict } from './uz';
import en from './en';
import ru from './ru';
import ar from './ar';
import tr from './tr';

export const LANGS = ['en', 'ar', 'uz', 'ru', 'tr'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

const dicts: Record<Lang, Dict> = { en, ar, tr, ru, uz };

export const LANG_INFO: Record<Lang, { name: string; short: string; ogLocale: string; dir: 'ltr' | 'rtl'; ogImage: string }> = {
  en: { name: 'English', short: 'EN', ogLocale: 'en_US', dir: 'ltr', ogImage: '/og.jpg' },
  ar: { name: 'العربية', short: 'AR', ogLocale: 'ar_AR', dir: 'rtl', ogImage: '/og-ar.jpg' },
  tr: { name: 'Türkçe', short: 'TR', ogLocale: 'tr_TR', dir: 'ltr', ogImage: '/og-tr.jpg' },
  ru: { name: 'Русский', short: 'RU', ogLocale: 'ru_RU', dir: 'ltr', ogImage: '/og-ru.jpg' },
  uz: { name: 'Özbekça', short: 'UZ', ogLocale: 'uz_UZ', dir: 'ltr', ogImage: '/og-uz.jpg' },
};

/** Sahifa manzilidan til: /tr/… → tr, qolgani → en. */
export function langFromUrl(url: URL): Lang {
  const first = url.pathname.split('/').filter(Boolean)[0];
  return (LANGS as readonly string[]).includes(first ?? '') ? (first as Lang) : DEFAULT_LANG;
}

export const homePath = (lang: Lang) => (lang === DEFAULT_LANG ? '/' : `/${lang}/`);

export function useT(url: URL) {
  const lang = langFromUrl(url);
  return { lang, t: dicts[lang], info: LANG_INFO[lang] };
}
