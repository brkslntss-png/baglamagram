// Blog yazıları (Türkçe kaynak + EN/DE/RU çevirileri, aynı blok sırasıyla).
import type { Lang } from '../i18n';
import tr from './blog.tr.json';
import en from './blog.en.json';
import de from './blog.de.json';
import ru from './blog.ru.json';

// ul: maddeler satır satır (\n), "Başlık: açıklama" ise başlık kalın; table: satırlar \n, hücreler " | ", ilk satır başlık.
type Block = { type: 'p' | 'h2' | 'h3' | 'note' | 'ul' | 'table'; text: string };
export type Post = { slug: string; page: string; date: string; cat: 'egitim' | 'teknik' | 'teknoloji'; image: string; title: string; blocks: Block[] };

const TR = tr as { slug: string; page: string; date: string; cat: Post['cat']; image: string; title: string; blocks: [Block['type'], string][] }[];
const T: Record<'en' | 'de' | 'ru', Record<string, { title: string; blocks: string[] }>> = { en, de, ru };

/** Yazının gösterildiği dil (çevirisi olmayan dilde, ör. Japonca ve Farsça, İngilizce); sayfada lang olarak yazılır. */
export const blogLang = (lang: Lang): Lang => (lang === 'tr' || lang in T ? lang : 'en');

export const CATS: Record<Post['cat'], Record<Lang, string>> = {
  egitim: { tr: 'Eğitim', en: 'Education', de: 'Unterricht', ru: 'Обучение', ja: 'レッスン', fa: 'آموزش' },
  teknik: { tr: 'Teknik bilgi', en: 'Technical notes', de: 'Technik', ru: 'Техника', ja: '技術メモ', fa: 'نکته‌های فنی' },
  teknoloji: { tr: 'Teknoloji', en: 'Technology', de: 'Technologie', ru: 'Технологии', ja: 'テクノロジー', fa: 'فناوری' },
};

export function posts(lang: Lang): Post[] {
  return TR.map((p) => {
    const tx = lang === 'tr' ? null : (T[lang as keyof typeof T] ?? T.en)[p.slug]; // Japoncası yok: İngilizcesi
    return {
      ...p,
      title: tx?.title ?? p.title,
      blocks: p.blocks.map(([type, text], i) => ({ type, text: tx?.blocks[i] ?? text })),
    };
  });
}

export function readingMinutes(p: Post) {
  const words = p.blocks.reduce((n, b) => n + b.text.replace(/ \| /g, ' ').split(/\s+/).length, 0);
  return Math.max(1, Math.round(words / 200));
}

export function excerptOf(p: Post, n = 160) {
  const first = p.blocks.find((b) => b.type === 'p')?.text ?? '';
  return first.length > n ? `${first.slice(0, n).replace(/\s+\S*$/, '')}…` : first;
}
