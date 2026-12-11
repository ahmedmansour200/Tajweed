import type { ChapterContent } from '../../types/tajweed';
import { CHAPTERS_INDEX } from '../chaptersIndex';
import {
  IDGHAM_COMPLETENESS_CARDS,
  NOON_EXCEPTION_NOTE,
  NOON_RULES,
  NOON_TANWEEN_DEFS,
  NOON_TANWEEN_DIFFS,
  VERSES,
} from '../noonMeemData';

export const noonChapter: ChapterContent = {
  meta: CHAPTERS_INDEX[2],
  lead: [
    {
      type: 'text',
      content:
        'تعريف النون الساكنة والتنوين، الفروق الخمسة بينهما، والأحكام الأربعة: الإظهار الحلقي، الإدغام، الإقلاب، والإخفاء الحقيقي.',
    },
  ],
  toc: [
    { id: 'noon-defs', label: 'التعريفات والفروق' },
    { id: 'izhar', label: 'الإظهار الحلقي' },
    { id: 'idgham', label: 'الإدغام' },
    { id: 'iqlab', label: 'الإقلاب' },
    { id: 'ikhfa', label: 'الإخفاء الحقيقي' },
    { id: 'letter-explorer', label: 'مستكشف الحروف' },
  ],
  blocks: [
    {
      type: 'definitions',
      heading: 'التعريفات الأساسية',
      items: NOON_TANWEEN_DEFS,
    },
    {
      type: 'table',
      title: 'الفرق بين النون الساكنة والتنوين',
      table: {
        headers: ['وجه المقارنة', 'النون الساكنة', 'التنوين'],
        rows: NOON_TANWEEN_DIFFS.map((d) => ({
          cells: [
            { examples: [{ text: d.aspect }] },
            { examples: [{ text: d.noon }] },
            { examples: [{ text: d.tanween }] },
          ],
        })),
      },
    },
    {
      type: 'note',
      note: { segments: NOON_EXCEPTION_NOTE },
    },
    {
      type: 'verse',
      verse: VERSES.noon,
    },
    {
      type: 'rule',
      rule: NOON_RULES[0],
    },
    {
      type: 'verse',
      verse: VERSES.izhar,
    },
    {
      type: 'rule',
      rule: NOON_RULES[1],
      bottomSubCardsHeading: 'الإدغام من حيث الكمال والنقصان',
      bottomSubCards: IDGHAM_COMPLETENESS_CARDS,
    },
    {
      type: 'verse',
      verse: VERSES.idgham,
    },
    {
      type: 'rule',
      rule: NOON_RULES[2],
    },
    {
      type: 'verse',
      verse: VERSES.iqlab,
    },
    {
      type: 'rule',
      rule: NOON_RULES[3],
    },
    {
      type: 'verse',
      verse: VERSES.ikhfa,
    },
    {
      type: 'letterExplorer',
      defaultMode: 'noon',
    },
  ],
};
