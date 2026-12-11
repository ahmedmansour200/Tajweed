import type { ChapterContent } from '../../types/tajweed';
import { CHAPTERS_INDEX } from '../chaptersIndex';

export const waqfEndsChapter: ChapterContent = {
  meta: CHAPTERS_INDEX[11],
  lead: [
    {
      type: 'text',
      content:
        'أنواع الوقف على أواخر الكلم (السكون المحض، الروم، الإشمام)، وحكم هاء الضمير وقفًا، وحكم التقاء الساكنين في كلمة وفي كلمتين.',
    },
  ],
  toc: [
    { id: 'waqf-types', label: 'السكون المحض والروم والإشمام' },
    { id: 'sakinain', label: 'التقاء الساكنين' },
  ],
  blocks: [
    {
      type: 'rule',
      rule: {
        id: 'waqf-types',
        title: 'الوقف على أواخر الكلم (٣ أنواع)',
        tagline: 'سكون · روم · إشمام',
        variant: 'izhar',
        definitions: [
          {
            term: '١. السكون المحض',
            segments: [
              {
                type: 'text',
                content:
                  'هو الأصل في الوقف. ويتعين وحده في: الساكن وصلًا (فلا تنهر)، المتحرك بحركة عارضة (قم الليل)، هاء التأنيث الموقوف عليها بالهاء (الجنة)، والمفتوح والمنصوب (المستقيم).',
              },
            ],
          },
          {
            term: '٢. الروم',
            segments: [
              {
                type: 'text',
                content:
                  'تضعيف الصوت بالحركة (الإتيان بثلث الحركة) بحيث يسمعه القريب دون البعيد. يكون في المجرور والمرفوع فقط، ولا يكون إلا مع القصر (كالوصل). والفرق بينه وبين الاختلاس أن الاختلاس يكون في الحركات الثلاث والباقي فيه أكثر (الثلثان).',
              },
            ],
          },
          {
            term: '٣. الإشمام',
            segments: [
              {
                type: 'text',
                content:
                  'ضم الشفتين بُعيد إسكان الحرف من غير صوت يراه المبصر دون الأعمى. ويكون في المضموم والمرفوع فقط مثل ',
              },
              { type: 'quran', content: 'نَسْتَعِينُ' },
              {
                type: 'text',
                content: '. أما هاء الضمير فيمنع ابن الجزري الروم والإشمام فيها إذا سبقها ضم أو كسر أو واو أو ياء، ويجيزهما بعد الفتح أو الألف أو الساكن الصحيح.',
              },
            ],
          },
        ],
      },
    },
    {
      type: 'rule',
      rule: {
        id: 'sakinain',
        title: 'حكم التقاء الساكنين',
        tagline: 'في كلمة أو كلمتين',
        variant: 'idgham',
        definitions: [
          {
            term: 'في كلمة واحدة',
            segments: [
              {
                type: 'text',
                content:
                  'يجوز في حالة الوقف على حرف مد أو لين أو ساكن صحيح (الحمد لله رب العالمين، خوف، الأمر). أما وصلًا ووقفًا فيُتخلص منه بالمد الطويل ٦ حركات (المد اللازم مثل ',
              },
              { type: 'quran', content: 'الصَّاخَّةُ · ءَالْئَٰنَ' },
              { type: 'text', content: ').' },
            ],
          },
          {
            term: 'في كلمتين (وصلًا)',
            segments: [
              { type: 'bold', content: '١. بالحذف:' },
              { type: 'text', content: ' حذف حرف المد وصلًا مثل ' },
              { type: 'quran', content: 'إِذَا الشَّمْسُ كُوِّرَتْ · وَقَالُوا اتَّخَذَ' },
              { type: 'text', content: '.' },
              { type: 'break', content: '' },
              { type: 'bold', content: '٢. بالتحريك بالكسر (الأصل):' },
              { type: 'text', content: ' في حروف (لتنود) والتنوين مثل ' },
              { type: 'quran', content: 'قُلِ ادْعُوا · وَقَالَتِ اخْرُجْ · أَوِ انْقُصْ · بِرَحْمَةٍ ادْخُلُوا' },
              { type: 'text', content: '.' },
              { type: 'break', content: '' },
              { type: 'bold', content: '٣. بالتحريك بالفتح:' },
              { type: 'text', content: ' في (مِنَ) الجارة، وتاء التأنيث مع ألف التثنية (' },
              { type: 'quran', content: 'كَانَتَا' },
              { type: 'text', content: ')، وميم ' },
              { type: 'quran', content: 'الٓمٓ اللَّهُ' },
              { type: 'text', content: ' أول آل عمران.' },
              { type: 'break', content: '' },
              { type: 'bold', content: '٤. بالتحريك بالضم:' },
              { type: 'text', content: ' في واو اللين للجمع (' },
              { type: 'quran', content: 'فَتَمَنَّوُا الْمَوْتَ' },
              { type: 'text', content: ') وميم الجمع (' },
              { type: 'quran', content: 'لَكُمُ اللَّيْلَ' },
              { type: 'text', content: ').' },
            ],
          },
        ],
      },
    },
  ],
};
