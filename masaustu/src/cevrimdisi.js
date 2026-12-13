// Çevrimdışı ekranı: dile göre metin, "Tekrar dene" ve bağlantı gelince kendiliğinden yeniden açılma.
// ?tur=hata ile aynı sayfa "Bir sorun oluştu" ekranı olur (portal 15 saniye içinde ikinci kez çökünce).
const METIN = {
  tr: {
    baslik: 'İnternet bağlantısı yok',
    metin: 'baglamagram’ı kullanmak için internete bağlı olman gerekiyor. Bağlantı gelince portal kendiliğinden açılır.',
    dugme: 'Tekrar dene',
    not: 'Bağlıysan site kısa süreliğine ulaşılamıyor olabilir; birazdan yeniden dene.',
  },
  en: {
    baslik: 'No internet connection',
    metin: 'baglamagram needs an internet connection. The portal will open by itself as soon as you are back online.',
    dugme: 'Try again',
    not: 'If you are online, the site may be briefly unreachable; try again in a moment.',
  },
  de: {
    baslik: 'Keine Internetverbindung',
    metin: 'Für baglamagram brauchst du eine Internetverbindung. Sobald du wieder online bist, öffnet sich das Portal von selbst.',
    dugme: 'Erneut versuchen',
    not: 'Falls du online bist, ist die Seite vielleicht kurz nicht erreichbar; versuche es gleich noch einmal.',
  },
  ru: {
    baslik: 'Нет подключения к интернету',
    metin: 'Для работы baglamagram нужен интернет. Как только подключение появится, портал откроется сам.',
    dugme: 'Повторить',
    not: 'Если интернет есть, сайт может быть ненадолго недоступен; попробуйте чуть позже.',
  },
};

const HATA = {
  tr: {
    baslik: 'Bir sorun oluştu',
    metin: 'baglamagram beklenmedik biçimde kapandı. Tekrar dene; sorun sürerse uygulamayı kapatıp yeniden aç.',
    dugme: 'Tekrar dene',
    not: 'Sorun devam ederse baglamagram@gmail.com adresine yazabilirsin.',
  },
  en: {
    baslik: 'Something went wrong',
    metin: 'baglamagram closed unexpectedly. Try again; if it keeps happening, quit the app and open it again.',
    dugme: 'Try again',
    not: 'If the problem continues, write to baglamagram@gmail.com.',
  },
  de: {
    baslik: 'Etwas ist schiefgelaufen',
    metin: 'baglamagram wurde unerwartet beendet. Versuche es erneut; wenn es wieder passiert, beende die App und öffne sie neu.',
    dugme: 'Erneut versuchen',
    not: 'Wenn das Problem bleibt, schreib an baglamagram@gmail.com.',
  },
  ru: {
    baslik: 'Что-то пошло не так',
    metin: 'baglamagram неожиданно закрылся. Попробуйте ещё раз; если это повторяется, закройте приложение и откройте снова.',
    dugme: 'Повторить',
    not: 'Если проблема не исчезнет, напишите на baglamagram@gmail.com.',
  },
};

const sorgu = new URLSearchParams(location.search);
const dil = sorgu.get('dil');
const hata = sorgu.get('tur') === 'hata';
const m = (hata ? HATA : METIN)[dil] || (hata ? HATA : METIN).tr;
document.documentElement.lang = METIN[dil] ? dil : 'tr';
document.querySelectorAll('[data-m]').forEach((el) => { el.textContent = m[el.dataset.m]; });

const dugme = document.querySelector('button');
const dene = () => {
  dugme.disabled = true;
  window.baglamagramMasaustu?.tekrarDene();
  setTimeout(() => { dugme.disabled = false; }, 3000);
};
dugme.addEventListener('click', dene);
// Hata ekranında kendiliğinden yeniden deneme yok (çöken sayfa döngüye girmesin)
if (!hata) window.addEventListener('online', () => setTimeout(dene, 800));
