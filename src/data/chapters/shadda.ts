import type { ChapterContent } from '../../types/tajweed';
import { CHAPTERS_INDEX } from '../chaptersIndex';
import { SHADDA_RULE, VERSES } from '../noonMeemData';

export const shaddaChapter: ChapterContent = {
  meta: CHAPTERS_INDEX[3],
  lead: [
    {
      type: 'text',
      content:
        'الحرف المشدد أصله حرفان: الأول ساكن والثاني متحرك، فيدغم الساكن في المتحرك بحيث يصيران حرفًا واحدًا مشددًا.',
    },
  ],
  toc: [{ id: 'shadda-rule', label: 'حكم النون والميم المشددتين والغنة' }],
  blocks: [
    {
      type: 'rule',
      rule: { ...SHADDA_RULE, id: 'shadda-rule' },
    },
    {
      type: 'verse',
      verse: VERSES.shadda,
    },
  ],
};
