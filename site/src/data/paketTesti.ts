// "9 soruda paketini bul" (Burak, 30 Aralık 2026): ders paketleri sayfasındaki paket testi.
// Her cevap uygulamadaki bir özelliğe bağlıdır; d = o özelliği açan en düşük üyelik
// (0 önemli değil, 1 Bronz, 2 Silver, 3 Gold, 4 Premium). Öneri, seçilenlerin hepsini açan en ucuz üyeliktir.
// Üyelik kapsamı değişirse PackagesPage.astro → tablo ile birlikte güncellenir.
// r: son sorudaki kesin cevap. 'hayir' = hoca isteyen önceki cevaplar sayılmaz (Premium önerilmez),
// 'deneme' = paket yerine ücretsiz deneme dersi ekranı açılır (Premium orada yalnız bilgi olarak yazar).
// i: sonuç ekranında yazılan özellik adı. Çevirisi olmayan dillerde test gösterilmez.
export type Secenek = { d: 0 | 1 | 2 | 3 | 4; m: string; i?: string; r?: 'hayir' | 'deneme' };
export type Soru = { s: string; c: Secenek[] };

const tr = {
  ac: '9 soruda paketini bul',
  baslik: 'Sana uygun paketi bulalım',
  adim: 'Soru {n} / 9',
  geri: 'Geri', kapat: 'Kapat', bastan: 'Baştan başla', hepsi: 'Bütün paketleri gör',
  oneri: 'Sana uygun paket',
  neden: 'İstediklerinden bu üyelikte açılanlar:',
  temel: 'Seçtiklerin için başlangıç içeriği yeterli. Daha pahalısına gerek yok.',
  alt: '{p} alırsan bunlar olmaz: {l}.',
  yil: 'Yıllık alırsan {y}, kazancın {k}.',
  deneme: 'Önce ücretsiz deneme dersi',
  dd: {
    ust: 'Sana önerimiz', baslik: 'Ücretsiz deneme dersi',
    metin: 'En doğrusu önce tanışmak. Seviyeni görelim, hedefini konuşalım, sana uygun planı birlikte çıkaralım.',
    kolay: 'Ücretsiz. Yalnız formu doldurman yeterli.',
    git: 'Ücretsiz deneme dersine başvur',
    sonra: 'Dersi beğenirsen devam edeceğin paket Premium: hocayla birebir canlı ders, {p}.',
  },
  git: { bronz: 'Bronz ile başla', silver: 'Silver ile başla', gold: 'Gold ile başla', premium: 'Ders sayısını seç' },
  sorular: [
    { s: 'Çalarken yanlışını nasıl fark etmek istersin?', c: [
      { d: 1, m: 'Metronomla, kendim dinleyerek' },
      { d: 2, m: 'Etüdü çalayım, uygulama denetlesin', i: 'denetimli çalma' },
      { d: 3, m: 'Hangi sesimin hep kaydığını haritada göreyim', i: 'kişisel gelişim haritası' },
      { d: 4, m: 'Hoca canlı derste düzeltsin', i: 'hocayla birebir canlı ders' }] },
    { s: 'Notayla ne yapmak istiyorsun?', c: [
      { d: 1, m: 'Parmak etütleri ve kolay solfejlerle başlamak' },
      { d: 2, m: 'Zor solfejleri de okumak', i: 'zor solfejler' },
      { d: 3, m: 'İlk kez gördüğüm notayı çalmak', i: 'Deşifre Çalma' },
      { d: 0, m: 'Benim için önemli değil' }] },
    { s: 'Makam ve halk müziğinde nereye kadar gitmek istersin?', c: [
      { d: 1, m: '11 makam ve ayaklar yeter' },
      { d: 2, m: 'Bütün makamlar, usul vuruşu ve Dizi Bulucu', i: 'bütün makamlar, usul vuruşu ve Dizi Bulucu' },
      { d: 0, m: 'Benim için önemli değil' }] },
    { s: 'Kulağını nasıl geliştirmek istersin?', c: [
      { d: 1, m: 'Oyunlar ve kayıtlı sorularla' },
      { d: 2, m: 'Duyduğumu yazarak ve tekrar ederek', i: 'pratik dikte ve denetimli tekrar' },
      { d: 3, m: 'En zor seviyelere kadar çıkarak', i: 'dikte ve tekrarın en zor seviyeleri' },
      { d: 3, m: 'Hepsi', i: 'en zor seviyeler dahil kulak eğitiminin tamamı' },
      { d: 0, m: 'Benim için önemli değil' }] },
    { s: 'Armonide ne kadar derine inmek istersin?', c: [
      { d: 1, m: 'Temelini bileyim, yeter' },
      { d: 2, m: 'Modern ve klasik armoniyi öğreneyim', i: 'modern ve klasik armoni dersleri' },
      { d: 3, m: 'Kontrpuan ve ileri armoniye kadar', i: 'kontrpuan ve ileri armoni' },
      { d: 0, m: 'Benim için önemli değil' }] },
    { s: 'Batı müziği teorisinde nereye kadar gitmek istersin?', c: [
      { d: 1, m: 'En baştan, çocuk seviyesinden başlamak' },
      { d: 2, m: 'Başlangıç düzeyini de bitirmek', i: 'teorinin Başlangıç düzeyi' },
      { d: 3, m: 'Bütün düzeyleri bitirmek', i: 'teorinin bütün düzeyleri' },
      { d: 0, m: 'Benim için önemli değil' }] },
    { s: 'Yetenek sınavına hazırlanıyor musun?', c: [
      { d: 1, m: 'Evet, haftada 1 deneme sınavı yeter' },
      { d: 3, m: 'Evet, sınırsız deneme sınavı çözeyim', i: 'sınırsız deneme sınavı' },
      { d: 4, m: 'Evet, hocayla hazırlanayım', i: 'hocayla sınav hazırlığı' },
      { d: 0, m: 'Hayır' }] },
    { s: 'Takıldığında kime sormak istersin?', c: [
      { d: 1, m: 'Kimseye, kendim çözerim' },
      { d: 2, m: 'Ara sıra BurakAI Hoca’ya', i: 'BurakAI Hoca' },
      { d: 3, m: 'Sınırsız BurakAI’ye, gerekirse Burak Hoca’ya yazayım', i: 'sınırsız BurakAI ve Burak Hoca’ya mesaj' },
      { d: 4, m: 'Hocama, canlı derste', i: 'canlı derste hocana sormak' }] },
    { s: 'Hocayla birebir bağlama dersi almak istiyor musun?', c: [
      { d: 4, m: 'Evet, canlı ders almak istiyorum', i: 'birebir bağlama dersi' },
      { d: 0, m: 'Önce ücretsiz deneme dersini göreyim', r: 'deneme' },
      { d: 0, m: 'Hayır, kendi başıma çalışacağım', r: 'hayir' }] },
  ] as Soru[],
};

const en: typeof tr = {
  ac: 'Find your plan in 9 questions',
  baslik: 'Let’s find the right plan for you',
  adim: 'Question {n} / 9',
  geri: 'Back', kapat: 'Close', bastan: 'Start over', hepsi: 'See all plans',
  oneri: 'The right plan for you',
  neden: 'What you asked for that this plan unlocks:',
  temel: 'The starter content covers what you chose. You don’t need a pricier plan.',
  alt: 'With {p} you would not get: {l}.',
  yil: 'Yearly is {y}, saving you {k}.',
  deneme: 'Free trial lesson first',
  dd: {
    ust: 'Our suggestion for you', baslik: 'Free trial lesson',
    metin: 'The best first step is to meet. We’ll see your level, talk about your goal and work out a plan together.',
    kolay: 'It’s free. All you need to do is fill in the form.',
    git: 'Apply for a free trial lesson',
    sonra: 'If you like the lesson, the plan to continue with is Premium: one-to-one live lessons, {p}.',
  },
  git: { bronz: 'Start with Bronze', silver: 'Start with Silver', gold: 'Start with Gold', premium: 'Choose number of lessons' },
  sorular: [
    { s: 'How do you want to catch your mistakes?', c: [
      { d: 1, m: 'By listening to myself with a metronome' },
      { d: 2, m: 'I play the étude, the app checks it', i: 'checked playing' },
      { d: 3, m: 'A map of the notes I keep missing', i: 'your personal progress map' },
      { d: 4, m: 'A teacher corrects me live', i: 'one-to-one live lessons' }] },
    { s: 'What do you want to do with sheet music?', c: [
      { d: 1, m: 'Start with finger études and easy solfège' },
      { d: 2, m: 'Read the hard solfège too', i: 'hard solfège' },
      { d: 3, m: 'Play music I have never seen before', i: 'sight-reading practice' },
      { d: 0, m: 'Not important to me' }] },
    { s: 'How far do you want to go in makam and folk music?', c: [
      { d: 1, m: '11 makams and the folk modes are enough' },
      { d: 2, m: 'All makams, usul tapping and the Scale Finder', i: 'all makams, usul tapping and the Scale Finder' },
      { d: 0, m: 'Not important to me' }] },
    { s: 'How do you want to train your ear?', c: [
      { d: 1, m: 'With games and recorded questions' },
      { d: 2, m: 'By writing down and repeating what I hear', i: 'dictation and checked repetition' },
      { d: 3, m: 'All the way to the hardest levels', i: 'the hardest dictation and repetition levels' },
      { d: 3, m: 'All of these', i: 'the full ear training, hardest levels included' },
      { d: 0, m: 'Not important to me' }] },
    { s: 'How deep do you want to go in harmony?', c: [
      { d: 1, m: 'Just the basics' },
      { d: 2, m: 'Learn modern and classical harmony', i: 'modern and classical harmony lessons' },
      { d: 3, m: 'Up to counterpoint and advanced harmony', i: 'counterpoint and advanced harmony' },
      { d: 0, m: 'Not important to me' }] },
    { s: 'How far do you want to go in Western music theory?', c: [
      { d: 1, m: 'Start from the very first, children’s level' },
      { d: 2, m: 'Finish the Beginner level too', i: 'the Beginner theory level' },
      { d: 3, m: 'Finish every level', i: 'every theory level' },
      { d: 0, m: 'Not important to me' }] },
    { s: 'Are you preparing for a music school entrance exam?', c: [
      { d: 1, m: 'Yes, 1 mock exam a week is enough' },
      { d: 3, m: 'Yes, with unlimited mock exams', i: 'unlimited mock exams' },
      { d: 4, m: 'Yes, with a teacher', i: 'exam preparation with a teacher' },
      { d: 0, m: 'No' }] },
    { s: 'Who do you want to ask when you get stuck?', c: [
      { d: 1, m: 'Nobody, I’ll work it out' },
      { d: 2, m: 'BurakAI now and then', i: 'the BurakAI tutor' },
      { d: 3, m: 'Unlimited BurakAI, and message Burak if needed', i: 'unlimited BurakAI and messages to Burak' },
      { d: 4, m: 'My teacher, in a live lesson', i: 'asking your teacher in live lessons' }] },
    { s: 'Do you want one-to-one bağlama lessons with a teacher?', c: [
      { d: 4, m: 'Yes, I want live lessons', i: 'one-to-one bağlama lessons' },
      { d: 0, m: 'I’d like the free trial lesson first', r: 'deneme' },
      { d: 0, m: 'No, I’ll study on my own', r: 'hayir' }] },
  ],
};

export const PAKET_TESTI: Partial<Record<string, typeof tr>> = { tr, en };
