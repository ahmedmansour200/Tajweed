import type { ChapterContent } from '../../types/tajweed';
import { CHAPTERS_INDEX } from '../chaptersIndex';

export const hathfKinaayahChapter: ChapterContent = {
  meta: CHAPTERS_INDEX[12],
  lead: [
    {
      type: 'text',
      content:
        'أحكام حروف المد الثلاثة (الألف والياء والواو) إثباتًا وحذفًا في الرسم والوصل والوقف، وأحكام هاء الكناية ومستثنيات حفص.',
    },
  ],
  toc: [
    { id: 'hathf-rules', label: 'الحذف والإثبات (الألف والياء والواو)' },
    { id: 'kinaayah-rules', label: 'هاء الكناية' },
  ],
  blocks: [
    {
      type: 'rule',
      rule: {
        id: 'hathf-rules',
        title: 'الحذف والإثبات في حروف المد',
        tagline: 'اتباع الرسم العثماني',
        variant: 'ikhfa',
        definitions: [
          {
            term: 'القاعدة العامة',
            segments: [
              {
                type: 'text',
                content:
                  'الوقف على الكلمات التي آخرها حرف مد تابع لحالتها في الرسم العثماني إثباتًا وحذفًا، إلا ما استُثني بالرواية.',
              },
            ],
          },
          {
            term: 'الألف الثابتة رسمًا المحذوفة وصلًا',
            segments: [
              {
                type: 'text',
                content:
                  'تشمل الألف المحذوفة لالتقاء الساكنين، وألف (أيها) إلا في ٣ مواضع رسمت بلا ألف، والألفات السبع (أَنَا، لَكِنَّا، الظُّنُونَا، الرَّسُولَا، السَّبِيلَا، قَوَارِيرَا الأولى بالإنسان)، والمنون المنصوب. ويُستثنى ',
              },
              { type: 'quran', content: 'سَلَاسِلَا' },
              { type: 'text', content: ' (الإنسان ٤) ففيها وقفًا الوجهان: الإثبات والحذف، و' },
              { type: 'quran', content: 'ثَمُودَا' },
              { type: 'text', content: ' في ٤ مواضع و' },
              { type: 'quran', content: 'قَوَارِيرَا' },
              { type: 'text', content: ' الثانية فتحذفان وصلًا ووقفًا.' },
            ],
          },
          {
            term: 'الياء والواو',
            segments: [
              {
                type: 'text',
                content:
                  'من الياءات الثابتة وقفًا المحذوفة وصلًا لالتقاء الساكنين: (حاضري، محلي، معجزي، آتي، المقيمي، مهلكي). وفي ',
              },
              { type: 'quran', content: 'ءَاتَانِۦَ اللَّهُ' },
              {
                type: 'text',
                content:
                  ' (النمل ٣٦) يثبتها حفص مفتوحة وصلًا وله الإثبات والحذف وقفًا. وتحذف الواو رسمًا في ٤ كلمات لغير علة جزم أو بناء: (ويدعُ، ويمحُ، سندعُ، وصالحُ المؤمنين).',
              },
            ],
          },
        ],
      },
    },
    {
      type: 'rule',
      rule: {
        id: 'kinaayah-rules',
        title: 'هاء الكناية وأحوالها الأربع',
        tagline: 'الصلة الصغرى والكبرى',
        variant: 'idgham',
        definitions: [
          {
            term: 'تعريفها',
            segments: [
              {
                type: 'text',
                content:
                  'هاء الضمير الزائدة عن بنية الكلمة الدالة على الواحد المذكر الغائب (تُبنى على الضم إلا بعد كسر أو ياء ساكنة فتُكسر، وقرأها حفص بالضم على الأصل في ',
              },
              { type: 'quran', content: 'وَمَا أَنْسَانِيهُ' },
              { type: 'text', content: ' و' },
              { type: 'quran', content: 'عَلَيْهُ اللَّهَ' },
              { type: 'text', content: ').' },
            ],
          },
        ],
        subCards: [
          {
            title: '١. بين متحركين: الصلة (حركتان أو كالمنفصل قبل همز)',
            variant: 'idgham',
            segments: [
              { type: 'text', content: 'مثل ' },
              { type: 'quran', content: 'إِنَّهُ كَانَ تَوَّابًا' },
              { type: 'text', content: '. ويُستثنى لحفص: ' },
              { type: 'quran', content: 'أَرْجِهْ · فَأَلْقِهْ' },
              { type: 'text', content: ' (بسكون الهاء) و' },
              { type: 'quran', content: 'يَرْضَهُ لَكُمْ' },
              { type: 'text', content: ' (بضم الهاء بلا صلة).' },
            ],
          },
          {
            title: '٢. بين ساكنين / ٣. قبلها متحرك وبعدها ساكن',
            variant: 'izhar',
            segments: [
              {
                type: 'text',
                content: 'لا صلة فيهما مطلقًا لجميع القراء مثل ',
              },
              { type: 'quran', content: 'فِيهِ الْقُرْآنُ · بِيَدِهِ الْمُلْكُ' },
              { type: 'text', content: '.' },
            ],
          },
          {
            title: '٤. قبلها ساكن وبعدها متحرك: لا صلة إلا موضعًا واحدًا',
            variant: 'iqlab',
            segments: [
              {
                type: 'text',
                content: 'الأصل عدم الصلة مثل ',
              },
              { type: 'quran', content: 'فِيهِ هُدًى' },
              { type: 'text', content: '، واستثنى حفص بالصلة: ' },
              { type: 'quran', content: 'وَيَخْلُدْ فِيهِ مُهَانًا' },
              { type: 'text', content: ' (الفرقان ٦٩).' },
            ],
          },
        ],
      },
    },
  ],
};
