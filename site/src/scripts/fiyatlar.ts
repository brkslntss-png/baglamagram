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
  // Dört üyelik (29 Aralık 2026): ders_ucret (Premium ders başı; eski ders_havale de okunur), aylik_bronz,
  // aylik_silver, aylik_gold (yoksa eski uye_silver = Bronz, uye_gold = Silver)
  const ders = sayi(d.ders_ucret) || sayi(d.ders_havale);
  const aylik = (u: string) => sayi(d[`aylik_${u}`]) || (u === 'bronz' ? sayi(d.uye_silver) : u === 'silver' ? sayi(d.uye_gold) : null);
  const plan: Record<string, { fiyat: number; ders: number }> = {};
  for (const p of PAKETLER) {
    const n = (p as any).ders || 1;
    const f = p.uyelik === 'premium' ? (ders ? n * ders : p.fiyat) : (p as any).ay === 12 ? (sayi(d[`yillik_${p.uyelik}`]) || p.fiyat) : (aylik(p.uyelik) || p.fiyat);
    plan[p.id] = { fiyat: f, ders: n };
  }
  const fill = (tpl: string, v: Record<string, string>) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));

  document.querySelectorAll<HTMLElement>('[data-f]').forEach((el) => {
    const f = el.dataset.f!;
    const p = plan[el.dataset.p || ''];
    if (!p) return;
    const tpl = el.dataset.tpl;
    let text: string | null = null;
    if (f === 'fiyat') text = fill(tpl || '{p}', { p: fiyat(p.fiyat) });
    else if (f === 'dersBasi') text = fill(tpl || '{p}', { p: fiyat(p.fiyat / p.ders) });
    // Yıllık Gold: y toplam, a ayda, g günde, k aylığa göre kazanç
    else if (f === 'yil') {
      const y = p.fiyat;
      text = fill(tpl || '{y}', { y: fiyat(y), a: fiyat(Math.round(y / 12)), g: fiyat(Math.round(y / 365)), k: fiyat(Math.max(0, Math.round((plan.uye_gold?.fiyat || 0) * 12 - y))) });
    }
    if (text != null) el.textContent = text;
  });
}
