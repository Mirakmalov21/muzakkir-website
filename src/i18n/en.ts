// English. App terms follow app/src/lib/i18n/en.ts (Live check, Listening, Forgot/Hard/Good/Easy…).
import type { Dict } from './uz';

const en: Dict = {
  meta: {
    title: 'Muzakkir — Recite the Quran from memory',
    description:
      'Recite the surahs you have memorized out loud — Muzakkir checks every word against the text of the ayah and shows where you slipped.',
    ogImageAlt: 'Muzakkir — Recite the Quran from memory. Muzakkir listens and checks.',
  },
  header: {
    nav: ['Features', 'How it works', 'Questions'],
    navLabel: 'Main menu',
    soon: 'Coming soon',
    language: 'Language',
  },
  hero: {
    badge: 'Coming soon',
    title: 'Recite the Quran from memory.',
    titleAccent: 'Muzakkir listens and checks.',
    lead: 'Recite the surahs you have memorized out loud — the app compares every word with the text of the ayah and shows where you slipped, skipped a word or repeated one.',
    cta: 'How it works',
  },
  stage: {
    label: 'The Muzakkir app: a live check of ayah 1 of Surah Al-Mulk',
    title: 'Live check',
    surah: 'Al-Mulk',
    ayah: 'Ayah 1',
    finish: 'Finish',
    pause: 'Pause',
    resume: 'Resume',
    virdLabel: 'Today’s portion',
    virdRange: 'Ayahs 12–14',
    virdPage: 'Page 562 · Juz 29',
  },
  verse: {
    label: 'About the name',
    meaning: '“So remind — indeed, you are a reminder.”',
    ref: 'Surah Al-Ghashiyah, ayah 21',
    about: '“Muzakkir” means “the one who reminds.” The app helps you keep what you have memorized and catch mistakes in time.',
  },
  recitation: {
    play: 'Listen to the recitation',
    reciter: 'Mahmoud Khalil Al-Husary',
    openVerse: 'Open the verse',
  },
  hadith: {
    title: 'The virtues of the Qur’an',
    meaning: 'Hadith meaning',
    previous: 'Previous hadith',
    next: 'Next hadith',
    items: [
      { text: 'The best among you are those who learn the Qur’an and teach it to others.', source: 'Al-Bukhari 5027' },
      { text: 'Those who struggle to recite the Qur’an and stumble over its words receive two rewards.', source: 'Muslim 798a' },
      { text: 'Recite the Qur’an. On the Day of Resurrection it will intercede for those who recite it.', source: 'Muslim 804a' },
    ],
  },
  course: {
    title: 'Muallimi soniy',
    eyebrow: 'Learn to read the Qur’an · 72 lessons',
    body: 'Start with Arabic letters and work your way up to Al-Fatiha and short surahs. In the app, listen to the teacher, read aloud and revisit the syllables you find difficult.',
    listen: 'Tap an example to listen',
    error: 'The recording could not be loaded. Please try again.',
    stages: [
      { title: 'Letters and vowels', range: 'Lessons 1–29', sample: 'Lesson 9 · The letter Bāʾ' },
      { title: 'Long vowels and shadda', range: 'Lessons 30–32', sample: 'Lesson 31 · Shadda' },
      { title: 'Reading rules', range: 'Lessons 33–47', sample: 'Lesson 33 · Hamza' },
      { title: 'Al-Fatiha and short surahs', range: 'Lessons 48–72', sample: 'Lesson 48 · Al-Fatiha' },
    ],
    ayahs: ['Ayah 1', 'Ayah 2', 'Ayah 3'],
  },
  features: {
    eyebrow: 'Features',
    title: 'A companion on the path to hifz',
    lead: 'From memorizing a new ayah to revising the old ones — all in one app.',
    live: {
      title: 'Live check',
      body: 'As you recite, the words are marked one by one on the mushaf page — you see where you slipped right away.',
      listening: 'Listening',
      count: '9 of 9 words',
    },
    record: {
      title: 'Record and check',
      body: 'Record a few ayahs of a surah and send them: the app gives a result for every word and an accuracy score.',
    },
    review: {
      title: 'Revision schedule',
      body: 'The app reminds you which ayah to revise and when — the parts you are starting to forget come first.',
      progress: '2 of 4',
      question: 'How well did you remember?',
      ratings: ['Forgot', 'Hard', 'Good', 'Easy'],
    },
    mushaf: {
      title: 'Mushaf and languages',
      body: 'Pages of the Madinah mushaf and recitations by qaris. The app is in English, Arabic, Uzbek (Latin and Cyrillic), Russian and Turkish.',
    },
  },
  how: {
    eyebrow: 'How it works',
    title: 'In three steps',
    steps: [
      { title: 'Choose a surah', text: 'Pick today’s portion or a range of ayahs from any surah.' },
      { title: 'Recite from memory', text: 'Put your phone beside you and recite as you normally do.' },
      { title: 'See the result', text: 'Every word is marked with a colour; tap a mistake to hear the correct recitation.' },
    ],
    result: 'Result',
    resultName: 'Al-Mulk · Ayah 1',
    accuracy: 'Accuracy 89%',
    score: '89%',
    legend: ['Correct', 'Close', 'Wrong', 'Missed'],
  },
  faq: {
    title: 'Questions',
    ask: 'Have another question?',
    write: 'Write to us',
    items: [
      { q: 'Is the app paid?', a: 'It is free during the beta. We will share pricing later.' },
      { q: 'Does it need the internet?', a: 'Yes, checking your recitation needs an internet connection.' },
      { q: 'Does it check tajweed mistakes too?', a: 'For now the app checks words: slips, skipped words and extra words.' },
      { q: 'When will the app come out?', a: 'Soon. It will come out for iPhone and Android at the same time.' },
    ],
  },
  closing: {
    title: 'Recite today’s portion with Muzakkir',
    soon: 'Coming soon',
  },
  footer: {
    tagline: '· Quran memorization app',
    contact: 'Contact',
    navLabel: 'Footer menu',
  },
};

export default en;
