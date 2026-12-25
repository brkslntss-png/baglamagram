// Google'a tanıtılan kişi bilgisi (schema.org). Bütün sayfalar aynı @id ile aynı kişiyi gösterir:
// tam bilgi Hakkında ve ana sayfada, blog yazılarında kısa hâli (KISI_KISA).
import type { Lang } from '../i18n';
import { BIRTH } from './about';
import { IMG, SOCIAL } from './site';

const SITE = 'https://baglamagram.com.tr';
export const KISI_AD = 'Mahmut Burak Aslantaş';
export const KISI_ID = `${SITE}/hakkinda.html#person`;

const MESLEK: Record<Lang, [string, string]> = {
  tr: ['Bağlama sanatçısı', 'Müzik öğretmeni'],
  en: ['Bağlama player', 'Music teacher'],
  de: ['Bağlama-Spieler', 'Musiklehrer'],
  ru: ['Исполнитель на багламе', 'Учитель музыки'],
  ja: ['バーラマ奏者', '音楽教師'],
  fa: ['نوازنده باغلاما', 'معلم موسیقی'],
};
const TANIM: Record<Lang, string> = {
  tr: 'Türk bağlama sanatçısı ve müzik öğretmeni.',
  en: 'Turkish bağlama player and music teacher.',
  de: 'Türkischer Bağlama-Spieler und Musiklehrer.',
  ru: 'Турецкий исполнитель на багламе и учитель музыки.',
  ja: 'トルコのバーラマ奏者、音楽教師。',
  fa: 'نوازنده باغلاما و معلم موسیقی اهل ترکیه.',
};

export const KISI_KISA = { '@type': 'Person', '@id': KISI_ID, name: KISI_AD, url: `${SITE}/hakkinda.html` };

export const kisi = (lang: Lang) => ({
  ...KISI_KISA,
  alternateName: ['Mahmut Burak', 'Mahmut Burak Aslantas'],
  description: TANIM[lang],
  jobTitle: MESLEK[lang],
  image: `${SITE}${IMG.portrait.full}`,
  birthDate: BIRTH,
  birthPlace: { '@type': 'Place', name: 'Birecik, Şanlıurfa, Türkiye' },
  knowsAbout: ['Bağlama', 'Türk halk müziği', 'Türk müziği', 'Müzik eğitimi'],
  sameAs: ['https://www.wikidata.org/wiki/Q142954963', ...SOCIAL.map((s) => s.url.replace('/intl-tr/', '/'))],
});

export const siteBilgisi = {
  '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'baglamagram', alternateName: KISI_AD, publisher: { '@id': KISI_ID },
};
