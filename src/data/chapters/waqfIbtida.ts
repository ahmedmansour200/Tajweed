import type { ChapterContent } from '../../types/tajweed';
import { CHAPTERS_INDEX } from '../chaptersIndex';

export const waqfIbtidaChapter: ChapterContent = {
  meta: CHAPTERS_INDEX[13],
  lead: [
    {
      type: 'text',
      content:
        'أقسام الوقف الأربعة (الاختباري، الاضطراري، الانتظاري، والاختياري)، والابتداء الحسن والقبيح، والسكت الواجب والجائز، والقطع، وعلامات الوقف في المصحف.',
    },
  ],
  toc: [
    { id: 'waqf-ikhtiyari', label: 'أقسام الوقف الاختياري' },
    { id: 'sakt-qat', label: 'الابتداء والسكت والقطع' },
    { id: 'waqf-marks', label: 'علامات الوقف في المصحف' },
  ],
  blocks: [
    {
      type: 'rule',
      rule: {
        id: 'waqf-ikhtiyari',
        title: 'أقسام الوقف وأقسام الوقف الاختياري',
        tagline: 'تام · كاف · حسن · قبيح',
        variant: 'izhar',
        definitions: [
          {
            term: 'أقسام الوقف الأربعة',
            segments: [
              {
                type: 'text',
                content:
                  '١. اختباري (في التعليم والاختبار)، ٢. اضطراري (لضيق نفس أو عطاس)، ٣. انتظاري (لاستيفاء أوجه الروايات)، ٤. اختياري (بمحض إرادة القارئ).',
              },
            ],
          },
        ],
        subCards: [
          {
            title: '١. الوقف التام',
            variant: 'idgham',
            segments: [
              {
                type: 'text',
                content:
                  'الوقف على كلام تام ولم يتعلق بما بعده لفظًا ولا معنى. منه التام اللازم (مثل ',
              },
              { type: 'quran', content: 'فَلَا يَحْزُنْكَ قَوْلُهُمْ ۘ' },
              { type: 'text', content: ') والتام المطلق (مثل ' },
              { type: 'quran', content: 'وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ' },
              { type: 'text', content: '). يحسن الوقف عليه والابتداء بما بعده.' },
            ],
          },
          {
            title: '٢. الوقف الكافي',
            variant: 'izhar',
            segments: [
              {
                type: 'text',
                content:
                  'الوقف على كلام تام متعلق بما بعده في المعنى دون اللفظ (الإعراب). يحسن الوقف عليه والابتداء بما بعده، وهو أكثر الوقوف الجائزة ورودًا.',
              },
            ],
          },
          {
            title: '٣. الوقف الحسن',
            variant: 'ikhfa',
            segments: [
              {
                type: 'text',
                content:
                  'الوقف على كلام تام متعلق بما بعده لفظًا ومعنى (مثل ',
              },
              { type: 'quran', content: 'الْحَمْدُ لِلَّهِ' },
              {
                type: 'text',
                content:
                  '). يحسن الوقف عليه ولا يحسن الابتداء بما بعده إلا إذا كان رأس آية لا يوهم فساد المعنى.',
              },
            ],
          },
          {
            title: '٤. الوقف القبيح',
            variant: 'iqlab',
            segments: [
              {
                type: 'text',
                content:
                  'الوقف على ما لم يتم معناه أو يوهم معنى غير مراد (مثل ',
              },
              { type: 'quran', content: 'لَا تَقْرَبُوا الصَّلَاةَ' },
              { type: 'text', content: '). لا يجوز تعمده إلا لضرورة ملحة ثم يعود فيصله.' },
            ],
          },
        ],
      },
    },
    {
      type: 'rule',
      rule: {
        id: 'sakt-qat',
        title: 'الابتداء والسكت والقطع',
        tagline: '٤ سكتات واجبة · ٢ جائزة',
        variant: 'ikhfa',
        definitions: [
          {
            term: 'الابتداء',
            segments: [
              {
                type: 'text',
                content:
                  'لا يكون إلا اختياريًا؛ فيجب أن يكون بكلام مستقل يوفي بالمقصود (ابتداء حسن)، ويُجتنب الابتداء القبيح المفسد للمعنى.',
              },
            ],
          },
          {
            term: 'السكت الواجب عند حفص (٤)',
            segments: [
              {
                type: 'text',
                content:
                  'قطع الصوت زمنًا يسيرًا (حركتين) من غير تنفس: ١. على ألف ',
              },
              { type: 'quran', content: 'عِوَجَا ۜ قَيِّمًا' },
              { type: 'text', content: ' (الكهف ١-٢)، ٢. على ألف ' },
              { type: 'quran', content: 'مِنْ مَرْقَدِنَا ۜ هَٰذَا' },
              { type: 'text', content: ' (يس ٥٢)، ٣. على نون ' },
              { type: 'quran', content: 'مَنْ ۜ رَاقٍ' },
              { type: 'text', content: ' (القيامة ٢٧)، ٤. على لام ' },
              { type: 'quran', content: 'بَلْ ۜ رَانَ' },
              { type: 'text', content: ' (المطففين ١٤).' },
            ],
          },
          {
            term: 'السكت الجائز (٢) والقطع',
            segments: [
              {
                type: 'text',
                content:
                  'يجوز السكت بين الأنفال وبراءة، وعلى هاء ',
              },
              { type: 'quran', content: 'مَالِيَهْ ۜ هَلَكَ' },
              {
                type: 'text',
                content:
                  ' (الحاقة ٢٨-٢٩، والسكت مقدم). والقطع هو إنهاء القراءة والانصراف عنها ولا يكون إلا على أواخر السور أو رؤوس الآي.',
              },
            ],
          },
        ],
      },
    },
    {
      type: 'table',
      title: 'علامات الوقف المشهورة في المصحف',
      table: {
        headers: ['العلامة', 'المسمى', 'الدلالة والحكم'],
        rows: [
          {
            cells: [
              { examples: [{ text: 'مـ' }] },
              { examples: [{ text: 'الوقف اللازم' }] },
              { examples: [{ text: 'يلزم الوقف؛ لأن وصله يوهم غير المعنى المراد' }] },
            ],
          },
          {
            cells: [
              { examples: [{ text: 'قلى' }] },
              { examples: [{ text: 'الوقف أولى' }] },
              { examples: [{ text: 'جواز الوقف والوصل مع كون الوقف أولى (تام)' }] },
            ],
          },
          {
            cells: [
              { examples: [{ text: 'ج' }] },
              { examples: [{ text: 'الوقف الجائز' }] },
              { examples: [{ text: 'جائز مستوي الطرفين (الوقف والوصل سواء — كاف)' }] },
            ],
          },
          {
            cells: [
              { examples: [{ text: 'صلى' }] },
              { examples: [{ text: 'الوصل أولى' }] },
              { examples: [{ text: 'جواز الوقف مع كون الوصل أولى' }] },
            ],
          },
          {
            cells: [
              { examples: [{ text: 'لا' }] },
              { examples: [{ text: 'ممنوع الوقف' }] },
              { examples: [{ text: 'لا يصح الوقف أو لا يحسن الابتداء بما بعده' }] },
            ],
          },
          {
            cells: [
              { examples: [{ text: '∴ ∴' }] },
              { examples: [{ text: 'تعانق الوقف (المراقبة)' }] },
              { examples: [{ text: 'إذا وقفت على أحد الموضعين لا يصح الوقف على الآخر', ref: 'البقرة ٢' }] },
            ],
          },
        ],
      },
    },
  ],
};
