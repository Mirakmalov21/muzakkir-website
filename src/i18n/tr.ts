// Türkçe. Ilova atamalari app/src/lib/i18n/tr.ts bilan bir xil (Canlı kontrol, Dinleniyor, Unuttum/Zor/İyi/Kolay…).
import type { Dict } from './uz';

const tr: Dict = {
  meta: {
    title: 'Muzakkir — Kur’an’ı ezberden okuyun',
    description:
      'Ezberlediğiniz sureleri sesli okuyun; Muzakkir her kelimeyi ayetin metniyle karşılaştırır ve nerede yanıldığınızı gösterir.',
    ogImageAlt: 'Muzakkir — Kur’an’ı ezberden okuyun. Muzakkir dinler ve kontrol eder.',
  },
  header: {
    nav: ['Özellikler', 'Nasıl çalışır', 'Sorular'],
    navLabel: 'Ana menü',
    soon: 'Çok yakında',
    language: 'Dil',
  },
  hero: {
    badge: 'Çok yakında',
    title: 'Kur’an’ı ezberden okuyun.',
    titleAccent: 'Muzakkir dinler, kontrol eder.',
    lead: 'Ezberlediğiniz sureleri sesli okuyun. Uygulama her kelimeyi ayetin metniyle karşılaştırır; yanıldığınız, atladığınız veya tekrarladığınız yerleri gösterir.',
    cta: 'Nasıl çalışır',
  },
  stage: {
    label: 'Muzakkir uygulaması: Mülk suresinin 1. ayeti canlı kontrol ediliyor',
    title: 'Canlı kontrol',
    surah: 'Mülk',
    ayah: '1. ayet',
    finish: 'Bitir',
    pause: 'Duraklat',
    resume: 'Devam et',
    virdLabel: 'Bugünün virdi',
    virdRange: '12–14. ayetler',
    virdPage: '562. sayfa · 29. cüz',
  },
  verse: {
    label: 'Adın anlamı',
    meaning: '“Artık öğüt ver; çünkü sen ancak bir öğüt vericisin.”',
    ref: 'Gâşiye suresi, 21. ayet',
    about: '“Muzakkir” hatırlatan, öğüt veren demektir. Uygulama, ezberlediklerinizi unutmamanıza ve hatalarınızı vaktinde görmenize yardım eder.',
  },
  features: {
    eyebrow: 'Özellikler',
    title: 'Hafızlık yolunda yol arkadaşınız',
    lead: 'Yeni ayet ezberlemekten eskileri tekrar etmeye kadar hepsi tek uygulamada.',
    live: {
      title: 'Canlı kontrol',
      body: 'Siz okurken kelimeler mushaf sayfasında birer birer işaretlenir; nerede yanıldığınızı hemen görürsünüz.',
      listening: 'Dinleniyor',
      count: '9 kelimeden 9’u',
    },
    record: {
      title: 'Kaydedip kontrol etme',
      body: 'Bir sureden birkaç ayeti kaydedip gönderin: uygulama her kelimenin sonucunu ve doğruluk yüzdesini verir.',
    },
    review: {
      title: 'Tekrar takvimi',
      body: 'Hangi ayeti ne zaman tekrar edeceğinizi uygulama hatırlatır; unutulmaya başlayan yerler önce gelir.',
      progress: '2 / 4',
      question: 'Ne kadar iyi hatırladınız?',
      ratings: ['Unuttum', 'Zor', 'İyi', 'Kolay'],
    },
    mushaf: {
      title: 'Mushaf ve diller',
      body: 'Medine mushafının sayfaları ve kârilerin tilaveti. Uygulama İngilizce, Arapça, Özbekçe (Latin ve Kiril), Rusça ve Türkçe kullanılabilir.',
    },
  },
  how: {
    eyebrow: 'Nasıl çalışır',
    title: 'Üç adımda',
    steps: [
      { title: 'Sureyi seçin', text: 'Bugünün virdini veya istediğiniz sureden bir ayet aralığını seçin.' },
      { title: 'Ezberden okuyun', text: 'Telefonu yanınıza koyun ve her zamanki gibi okuyun.' },
      { title: 'Sonucu görün', text: 'Her kelime renkle işaretlenir; hatalı yere dokunup doğrusunu dinlersiniz.' },
    ],
    result: 'Sonuç',
    resultName: 'Mülk · 1. ayet',
    accuracy: 'Doğruluk %89',
    score: '%89',
    legend: ['Doğru', 'Yakın', 'Yanlış', 'Atlanan'],
  },
  faq: {
    title: 'Sorular',
    ask: 'Başka bir sorunuz mu var?',
    write: 'Bize yazın',
    items: [
      { q: 'Uygulama ücretli mi?', a: 'Beta süresince ücretsiz. Fiyatları daha sonra duyuracağız.' },
      { q: 'İnternet gerekiyor mu?', a: 'Evet, okuyuşunuzun kontrolü için internet bağlantısı gerekir.' },
      { q: 'Tecvid hatalarını da kontrol ediyor mu?', a: 'Şimdilik uygulama kelimeleri kontrol eder: yanılma, atlama ve fazladan kelime.' },
      { q: 'Uygulama ne zaman çıkacak?', a: 'Çok yakında. iPhone ve Android için aynı anda çıkacak.' },
    ],
  },
  closing: {
    title: 'Bugünün virdini Muzakkir ile okuyun',
    soon: 'Çok yakında',
  },
  footer: {
    tagline: '· Kur’an ezberleme uygulaması',
    contact: 'İletişim',
    navLabel: 'Alt menü',
  },
};

export default tr;
