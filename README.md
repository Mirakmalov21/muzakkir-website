# Muzakkir — veb-sayt

Muzakkir ilovasining "Tez kunda" holatidagi landing sahifasi. [Astro](https://astro.build) bilan yozilgan, natija — toza statik HTML/CSS (JavaScript yo‘q).

Dizayn manbasi: "Muzakkir veb-sayti dizayni" kanvasi, "Bosh sahifa" artbordi
(https://claude.ai/artifact/8cM5ZRf2fL3dhBAcrpm7CQ). Kanvasdagi `project/Main.dc.html` asosiy manba hisoblanadi.
Sayt matnlari dizayndagidek yangi lotin alifbosida (ö, ğ, ş, ç).

## Ishga tushirish

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # dist/ papkasiga statik sayt
npm run preview   # tayyor dist/ ni ko‘rish
```

## Deploy (muzakkir.uz)

Sayt GitHub Actions orqali avtomatik deploy bo'ladi: pipeline `.github/workflows/deploy.yml` faylida yozilgan.

- `main` ga merge yoki push bo'lganda sayt build qilinadi va muzakkir.uz ga chiqadi. Odatda 1–2 daqiqa ketadi.
- Pull request ochilganda sayt faqat build qilinadi, deploy bo'lmaydi. Xato bo'lsa, merge'dan oldin ko'rinadi.
- Pipeline holati GitHub'dagi repo sahifasining **Actions** bo'limida ko'rinadi. U yerdan "Run workflow" bilan qo'lda ham ishga tushirsa bo'ladi.

Odatiy ish tartibi:

```sh
git switch -c yangi-ozgarish      # yangi branch
# ... fayllarni o'zgartirish ...
git commit -am "Nima o'zgardi"
git push -u origin yangi-ozgarish
gh pr create --fill               # pull request, keyin GitHub'da Merge
```

## Tillar

Sayt besh tilda: inglizcha `/` (asosiy), arabcha `/ar/` (o‘ngdan chapga), turkcha `/tr/`, ruscha `/ru/`, o‘zbekcha `/uz/`. Eski `/en/` manzili `/` ga o‘tkazadi (`astro.config.mjs`).

- Barcha matnlar `src/i18n/` da: `uz.ts` asosiy jadval, `en.ts`, `ar.ts`, `tr.ts`, `ru.ts` aynan shu shaklda. Matnni o‘zgartirish uchun komponentga emas, shu fayllarga yoziladi.
- Ilovadagi atamalar (Live check, Живая проверка, Forgot/Hard/Good/Easy…) `app/src/lib/i18n/` dagi tarjimalar bilan bir xil.
- Til sahifa manzilidan aniqlanadi (`useT(Astro.url)`); sahifa fayllari `src/pages/{ar,tr,ru,uz}/index.astro` bir xil `HomePage` ni chiqaradi.
- Shriftlar: lotin — DM Serif Display / Manrope; ruscha sarlavhalar — Source Serif 4 (DM Serif shundan yasalgan, unda kirill yo‘q); arabcha — Amiri / IBM Plex Sans Arabic. Hammasi OFL, saytning o‘zidan beriladi.
- Arabcha sahifada `dir="rtl"`: joylashuv uchun `left/right` o‘rniga `inset-inline-start/end` ishlatiladi, shunda o‘zi o‘giriladi.
- Til almashtirgich `src/components/LangSwitch.astro` da (kanvasdagi "Til 1 · Matnli" varianti). JS bo‘lmasa ham `<details>` bilan ishlaydi; JS bilan menyu animatsiya bilan ochilib-yopiladi, Esc va tashqariga bosish yopadi. Til almashganda sahifa `@view-transition` bilan silliq almashadi (`global.css`); bu imkoniyat yo‘q brauzerda sahifa oddiy ochiladi.
- Google uchun har sahifada `hreflang` havolalari va `sitemap.xml` da beshala manzil bor. Har til uchun alohida ulashish rasmi: `public/og.jpg` (inglizcha), `og-ar.jpg`, `og-tr.jpg`, `og-ru.jpg`, `og-uz.jpg` (`sh tools/og/render.sh`).

## Tuzilma

```text
src/
  site.ts                   nom, tavsif, aloqa pochtasi
  styles/global.css         ranglar ("Tong ayvoni"), umumiy uslublar, animatsiyalar
  layouts/BaseLayout.astro  <head>, meta, favicon, shriftlar, silliq scroll (Lenis)
  i18n/                     besh tilning matnlari (en, ar, tr, ru, uz)
  pages/                    / , /ar/, /tr/, /ru/, /uz/ — hammasi components/HomePage.astro
  components/               har bir bo‘lim alohida fayl
  assets/                   Samarqand va vodiy rasmlari, logo (build paytida WebP ga aylanadi)
public/                     favicon va apple-touch-icon
```

Shriftlar (DM Serif Display, Manrope, Amiri Quran) `@fontsource` paketlaridan saytning o‘zidan beriladi — Google Fonts'ga so‘rov ketmaydi.

Silliq scroll [Lenis](https://github.com/darkroomengineering/lenis) (MIT) bilan: sichqoncha g‘ildiragi yumshoq aylanadi, menyu havolalari 1,5 soniyada ravon tushadi. Telefonda barmoq bilan aylantirish tabiiy qoladi. Savol-javoblar ochilib-yopilishi `Faq.astro` dagi kichik skript bilan animatsiya qilinadi. “Harakatni kamaytirish” yoqilgan bo‘lsa, ikkalasi ham o‘chadi.

## Eslatmalar

- Qur'on matnlari dizayndagi Unicode belgilar bilan aynan bir xil saqlangan (shadda va harakat tartibi, `ا` + `ٓ`). Tahrirlashda muharrir matnni NFC ga o‘tkazib yubormasligiga e'tibor bering: ko‘rinishi bir xil, lekin baytlari o‘zgaradi.
- Aloqa pochtasi `src/site.ts` dagi `contactEmail` da: "Bizga yozing" va "Boğlaniş" shu manzilga olib boradi.
- Tashriflar hisoblagichi `src/layouts/BaseLayout.astro` oxirida: har sahifa ochilishida `PUBLIC_STATS_URL` ga (standart `https://api.muzakkir.uz/api/site/v1/view`, build paytida o‘qiladi) bitta POST; cookie va identifikator yo‘q. Localhost'da faqat `PUBLIC_STATS_URL` berilsa yuboradi, masalan `PUBLIC_STATS_URL=http://127.0.0.1:8001/api/site/v1/view npm run dev`.

## Oyat (Sulus) va naqş

- `src/assets/oyat-sulus.svg` — Ğoşiya 21-oyati Sulus xattida, bitta qatorda. Harf şakllari, ulanişlar va «كر» ligaturasi macOS bilan keladigan **Diwan Thuluth** şriftidan olingan (CoreText orqali). Harakatlar qölda joylangan. Qayta yasaş: `tools/sulus/` (`swiftc shape.swift -o shape`, keyin `python3 line.py "$(cat params.json)"`).
- Diwan Thuluth litsenziyasi Apple'niki: şriftni saytga qöyiş mumkin emas. SVG esa şriftdan çizilgan rasm. Sayt ommaga çiqişidan oldin buni tekşiring yoki xattotga buyurtma bering.
- `src/assets/naqsh-yashil.svg` — oyat bölimi foni: bir rangli yaşil naqş (8 qirrali yulduz va xoç). Qayta yasaş: `python3 tools/naqsh/yashil.py src/assets/naqsh-yashil.svg`.
- `public/og.jpg` — havola ulaşilganda (Telegram, WhatsApp) çiqadigan rasm, 1200×630: yaşil naqş, Sulus oyat, logo va bosh ekran sarlavhasi. Joylaşuvi `tools/og/og.html` da. Qayta yasaş (Google Chrome kerak): `sh tools/og/render.sh`.
- `public/fonts/sura_names.ttf` va `public/fonts/p1.woff2` — ilova işlatadigan mushaf bezak şriftlari, static.qurancdn.com dan (quran.com) yuklab olingan: sura nomi xattotlik glifi ("067surah") va KFGQPC v2 bismillahi (U+FC41..U+FC44). "Mushaf va tillar" kartasidagi sura sarlavhasi (`src/components/ornament/SurahBanner.astro`) ilovaning `SurahBanner` çizmasidan köçirilgan. Litsenziyasi hali tekşirilmagan.
