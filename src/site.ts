// Sayt bo'yicha umumiy qiymatlar. Matnlar yangi özbek lotin alifbosida
// (ö, ğ, ş, ç) — ilovadagi app/src/lib/i18n/script.ts bilan bir xil.

export const site = {
  name: 'Muzakkir',
  title: "Muzakkir — Qur'onni yoddan öqing",
  description:
    'Yodlagan suralaringizni ovoz çiqarib öqing — Muzakkir har bir sözni oyat matni bilan soliştiradi va adaşgan joylaringizni körsatadi.',
  // "Bizga yozing" va "Boğlaniş" havolalari şu manzilga olib boradi.
  // Bo'sh qolsa, ular havolasiz matn bo'lib çiqadi.
  contactEmail: 'rustammirakmalov@gmail.com',
  year: 2026,
} as const;

export const mailto = site.contactEmail ? `mailto:${site.contactEmail}` : undefined;
