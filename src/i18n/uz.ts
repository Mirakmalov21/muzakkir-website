// Saytning barça matnlari, özbekça (yangi lotin alifbosi: ö, ğ, ş, ç — ilovadagi
// app/src/lib/i18n/script.ts bilan bir xil). Bu asosiy jadval: en.ts, ar.ts, tr.ts va ru.ts
// aynan şu şaklda bölişi kerak (TypeScript tekşiradi).
const uz = {
  meta: {
    title: "Muzakkir — Qur'onni yoddan öqing",
    description:
      'Yodlagan suralaringizni ovoz çiqarib öqing — Muzakkir har bir sözni oyat matni bilan soliştiradi va adaşgan joylaringizni körsatadi.',
    ogImageAlt: 'Muzakkir — Qur’onni yoddan öqing. Muzakkir tinglab, tekşiradi.',
  },
  header: {
    nav: ['Imkoniyatlar', 'Qanday işlaydi', 'Savollar'],
    navLabel: 'Asosiy menyu',
    soon: 'Tez kunda',
    language: 'Til',
  },
  hero: {
    badge: 'Tez kunda',
    title: 'Qur’onni yoddan öqing.',
    titleAccent: 'Muzakkir tinglab, tekşiradi.',
    lead: 'Yodlagan suralaringizni ovoz çiqarib öqing — ilova har bir sözni oyat matni bilan soliştiradi va adaşgan, tuşirib qoldirgan yoki takrorlagan joylaringizni körsatadi.',
    cta: 'Qanday işlaydi',
  },
  stage: {
    label: 'Muzakkir ilovasi: Mulk surasining 1-oyati jonli tekşirilmoqda',
    title: 'Jonli tekşiruv',
    surah: 'Mulk',
    ayah: '1-oyat',
    finish: 'Yakunlaş',
    pause: 'Pauza',
    resume: 'Davom etiş',
    virdLabel: 'Bugungi vird',
    virdRange: '12–14-oyatlar',
    virdPage: '562-bet · 29-pora',
  },
  verse: {
    label: 'Nom haqida',
    meaning: '«Bas, eslatgin, albatta, sen eslatuvçisan»' as string | null,
    ref: 'Ğoşiya surasi, 21-oyat',
    about: '«Muzakkir» — eslatuvçi. Ilova yodlaganlaringizni unutmaslikka, xatolarni vaqtida körişga yordam beradi.',
  },
  recitation: {
    play: 'Tilovatni tinglaş',
    reciter: 'Mahmud Xalil Husariy',
    openVerse: 'Oyatni oçiş',
  },
  hadith: {
    title: 'Qur’on fazilati',
    meaning: 'Hadis mazmuni',
    previous: 'Oldingi hadis',
    next: 'Keyingi hadis',
    items: [
      { text: 'Orangizdagi eng yaxşi kişi Qur’onni örganib, uni boşqalarga ham örgatgan kişidir.', source: 'Buxoriy 5027' },
      { text: 'Qur’onni tutilib, qiynalib öqigan kişiga ikki ajr bor.', source: 'Muslim 798a' },
      { text: 'Qur’on öqing. U Qiyomat kuni öz öquvçilariga şafaatçi bölib keladi.', source: 'Muslim 804a' },
    ],
  },
  course: {
    title: 'Muallimi soniy',
    eyebrow: 'Qur’on öqişni örganing · 72 dars',
    body: 'Alifbodan boşlab Fotiha va qisqa suralarni öqişni örganing. Ustozni tinglang, ovoz çiqarib öqing va qiyin böğinlarni takrorlang.',
    listen: 'Tinglaş uçun misolni bosing',
    error: 'Yozuvni yuklab bölmadi. Qayta urinib köring.',
    stages: [
      { title: 'Harflar va harakatlar', range: '1–29-darslar', sample: '9-dars · Bo harfi' },
      { title: 'Çöziş va taşdid', range: '30–32-darslar', sample: '31-dars · Taşdid' },
      { title: 'Öqiş qoidalari', range: '33–47-darslar', sample: '33-dars · Hamza' },
      { title: 'Fotiha va qisqa suralar', range: '48–72-darslar', sample: '48-dars · Fotiha surasi' },
    ],
    ayahs: ['1-oyat', '2-oyat', '3-oyat'],
  },
  features: {
    eyebrow: 'Imkoniyatlar',
    title: 'Hofizlik yölidagi hamroh',
    lead: 'Yangi oyat yodlaşdan tortib eskisini takrorlaşgaça — hammasi bitta ilovada.',
    live: {
      title: 'Jonli tekşiruv',
      body: 'Öqiyotganingizda sözlar mushaf sahifasida birma-bir belgilanib boradi — qayerda adaşganingizni şu zahoti körasiz.',
      listening: 'Tinglanmoqda',
      count: '9 sözdan 9 tasi',
    },
    record: {
      title: 'Yozib tekşiriş',
      body: 'Suradan bir neçta oyatni yozib yuboring: ilova har bir söz böyiça natija va aniqlik foizini beradi.',
    },
    review: {
      title: 'Muroja’a jadvali',
      body: 'Qaysi oyatni qaçon takrorlaş kerakligini ilova özi eslatadi — unutila boşlagan joylar birinçi navbatda.',
      progress: '4 tadan 2-si',
      question: 'Qançalik yaxşi esladingiz?',
      ratings: ['Unutdim', 'Qiyin', 'Yaxşi', 'Oson'],
    },
    mushaf: {
      title: 'Mushaf va tillar',
      body: 'Madina mushafi sahifalari, qorilar tilovati. Ilova ingliz, arab, özbek (lotin va kirill), rus va turk tillarida.',
    },
  },
  how: {
    eyebrow: 'Qanday işlaydi',
    title: 'Uç qadamda',
    steps: [
      { title: 'Surani tanlang', text: 'Bugungi vird yoki istalgan suradan oyatlar oraliğini belgilang.' },
      { title: 'Yoddan öqing', text: 'Telefonni yoningizga qöying va odatdagidek tilovat qiling.' },
      { title: 'Natijani köring', text: 'Har bir söz rang bilan belgilanadi; xato joyga bosib, töğrisini tinglaysiz.' },
    ],
    result: 'Natija',
    resultName: 'Mulk · 1-oyat',
    accuracy: 'Aniqlik 89%',
    score: '89%',
    legend: ['Töğri', 'Yaqin', 'Xato', 'Tuşib qolgan'],
  },
  faq: {
    title: 'Savollar',
    ask: 'Boşqa savolingiz bormi?',
    write: 'Bizga yozing',
    items: [
      { q: 'Ilova pullikmi?', a: 'Beta davomida bepul. Narxlar haqida keyinroq xabar beramiz.' },
      { q: 'Internet kerakmi?', a: 'Ha, tilovatni tekşiriş uçun internet aloqasi kerak.' },
      { q: 'Tajvid xatolarini ham tekşiradimi?', a: 'Hozirça ilova sözlarni tekşiradi: adaşiş, tuşirib qoldiriş va qöşimça söz.' },
      { q: 'Ilova qaçon çiqadi?', a: 'Tez kunda. iPhone va Android uçun bir vaqtda çiqadi.' },
    ],
  },
  closing: {
    title: 'Bugungi virdingizni Muzakkir bilan öqing',
    soon: 'Tez kunda',
  },
  footer: {
    tagline: '· Qur’on yodlaş ilovasi',
    contact: 'Boğlaniş',
    navLabel: 'Quyi menyu',
  },
};

export type Dict = typeof uz;
export default uz;
