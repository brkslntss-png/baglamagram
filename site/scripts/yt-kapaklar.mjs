// YouTube kapak görsellerini derleme sırasında siteye kopyalar (17 Aralık 2026; KVKK denetimi): ziyaretçinin tarayıcısı
// sayfa açılınca i.ytimg.com'a (Google, ABD) istek atmasın. Video kimlikleri src/data/site.ts → CREATIVE_VIDEOS ve
// src/data/concerts.ts → youtube alanlarından okunur; görseller public/img/yt/{kimlik}.jpg olur. İndirilemeyen görsel
// için bileşen (src/components/YouTube.astro) dış istek atmayan düz bir kapak çizer.
// Çalıştırma: node scripts/yt-kapaklar.mjs (site klasöründe); GitHub Actions'ta derlemeden önce kendiliğinden çalışır.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..');
const hedef = join(kok, 'public', 'img', 'yt');
mkdirSync(hedef, { recursive: true });

const kimlikler = new Set();
const site = readFileSync(join(kok, 'src/data/site.ts'), 'utf8');
const m = /CREATIVE_VIDEOS\s*=\s*\[([^\]]*)\]/.exec(site);
if (m) for (const k of m[1].matchAll(/'([\w-]{11})'/g)) kimlikler.add(k[1]);
const konser = readFileSync(join(kok, 'src/data/concerts.ts'), 'utf8');
for (const k of konser.matchAll(/youtube:\s*'([\w-]{11})'/g)) kimlikler.add(k[1]);

let tamam = 0;
for (const id of kimlikler) {
  const dosya = join(hedef, `${id}.jpg`);
  if (existsSync(dosya)) { tamam++; continue; }
  try {
    const r = await fetch(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    writeFileSync(dosya, Buffer.from(await r.arrayBuffer()));
    tamam++;
  } catch (e) {
    console.warn(`[yt-kapaklar] ${id} indirilemedi: ${e.message}`);
  }
}
console.log(`[yt-kapaklar] ${tamam} / ${kimlikler.size} kapak hazır`);
