import type { ChapterContent } from '../../types/tajweed';
import { CHAPTERS_INDEX } from '../chaptersIndex';
import { COMPARISON_ROWS, MEEM_RULES, VERSES } from '../noonMeemData';

export const meemChapter: ChapterContent = {
  meta: CHAPTERS_INDEX[4],
  lead: [
    {
      type: 'text',
      content:
        'الميم الساكنة هي التي لا حركة لها. تقع قبل أحرف الهجاء جميعها ما عدا حروف المد الثلاثة خشية التقاء الساكنين. ولها ثلاثة أحكام: الإخفاء الشفوي، إدغام المتماثلين الصغير، والإظهار الشفوي.',
    },
  ],
  toc: [
    { id: 'm-ikhfa', label: 'الإخفاء الشفوي' },
    { id: 'm-idgham', label: 'إدغام المتماثلين الصغير' },
    { id: 'm-izhar', label: 'الإظهار الشفوي' },
    { id: 'letter-explorer', label: 'مستكشف الحروف' },
    { id: 'compare-table', label: 'جدول المراجعة السريعة' },
  ],
  blocks: [
    {
      type: 'rule',
      rule: MEEM_RULES[0],
    },
    {
      type: 'rule',
      rule: MEEM_RULES[1],
    },
    {
      type: 'rule',
      rule: MEEM_RULES[2],
    },
    {
      type: 'verse',
      verse: VERSES.meem,
    },
    {
      type: 'letterExplorer',
      defaultMode: 'meem',
    },
    {
      type: 'comparison',
      title: 'جدول المقارنة لأحكام النون والميم',
      rows: COMPARISON_ROWS,
    },
  ],
};
