import type { ChapterContent } from '../../types/tajweed';
import { CHAPTERS_INDEX } from '../chaptersIndex';

export const istiadhaChapter: ChapterContent = {
  meta: CHAPTERS_INDEX[1],
  lead: [
    {
      type: 'text',
      content:
        'أحكام الاستعاذة والبسملة عند بدء التلاوة، وأوجه الابتداء بأول السور وأجزائها، والأوجه الجائزة والممتنعة بين السورتين.',
    },
  ],
  toc: [
    { id: 'istiadha-rule', label: 'أحكام الاستعاذة' },
    { id: 'basmala-rule', label: 'أحكام البسملة' },
    { id: 'basmala-ways', label: 'أوجه الابتداء وما بين السورتين' },
  ],
  blocks: [
    {
      type: 'rule',
      rule: {
        id: 'istiadha-rule',
        title: 'الاستعاذة',
        tagline: 'الجهر والإخفاء',
        variant: 'izhar',
        definitions: [
          {
            term: 'التعريف',
            segments: [
              { type: 'bold', content: 'لغة:' },
              { type: 'text', content: ' الالتجاء والاعتصام والتحصن. ' },
              { type: 'bold', content: 'اصطلاحًا:' },
              {
                type: 'text',
                content:
                  ' لفظ يحصل به الالتجاء إلى الله تعالى والتحصن به من الشيطان الرجيم، وليست من القرآن بالإجماع.',
              },
            ],
          },
          {
            term: 'حكمها',
            segments: [
              {
                type: 'text',
                content:
                  'ذهب جمهور العلماء وأهل الأداء إلى أنها مندوبة عند ابتداء القراءة، وذهب بعضهم إلى وجوبها.',
              },
            ],
          },
          {
            term: 'صيغتها المختارة',
            segments: [
              { type: 'quran', content: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ' },
              {
                type: 'text',
                content: ' لمطابقتها الآية الكريمة في سورة النحل (٩٨)، وتجوز صيغ أخرى ورد بها نص.',
              },
            ],
          },
        ],
        subCards: [
          {
            title: 'مواضع الجهر بالاستعاذة (٢)',
            variant: 'izhar',
            segments: [
              { type: 'text', content: '١. إذا كان القارئ يقرأ جهرًا وهناك من يستمع لقراءته.' },
              { type: 'break', content: '' },
              { type: 'text', content: '٢. إذا كان وسط جماعة يقرؤون وكان هو المبتدئ بالقراءة.' },
            ],
          },
          {
            title: 'مواضع الإخفاء بالاستعاذة (٤)',
            variant: 'ikhfa',
            segments: [
              {
                type: 'text',
                content:
                  '١. إذا قرأ سرًا. ٢. إذا قرأ جهرًا وليس معه أحد يستمع. ٣. في الصلاة (جهرية أو سرية). ٤. وسط جماعة وليس هو المبتدئ.',
              },
            ],
          },
        ],
        notes: [
          {
            segments: [
              { type: 'bold', content: 'فائدة في قطع القراءة:' },
              {
                type: 'text',
                content:
                  ' لو قطع القارئ قراءته لعذر طارئ كالعطاس أو التنحنح أو لكلام يتعلق بمصلحة القراءة لا يعيد الاستعاذة، أما لو قطعها إعراضًا أو لكلام أجنبي ولو لرد السلام فإنه يستأنف الاستعاذة.',
              },
            ],
          },
        ],
      },
    },
    {
      type: 'rule',
      rule: {
        id: 'basmala-rule',
        title: 'البسملة وحكمها',
        tagline: 'أول السور وأجزائها',
        variant: 'idgham',
        definitions: [
          {
            term: 'حكمها',
            segments: [
              {
                type: 'text',
                content:
                  'لا خلاف في أنها بعض آية من سورة النمل، وفي إثباتها أول الفاتحة. وأجمع القراء السبعة على الإتيان بها عند ابتداء أي سورة سوى سورة ',
              },
              { type: 'bold', content: 'براءة (التوبة)' },
              {
                type: 'text',
                content:
                  ' فتُترك في أولها اتفاقًا لأنها نزلت بالسيف والأمر بالقتل ونبذ العهد.',
              },
            ],
          },
          {
            term: 'في أجزاء السور',
            segments: [
              {
                type: 'text',
                content:
                  'القارئ مخير بين الإتيان بالبسملة أو عدمه في أجزاء السور (سوى براءة؛ وفي أجزاء براءة خلاف بين المنع والجواز).',
              },
            ],
          },
        ],
      },
    },
    {
      type: 'rule',
      rule: {
        id: 'basmala-ways',
        title: 'أوجه الابتداء وأوجه ما بين السورتين',
        tagline: '٤ أوجه · ٣ أوجه',
        variant: 'iqlab',
        definitions: [],
        subCards: [
          {
            title: 'أوجه الابتداء بأول السورة (غير براءة) — ٤ أوجه',
            variant: 'idgham',
            segments: [
              { type: 'bold', content: '١. قطع الجميع:' },
              { type: 'text', content: ' الوقف على الاستعاذة وعلى البسملة ثم البدء بالسورة (أفضلها).' },
              { type: 'break', content: '' },
              { type: 'bold', content: '٢. قطع الأول ووصل الثاني بالثالث:' },
              { type: 'text', content: ' الوقف على الاستعاذة ووصل البسملة بأول السورة.' },
              { type: 'break', content: '' },
              { type: 'bold', content: '٣. وصل الأول بالثاني وقطع الثالث:' },
              { type: 'text', content: ' وصل الاستعاذة بالبسملة والوقف عليها.' },
              { type: 'break', content: '' },
              { type: 'bold', content: '٤. وصل الجميع:' },
              { type: 'text', content: ' وصل الاستعاذة بالبسملة بأول السورة.' },
            ],
          },
          {
            title: 'أوجه ما بين السورتين (سوى براءة) — ٣ جائزة و١ ممتنع',
            variant: 'izhar',
            segments: [
              { type: 'bold', content: 'الجائزة:' },
              { type: 'text', content: ' (١) قطع الجميع، (٢) قطع الأول ووصل الثاني بالثالث، (٣) وصل الجميع.' },
              { type: 'break', content: '' },
              { type: 'bold', content: 'الممتنع اتفاقًا:' },
              {
                type: 'text',
                content:
                  ' وصل آخر السورة بالبسملة والوقف عليها؛ لأن البسملة جُعلت لأوائل السور لا لأواخرها.',
              },
            ],
          },
        ],
        notes: [
          {
            segments: [
              { type: 'bold', content: 'بين سورة الأنفال وسورة براءة (٣ أوجه بلا بسملة):' },
              { type: 'text', content: ' ١. القطع (الوقف مع التنفس)، ٢. السكت (قطع الصوت يسيرًا بدون تنفس)، ٣. الوصل.' },
            ],
          },
        ],
      },
    },
  ],
};
