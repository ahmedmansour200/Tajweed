import type { ChapterContent } from '../../types/tajweed';
import { hamzaHafsChapter } from './hamzaHafs';
import { hathfKinaayahChapter } from './hathfKinaayah';
import { introChapter } from './intro';
import { istiadhaChapter } from './istiadha';
import { lamatChapter } from './lamat';
import { maddChapter } from './madd';
import { makharijChapter } from './makharij';
import { meemChapter } from './meem';
import { noonChapter } from './noon';
import { rasmChapter } from './rasm';
import { relationsChapter } from './relations';
import { shaddaChapter } from './shadda';
import { sifatChapter } from './sifat';
import { tafkheemChapter } from './tafkheem';
import { waqfEndsChapter } from './waqfEnds';
import { waqfIbtidaChapter } from './waqfIbtida';

export const ALL_CHAPTERS: ChapterContent[] = [
  introChapter,
  istiadhaChapter,
  noonChapter,
  shaddaChapter,
  meemChapter,
  lamatChapter,
  maddChapter,
  makharijChapter,
  sifatChapter,
  tafkheemChapter,
  relationsChapter,
  waqfEndsChapter,
  hathfKinaayahChapter,
  waqfIbtidaChapter,
  rasmChapter,
  hamzaHafsChapter,
];

export const CHAPTERS_BY_ID: Record<string, ChapterContent> = Object.fromEntries(
  ALL_CHAPTERS.map((ch) => [ch.meta.id, ch])
);
