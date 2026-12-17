// Blog yorumları (Burak, 15 Aralık 2026: "blog kısmına yorum ekleme özelliği gelsin").
// Firestore REST: onaylanmış yorumlar okunur (blog_yorumlari, yazi == slug, onay == true; kural yalnız onaylıları
// okutur), yeni yorum girişsiz yazılır (onay: false, tarih sunucu saati). Kurucu uygulamada Yönetim → Blog yorumları'nda
// onaylar. Bağlantı yoksa bölüm sessizce "yorum yok" der; form hata yazar.
const ROOT = 'https://firestore.googleapis.com/v1/projects/baglamagram-portal/databases/(default)';
const SON_KEY = 'bg_blog_yorum_son';

type Yorum = { id: string; ad: string; metin: string; tarih: number };
// Hukuka aykırı ya da hak ihlali içeren yorumu bildirme adresi (Kullanım Şartları: telif ve içerik bildirimi)
const BILDIRIM = 'baglamagram@gmail.com';

const str = (f: any) => (typeof f?.stringValue === 'string' ? f.stringValue : '');

async function yukle(slug: string): Promise<Yorum[]> {
  const body = {
    structuredQuery: {
      from: [{ collectionId: 'blog_yorumlari' }],
      where: {
        compositeFilter: {
          op: 'AND',
          filters: [
            { fieldFilter: { field: { fieldPath: 'yazi' }, op: 'EQUAL', value: { stringValue: slug } } },
            { fieldFilter: { field: { fieldPath: 'onay' }, op: 'EQUAL', value: { booleanValue: true } } },
          ],
        },
      },
      limit: 300,
    },
  };
  const r = await fetch(`${ROOT}/documents:runQuery`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(String(r.status));
  const rows = (await r.json()) as any[];
  return rows
    .filter((x) => x.document)
    .map((x) => {
      const f = x.document.fields || {};
      return { id: String(x.document.name || '').split('/').pop() || '', ad: str(f.ad), metin: str(f.metin), tarih: Date.parse(f.tarih?.timestampValue || '') || 0 };
    })
    .sort((a, b) => a.tarih - b.tarih);
}

// Faz 2 B2 (18 Aralık 2026): önce sunucu işlevi (formGonder: IP başına günlük sınır); işleve ulaşılamazsa eski yol.
const FORM_FN = 'https://us-central1-baglamagram-portal.cloudfunctions.net/formGonder';
async function gonder(slug: string, ad: string, metin: string, dil: string) {
  try {
    const r = await fetch(FORM_FN, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: { tur: 'yorum', yazi: slug, ad, metin, dil } }),
    });
    if (r.ok) return;
    if (r.status === 429 || r.status === 400) throw new Error(String(r.status));
  } catch (e) {
    if (/^(429|400)$/.test((e as Error).message)) throw e;
  }
  return gonderEski(slug, ad, metin, dil);
}

async function gonderEski(slug: string, ad: string, metin: string, dil: string) {
  const id = Array.from(crypto.getRandomValues(new Uint8Array(10)), (b) => b.toString(16).padStart(2, '0')).join('');
  const name = `projects/baglamagram-portal/databases/(default)/documents/blog_yorumlari/${id}`;
  const body = {
    writes: [{
      update: {
        name,
        fields: {
          yazi: { stringValue: slug },
          ad: { stringValue: ad },
          metin: { stringValue: metin },
          dil: { stringValue: dil },
          onay: { booleanValue: false },
        },
      },
      currentDocument: { exists: false },
      updateTransforms: [{ fieldPath: 'tarih', setToServerValue: 'REQUEST_TIME' }],
    }],
  };
  const r = await fetch(`${ROOT}/documents:commit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(String(r.status));
}

export function yorumlariBaslat() {
  const kok = document.querySelector<HTMLElement>('[data-yorumlar]');
  if (!kok) return;
  const slug = kok.dataset.slug || '';
  const dil = document.documentElement.lang || 'tr';
  const yer = kok.dataset.locale || 'tr-TR';
  const liste = kok.querySelector<HTMLElement>('[data-liste]')!;
  const sayi = kok.querySelector<HTMLElement>('[data-sayi]');
  const form = kok.querySelector<HTMLFormElement>('form')!;
  const durum = kok.querySelector<HTMLElement>('[data-durum]')!;
  const dugme = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const tx = (k: string) => kok.dataset[k] || '';

  const ciz = (ys: Yorum[]) => {
    liste.replaceChildren();
    if (sayi) sayi.textContent = ys.length ? String(ys.length) : '';
    if (!ys.length) {
      const p = document.createElement('p');
      p.className = 'yorum-bos';
      p.textContent = tx('none');
      liste.append(p);
      return;
    }
    for (const y of ys) {
      const el = document.createElement('article');
      el.className = 'yorum';
      const bas = document.createElement('div');
      bas.className = 'yorum-bas';
      const harf = document.createElement('span');
      harf.className = 'yorum-harf';
      harf.textContent = (y.ad.trim()[0] || '?').toLocaleUpperCase(yer);
      const ad = document.createElement('strong');
      ad.textContent = y.ad;
      const t = document.createElement('time');
      t.textContent = y.tarih ? new Date(y.tarih).toLocaleDateString(yer, { day: 'numeric', month: 'long', year: 'numeric' }) : '';
      bas.append(harf, ad, t);
      const m = document.createElement('p');
      m.textContent = y.metin; // düz metin: HTML yorumlanmaz
      // Bildir: e-posta taslağı açılır (yazı, yorum kimliği ve yorumcunun adı hazır yazılı)
      const bildir = document.createElement('a');
      bildir.className = 'yorum-bildir';
      bildir.textContent = tx('report');
      const konu = `Yorum bildirimi · ${tx('title') || slug}`;
      const govde = `Yazı: ${location.href.split('#')[0]}\nYorum: ${y.id}\nYorumu yazan: ${y.ad}\n\nNeden bildiriyorsunuz?\n`;
      bildir.href = `mailto:${BILDIRIM}?subject=${encodeURIComponent(konu)}&body=${encodeURIComponent(govde)}`;
      bildir.rel = 'nofollow';
      bas.append(bildir);
      el.append(bas, m);
      liste.append(el);
    }
  };

  yukle(slug).then(ciz).catch(() => ciz([]));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    if (String(fd.get('web') || '')) return; // tuzak alan: botlar doldurur
    const ad = String(fd.get('ad') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    const metin = String(fd.get('metin') || '').trim().slice(0, 2000);
    durum.className = 'yorum-durum';
    if (ad.length < 2 || metin.length < 3) {
      durum.textContent = tx('short');
      durum.classList.add('hata');
      return;
    }
    try {
      const son = Number(localStorage.getItem(SON_KEY) || 0);
      if (Date.now() - son < 60_000) {
        durum.textContent = tx('wait');
        durum.classList.add('hata');
        return;
      }
    } catch { /* yok say */ }
    dugme.disabled = true;
    const eski = dugme.textContent;
    dugme.textContent = tx('sending');
    try {
      await gonder(slug, ad, metin, ['tr', 'en', 'de', 'ru', 'ja'].includes(dil) ? dil : 'en');
      try { localStorage.setItem(SON_KEY, String(Date.now())); } catch { /* yok say */ }
      form.reset();
      durum.textContent = tx('ok');
      durum.classList.add('tamam');
    } catch {
      durum.textContent = tx('err');
      durum.classList.add('hata');
    } finally {
      dugme.disabled = false;
      dugme.textContent = eski;
    }
  });
}
