// Paketler sayfası: güncel fiyatları Firestore'dan (ayarlar/fiyatlar, herkese açık) okur ve sayfadaki
// data-f alanlarına yazar (Burak, 8 Aralık 2026: "fiyatlar tek yerden olsun"; Yönetim → Ders fiyatları).
// Okunamazsa sayfa derlemedeki varsayılan fiyatlarla kalır. Uygulamadaki karşılığı features/access/plans.js.
import { PAKETLER } from '../data/site';

const DOC = 'https://firestore.googleapis.com/v1/projects/baglamagram-portal/databases/(default)/documents/ayarlar/fiyatlar';

const fiyat = (n: number) => {
  const v = Math.round(n * 100) / 100;
  const tam = Math.floor(v);
  const kurus = Math.round((v - tam) * 100);
  return `${String(tam).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}${kurus ? `,${String(kurus).padStart(2, '0')}` : ''} ₺`;
};

const sayi = (f: any) => {
  const v = Number(f?.integerValue ?? f?.doubleValue);
  return Number.isFinite(v) && v > 0 ? v : null;
};

export async function guncelFiyatlariYaz() {
  let d: Record<string, any> = {};
  try {
    const r = await fetch(DOC, { cache: 'no-store' });
    if (!r.ok) return;
    d = (await r.json()).fields || {};
  } catch {
    return;
  }
  const ders_havale = sayi(d.ders_havale);
  const ders_kart = sayi(d.ders_kart);
  const silver_havale = sayi(d.silver_havale);
  const silver_kart = sayi(d.silver_kart);
  const plan: Record<string, { havale: number; kart: number; ders: number }> = {};
  for (const p of PAKETLER) {
    const ders = (p as any).ders || 1;
    plan[p.id] = p.uyelik === 'gold'
      ? { ders, havale: ders_havale ? ders * ders_havale : p.havale, kart: ders_kart ? ders * ders_kart : p.kart }
      : { ders, havale: silver_havale || p.havale, kart: silver_kart || p.kart };
  }
  const oran = (p: { havale: number; kart: number }) => Math.round(((p.kart - p.havale) / p.kart) * 100);
  const oranlar = Object.values(plan).map(oran);
  const fill = (tpl: string, v: Record<string, string>) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));

  document.querySelectorAll<HTMLElement>('[data-f]').forEach((el) => {
    const f = el.dataset.f!;
    const p = plan[el.dataset.p || ''];
    const tpl = el.dataset.tpl;
    let text: string | null = null;
    if (f === 'indirim') text = tpl ? fill(tpl, { a: String(Math.min(...oranlar)), b: String(Math.max(...oranlar)) }) : null;
    else if (!p) return;
    else if (f === 'havale') text = tpl ? fill(tpl, { p: fiyat(p.havale) }) : fiyat(p.havale);
    else if (f === 'perHavale') text = fill(tpl || '{p}', { p: fiyat(p.havale / p.ders) });
    else if (f === 'oran') text = fill(tpl || '{n}', { n: String(oran(p)) });
    else if (f === 'fark') text = fill(tpl || '{p}', { p: fiyat(p.kart - p.havale) });
    else if (f === 'kart') text = fill(tpl || '{p}', { p: fiyat(p.kart), q: fiyat(p.kart / p.ders) });
    if (text != null) el.textContent = text;
  });
}
