import type { ChapterContent } from '../../types/tajweed';
import { CHAPTERS_INDEX } from '../chaptersIndex';

export const tafkheemChapter: ChapterContent = {
  meta: CHAPTERS_INDEX[9],
  lead: [
    {
      type: 'text',
      content:
        'تعريف التفخيم والترقيق، الحروف المفخمة دائمًا ومراتبها الخمس، الحروف المرققة دائمًا، والحروف الدائرة بينهما (الألف واللام والراء).',
    },
  ],
  toc: [
    { id: 'tafkheem-groups', label: 'أقسام الحروف ومراتب التفخيم' },
    { id: 'tafkheem-alif-lam', label: 'حكم الألف واللام' },
    { id: 'tafkheem-ra', label: 'أحوال الراء الأربع' },
  ],
  blocks: [
    {
      type: 'rule',
      rule: {
        id: 'tafkheem-groups',
        title: 'أقسام الحروف ومراتب التفخيم الخمس',
        tagline: 'خص ضغط قظ',
        variant: 'iqlab',
        letters: ['خ', 'ص', 'ض', 'غ', 'ط', 'ق', 'ظ'],
        lettersAfterSegments: [
          {
            type: 'text',
            content:
              'الحروف السبعة المفخمة قولًا واحدًا (حروف الاستعلاء). وترتيبها قوةً: الطاء، فالضاد، فالصاد، فالظاء، فالقاف، فالغين، فالخاء.',
          },
        ],
        definitions: [
          {
            term: 'التفخيم والترقيق',
            segments: [
              { type: 'bold', content: 'التفخيم:' },
              { type: 'text', content: ' سِمن يدخل على صوت الحرف فيمتلئ الفم بصداه. ' },
              { type: 'bold', content: 'الترقيق:' },
              { type: 'text', content: ' نُحول يدخل على صوت الحرف فلا يمتلئ الفم بصداه.' },
            ],
          },
          {
            term: 'مراتب التفخيم (٥)',
            segments: [
              { type: 'text', content: '١. المفتوح وبعده ألف (' },
              { type: 'quran', content: 'قَالَ' },
              { type: 'text', content: ')، ٢. المفتوح وليس بعده ألف (' },
              { type: 'quran', content: 'خَلَقَكُمْ' },
              { type: 'text', content: ')، ٣. المضموم (' },
              { type: 'quran', content: 'يَقُولُ' },
              { type: 'text', content: ')، ٤. الساكن (' },
              { type: 'quran', content: 'اقْرَأْ' },
              { type: 'text', content: ')، ٥. المكسور (' },
              { type: 'quran', content: 'قِيلَ' },
              { type: 'text', content: ').' },
            ],
          },
          {
            term: 'المرقق دائمًا',
            segments: [
              {
                type: 'text',
                content:
                  'جميع حروف الاستفال (٢٤ حرفًا) عدا الألف واللام والراء فإنها تدور بين التفخيم والترقيق.',
              },
            ],
          },
        ],
      },
    },
    {
      type: 'rule',
      rule: {
        id: 'tafkheem-alif-lam',
        title: 'حكم الألف وحكم اللام',
        tagline: 'تبعية وتغليظ',
        variant: 'izhar',
        definitions: [
          {
            term: 'حكم الألف',
            segments: [
              {
                type: 'text',
                content:
                  'الألف تابعة لما قبلها تفخيمًا وترقيقًا (عكس الغنة التي تتبع ما بعدها)؛ فتُفخم بعد المفخم مثل ',
              },
              { type: 'quran', content: 'قَالَ · التَّرَاقِي' },
              { type: 'text', content: ' وتُرقق بعد المرقق مثل ' },
              { type: 'quran', content: 'الْكِتَابُ' },
              { type: 'text', content: '.' },
            ],
          },
          {
            term: 'حكم اللام المتحركة',
            segments: [
              {
                type: 'text',
                content:
                  'الأصل في اللام الترقيق، ولا تُفخم إلا في لفظ الجلالة (الله) إذا سبقها فتح أو ضم مثل ',
              },
              { type: 'quran', content: 'قَالَ اللَّهُ · عَبْدُ اللَّهِ' },
              { type: 'text', content: '، وتُرقق بعد الكسر مطلقًا مثل ' },
              { type: 'quran', content: 'بِسْمِ اللَّهِ · قُلِ اللَّهُمَّ' },
              { type: 'text', content: '.' },
            ],
          },
        ],
      },
    },
    {
      type: 'rule',
      rule: {
        id: 'tafkheem-ra',
        title: 'حالات الراء الأربع',
        tagline: 'ترقيق وتفخيم',
        variant: 'idgham',
        definitions: [],
        subCards: [
          {
            title: '١. المرققة قولًا واحدًا (٨ صور)',
            variant: 'izhar',
            segments: [
              {
                type: 'text',
                content:
                  'المكسورة مطلقًا، الممالة (مَجْرٜىٰهَا)، الساكنة بعد كسر أصلي وليس بعدها حرف استعلاء (فِرْعَوْنَ)، الموقوف عليها بعد كسر أو ياء مدية/لينة (خَيْرٌ · قَدِيرٌ) أو بعد ساكن مستفل قبله كسر (الذِّكْرِ).',
              },
            ],
          },
          {
            title: '٢. الدائرة بينهما والترقيق أولى (٤ مواضع)',
            variant: 'idgham',
            segments: [
              {
                type: 'text',
                content: 'الراء الموقوف عليها في ',
              },
              { type: 'quran', content: 'وَنُذُرِ · يَسْرِ · أَسْرِ · الْقِطْرِ' },
              { type: 'text', content: '، وراء ' },
              { type: 'quran', content: 'فِرْقٍ' },
              { type: 'text', content: ' (الشعراء ٦٣) لكسر حرف الاستعلاء بعدها.' },
            ],
          },
          {
            title: '٣. الدائرة بينهما والتفخيم أولى',
            variant: 'iqlab',
            segments: [
              {
                type: 'text',
                content: 'الراء الموقوف عليها في ',
              },
              { type: 'quran', content: 'مِصْرَ' },
              { type: 'text', content: ' (لفتحها وصلًا)، والموقوف عليها بعد فتح/ضم أو ساكن مسبوق بهما وهي مكسورة وصلًا مثل ' },
              { type: 'quran', content: 'الْبَشَرِ · وَالْفَجْرِ · الْعُسْرِ' },
              { type: 'text', content: '.' },
            ],
          },
          {
            title: '٤. المفخمة قولًا واحدًا',
            variant: 'ikhfa',
            segments: [
              {
                type: 'text',
                content:
                  'المفتوحة أو المضمومة، والساكنة بعد فتح أو ضم أو كسر عارض أو كسر أصلي منفصل، أو الساكنة بعد كسر أصلي وبعدها حرف استعلاء مفتوح في كلمتها (قرطاس، فرقة، إرصادًا، مرصادًا، لبالمرصاد).',
              },
            ],
          },
        ],
      },
    },
  ],
};
