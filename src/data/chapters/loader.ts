import type { ChapterContent } from '../../types/tajweed';

type ChapterImporter = () => Promise<ChapterContent>;

const CHAPTER_IMPORTERS: Record<string, ChapterImporter> = {
  intro: () => import('./intro').then((m) => m.introChapter),
  istiadha: () => import('./istiadha').then((m) => m.istiadhaChapter),
  noon: () => import('./noon').then((m) => m.noonChapter),
  shadda: () => import('./shadda').then((m) => m.shaddaChapter),
  meem: () => import('./meem').then((m) => m.meemChapter),
  lamat: () => import('./lamat').then((m) => m.lamatChapter),
  madd: () => import('./madd').then((m) => m.maddChapter),
  makharij: () => import('./makharij').then((m) => m.makharijChapter),
  sifat: () => import('./sifat').then((m) => m.sifatChapter),
  tafkheem: () => import('./tafkheem').then((m) => m.tafkheemChapter),
  relations: () => import('./relations').then((m) => m.relationsChapter),
  'waqf-ends': () => import('./waqfEnds').then((m) => m.waqfEndsChapter),
  'hathf-kinaayah': () => import('./hathfKinaayah').then((m) => m.hathfKinaayahChapter),
  'waqf-ibtida': () => import('./waqfIbtida').then((m) => m.waqfIbtidaChapter),
  rasm: () => import('./rasm').then((m) => m.rasmChapter),
  'hamza-hafs': () => import('./hamzaHafs').then((m) => m.hamzaHafsChapter),
};

const chapterCache = new Map<string, ChapterContent>();

export function getCachedChapter(id: string): ChapterContent | undefined {
  return chapterCache.get(id);
}

export async function loadChapterById(id: string): Promise<ChapterContent | null> {
  const cached = chapterCache.get(id);
  if (cached) return cached;

  const importer = CHAPTER_IMPORTERS[id];
  if (!importer) return null;

  const chapter = await importer();
  chapterCache.set(id, chapter);
  return chapter;
}
