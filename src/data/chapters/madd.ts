import type { ChapterContent } from '../../types/tajweed';
import { CHAPTERS_INDEX } from '../chaptersIndex';

export const maddChapter: ChapterContent = {
  meta: CHAPTERS_INDEX[6],
  lead: [
    {
      type: 'text',
      content:
        'أحكام المد والقصر، وحروف المد واللين، والمد الأصلي (الطبيعي)، والمد الفرعي بأسبابه وأقسامه الخمسة، ومراتب المدود وألقابها.',
    },
  ],
  toc: [
    { id: 'madd-explorer', label: 'مستكشف المدود التفاعلي' },
    { id: 'madd-asli', label: 'المد الأصلي وحروف المد' },
    { id: 'madd-farie', label: 'المد الفرعي وأقسامه' },
    { id: 'madd-lazim', label: 'المد اللازم والحروف المقطعة' },
    { id: 'madd-ranks', label: 'مراتب المدود وألقابها' },
  ],
  blocks: [
    {
      type: 'maddExplorer',
    },
    {
      type: 'rule',
      rule: {
        id: 'madd-asli',
        title: 'حروف المد واللين والمد الأصلي (الطبيعي)',
        tagline: 'حركتان',
        variant: 'izhar',
        definitions: [
          {
            term: 'المد والقصر',
            segments: [
              { type: 'bold', content: 'المد:' },
              { type: 'text', content: ' إطالة الصوت بحرف المد أو اللين عند وجود السبب. ' },
              { type: 'bold', content: 'القصر:' },
              { type: 'text', content: ' إثبات حرف المد أو اللين من غير زيادة لعدم وجود السبب (مقداره حركتان).' },
            ],
          },
          {
            term: 'حروف المد (٣)',
            segments: [
              {
                type: 'text',
                content:
                  'الألف الساكنة المفتوح ما قبلها، والواو الساكنة المضموم ما قبلها، والياء الساكنة المكسور ما قبلها، وتجمعها كلمة ',
              },
              { type: 'quran', content: 'نُوحِيهَا' },
              {
                type: 'text',
                content: '. فإن سكنت الواو والياء وانفتح ما قبلهما فهما حرفا لين فقط مثل ',
              },
              { type: 'quran', content: 'الْبَيْتِ · خَوْفٍ' },
              { type: 'text', content: '.' },
            ],
          },
          {
            term: 'أنواع المد الأصلي (٣)',
            segments: [
              { type: 'bold', content: '١. الثابت وصلًا ووقفًا:' },
              { type: 'text', content: ' مثل ' },
              { type: 'quran', content: 'مَالِكِ · يُوصِيكُمْ' },
              { type: 'text', content: '، وكذا حروف (حي طهر) في فواتح السور.' },
              { type: 'break', content: '' },
              { type: 'bold', content: '٢. الثابت وقفًا دون وصل:' },
              { type: 'text', content: ' كمد العوض (' },
              { type: 'quran', content: 'عَلِيمًا حَكِيمًا' },
              { type: 'text', content: ')، والألفات السبع (' },
              { type: 'quran', content: 'أَنَا · لَكِنَّا · الظُّنُونَا · الرَّسُولَا · السَّبِيلَا · قَوَارِيرَا' },
              { type: 'text', content: ')، والمد المحذوف لالتقاء الساكنين وصلًا (' },
              { type: 'quran', content: 'وَقَالَا الْحَمْدُ لِلَّهِ' },
              { type: 'text', content: ').' },
              { type: 'break', content: '' },
              { type: 'bold', content: '٣. الثابت وصلًا دون وقف:' },
              { type: 'text', content: ' مد الصلة الصغرى لـهاء الضمير مثل ' },
              { type: 'quran', content: 'إِنَّهُ هُوَ · بِهِ بَصِيرًا' },
              { type: 'text', content: '.' },
            ],
          },
        ],
      },
    },
    {
      type: 'rule',
      rule: {
        id: 'madd-farie',
        title: 'المد الفرعي: أسبابه وأحكامه وأنواعه',
        tagline: 'وجوب · جواز · لزوم',
        variant: 'idgham',
        definitions: [
          {
            term: 'أسبابه (٢)',
            segments: [
              { type: 'text', content: 'الهمز (للمتصل والمنفصل والبدل)، والسكون (للعارض للسكون واللازم).' },
            ],
          },
          {
            term: 'المد المتصل (الواجب)',
            segments: [
              {
                type: 'text',
                content:
                  'أن يقع الهمز بعد حرف المد في كلمة واحدة مثل ',
              },
              { type: 'quran', content: 'جَاءَ · قُرُوءٍ · هَنِيئًا' },
              {
                type: 'text',
                content: '. يمد ٤ أو ٥ حركات وصلًا ووقفًا، ويزاد ٦ وقفًا إذا كانت همزته متطرفة.',
              },
            ],
          },
          {
            term: 'المد المنفصل (الجائز)',
            segments: [
              {
                type: 'text',
                content: 'أن يقع حرف المد آخر كلمة والهمز أول التالية مثل ',
              },
              { type: 'quran', content: 'إِنَّا أَعْطَيْنَاكَ' },
              {
                type: 'text',
                content:
                  '. يمد ٤ أو ٥ حركات من الشاطبية، ويجوز قصره حركتين من طريق طيبة النشر بشرط مراعاة أحكام القصر (الروضة) كترك السكت وتوسط المتصل ٤ حركات.',
              },
            ],
          },
          {
            term: 'مد البدل والعارض للسكون',
            segments: [
              { type: 'bold', content: 'البدل:' },
              { type: 'text', content: ' تقدم الهمز على حرف المد مثل ' },
              { type: 'quran', content: 'ءَامَنُوا · إِيمَانًا · أُوتُوا' },
              { type: 'text', content: ' ومقداره لحفص حركتان.' },
              { type: 'break', content: '' },
              { type: 'bold', content: 'العارض للسكون:' },
              { type: 'text', content: ' سكون عارض وقفًا مثل ' },
              { type: 'quran', content: 'نَسْتَعِينُ · خَوْفٍ' },
              { type: 'text', content: ' ويجوز فيه القصر (٢) والتوسط (٤) والإشباع (٦).' },
            ],
          },
        ],
      },
    },
    {
      type: 'rule',
      rule: {
        id: 'madd-lazim',
        title: 'المد اللازم بأقسامه الأربعة',
        tagline: '٦ حركات لزومًا',
        variant: 'iqlab',
        definitions: [
          {
            term: 'تعريفه',
            segments: [
              {
                type: 'text',
                content:
                  'أن يأتي بعد حرف المد أو اللين ساكن لازم وصلًا ووقفًا في كلمة أو حرف، ويمد ٦ حركات دائمًا (إلا عين مريم والشورى ففيها ٦ و٤).',
              },
            ],
          },
        ],
        subCards: [
          {
            title: '١. كلمي مخفف',
            variant: 'iqlab',
            segments: [
              { type: 'text', content: 'سكون أصلي في كلمة خالية من التشديد، ولم يقع إلا في موضعي يونس: ' },
              { type: 'quran', content: 'ءَالْئَٰنَ' },
              { type: 'text', content: ' (٥١ و٩١).' },
            ],
          },
          {
            title: '٢. كلمي مثقل',
            variant: 'iqlab',
            segments: [
              { type: 'text', content: 'سكون أصلي مشدد في كلمة مثل ' },
              { type: 'quran', content: 'الْحَاقَّةُ · الطَّامَّةُ · أَتُحَاجُّونِّي' },
              { type: 'text', content: '.' },
            ],
          },
          {
            title: '٣. حرفي مخفف',
            variant: 'ikhfa',
            segments: [
              { type: 'text', content: 'سكون أصلي خالٍ من التشديد في حرف هجاؤه ثلاثي مثل ' },
              { type: 'quran', content: 'نٓ · قٓ · صٓ' },
              { type: 'text', content: ' والميم من ' },
              { type: 'quran', content: 'الٓمٓ' },
              { type: 'text', content: '.' },
            ],
          },
          {
            title: '٤. حرفي مثقل',
            variant: 'ikhfa',
            segments: [
              { type: 'text', content: 'سكون أصلي مدغم مشدد في حرف مثل اللام من ' },
              { type: 'quran', content: 'الٓمٓ' },
              { type: 'text', content: ' والسين من ' },
              { type: 'quran', content: 'طسٓمٓ' },
              { type: 'text', content: '.' },
            ],
          },
        ],
        notes: [
          {
            segments: [
              { type: 'bold', content: 'حروف فواتح السور (١٤ حرفًا — صله سحيرا من قطعك ذا اشتهر):' },
              {
                type: 'text',
                content:
                  ' (١) كم عسل نقص عدا العين: ٦ حركات، (٢) عين (مريم والشورى): ٦ أو ٤، (٣) حي طهر: حركتان طبيعي، (٤) ألف: لا مد فيها.',
              },
            ],
          },
        ],
      },
    },
    {
      type: 'rule',
      rule: {
        id: 'madd-ranks',
        title: 'مراتب المدود وألقابها',
        tagline: 'أقوى المدود لازم...',
        variant: 'ikhfa',
        definitions: [
          {
            term: 'ترتيب المدود قوةً',
            segments: [
              {
                type: 'text',
                content:
                  '١. اللازم، ٢. المتصل، ٣. العارض للسكون، ٤. المنفصل، ٥. البدل. وإذا اجتمع سببان في حرف مد واحد (مثل ',
              },
              { type: 'quran', content: 'ءَامِّينَ' },
              {
                type: 'text',
                content: ' أو ',
              },
              { type: 'quran', content: 'وَجَاءُو أَبَاهُمْ' },
              { type: 'text', content: ') عُمل بالأقوى وأُلغي الأضعف.' },
            ],
          },
          {
            term: 'ألقاب المدود',
            segments: [
              { type: 'bold', content: 'مد الصلة:' },
              { type: 'text', content: ' صلة هاء الضمير. ' },
              { type: 'bold', content: 'مد التمكين:' },
              { type: 'text', content: ' الفصل بين واوين أو ياءين مثل ' },
              { type: 'quran', content: 'فِي يَوْمَيْنِ' },
              { type: 'text', content: ' أو ياءين أولاهما مشددة (' },
              { type: 'quran', content: 'حُيِّيتُمْ' },
              { type: 'text', content: '). ' },
              { type: 'bold', content: 'مد العوض:' },
              { type: 'text', content: ' الوقف على التنوين المنصوب بألف (' },
              { type: 'quran', content: 'أَفْوَاجًا' },
              { type: 'text', content: '). ' },
              { type: 'bold', content: 'مد الفرق:' },
              { type: 'text', content: ' في ' },
              { type: 'quran', content: 'ءَالذَّكَرَيْنِ · ءَاللَّهُ · ءَالْئَٰنَ' },
              { type: 'text', content: ' (٦ حركات إبدالًا أو التسهيل بلا مد).' },
            ],
          },
        ],
      },
    },
    {
      type: 'verse',
      verse: {
        id: 'v-madd-tuhfa',
        title: 'أقسام المد وأحكامه',
        source: 'متن التحفة · ص ١٢٠',
        summary: 'يلخص الجمزوري أقسام المد الأصلي والفرعي وأحكام المد الثلاثة (الوجوب والجواز واللزوم).',
        lines: [
          'لِلْمَدِّ أَحْكَامٌ ثَلَاثَةٌ تَدُومْ ... وَهْيَ الْوُجُوبُ وَالْجَوَازُ وَاللُّزُومْ',
          'فَوَاجِبٌ إِنْ جَاءَ هَمْزٌ بَعْدَ مَدْ ... فِي كِلْمَةٍ وَذَا بِمُتَّصِلْ يُعَدْ',
          'وَجَائِزٌ مَدٌّ وَقَصْرٌ إِنْ فُصِلْ ... كُلٌّ بِكِلْمَةٍ وَهَذَا الْمُنْفَصِلْ',
          'وَلَازِمٌ إِنِ السُّكُونُ أُصِّلَا ... وَصْلًا وَوَقْفًا بَعْدَ مَدٍّ طُوِّلَا',
        ],
      },
    },
  ],
};
