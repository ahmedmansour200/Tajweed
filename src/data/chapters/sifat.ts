import type { ChapterContent } from '../../types/tajweed';
import { CHAPTERS_INDEX } from '../chaptersIndex';

export const sifatChapter: ChapterContent = {
  meta: CHAPTERS_INDEX[8],
  lead: [
    {
      type: 'text',
      content:
        'الصفات الذاتية العشرون (١١ لها ضد و٩ لا ضد لها)، وقوة الحروف وضعفها، والفرق الدقيق بين الضاد والظاء.',
    },
  ],
  toc: [
    { id: 'sifat-opposites', label: 'الصفات التي لها ضد (١١)' },
    { id: 'sifat-unique', label: 'الصفات التي لا ضد لها (٩)' },
    { id: 'sifat-strength', label: 'قوة الحروف والفرق بين الضاد والظاء' },
  ],
  blocks: [
    {
      type: 'rule',
      rule: {
        id: 'sifat-opposites',
        title: 'الصفات الذاتية التي لها ضد (١١ صفة)',
        tagline: '٥ أزواج + التوسط',
        variant: 'izhar',
        definitions: [
          {
            term: '١. الهمس وضده الجهر',
            segments: [
              { type: 'bold', content: 'الهمس:' },
              { type: 'text', content: ' جريان النفس عند النطق بالحرف (فحثه شخص سكت — ١٠ أحرف). ' },
              { type: 'bold', content: 'الجهر:' },
              { type: 'text', content: ' انحباس جري النفس (٢١ حرفًا الباقية).' },
            ],
          },
          {
            term: '٢. الشدة والتوسط والرخاوة',
            segments: [
              { type: 'bold', content: 'الشدة:' },
              { type: 'text', content: ' انحباس جري الصوت (أجد قط بكت — ٨). ' },
              { type: 'bold', content: 'التوسط (البينية):' },
              { type: 'text', content: ' اعتدال الصوت (لن عمر — ٥). ' },
              { type: 'bold', content: 'الرخاوة:' },
              { type: 'text', content: ' جريان الصوت (١٨ حرفًا الباقية).' },
            ],
          },
          {
            term: '٣. الاستعلاء وضده الاستفال',
            segments: [
              { type: 'bold', content: 'الاستعلاء:' },
              { type: 'text', content: ' ارتفاع أقصى اللسان للحنك الأعلى (خص ضغط قظ — ٧). ' },
              { type: 'bold', content: 'الاستفال:' },
              { type: 'text', content: ' انخفاض اللسان لقاع الفم (٢٤ حرفًا الباقية).' },
            ],
          },
          {
            term: '٤. الإطباق وضده الانفتاح',
            segments: [
              { type: 'bold', content: 'الإطباق:' },
              { type: 'text', content: ' إلصاق اللسان بالحنك الأعلى وانحصار الصوت (ص ض ط ظ — ٤). ' },
              { type: 'bold', content: 'الانفتاح:' },
              { type: 'text', content: ' تجافي اللسان عن الحنك الأعلى (٢٧ حرفًا الباقية).' },
            ],
          },
          {
            term: '٥. الإذلاق وضده الإصمات',
            segments: [
              { type: 'bold', content: 'الإذلاق:' },
              { type: 'text', content: ' خفة الحرف وسرعة النطق به (فر من لب — ٦). ' },
              { type: 'bold', content: 'الإصمات:' },
              { type: 'text', content: ' ثقل الحرف ومنع انفراده أصولًا في الرباعي والخماسي (٢٥ حرفًا).' },
            ],
          },
        ],
        notes: [
          {
            segments: [
              { type: 'bold', content: 'تنبيه على مجموع الحروف (٣١ حرفًا):' },
              {
                type: 'text',
                content:
                  ' مجموع كل زوج من الصفات المتضادة يساوي ٣١ حرفًا لا ٢٨؛ لأن علماء التجويد في باب المخارج والصفات يعدّون حروف المد الثلاثة (الألف، الواو المدية، الياء المدية) مستقلةً عن الحروف الثمانية والعشرين (٢٨ + ٣ = ٣١).',
              },
            ],
          },
        ],
      },
    },
    {
      type: 'rule',
      rule: {
        id: 'sifat-unique',
        title: 'الصفات التي لا ضد لها (٩ صفات)',
        tagline: 'صفات مميزة',
        variant: 'idgham',
        definitions: [
          {
            term: '١. الصفير',
            segments: [{ type: 'text', content: 'صوت زائد يشبه صوت الطائر في (ص، ز، س).' }],
          },
          {
            id: 'qalqalah',
            term: '٢. القلقلة',
            segments: [
              {
                type: 'text',
                content:
                  'اضطراب الصوت عند النطق بالحرف الساكن حتى يُسمع له نبرة قوية (قطب جد — ٥). أقواها الموقوف عليه المشدد (الحقّ)، ثم الموقوف غير المشدد (خلاق)، ثم الموصول (خلقنا). والأرجح أنها تتبع حركة ما قبلها.',
              },
            ],
          },
          {
            term: '٣. اللين',
            segments: [{ type: 'text', content: 'إخراج الواو والياء الساكنتين المفتوح ما قبلهما بسهولة (خوف، بيت).' }],
          },
          {
            term: '٤. الانحراف',
            segments: [{ type: 'text', content: 'ميل الحرف بعد خروجه حتى يتصل بمخرج آخر في (اللام والراء).' }],
          },
          {
            term: '٥. التكرير',
            segments: [
              {
                type: 'text',
                content:
                  'ارتعاد رأس اللسان في (الراء)، والغرض من معرفته تجنب المبالغة فيه وإخفاؤه عند التشديد.',
              },
            ],
          },
          {
            term: '٦. التفشي',
            segments: [{ type: 'text', content: 'انتشار خروج الريح بين اللسان والحنك الأعلى في (الشين).' }],
          },
          {
            term: '٧. الاستطالة',
            segments: [{ type: 'text', content: 'امتداد الصوت من أول إحدى حافتي اللسان إلى آخرها في (الضاد).' }],
          },
          {
            term: '٨-٩. الخفاء والغنة',
            segments: [
              { type: 'bold', content: 'الخفاء:' },
              { type: 'text', content: ' خفاء صوت الحرف في (هاوي: الهاء وحروف المد الثلاثة). ' },
              { type: 'bold', content: 'الغنة:' },
              { type: 'text', content: ' صوت لذيذ مركب في جسم (النون والميم).' },
            ],
          },
        ],
      },
    },
    {
      type: 'rule',
      rule: {
        id: 'sifat-strength',
        title: 'تقسيم الحروف قوةً وضعفًا والفرق بين الضاد والظاء',
        tagline: 'تنبيه هام',
        variant: 'iqlab',
        definitions: [
          {
            term: 'قوة الحروف',
            segments: [
              { type: 'bold', content: 'أقوى الحروف:' },
              { type: 'text', content: ' الطاء فقط (كل صفاتها قوية). ' },
              { type: 'bold', content: 'قوية (٨):' },
              { type: 'text', content: ' ب ج د ر ص ض ظ ق. ' },
              { type: 'bold', content: 'متوسطة (٥):' },
              { type: 'text', content: ' ء غ ل م ن. ' },
              { type: 'bold', content: 'ضعيفة (١٠):' },
              { type: 'text', content: ' ت خ ذ ز س ش ع ك و ي. ' },
              { type: 'bold', content: 'أضعف الحروف (٧):' },
              { type: 'text', content: ' ث ح ف هـ وحروف المد الثلاثة.' },
            ],
          },
          {
            term: 'الفرق بين الضاد والظاء',
            segments: [
              {
                type: 'text',
                content:
                  'يشتركان في خمس صفات (الجهر، الرخاوة، الاستعلاء، الإطباق، الإصمات)، وتنفرد الضاد بمخرجها من حافة اللسان وبصفة الاستطالة، بينما الظاء من ظهر طرف اللسان وأطراف الثنايا العليا. وإبدال الضاد ظاءً لحن جلي يفسد المعنى مثل ',
              },
              { type: 'quran', content: 'الضَّالِّينَ' },
              { type: 'text', content: '.' },
            ],
          },
        ],
      },
    },
  ],
};
