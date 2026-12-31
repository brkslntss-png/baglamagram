// Sitenin sabit bilgileri: sosyal bağlantılar, görseller, videolar.
export const SOCIAL = [
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/baglamagram' },
  { name: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/@baglamagram' },
  { name: 'Spotify', icon: 'spotify', url: 'https://open.spotify.com/intl-tr/artist/5rXy7D9yXqn3kOvLYXDxft' },
];

// Fotoğraflar ve afişler sitenin kendi sunucusunda (public/img). Yeni boyut gerekirse
// aynı adla -480/-960 gibi WebP dosyaları eklenir.
export type Pic = { src: string; srcset: string; w: number; h: number; full: string };
const pic = (base: string, small: number, large: number, w: number, h: number, full = `${base}-${large}.webp`): Pic => ({
  src: `${base}-${large}.webp`,
  srcset: `${base}-${small}.webp ${small}w, ${base}-${large}.webp ${large}w`,
  w,
  h,
  full,
});

export const IMG = {
  // Ana sayfa: yelekli, kravatlı portre
  portrait: pic('/img/portre', 480, 960, 960, 1280, '/img/portre.jpg'),
  // Hakkında: bağlamayla siyah-beyaz fotoğraf
  baglama: pic('/img/baglama', 720, 1280, 1280, 1280, '/img/baglama.jpg'),
};

export const poster = (name: string): Pic => pic(`/img/konser/${name}`, 480, 1131, 1131, 1600);

export const INSTAGRAM = [
  'https://i.hizliresim.com/ne9q1cu.jpg',
  'https://i.hizliresim.com/ps617qs.JPG',
  'https://i.hizliresim.com/h6g4amm.jpg',
  'https://i.hizliresim.com/l1dfhwg.jpg',
];

// Kreatif köşe videoları (YouTube kimlikleri)
export const CREATIVE_VIDEOS = ['SvliCP5Wznw', 'DfzEr4qozlI', 'v39ygvfSdGE'];

// Android uygulaması: GitHub Releases'te en son sürümdeki APK dosyası (adı burada yazanla aynı olmalı) indirilir.
// Yeni sürümde yalnızca yeni bir Release açıp dosyayı aynı adla yükle ve buradaki sürüm numarasını değiştir.
export const APP = {
  version: '2.7',
  apk: 'https://github.com/brkslntss-png/baglamagram/releases/latest/download/baglamagram.2.7.apk',
};

// Masaüstü uygulaması (depodaki masaustu/ klasörü). Dosyalar GitHub'daki sabit "masaustu" sürümünde durur ve her yeni
// sürüm aynı adla yüklenir; bu bağlantılar hiç değişmez. APK sürümlerinin "latest"ine dokunulmaz.
const MASAUSTU_SURUMU = 'https://github.com/brkslntss-png/baglamagram/releases/download/masaustu';
export const MASAUSTU = {
  win: `${MASAUSTU_SURUMU}/baglamagram-kurulum.exe`,
  mac: `${MASAUSTU_SURUMU}/baglamagram-mac.dmg`,
};

export const FORMSPREE = 'https://formspree.io/f/xnjvyknz';
export const SHOPIER = 'https://www.shopier.com/baglamagram';
// Destek (Burak): WhatsApp 0533 506 0921
export const WHATSAPP = 'https://wa.me/905335060921';

// Satılan üyelikler (uygulamada features/access/plans.js ve functions/index.js → PAKETLER ile aynı).
// Dört üyelik (Burak, 29 Aralık 2026): Bronz, Silver, Gold aylık; Premium ders paketleri (ders başı ücret × ders
// sayısı). Tek fiyat, vergiler dahil, yalnız havale/EFT. Satın alma portalda: kayıt → ödeme. Sayfa açılınca güncel
// fiyatlar Firestore'dan okunur (scripts/fiyatlar.ts; Yönetim → Ders fiyatları).
export const PAKETLER_ACIK = true;

export const PAKETLER = [
  { id: 'uye_bronz', key: 'packages.bronz', uyelik: 'bronz', ay: 1, fiyat: 59.99 },
  { id: 'uye_silver', key: 'packages.silver', uyelik: 'silver', ay: 1, fiyat: 179 },
  { id: 'uye_gold', key: 'packages.gold', uyelik: 'gold', ay: 1, fiyat: 279 },
  { id: 'uye_gold_yil', key: 'packages.gold', uyelik: 'gold', ay: 12, fiyat: 2890 },
  { id: 'gold4', key: 'packages.premium', uyelik: 'premium', ders: 4, fiyat: 4400 },
  { id: 'gold8', key: 'packages.premium', uyelik: 'premium', ders: 8, fiyat: 8800 },
  { id: 'gold12', key: 'packages.premium', uyelik: 'premium', ders: 12, fiyat: 13200 },
] as const;

// Yasal sayfalar (metinler src/data/legal.ts): alt bilgide ve paketler sayfasında bağlantı
export const YASAL = [
  { doc: 'kullanim', page: 'kullanim-sartlari.html', key: 'legal.terms' },
  { doc: 'kvkk', page: 'kvkk.html', key: 'legal.kvkk' },
  { doc: 'gizlilik', page: 'gizlilik-politikasi.html', key: 'legal.privacy' },
  { doc: 'onbilgi', page: 'on-bilgilendirme-formu.html', key: 'legal.preinfo' },
  { doc: 'mesafeli', page: 'mesafeli-satis-sozlesmesi.html', key: 'legal.distance' },
  { doc: 'silme', page: 'hesap-silme.html', key: 'legal.deletion' },
] as const;
