import type { RuleVariant } from '../types/tajweed';
export type { GameId, GameMeta } from './gamesMeta';
export { GAMES_META } from './gamesMeta';

export interface GameMistake {
  id: string;
  prompt: string;
  promptIsQuran?: boolean;
  context?: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  sourceRef?: string;
}

export interface SpeedRuleQuestion {
  id: string;
  before: string;
  target: string;
  after: string;
  surahRef: string;
  correctRule: string;
  distractors: [string, string, string];
  explanation: string;
  sourceRef: string;
  variant: RuleVariant;
}

export type LetterSorterModeId = 'noon' | 'lam' | 'tafkheem' | 'sifat';

export interface LetterBucket {
  id: string;
  label: string;
  hint: string;
  variant: RuleVariant;
}

export interface LetterSorterCard {
  letter: string;
  name: string;
  bucketId: string;
  explanation: string;
  example: string;
}

export interface LetterSorterMode {
  id: LetterSorterModeId;
  title: string;
  description: string;
  sourceRef: string;
  buckets: LetterBucket[];
  cards: LetterSorterCard[];
}

export interface MaddHarakatQuestion {
  id: string;
  word: string;
  context: string;
  surahRef: string;
  options: [string, string, string, string];
  correctOption: string;
  maddType: string;
  ruling: string;
  reason: string;
  explanation: string;
  sourceRef: string;
}

export type HafsTrapCategory =
  | 'الإظهار المطلق'
  | 'السكتات الواجبة'
  | 'هاء الكناية'
  | 'الكلمات المخصوصة';

export interface HafsTrapQuestion {
  id: string;
  format: 'boolean' | 'mcq';
  category: HafsTrapCategory;
  statement: string;
  highlightWord?: string;
  surahRef?: string;
  options: string[];
  correctOption: string;
  explanation: string;
  sourceRef: string;
}

export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function sampleRound<T>(items: readonly T[], count: number): T[] {
  return shuffleArray(items).slice(0, Math.min(count, items.length));
}

// =============================================================================
// Game 1: Speed Rule Challenge (تحدي الحكم السريع) — 24 verified items
// =============================================================================
export const SPEED_RULE_QUESTIONS: SpeedRuleQuestion[] = [
  {
    id: 'sr-1',
    before: 'مِ',
    target: 'نْ بَ',
    after: 'عْدِ',
    surahRef: 'البقرة ٢٧',
    correctRule: 'إقلاب',
    distractors: ['إظهار حلقي', 'إخفاء شفوي', 'إدغام بغنة'],
    explanation: 'وقعت الباء بعد النون الساكنة، فتُقلب النون ميمًا مخفاةً مع بقاء الغنة بمقدار حركتين.',
    sourceRef: 'الباب الثالث · الإقلاب',
    variant: 'iqlab',
  },
  {
    id: 'sr-2',
    before: 'وُجُو',
    target: 'هٌ يَ',
    after: 'وْمَئِذٍ',
    surahRef: 'الغاشية ٢',
    correctRule: 'إدغام ناقص بغنة',
    distractors: ['إظهار حلقي', 'إدغام كامل بغير غنة', 'إخفاء حقيقي'],
    explanation: 'التنوين بعده ياء (من حروف ينمو)، فيُدغم إدغامًا ناقصًا بغنة لذهاب ذات الحرف وبقاء صفة الغنة.',
    sourceRef: 'الباب الثالث · الإدغام',
    variant: 'idgham',
  },
  {
    id: 'sr-3',
    before: 'يَعْتَصِ',
    target: 'مْ بِ',
    after: 'اللَّهِ',
    surahRef: 'آل عمران ١٠١',
    correctRule: 'إخفاء شفوي',
    distractors: ['إقلاب', 'إدغام مثلين صغير', 'إظهار شفوي'],
    explanation: 'الميم الساكنة إذا وقع بعدها حرف الباء في كلمتين فحكمها الإخفاء الشفوي بغنة؛ لخروجهما من الشفتين.',
    sourceRef: 'الباب الخامس · الميم الساكنة',
    variant: 'ikhfa',
  },
  {
    id: 'sr-4',
    before: 'فَإِ',
    target: 'نْ قَ',
    after: 'اتَلُوكُمْ',
    surahRef: 'البقرة ١٩١',
    correctRule: 'إخفاء حقيقي',
    distractors: ['إظهار حلقي', 'إدغام بغنة', 'إقلاب'],
    explanation: 'القاف من حروف الإخفاء الحقيقي الخمسة عشر، فتُخفى النون الساكنة عندها بغنة مفخمة لأن القاف مفخمة.',
    sourceRef: 'الباب الثالث · الإخفاء الحقيقي',
    variant: 'ikhfa',
  },
  {
    id: 'sr-5',
    before: 'وَ',
    target: 'الْقَ',
    after: 'مَرِ',
    surahRef: 'القمر ١',
    correctRule: 'إظهار قمري',
    distractors: ['إدغام شمسي', 'إظهار مطلق', 'إظهار شفوي'],
    explanation: 'القاف من حروف (ابغ حجك وخف عقيمه) الأربعة عشر، فتُظهر لام التعريف وتُرسم فوقها علامة السكون.',
    sourceRef: 'الباب السادس · لام التعريف',
    variant: 'izhar',
  },
  {
    id: 'sr-6',
    before: 'مِ',
    target: 'نْ هَ',
    after: 'ادٍ',
    surahRef: 'الرعد ٣٣',
    correctRule: 'إظهار حلقي',
    distractors: ['إخفاء حقيقي', 'إدغام بغنة', 'إظهار مطلق'],
    explanation: 'الهاء من حروف الحلق الستة (ء هـ ع ح غ خ)، فتُظهر النون الساكنة عندها بوضوح من غير غنة زائدة.',
    sourceRef: 'الباب الثالث · الإظهار الحلقي',
    variant: 'izhar',
  },
  {
    id: 'sr-7',
    before: 'إِ',
    target: 'نَّ',
    after: ' اللَّهَ',
    surahRef: 'البقرة ٢٠',
    correctRule: 'حرف غنة مشدد',
    distractors: ['إدغام بغنة', 'إظهار مطلق', 'إخفاء حقيقي'],
    explanation: 'النون المشددة (والميم المشددة) هما حرفا غنة مشددان تجب فيهما الغنة بمقدار حركتين وصلًا ووقفًا.',
    sourceRef: 'الباب الرابع · النون والميم المشددتان',
    variant: 'idgham',
  },
  {
    id: 'sr-8',
    before: 'مِ',
    target: 'نْ رَ',
    after: 'بِّهِمْ',
    surahRef: 'البقرة ٥',
    correctRule: 'إدغام كامل بغير غنة',
    distractors: ['إدغام ناقص بغنة', 'إظهار حلقي', 'إخفاء حقيقي'],
    explanation: 'الراء واللام بعد النون الساكنة أو التنوين يدغمان إدغامًا كاملًا بغير غنة للتخفيف.',
    sourceRef: 'الباب الثالث · الإدغام بغير غنة',
    variant: 'idgham',
  },
  {
    id: 'sr-9',
    before: 'أَ',
    target: 'نْعَ',
    after: 'مْتَ',
    surahRef: 'الفاتحة ٧',
    correctRule: 'إظهار حلقي',
    distractors: ['إخفاء حقيقي', 'إظهار مطلق', 'إدغام بغنة'],
    explanation: 'وقعت العين الحلقية بعد النون الساكنة في كلمة واحدة، فيجب الإظهار الحلقي بلا سكت ولا غنة زائدة.',
    sourceRef: 'الباب الثالث · الإظهار الحلقي',
    variant: 'izhar',
  },
  {
    id: 'sr-10',
    before: 'لَهُ',
    target: 'مْ مَ',
    after: 'غْفِرَةٌ',
    surahRef: 'الملك ١٢',
    correctRule: 'إدغام مثلين صغير',
    distractors: ['إخفاء شفوي', 'إظهار شفوي', 'إقلاب'],
    explanation: 'التقت الميم الساكنة بميم متحركة بعدها، فتدغم فيها إدغام مثلين صغيرًا بغنة أكمل ما تكون.',
    sourceRef: 'الباب الخامس · الميم الساكنة',
    variant: 'idgham',
  },
  {
    id: 'sr-11',
    before: 'وَ',
    target: 'الشَّ',
    after: 'مْسِ',
    surahRef: 'الشمس ١',
    correctRule: 'إدغام شمسي',
    distractors: ['إظهار قمري', 'إخفاء حقيقي', 'إظهار مطلق'],
    explanation: 'الشين من الحروف الشمسية الأربعة عشر، فتُدغم لام التعريف فيها وتُشدد الشين.',
    sourceRef: 'الباب السادس · لام التعريف',
    variant: 'idgham',
  },
  {
    id: 'sr-12',
    before: 'الدُّ',
    target: 'نْيَ',
    after: 'ا',
    surahRef: 'البقرة ٨٥',
    correctRule: 'إظهار مطلق',
    distractors: ['إدغام ناقص بغنة', 'إخفاء حقيقي', 'إظهار حلقي'],
    explanation: 'اجتمعت النون الساكنة مع الياء في كلمة واحدة، وشرط الإدغام أن يكون في كلمتين، لذا يجب الإظهار المطلق.',
    sourceRef: 'الباب الثالث · الإظهار المطلق',
    variant: 'izhar',
  },
  {
    id: 'sr-13',
    before: 'وَهُ',
    target: 'مْ فِ',
    after: 'يهَا',
    surahRef: 'البقرة ٣٩',
    correctRule: 'إظهار شفوي',
    distractors: ['إخفاء شفوي', 'إدغام مثلين صغير', 'إخفاء حقيقي'],
    explanation: 'تُظهر الميم الساكنة عند الفاء والواو إظهارًا شفويًا أشد من غيرهما لاتحاد المخرج مع الواو وقربه من الفاء.',
    sourceRef: 'الباب الخامس · الإظهار الشفوي',
    variant: 'izhar',
  },
  {
    id: 'sr-14',
    before: 'ثُ',
    target: 'مَّ',
    after: ' كَلَّا',
    surahRef: 'التكاثر ٤',
    correctRule: 'حرف غنة مشدد',
    distractors: ['إدغام مثلين صغير', 'إظهار شفوي', 'إخفاء شفوي'],
    explanation: 'الميم المشددة حرف غنة مشدد تُظهر فيه الغنة بمقدار حركتين، وهي في أعلى مراتب الغنة.',
    sourceRef: 'الباب الرابع · النون والميم المشددتان',
    variant: 'idgham',
  },
  {
    id: 'sr-15',
    before: 'سَمِي',
    target: 'عٌ بَ',
    after: 'صِيرٌ',
    surahRef: 'الحج ٦١',
    correctRule: 'إقلاب',
    distractors: ['إخفاء شفوي', 'إظهار حلقي', 'إدغام بغنة'],
    explanation: 'جاءت الباء بعد التنوين، فيُقلب التنوين ميمًا ساكنة مخفاة مع الغنة بمقدار حركتين.',
    sourceRef: 'الباب الثالث · الإقلاب',
    variant: 'iqlab',
  },
  {
    id: 'sr-16',
    before: 'خَلَ',
    target: 'قْ',
    after: 'نَا',
    surahRef: 'النبأ ٨',
    correctRule: 'قلقلة صغرى',
    distractors: ['قلقلة كبرى', 'إظهار حلقي', 'همس'],
    explanation: 'القاف من حروف (قطب جد) وقد سكنت في وسط الكلمة موصولةً بما بعدها، فتكون قلقلتها صغرى.',
    sourceRef: 'الباب التاسع · القلقلة',
    variant: 'qalqalah',
  },
  {
    id: 'sr-17',
    before: 'مِ',
    target: 'نْ لَ',
    after: 'دُنْهُ',
    surahRef: 'الكهف ٢',
    correctRule: 'إدغام كامل بغير غنة',
    distractors: ['إدغام ناقص بغنة', 'إظهار مطلق', 'إخفاء حقيقي'],
    explanation: 'اللام من حروف الإدغام بغير غنة (ل، ر)، فتُدغم النون الساكنة في اللام إدغامًا كاملًا بلا غنة.',
    sourceRef: 'الباب الثالث · الإدغام بغير غنة',
    variant: 'idgham',
  },
  {
    id: 'sr-18',
    before: 'عَلِي',
    target: 'مٌ حَ',
    after: 'كِيمٌ',
    surahRef: 'النساء ١١',
    correctRule: 'إظهار حلقي',
    distractors: ['إخفاء حقيقي', 'إدغام بغنة', 'إقلاب'],
    explanation: 'الحاء من حروف الحلق الستة، لذا يُظهر التنوين عندها إظهارًا حلقيًا من غير غنة زائدة.',
    sourceRef: 'الباب الثالث · الإظهار الحلقي',
    variant: 'izhar',
  },
  {
    id: 'sr-19',
    before: 'مِ',
    target: 'نْ وَ',
    after: 'الٍ',
    surahRef: 'الرعد ١١',
    correctRule: 'إدغام ناقص بغنة',
    distractors: ['إظهار مطلق', 'إدغام كامل بغير غنة', 'إخفاء حقيقي'],
    explanation: 'الواو من حروف (ينمو)، وفي رواية حفص يُدغم النون في الواو والياء إدغامًا ناقصًا مع بقاء الغنة.',
    sourceRef: 'الباب الثالث · الإدغام الناقص',
    variant: 'idgham',
  },
  {
    id: 'sr-20',
    before: 'أَ',
    target: 'مْ لَ',
    after: 'مْ تُنْذِرْهُمْ',
    surahRef: 'البقرة ٦',
    correctRule: 'إظهار شفوي',
    distractors: ['إدغام بغير غنة', 'إخفاء شفوي', 'إدغام مثلين صغير'],
    explanation: 'وقعت اللام بعد الميم الساكنة، واللام من حروف الإظهار الشفوي الستة والعشرين للميم الساكنة.',
    sourceRef: 'الباب الخامس · الإظهار الشفوي',
    variant: 'izhar',
  },
  {
    id: 'sr-21',
    before: 'قُ',
    target: 'لْ رَ',
    after: 'بِّ',
    surahRef: 'الإسراء ٨٥',
    correctRule: 'إدغام متقاربين صغير',
    distractors: ['إظهار لام الفعل', 'إدغام مثلين صغير', 'إخفاء حقيقي'],
    explanation: 'لام الفعل الساكنة المتطرفة تُدغم وجوبًا إذا وقع بعدها لام (للتماثل) أو راء (للتقارب، عدا بل ران).',
    sourceRef: 'الباب السادس والحادي عشر · لام الفعل والمتقاربان',
    variant: 'idgham',
  },
  {
    id: 'sr-22',
    before: 'تَرْمِيهِ',
    target: 'مْ بِ',
    after: 'حِجَارَةٍ',
    surahRef: 'الفيل ٤',
    correctRule: 'إخفاء شفوي',
    distractors: ['إقلاب', 'إدغام مثلين صغير', 'إظهار شفوي'],
    explanation: 'وقعت الباء بعد الميم الساكنة، وحكمها عند حفص الإخفاء الشفوي بغنة حركتين.',
    sourceRef: 'الباب الخامس · الإخفاء الشفوي',
    variant: 'ikhfa',
  },
  {
    id: 'sr-23',
    before: 'مَ',
    target: 'نْ آ',
    after: 'مَنَ',
    surahRef: 'البقرة ٦٢',
    correctRule: 'إظهار حلقي',
    distractors: ['إخفاء حقيقي', 'إدغام بغنة', 'إظهار مطلق'],
    explanation: 'الهمزة من أقصى الحلق، فهي أول حروف الإظهار الحلقي الستة عند النون الساكنة والتنوين.',
    sourceRef: 'الباب الثالث · الإظهار الحلقي',
    variant: 'izhar',
  },
  {
    id: 'sr-24',
    before: 'يَ',
    target: 'نْطِ',
    after: 'قُونَ',
    surahRef: 'النمل ٨٥',
    correctRule: 'إخفاء حقيقي',
    distractors: ['إظهار مطلق', 'إظهار حلقي', 'إدغام بغنة'],
    explanation: 'الطاء من حروف الإخفاء الحقيقي (أعلى مراتب الإخفاء لقرب مخرجها من النون)، وتُفخم غنتها لاستعلاء الطاء.',
    sourceRef: 'الباب الثالث · مراتب الإخفاء الحقيقي',
    variant: 'ikhfa',
  },
];

// =============================================================================
// Game 2: Letter Sorter (صنّف الحرف) — 4 Modes
// =============================================================================
export const LETTER_SORTER_MODES: LetterSorterMode[] = [
  {
    id: 'noon',
    title: 'النون الساكنة والتنوين',
    description: 'صنّف الحروف الهجائية الثمانية والعشرين بحسب حكم النون الساكنة والتنوين عند ملاقاتها.',
    sourceRef: 'الباب الثالث · غاية المريد',
    buckets: [
      { id: 'izhar', label: 'إظهار حلقي', hint: '٦ أحرف', variant: 'izhar' },
      { id: 'idgham-ghunnah', label: 'إدغام بغنة', hint: 'ينمو (٤)', variant: 'idgham' },
      { id: 'idgham-no-ghunnah', label: 'إدغام بغير غنة', hint: 'ل، ر (٢)', variant: 'qalqalah' },
      { id: 'iqlab', label: 'إقلاب', hint: 'الباء (١)', variant: 'iqlab' },
      { id: 'ikhfa', label: 'إخفاء حقيقي', hint: '١٥ حرفًا', variant: 'ikhfa' },
    ],
    cards: [
      { letter: 'ء', name: 'الهمزة', bucketId: 'izhar', explanation: 'الهمزة من أقصى الحلق، فتُظهر النون عندها إظهارًا حلقيًا.', example: 'مَنْ آمَنَ' },
      { letter: 'هـ', name: 'الهاء', bucketId: 'izhar', explanation: 'الهاء من أقصى الحلق، فتُظهر النون والتنوين عندها.', example: 'مِنْ هَادٍ' },
      { letter: 'ع', name: 'العين', bucketId: 'izhar', explanation: 'العين من وسط الحلق، وحكمها الإظهار الحلقي.', example: 'أَنْعَمْتَ' },
      { letter: 'ح', name: 'الحاء', bucketId: 'izhar', explanation: 'الحاء من وسط الحلق، فتُظهر النون والتنوين عندها.', example: 'عَلِيمٌ حَكِيمٌ' },
      { letter: 'غ', name: 'الغين', bucketId: 'izhar', explanation: 'الغين من أدنى الحلق، وحكمها الإظهار الحلقي.', example: 'مِنْ غِلٍّ' },
      { letter: 'خ', name: 'الخاء', bucketId: 'izhar', explanation: 'الخاء من أدنى الحلق، فتُظهر النون والتنوين عندها.', example: 'مِنْ خَوْفٍ' },
      { letter: 'ي', name: 'الياء', bucketId: 'idgham-ghunnah', explanation: 'الياء من حروف (ينمو)، فتُدغم النون فيها إدغامًا ناقصًا بغنة.', example: 'مَنْ يَقُولُ' },
      { letter: 'ن', name: 'النون', bucketId: 'idgham-ghunnah', explanation: 'النون من حروف (ينمو)، فتُدغم النون فيها إدغامًا كاملًا بغنة.', example: 'مِنْ نِعْمَةٍ' },
      { letter: 'م', name: 'الميم', bucketId: 'idgham-ghunnah', explanation: 'الميم من حروف (ينمو)، فتُدغم النون فيها إدغامًا كاملًا بغنة.', example: 'مِنْ مَالٍ' },
      { letter: 'و', name: 'الواو', bucketId: 'idgham-ghunnah', explanation: 'الواو من حروف (ينمو)، فتُدغم النون فيها إدغامًا ناقصًا بغنة.', example: 'مِنْ وَالٍ' },
      { letter: 'ل', name: 'اللام', bucketId: 'idgham-no-ghunnah', explanation: 'اللام من حروف الإدغام الكامل بغير غنة (ل، ر).', example: 'مِنْ لَدُنْهُ' },
      { letter: 'ر', name: 'الراء', bucketId: 'idgham-no-ghunnah', explanation: 'الراء من حروف الإدغام الكامل بغير غنة (ل، ر).', example: 'مِنْ رَبِّهِمْ' },
      { letter: 'ب', name: 'الباء', bucketId: 'iqlab', explanation: 'الباء الحرف الوحيد للإقلاب: تُقلب النون ميمًا مخفاة بغنة.', example: 'مِنْ بَعْدِ' },
      { letter: 'ص', name: 'الصاد', bucketId: 'ikhfa', explanation: 'الصاد من أوائل بيت الإخفاء (صف ذا ثنا...) وتُفخم غنتها.', example: 'مِنْ صَلْصَالٍ' },
      { letter: 'ذ', name: 'الذال', bucketId: 'ikhfa', explanation: 'الذال من حروف الإخفاء الحقيقي الخمسة عشر.', example: 'مَنْ ذَا الَّذِي' },
      { letter: 'ث', name: 'الثاء', bucketId: 'ikhfa', explanation: 'الثاء من حروف الإخفاء الحقيقي الخمسة عشر.', example: 'مِنْ ثَمَرَةٍ' },
      { letter: 'ك', name: 'الكاف', bucketId: 'ikhfa', explanation: 'الكاف من حروف الإخفاء الحقيقي (أدنى مراتبه لبعد المخرج).', example: 'مِنْ كُلِّ' },
      { letter: 'ج', name: 'الجيم', bucketId: 'ikhfa', explanation: 'الجيم من حروف الإخفاء الحقيقي الخمسة عشر.', example: 'مِنْ جُوعٍ' },
      { letter: 'ش', name: 'الشين', bucketId: 'ikhfa', explanation: 'الشين من حروف الإخفاء الحقيقي الخمسة عشر.', example: 'مِنْ شَرِّ' },
      { letter: 'ق', name: 'القاف', bucketId: 'ikhfa', explanation: 'القاف من حروف الإخفاء الحقيقي وتُفخم غنة الإخفاء عندها.', example: 'فَإِنْ قَاتَلُوكُمْ' },
      { letter: 'س', name: 'السين', bucketId: 'ikhfa', explanation: 'السين من حروف الإخفاء الحقيقي الخمسة عشر.', example: 'الْإِنْسَانُ' },
      { letter: 'د', name: 'الدال', bucketId: 'ikhfa', explanation: 'الدال من حروف الإخفاء الحقيقي (أعلى مراتبه لقرب المخرج).', example: 'عِنْدَهُ' },
      { letter: 'ط', name: 'الطاء', bucketId: 'ikhfa', explanation: 'الطاء من حروف الإخفاء الحقيقي وتُفخم غنتها.', example: 'مِنْ طَيِّبَاتٍ' },
      { letter: 'ز', name: 'الزاي', bucketId: 'ikhfa', explanation: 'الزاي من حروف الإخفاء الحقيقي الخمسة عشر.', example: 'فَإِنْ زَلَلْتُمْ' },
      { letter: 'ف', name: 'الفاء', bucketId: 'ikhfa', explanation: 'الفاء من حروف الإخفاء الحقيقي الخمسة عشر.', example: 'يَنْفَخُ' },
      { letter: 'ت', name: 'التاء', bucketId: 'ikhfa', explanation: 'التاء من حروف الإخفاء الحقيقي (أعلى مراتبه لقرب المخرج).', example: 'مِنْ تَحْتِهَا' },
      { letter: 'ض', name: 'الضاد', bucketId: 'ikhfa', explanation: 'الضاد من حروف الإخفاء الحقيقي وتُفخم غنتها.', example: 'مِنْ ضَرِيعٍ' },
      { letter: 'ظ', name: 'الظاء', bucketId: 'ikhfa', explanation: 'الظاء من حروف الإخفاء الحقيقي وتُفخم غنتها.', example: 'يَنْظُرُونَ' },
    ],
  },
  {
    id: 'lam',
    title: 'لام التعريف (ال)',
    description: 'ميّز بين الحروف القمرية (١٤ حرفًا — ابغ حجك وخف عقيمه) والحروف الشمسية (١٤ حرفًا).',
    sourceRef: 'الباب السادس · غاية المريد',
    buckets: [
      { id: 'qamariyyah', label: 'قمرية — إظهار', hint: 'ابغ حجك وخف عقيمه', variant: 'izhar' },
      { id: 'shamsiyyah', label: 'شمسية — إدغام', hint: 'طب ثم صل رحمًا...', variant: 'idgham' },
    ],
    cards: [
      { letter: 'ء', name: 'الهمزة', bucketId: 'qamariyyah', explanation: 'الهمزة أول حروف (ابغ حجك وخف عقيمه)، فتُظهر اللام عندها.', example: 'الْإِيمَانُ' },
      { letter: 'ب', name: 'الباء', bucketId: 'qamariyyah', explanation: 'الباء من حروف الإظهار القمري (ابغ حجك وخف عقيمه).', example: 'الْبَصِيرُ' },
      { letter: 'غ', name: 'الغين', bucketId: 'qamariyyah', explanation: 'الغين من حروف الإظهار القمري لبعد مخرجها عن اللام.', example: 'الْغَفُورُ' },
      { letter: 'ح', name: 'الحاء', bucketId: 'qamariyyah', explanation: 'الحاء من حروف الإظهار القمري (ابغ حجك وخف عقيمه).', example: 'الْحَاقَّةُ' },
      { letter: 'ج', name: 'الجيم', bucketId: 'qamariyyah', explanation: 'الجيم من حروف الإظهار القمري (ابغ حجك وخف عقيمه).', example: 'الْجَنَّةِ' },
      { letter: 'ك', name: 'الكاف', bucketId: 'qamariyyah', explanation: 'الكاف من حروف الإظهار القمري (ابغ حجك وخف عقيمه).', example: 'الْكِتَابُ' },
      { letter: 'و', name: 'الواو', bucketId: 'qamariyyah', explanation: 'الواو من حروف الإظهار القمري (ابغ حجك وخف عقيمه).', example: 'الْوَدُودُ' },
      { letter: 'خ', name: 'الخاء', bucketId: 'qamariyyah', explanation: 'الخاء من حروف الإظهار القمري (ابغ حجك وخف عقيمه).', example: 'الْخَبِيرُ' },
      { letter: 'ف', name: 'الفاء', bucketId: 'qamariyyah', explanation: 'الفاء من حروف الإظهار القمري (ابغ حجك وخف عقيمه).', example: 'وَالْفَجْرِ' },
      { letter: 'ع', name: 'العين', bucketId: 'qamariyyah', explanation: 'العين من حروف الإظهار القمري (ابغ حجك وخف عقيمه).', example: 'الْعَلِيُّ' },
      { letter: 'ق', name: 'القاف', bucketId: 'qamariyyah', explanation: 'القاف من حروف الإظهار القمري (ابغ حجك وخف عقيمه).', example: 'الْقَمَرُ' },
      { letter: 'ي', name: 'الياء', bucketId: 'qamariyyah', explanation: 'الياء من حروف الإظهار القمري (ابغ حجك وخف عقيمه).', example: 'الْيَوْمَ' },
      { letter: 'م', name: 'الميم', bucketId: 'qamariyyah', explanation: 'الميم من حروف الإظهار القمري (ابغ حجك وخف عقيمه).', example: 'الْمُصَوِّرُ' },
      { letter: 'هـ', name: 'الهاء', bucketId: 'qamariyyah', explanation: 'الهاء آخر حروف (ابغ حجك وخف عقيمه) فتُظهر اللام عندها.', example: 'الْهُدَى' },
      { letter: 'ط', name: 'الطاء', bucketId: 'shamsiyyah', explanation: 'الطاء من الحروف الشمسية (طب ثم صل رحمًا تفز ضف ذا نعم...).', example: 'الطَّيِّبَاتِ' },
      { letter: 'ث', name: 'الثاء', bucketId: 'shamsiyyah', explanation: 'الثاء من الحروف الشمسية، فتُدغم اللام فيها وتُشدد الثاء.', example: 'الثَّمَرَاتِ' },
      { letter: 'ص', name: 'الصاد', bucketId: 'shamsiyyah', explanation: 'الصاد من الحروف الشمسية التي تُدغم فيها لام التعريف.', example: 'الصَّلَوَاتِ' },
      { letter: 'ر', name: 'الراء', bucketId: 'shamsiyyah', explanation: 'الراء من الحروف الشمسية لقرب مخرجها من اللام.', example: 'الرَّحْمَنُ' },
      { letter: 'ت', name: 'التاء', bucketId: 'shamsiyyah', explanation: 'التاء من الحروف الشمسية التي تُدغم فيها اللام.', example: 'التَّائِبُونَ' },
      { letter: 'ض', name: 'الضاد', bucketId: 'shamsiyyah', explanation: 'الضاد من الحروف الشمسية، فتُدغم اللام فيها.', example: 'وَالضُّحَى' },
      { letter: 'ذ', name: 'الذال', bucketId: 'shamsiyyah', explanation: 'الذال من الحروف الشمسية التي تُدغم فيها اللام.', example: 'وَالذَّاكِرِينَ' },
      { letter: 'ن', name: 'النون', bucketId: 'shamsiyyah', explanation: 'النون من الحروف الشمسية لقرب مخرجها من اللام.', example: 'النُّشُورُ' },
      { letter: 'د', name: 'الدال', bucketId: 'shamsiyyah', explanation: 'الدال من الحروف الشمسية (دع سوء ظن زر شريفًا للكرم).', example: 'الدَّهْرِ' },
      { letter: 'س', name: 'السين', bucketId: 'shamsiyyah', explanation: 'السين من الحروف الشمسية، فتُدغم اللام فيها وتُشدد.', example: 'السَّلَامُ' },
      { letter: 'ظ', name: 'الظاء', bucketId: 'shamsiyyah', explanation: 'الظاء من الحروف الشمسية التي تُدغم فيها اللام.', example: 'الظَّانِّينَ' },
      { letter: 'ز', name: 'الزاي', bucketId: 'shamsiyyah', explanation: 'الزاي من الحروف الشمسية التي تُدغم فيها اللام.', example: 'وَالزَّيْتُونِ' },
      { letter: 'ش', name: 'الشين', bucketId: 'shamsiyyah', explanation: 'الشين من الحروف الشمسية التي تُدغم فيها لام التعريف.', example: 'وَالشَّمْسِ' },
      { letter: 'ل', name: 'اللام', bucketId: 'shamsiyyah', explanation: 'اللام تُدغم في اللام للتماثل في مثل (اللَّهُ، الَّيْلِ).', example: 'اللَّهُ' },
    ],
  },
  {
    id: 'tafkheem',
    title: 'التفخيم والترقيق',
    description: 'فرّق بين حروف الاستعلاء المفخمة دائمًا، والحروف المرققة دائمًا، والأحرف الثلاثة الدائرة بينهما (ا، ل، ر).',
    sourceRef: 'الباب العاشر · غاية المريد',
    buckets: [
      { id: 'mufakham', label: 'مفخم دائمًا', hint: 'خص ضغط قظ (٧)', variant: 'iqlab' },
      { id: 'muraqqaq', label: 'مرقق دائمًا', hint: 'حروف الاستفال (عكس الثلاثة)', variant: 'izhar' },
      { id: 'dair', label: 'دائر بينهما', hint: 'الألف، اللام، الراء', variant: 'ikhfa' },
    ],
    cards: [
      { letter: 'خ', name: 'الخاء', bucketId: 'mufakham', explanation: 'الخاء من حروف الاستعلاء (خص ضغط قظ) المفخمة قولًا واحدًا.', example: 'خَلَقَكُمْ' },
      { letter: 'ص', name: 'الصاد', bucketId: 'mufakham', explanation: 'الصاد من حروف الاستعلاء والإطباق، فهي مفخمة دائمًا.', example: 'صِرَاطَ' },
      { letter: 'ض', name: 'الضاد', bucketId: 'mufakham', explanation: 'الضاد من حروف الاستعلاء والإطباق (ثاني أقوى حروف التفخيم).', example: 'ضَرَبَ' },
      { letter: 'غ', name: 'الغين', bucketId: 'mufakham', explanation: 'الغين من حروف الاستعلاء (خص ضغط قظ) المفخمة دائمًا.', example: 'غَفُورٌ' },
      { letter: 'ط', name: 'الطاء', bucketId: 'mufakham', explanation: 'الطاء أقوى حروف الاستعلاء والتفخيم على الإطلاق.', example: 'طَبَعَ' },
      { letter: 'ق', name: 'القاف', bucketId: 'mufakham', explanation: 'القاف من حروف الاستعلاء (خص ضغط قظ) المفخمة دائمًا.', example: 'قَالَ' },
      { letter: 'ظ', name: 'الظاء', bucketId: 'mufakham', explanation: 'الظاء من حروف الاستعلاء والإطباق المفخمة دائمًا.', example: 'ظَلَمُوا' },
      { letter: 'ا', name: 'الألف المدية', bucketId: 'dair', explanation: 'الألف المدية تدور بين التفخيم والترقيق تبعًا لما قبلها (تُفخم بعد المفخم وتُرقق بعد المرقق).', example: 'قَالَ / الْكِتَابُ' },
      { letter: 'ل', name: 'اللام', bucketId: 'dair', explanation: 'اللام الأصل فيها الترقيق، وتُغلّظ في لفظ الجلالة (الله) بعد الفتح أو الضم.', example: 'قَالَ اللَّهُ / بِسْمِ اللَّهِ' },
      { letter: 'ر', name: 'الراء', bucketId: 'dair', explanation: 'الراء تدور بين التفخيم والترقيق بحسب حركتها وما قبلها أو بعدها.', example: 'رَبَّنَا / رِزْقًا' },
      { letter: 'ء', name: 'الهمزة', bucketId: 'muraqqaq', explanation: 'الهمزة حرف استفال مرقق دائمًا (بخلاف الألف المدية التابعة لما قبلها).', example: 'أَنْعَمْتَ' },
      { letter: 'ب', name: 'الباء', bucketId: 'muraqqaq', explanation: 'الباء من حروف الاستفال المرققة دائمًا.', example: 'بِسْمِ' },
      { letter: 'ت', name: 'التاء', bucketId: 'muraqqaq', explanation: 'التاء من حروف الاستفال المرققة دائمًا، ويُحذر من تفخيمها عند مجاورة المفخم.', example: 'تَابَ' },
      { letter: 'ث', name: 'الثاء', bucketId: 'muraqqaq', explanation: 'الثاء من حروف الاستفال المرققة دائمًا.', example: 'ثُمَّ' },
      { letter: 'ج', name: 'الجيم', bucketId: 'muraqqaq', explanation: 'الجيم من حروف الاستفال المرققة دائمًا.', example: 'جَاءَ' },
      { letter: 'ح', name: 'الحاء', bucketId: 'muraqqaq', explanation: 'الحاء من حروف الاستفال المرققة دائمًا، ولا تتأثر بما بعدها.', example: 'حَصْحَصَ' },
      { letter: 'د', name: 'الدال', bucketId: 'muraqqaq', explanation: 'الدال من حروف الاستفال المرققة دائمًا.', example: 'دَخَلُوا' },
      { letter: 'ذ', name: 'الذال', bucketId: 'muraqqaq', explanation: 'الذال من حروف الاستفال المرققة دائمًا.', example: 'ذَلِكَ' },
      { letter: 'ز', name: 'الزاي', bucketId: 'muraqqaq', explanation: 'الزاي من حروف الاستفال المرققة دائمًا.', example: 'زُيِّنَ' },
      { letter: 'س', name: 'السين', bucketId: 'muraqqaq', explanation: 'السين من حروف الاستفال المرققة دائمًا، ويُنتبه لترقيقها قبل الطاء أو الصاد.', example: 'مُسْتَقِيمٍ' },
      { letter: 'ش', name: 'الشين', bucketId: 'muraqqaq', explanation: 'الشين من حروف الاستفال المرققة دائمًا.', example: 'شَرَّ' },
      { letter: 'ع', name: 'العين', bucketId: 'muraqqaq', explanation: 'العين من حروف الاستفال المرققة دائمًا.', example: 'عَلَى' },
      { letter: 'ف', name: 'الفاء', bucketId: 'muraqqaq', explanation: 'الفاء من حروف الاستفال المرققة دائمًا.', example: 'فَصَلِّ' },
      { letter: 'ك', name: 'الكاف', bucketId: 'muraqqaq', explanation: 'الكاف من حروف الاستفال المرققة دائمًا.', example: 'كَانَ' },
      { letter: 'م', name: 'الميم', bucketId: 'muraqqaq', explanation: 'الميم من حروف الاستفال المرققة دائمًا، لا سيما قبل المفخم مثل (مَخْمَصَةٍ).', example: 'مَخْمَصَةٍ' },
      { letter: 'ن', name: 'النون', bucketId: 'muraqqaq', explanation: 'النون من حروف الاستفال المرققة دائمًا.', example: 'نُورٌ' },
      { letter: 'هـ', name: 'الهاء', bucketId: 'muraqqaq', explanation: 'الهاء من حروف الاستفال المرققة دائمًا.', example: 'هُدًى' },
      { letter: 'و', name: 'الواو', bucketId: 'muraqqaq', explanation: 'الواو من حروف الاستفال المرققة دائمًا، ويُحذر من تفخيمها نحو (وَاللَّهُ).', example: 'وَاللَّهُ' },
      { letter: 'ي', name: 'الياء', bucketId: 'muraqqaq', explanation: 'الياء من حروف الاستفال المرققة دائمًا.', example: 'يَوْمَئِذٍ' },
    ],
  },
  {
    id: 'sifat',
    title: 'الصفات المشهورة',
    description: 'ميّز بين حروف القلقلة (قطب جد)، وحروف الهمس (فحثه شخص سكت)، وبقية الحروف المجهورة غير المقلقلة.',
    sourceRef: 'الباب التاسع · غاية المريد',
    buckets: [
      { id: 'qalqalah', label: 'قلقلة: قطب جد', hint: '٥ أحرف', variant: 'qalqalah' },
      { id: 'hams', label: 'همس: فحثه شخص سكت', hint: '١٠ أحرف', variant: 'madd' },
      { id: 'other', label: 'غير ذلك', hint: 'مجهورة بلا قلقلة (١٣)', variant: 'izhar' },
    ],
    cards: [
      { letter: 'ق', name: 'القاف', bucketId: 'qalqalah', explanation: 'القاف من حروف القلقلة الخمسة (قطب جد)، وهي مجهورة شديدة.', example: 'خَلَقْنَا' },
      { letter: 'ط', name: 'الطاء', bucketId: 'qalqalah', explanation: 'الطاء من حروف القلقلة (قطب جد)، وتجمع القوة كلها.', example: 'مُحِيطٌ' },
      { letter: 'ب', name: 'الباء', bucketId: 'qalqalah', explanation: 'الباء من حروف القلقلة (قطب جد)، تُقلقل عند سكونها.', example: 'كَسَبَ / وَتَبَّ' },
      { letter: 'ج', name: 'الجيم', bucketId: 'qalqalah', explanation: 'الجيم من حروف القلقلة (قطب جد)، وتُقلقل إذا سكنت.', example: 'الْبُرُوجِ' },
      { letter: 'د', name: 'الدال', bucketId: 'qalqalah', explanation: 'الدال من حروف القلقلة (قطب جد)، وتُقلقل عند السكون.', example: 'أَحَدٌ' },
      { letter: 'ف', name: 'الفاء', bucketId: 'hams', explanation: 'الفاء أول حروف الهمس العشرة (فحثه شخص سكت) ويجري فيها النفس.', example: 'أَفْوَاجًا' },
      { letter: 'ح', name: 'الحاء', bucketId: 'hams', explanation: 'الحاء من حروف الهمس (فحثه شخص سكت).', example: 'أَحْسَنُ' },
      { letter: 'ث', name: 'الثاء', bucketId: 'hams', explanation: 'الثاء من حروف الهمس (فحثه شخص سكت) والرخاوة.', example: 'يَلْهَثْ' },
      { letter: 'هـ', name: 'الهاء', bucketId: 'hams', explanation: 'الهاء من حروف الهمس (فحثه شخص سكت).', example: 'اهْدِنَا' },
      { letter: 'ش', name: 'الشين', bucketId: 'hams', explanation: 'الشين من حروف الهمس (فحثه شخص سكت) مع صفة التفشي.', example: 'يَشْعُرُونَ' },
      { letter: 'خ', name: 'الخاء', bucketId: 'hams', explanation: 'الخاء من حروف الهمس (فحثه شخص سكت).', example: 'يَخْرُجُ' },
      { letter: 'ص', name: 'الصاد', bucketId: 'hams', explanation: 'الصاد من حروف الهمس (فحثه شخص سكت) مع الصفير والإطباق.', example: 'اصْبِرْ' },
      { letter: 'س', name: 'السين', bucketId: 'hams', explanation: 'السين من حروف الهمس (فحثه شخص سكت) مع الصفير.', example: 'مُسْتَقِيمٍ' },
      { letter: 'ك', name: 'الكاف', bucketId: 'hams', explanation: 'الكاف من حروف الهمس (فحثه شخص سكت) والشدة؛ فيُبدأ بالشدة ثم الهمس.', example: 'يَكْتُبُونَ' },
      { letter: 'ت', name: 'التاء', bucketId: 'hams', explanation: 'التاء من حروف الهمس (فحثه شخص سكت) والشدة.', example: 'أَنْعَمْتَ' },
      { letter: 'ء', name: 'الهمزة', bucketId: 'other', explanation: 'الهمزة حرف مجهور شديد، وليس من حروف الهمس ولا القلقلة.', example: 'يَأْمُرُ' },
      { letter: 'ذ', name: 'الذال', bucketId: 'other', explanation: 'الذال حرف مجهور رخو، وليس من حروف الهمس ولا القلقلة.', example: 'إِذْ' },
      { letter: 'ر', name: 'الراء', bucketId: 'other', explanation: 'الراء حرف مجهور متوسط، وليس من حروف الهمس ولا القلقلة.', example: 'رَبِّ' },
      { letter: 'ز', name: 'الزاي', bucketId: 'other', explanation: 'الزاي حرف مجهور رخو له صفة الصفير، وليس فيه همس ولا قلقلة.', example: 'رِزْقًا' },
      { letter: 'ض', name: 'الضاد', bucketId: 'other', explanation: 'الضاد حرف مجهور مستطيل رخو، لا همس فيه ولا قلقلة.', example: 'الضَّالِّينَ' },
      { letter: 'ظ', name: 'الظاء', bucketId: 'other', explanation: 'الظاء حرف مجهور مطبق رخو، لا همس فيه ولا قلقلة.', example: 'يَظْلِمُونَ' },
      { letter: 'ع', name: 'العين', bucketId: 'other', explanation: 'العين حرف مجهور متوسط، لا همس فيه ولا قلقلة.', example: 'نَعْبُدُ' },
      { letter: 'غ', name: 'الغين', bucketId: 'other', explanation: 'الغين حرف مجهور رخو مستعلٍ، لا همس فيه ولا قلقلة.', example: 'الْمَغْضُوبِ' },
      { letter: 'ل', name: 'اللام', bucketId: 'other', explanation: 'اللام حرف مجهور متوسط، لا همس فيه ولا قلقلة.', example: 'الْحَمْدُ' },
      { letter: 'م', name: 'الميم', bucketId: 'other', explanation: 'الميم حرف مجهور متوسط أغن، لا همس فيه ولا قلقلة.', example: 'مَالِكِ' },
      { letter: 'ن', name: 'النون', bucketId: 'other', explanation: 'النون حرف مجهور متوسط أغن، لا همس فيه ولا قلقلة.', example: 'نَسْتَعِينُ' },
      { letter: 'و', name: 'الواو', bucketId: 'other', explanation: 'الواو حرف مجهور رخو، لا همس فيه ولا قلقلة.', example: 'خَوْفٍ' },
      { letter: 'ي', name: 'الياء', bucketId: 'other', explanation: 'الياء حرف مجهور رخو، لا همس فيه ولا قلقلة.', example: 'بَيْتِ' },
    ],
  },
];

export function sampleBalancedLetterCards(
  mode: LetterSorterMode,
  count = 12
): LetterSorterCard[] {
  const targetCount = Math.min(Math.max(1, count), mode.cards.length);
  const chosen: LetterSorterCard[] = [];
  const usedLetters = new Set<string>();

  for (const bucket of shuffleArray(mode.buckets)) {
    if (chosen.length >= targetCount) break;
    const candidates = shuffleArray(
      mode.cards.filter((c) => c.bucketId === bucket.id)
    );
    if (candidates[0]) {
      chosen.push(candidates[0]);
      usedLetters.add(candidates[0].letter);
    }
  }

  const remaining = shuffleArray(
    mode.cards.filter((c) => !usedLetters.has(c.letter))
  );
  for (const card of remaining) {
    if (chosen.length >= targetCount) break;
    chosen.push(card);
  }

  return shuffleArray(chosen);
}

// =============================================================================
// Game 3: Madd Harakat Challenge (كم حركة؟) — 18 verified items (طريق الشاطبية)
// =============================================================================
const STANDARD_MADD_OPTIONS: [string, string, string, string] = [
  '٢ حركتان',
  '٤ أو ٥ حركات',
  '٦ حركات',
  '٢ أو ٤ أو ٦ حركات',
];

export const MADD_HARAKAT_QUESTIONS: MaddHarakatQuestion[] = [
  {
    id: 'mh-1',
    word: 'جَاءَ',
    context: 'وصلًا',
    surahRef: 'النصر ١',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٤ أو ٥ حركات',
    maddType: 'المد الواجب المتصل',
    ruling: 'واجب',
    reason: 'وقوع الهمز بعد حرف المد في كلمة واحدة',
    explanation: 'يمد المتصل ٤ أو ٥ حركات وصلًا من طريق الشاطبية (والمقدم ٤ حركات)، ويزاد ٦ وقفًا إذا تطرفت الهمزة.',
    sourceRef: 'الباب السابع · المد المتصل',
  },
  {
    id: 'mh-2',
    word: 'الْحَاقَّةُ',
    context: 'وصلًا ووقفًا',
    surahRef: 'الحاقة ١',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٦ حركات',
    maddType: 'المد اللازم الكلمي المثقل',
    ruling: 'لازم',
    reason: 'سكون أصلي مشدد بعد حرف المد في كلمة',
    explanation: 'المد اللازم الكلمي المثقل يُمد ٦ حركات لزومًا وصلًا ووقفًا باتفاق جميع القراء.',
    sourceRef: 'الباب السابع · المد اللازم',
  },
  {
    id: 'mh-3',
    word: 'بِمَا أُنْزِلَ',
    context: 'وصلًا',
    surahRef: 'البقرة ٤',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٤ أو ٥ حركات',
    maddType: 'المد الجائز المنفصل',
    ruling: 'جائز',
    reason: 'وقوع حرف المد آخر كلمة والهمز أول التالية',
    explanation: 'في طريق الشاطبية لحفص يمد المنفصل ٤ أو ٥ حركات وصلًا، ولا يجوز قصره إلا من طريق الطيبة بشروطه.',
    sourceRef: 'الباب السابع · المد المنفصل',
  },
  {
    id: 'mh-4',
    word: 'ءَامَنُوا',
    context: 'وصلًا ووقفًا',
    surahRef: 'التوبة ١٢٤',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٢ حركتان',
    maddType: 'مد البدل',
    ruling: 'جائز',
    reason: 'تقدم الهمز على حرف المد في كلمة واحدة',
    explanation: 'مقدار مد البدل لحفص حركتان فقط كالمد الطبيعي، وجاز لغيره (كورش) توسطه وإشباعه.',
    sourceRef: 'الباب السابع · مد البدل',
  },
  {
    id: 'mh-5',
    word: 'قَالُوا',
    context: 'وصلًا ووقفًا (دون همز بعدها)',
    surahRef: 'البقرة ١١',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٢ حركتان',
    maddType: 'المد الأصلي (الطبيعي)',
    ruling: 'أصلي طبيعي',
    reason: 'عدم وجود سبب من همز أو سكون بعد حرف المد',
    explanation: 'المد الأصلي الثابت وصلًا ووقفًا يمد مقدار حركتين لا تزيد ولا تنقص (في الألف والواو إذا لم تلتقيا بساكن أو همز).',
    sourceRef: 'الباب السابع · المد الأصلي',
  },
  {
    id: 'mh-6',
    word: 'الْعَالَمِينَ',
    context: 'وقفًا',
    surahRef: 'الفاتحة ٢',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٢ أو ٤ أو ٦ حركات',
    maddType: 'المد العارض للسكون',
    ruling: 'جائز',
    reason: 'وقوع سكون عارض لأجل الوقف بعد الياء المدية',
    explanation: 'يجوز في المد العارض للسكون عند الوقف القصر (٢) والتوسط (٤) والإشباع (٦)، وأما وصلًا فطبيعي حركتان.',
    sourceRef: 'الباب السابع · العارض للسكون',
  },
  {
    id: 'mh-7',
    word: 'عَيْن (كهيعص)',
    context: 'أول مريم · في فواتح السور',
    surahRef: 'مريم ١',
    options: ['٢ حركتان', '٤ أو ٦ حركات', '٦ حركات فقط', '٢ أو ٤ أو ٦ حركات'],
    correctOption: '٤ أو ٦ حركات',
    maddType: 'مد لين لازم حرفي (مخصوص)',
    ruling: 'لازم حرفي بخصوصية العين',
    reason: 'انفتاح ما قبل الياء الساكنة في هجاء (عَيْن)',
    explanation: 'حرف (ع) في فاتحة مريم والشورى فيه وجهان لحفص: الإشباع ٦ حركات (وهو المقدم) والتوسط ٤ حركات، ولا قصر فيه.',
    sourceRef: 'الباب السابع والسادس عشر · فواتح السور',
  },
  {
    id: 'mh-8',
    word: 'ءَالْآنَ',
    context: 'على وجه الإبدال المقدم',
    surahRef: 'يونس ٥١ و٩١',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٦ حركات',
    maddType: 'المد اللازم الكلمي المخفف (مد فرق)',
    ruling: 'لازم',
    reason: 'وقوع لام ساكنة سكونًا أصليًا غير مشدد بعد الألف المبدلة',
    explanation: 'كلمة (ءالآن) هي المثال الوحيد في القرآن للمد اللازم الكلمي المخفف وتمد ٦ حركات على وجه الإبدال المقدم (ولها وجه التسهيل بلا مد).',
    sourceRef: 'الباب السابع والسادس عشر · اللازم المخفف',
  },
  {
    id: 'mh-9',
    word: 'خَوْفٍ',
    context: 'وقفًا',
    surahRef: 'قريش ٤',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٢ أو ٤ أو ٦ حركات',
    maddType: 'مد اللين العارض للسكون',
    ruling: 'جائز',
    reason: 'وقوع سكون عارض وقفًا بعد الواو الساكنة المفتوح ما قبلها',
    explanation: 'مد اللين العارض للسكون يأخذ أحكام العارض للسكون عند الوقف (٢ أو ٤ أو ٦ حركات)، ولا مد فيه وصلًا.',
    sourceRef: 'الباب السابع · مد اللين',
  },
  {
    id: 'mh-10',
    word: 'إِنَّهُ هُوَ',
    context: 'وصلًا',
    surahRef: 'التوبة ١٠٤',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٢ حركتان',
    maddType: 'مد الصلة الصغرى',
    ruling: 'ملحق بالمد الطبيعي',
    reason: 'وقوع هاء الكناية بين متحركين وليس بعدها همز',
    explanation: 'مد الصلة الصغرى من أنواع المد الأصلي الثابت وصلًا دون وقف، ومقداره حركتان وصلًا.',
    sourceRef: 'الباب السابع والثالث عشر · الصلة الصغرى',
  },
  {
    id: 'mh-11',
    word: 'بِهِ إِلَّا',
    context: 'وصلًا',
    surahRef: 'البقرة ٢٦',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٤ أو ٥ حركات',
    maddType: 'مد الصلة الكبرى',
    ruling: 'جائز (ملحق بالمنفصل)',
    reason: 'وقوع هاء الكناية بين متحركين وبعدها همزة قطع',
    explanation: 'يلحق مد الصلة الكبرى بالمد الجائز المنفصل فيمد ٤ أو ٥ حركات وصلًا من طريق الشاطبية.',
    sourceRef: 'الباب السابع والثالث عشر · الصلة الكبرى',
  },
  {
    id: 'mh-12',
    word: 'عَلِيمًا حَكِيمًا',
    context: 'عند الوقف على حَكِيمًا',
    surahRef: 'النساء ١١',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٢ حركتان',
    maddType: 'مد العوض',
    ruling: 'ملحق بالمد الطبيعي',
    reason: 'الوقف على التنوين المنصوب (على غير هاء التأنيث) بألف',
    explanation: 'مد العوض يثبت وقفًا دون وصل بمقدار حركتين، وهو من ملحقات المد الأصلي.',
    sourceRef: 'الباب السابع · مد العوض',
  },
  {
    id: 'mh-13',
    word: 'قٓ',
    context: 'وصلًا ووقفًا',
    surahRef: 'ق ١',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٦ حركات',
    maddType: 'المد اللازم الحرفي المخفف',
    ruling: 'لازم',
    reason: 'حرف هجاؤه ثلاثي أوسطه حرف مد وبعده ساكن أصلي غير مدغم',
    explanation: 'القاف من حروف (كم عسل نقص)، فيمد حرفها ٦ حركات لزومًا ومثله (نٓ، صٓ).',
    sourceRef: 'الباب السابع · اللازم الحرفي',
  },
  {
    id: 'mh-14',
    word: 'الٓمٓ (حرف اللام)',
    context: 'وصلًا ووقفًا',
    surahRef: 'البقرة ١',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٦ حركات',
    maddType: 'المد اللازم الحرفي المثقل',
    ruling: 'لازم',
    reason: 'إدغام ميم هجاء (لام) في ميم (ميم) بعد الألف المدية',
    explanation: 'اللام في (الم) تمد ٦ حركات مدًا لازمًا حرفيًا مثقلًا لإدغام ميمها في الميم بعدها.',
    sourceRef: 'الباب السابع · اللازم الحرفي المثقل',
  },
  {
    id: 'mh-15',
    word: 'طٰهٰ',
    context: 'وصلًا ووقفًا',
    surahRef: 'طه ١',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٢ حركتان',
    maddType: 'المد الطبيعي الحرفي',
    ruling: 'أصلي طبيعي',
    reason: 'الطاء والهاء من حروف (حي طهر) الثنائية الهجاء',
    explanation: 'حروف (حي طهر) في فواتح السور هجاؤها على حرفين ثانيهما ألف مدية، فتُمد حركتين فقط.',
    sourceRef: 'الباب السابع · فواتح السور',
  },
  {
    id: 'mh-16',
    word: 'السُّوءَ',
    context: 'وصلًا',
    surahRef: 'الروم ١٠',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٤ أو ٥ حركات',
    maddType: 'المد الواجب المتصل',
    ruling: 'واجب',
    reason: 'وقوع الهمز بعد الواو المدية في كلمة واحدة',
    explanation: 'الواو الساكنة المضموم ما قبلها حرف مد، ووقع بعدها همز في الكلمة نفسها فيمد ٤ أو ٥ حركات وصلًا.',
    sourceRef: 'الباب السابع · المد المتصل',
  },
  {
    id: 'mh-17',
    word: 'وَلَا الضَّالِّينَ',
    context: 'وصلًا ووقفًا (حرف الألف)',
    surahRef: 'الفاتحة ٧',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٦ حركات',
    maddType: 'المد اللازم الكلمي المثقل',
    ruling: 'لازم',
    reason: 'وقوع لام مشددة سكونًا أصليًا بعد الألف المدية',
    explanation: 'الألف في (الضالين) تمد ٦ حركات لزومًا لوقوع الشدة بعدها في كلمة واحدة.',
    sourceRef: 'الباب السابع · المد اللازم',
  },
  {
    id: 'mh-18',
    word: 'الرَّحِيمِ',
    context: 'وقفًا',
    surahRef: 'الفاتحة ٣',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٢ أو ٤ أو ٦ حركات',
    maddType: 'المد العارض للسكون',
    ruling: 'جائز',
    reason: 'تسكين الميم المتطرفة سكونًا عارضًا للوقف بعد الياء المدية',
    explanation: 'يجوز في العارض للسكون ٢ أو ٤ أو ٦ حركات وقفًا، ويُستحب التناسب مع السرعة (٢ للحدر، ٤ للتدوير، ٦ للترتيل).',
    sourceRef: 'الباب السابع · العارض للسكون',
  },
  {
    id: 'mh-19',
    word: 'الْبَيْتِ',
    context: 'وقفًا',
    surahRef: 'قريش ٣',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٢ أو ٤ أو ٦ حركات',
    maddType: 'مد اللين العارض للسكون',
    ruling: 'جائز',
    reason: 'سكون عارض لأجل الوقف بعد الياء الساكنة المفتوح ما قبلها',
    explanation: 'الياء الساكنة المفتوح ما قبلها حرف لين، وعند الوقف على (الْبَيْتِ) يمد ٢ أو ٤ أو ٦ حركات كالعارض للسكون، ولا مد فيه وصلًا.',
    sourceRef: 'الباب السابع · مد اللين',
  },
  {
    id: 'mh-20',
    word: 'صٓ',
    context: 'وصلًا ووقفًا',
    surahRef: 'ص ١',
    options: STANDARD_MADD_OPTIONS,
    correctOption: '٦ حركات',
    maddType: 'المد اللازم الحرفي المخفف',
    ruling: 'لازم',
    reason: 'حرف هجاؤه ثلاثي (صاد) أوسطه ألف مدية وبعدها دال ساكنة سكونًا أصليًا',
    explanation: 'الصاد من حروف (كم عسل نقص)، فيمد ٦ حركات لزومًا مع قلقلة الدال وقفًا، وهو لازم حرفي مخفف.',
    sourceRef: 'الباب السابع · اللازم الحرفي المخفف',
  },
];

// =============================================================================
// Game 4: Hafs Exceptions & Traps (تحدي استثناءات حفص) — 22 verified items
// =============================================================================
export const HAFS_TRAPS_QUESTIONS: HafsTrapQuestion[] = [
  {
    id: 'ht-1',
    format: 'boolean',
    category: 'الإظهار المطلق',
    statement: 'تُدغم النون الساكنة في الياء إدغامًا بغنة في كلمة «الدُّنْيَا» و«بُنْيَانٌ».',
    highlightWord: 'الدُّنْيَا · بُنْيَانٌ',
    surahRef: 'البقرة ٨٥ · الصف ٤',
    options: ['صح', 'خطأ'],
    correctOption: 'خطأ',
    explanation: 'خطأ؛ بل يجب الإظهار المطلق في الكلمات الأربع (الدنيا، بنيان، صنوان، قنوان) لاجتماع النون الساكنة مع الواو أو الياء في كلمة واحدة.',
    sourceRef: 'الباب الثالث · الإظهار المطلق',
  },
  {
    id: 'ht-2',
    format: 'mcq',
    category: 'الإظهار المطلق',
    statement: 'ما الكلمة التي تنتمي إلى كلمات الإظهار المطلق الأربع في القرآن الكريم؟',
    highlightWord: 'الإظهار المطلق',
    options: ['قِنْوَانٌ', 'مَنْ يَعْمَلْ', 'مِنْ وَالٍ', 'خَيْرًا يَرَهُ'],
    correctOption: 'قِنْوَانٌ',
    explanation: 'كلمات الإظهار المطلق أربع لا خامس لها في القرآن: (الدُّنْيَا، بُنْيَانٌ، صِنْوَانٌ، قِنْوَانٌ)، وسبب إظهارها تجنب التباس المعنى بالمضاعف.',
    sourceRef: 'الباب الثالث · الإظهار المطلق',
  },
  {
    id: 'ht-3',
    format: 'boolean',
    category: 'السكتات الواجبة',
    statement: 'في قوله تعالى «مَنْ ۜ رَاقٍ» يسكت حفص سكتة لطيفة (حركتين بلا تنفس) فيمتنع الإدغام.',
    highlightWord: 'مَنْ ۜ رَاقٍ',
    surahRef: 'القيامة ٢٧',
    options: ['صح', 'خطأ'],
    correctOption: 'صح',
    explanation: 'صح؛ السكتة الواجبة على نون (مَنْ) تمنع إدغام النون في الراء، وهي إحدى السكتات الأربع الواجبة لحفص من طريق الشاطبية.',
    sourceRef: 'الباب الرابع عشر · السكت الواجب',
  },
  {
    id: 'ht-4',
    format: 'boolean',
    category: 'السكتات الواجبة',
    statement: 'يُقرأ قوله تعالى «بَلْ ۜ رَانَ» بالإدغام الكامل للام في الراء عند حفص من طريق الشاطبية.',
    highlightWord: 'بَلْ ۜ رَانَ',
    surahRef: 'المطففين ١٤',
    options: ['صح', 'خطأ'],
    correctOption: 'خطأ',
    explanation: 'خطأ؛ يجب السكت على لام (بَلْ) لحفص من الشاطبية، فيمتنع إدغامها في الراء، وتُظهر اللام ثم تُنطق الراء.',
    sourceRef: 'الباب الرابع عشر · السكت الواجب',
  },
  {
    id: 'ht-5',
    format: 'mcq',
    category: 'السكتات الواجبة',
    statement: 'أيّ من المواضع الآتية يُعدّ سكتًا «جائزًا» لا «واجبًا» عند حفص من طريق الشاطبية؟',
    highlightWord: 'مَالِيَهْ ۜ هَلَكَ',
    surahRef: 'الحاقة ٢٨-٢٩',
    options: [
      'مَالِيَهْ ۜ هَلَكَ (الحاقة)',
      'عِوَجَا ۜ قَيِّمًا (الكهف)',
      'مِنْ مَرْقَدِنَا ۜ هَٰذَا (يس)',
      'مَنْ ۜ رَاقٍ (القيامة)',
    ],
    correctOption: 'مَالِيَهْ ۜ هَلَكَ (الحاقة)',
    explanation: 'السكتات الواجبة أربع (عوجا، مرقدنا، من راق، بل ران)، أما في (ماليه هلك) فالسكت جائز (وهو المقدم) ويجوز الإدغام.',
    sourceRef: 'الباب الرابع عشر · السكت الواجب والجائز',
  },
  {
    id: 'ht-6',
    format: 'boolean',
    category: 'السكتات الواجبة',
    statement: 'تُقرأ «عِوَجَا ۜ قَيِّمًا» عند وصل الآيتين بإخفاء التنوين في القاف مع الغنة.',
    highlightWord: 'عِوَجَا ۜ قَيِّمًا',
    surahRef: 'الكهف ١-٢',
    options: ['صح', 'خطأ'],
    correctOption: 'خطأ',
    explanation: 'خطأ؛ يُبدل تنوين النصب ألفًا (عِوَجَا) ثم يُسكت عليه سكتة لطيفة دون تنفس، ثم يُبتدأ بلفظ (قَيِّمًا).',
    sourceRef: 'الباب الرابع عشر · السكت الواجب',
  },
  {
    id: 'ht-7',
    format: 'mcq',
    category: 'هاء الكناية',
    statement: 'كيف يقرأ حفص هاء الكناية في قوله تعالى «أَرْجِهْ وَأَخَاهُ» و«فَأَلْقِهْ إِلَيْهِمْ» وصلًا؟',
    highlightWord: 'أَرْجِهْ · فَأَلْقِهْ',
    surahRef: 'الأعراف ١١١ · النمل ٢٨',
    options: [
      'بإسكان الهاء من غير صلة',
      'بكسر الهاء مع صلة صغرى',
      'بضم الهاء مع صلة صغرى',
      'بكسر الهاء مع صلة كبرى',
    ],
    correctOption: 'بإسكان الهاء من غير صلة',
    explanation: 'رغم وقوع الهاء بين متحركين، استثنى حفص (أَرْجِهْ) و(فَأَلْقِهْ) فقرأهما بإسكان الهاء بلا صلة.',
    sourceRef: 'الباب الثالث عشر · مستثنيات هاء الكناية',
  },
  {
    id: 'ht-8',
    format: 'boolean',
    category: 'هاء الكناية',
    statement: 'تُمد هاء الكناية في «يَرْضَهُ لَكُمْ» بالصلة الصغرى حركتين لأنها وقعت بين متحركين.',
    highlightWord: 'يَرْضَهُ لَكُمْ',
    surahRef: 'الزمر ٧',
    options: ['صح', 'خطأ'],
    correctOption: 'خطأ',
    explanation: 'خطأ؛ استثنى حفص (يَرْضَهُ لَكُمْ) فقرأها بضم الهاء دون إشباع (بلا صلة) مع أن الهاء بين متحركين.',
    sourceRef: 'الباب الثالث عشر · مستثنيات هاء الكناية',
  },
  {
    id: 'ht-9',
    format: 'boolean',
    category: 'هاء الكناية',
    statement: 'استثنى حفص قوله تعالى «وَيَخْلُدْ فِيهِ مُهَانًا» فقرأها بالصلة الصغرى رغم أن قبل الهاء ياءً ساكنة.',
    highlightWord: 'فِيهِ مُهَانًا',
    surahRef: 'الفرقان ٦٩',
    options: ['صح', 'خطأ'],
    correctOption: 'صح',
    explanation: 'صح؛ القاعدة أن الهاء بعد الساكن لا تُوصل (مثل: فيه هدى)، لكن حفصًا استثنى (فِيهِ مُهَانًا) فوصلها بياء مدية حركتين.',
    sourceRef: 'الباب الثالث عشر · هاء الكناية',
  },
  {
    id: 'ht-10',
    format: 'mcq',
    category: 'هاء الكناية',
    statement: 'قرأ حفص الهاء بالضم على الأصل (رغم وقوع ياء ساكنة قبلها) في موضعين هما:',
    highlightWord: 'هاء الكناية المضمومة بعد ياء',
    options: [
      '«وَمَا أَنْسَانِيهُ» و«عَلَيْهُ اللَّهَ»',
      '«فِيهِ هُدًى» و«بِيَدِهِ الْمُلْكُ»',
      '«إِنَّهُ هُوَ» و«بِهِ بَصِيرًا»',
      '«أَرْجِهْ» و«فَأَلْقِهْ»',
    ],
    correctOption: '«وَمَا أَنْسَانِيهُ» و«عَلَيْهُ اللَّهَ»',
    explanation: 'الأصل في هاء الضمير أن تُكسر بعد الكسر أو الياء الساكنة، إلا أن حفصًا ضمها في (وَمَا أَنْسَانِيهُ) بالكهف و(عَلَيْهُ اللَّهَ) بالفتح.',
    sourceRef: 'الباب الثالث عشر · هاء الكناية',
  },
  {
    id: 'ht-11',
    format: 'boolean',
    category: 'الكلمات المخصوصة',
    statement: 'عند وصل «يسٓ وَالْقُرْآنِ» و«نٓ وَالْقَلَمِ» تُدغم النون الساكنة في الواو بغنة عند حفص.',
    highlightWord: 'يسٓ وَالْقُرْآنِ · نٓ وَالْقَلَمِ',
    surahRef: 'يس ١ · القلم ١',
    options: ['صح', 'خطأ'],
    correctOption: 'خطأ',
    explanation: 'خطأ؛ يُظهر حفص النون الساكنة في هجاء (سين) و(نون) عند الواو وصلًا (يسٓ وَالْقُرْآنِ، نٓ وَالْقَلَمِ) استثناءً من قاعدة الإدغام.',
    sourceRef: 'الباب السادس عشر · ما يراعى لحفص',
  },
  {
    id: 'ht-12',
    format: 'mcq',
    category: 'الكلمات المخصوصة',
    statement: 'ما حكم نون (سين) في فاتحة الشعراء والقصص «طسٓمٓ» مقارنةً بـ«يسٓ وَالْقُرْآنِ» عند حفص؟',
    highlightWord: 'طسٓمٓ',
    surahRef: 'الشعراء ١ · القصص ١',
    options: [
      'إدغام نون السين في الميم بغنة (لازم حرفي مثقل)',
      'إظهار نون السين عند الميم كـ«يس والقرآن»',
      'إقلاب النون عند الميم',
      'سكتة لطيفة بين السين والميم',
    ],
    correctOption: 'إدغام نون السين في الميم بغنة (لازم حرفي مثقل)',
    explanation: 'بخلاف (يسٓ وَالْقُرْآنِ) و(نٓ وَالْقَلَمِ) اللتين يُظهر فيهما حفص النون عند الواو، فإن نون (سين) في (طسٓمٓ) تُدغم في الميم بغنة.',
    sourceRef: 'الباب السابع والسادس عشر',
  },
  {
    id: 'ht-13',
    format: 'mcq',
    category: 'الكلمات المخصوصة',
    statement: 'ما الظاهرة الصوتية المنفردة التي يقرأ بها حفص كلمة «مَجْرٜىٰهَا» في سورة هود؟',
    highlightWord: 'مَجْرٜىٰهَا',
    surahRef: 'هود ٤١',
    options: [
      'الإمالة الكبرى للألف والفتحة قبلها',
      'التسهيل بين الهمزة والألف',
      'الإشمام مع الغنة',
      'الاختلاس في الراء',
    ],
    correctOption: 'الإمالة الكبرى للألف والفتحة قبلها',
    explanation: 'لم يُمِل حفص من طريق الشاطبية إمالةً كبرى إلا كلمة (مَجْرٜىٰهَا) في هود، وفيها تقريب الفتحة نحو الكسرة والألف نحو الياء وترقق راؤها.',
    sourceRef: 'الباب السادس عشر · ما يراعى لحفص',
  },
  {
    id: 'ht-14',
    format: 'boolean',
    category: 'الكلمات المخصوصة',
    statement: 'تُقرأ الهمزة الثانية من «ءَا۬عْجَمِيٌّ» في سورة فصلت بالتسهيل بين الهمزة والألف وجوبًا لحفص.',
    highlightWord: 'ءَا۬عْجَمِيٌّ',
    surahRef: 'فصلت ٤٤',
    options: ['صح', 'خطأ'],
    correctOption: 'صح',
    explanation: 'صح؛ لا يوجد لحفص تسهيل واجب بلا بدل في همزة القطع إلا في الهمزة الثانية من (ءَا۬عْجَمِيٌّ) بفصلت.',
    sourceRef: 'الباب السادس عشر · همزة القطع وما يراعى لحفص',
  },
  {
    id: 'ht-15',
    format: 'mcq',
    category: 'الكلمات المخصوصة',
    statement: 'كيف تُقرأ كلمة «لَا تَأْمَنَّا» في سورة يوسف لرواية حفص عن عاصم؟',
    highlightWord: 'لَا تَأْمَنَّا',
    surahRef: 'يوسف ١١',
    options: [
      'بالإشمام أو الروم (الاختلاس)',
      'بالإدغام المحض بلا إشمام ولا روم',
      'بإظهار النونين مع سكون الأولى',
      'بالإمالة الكبرى',
    ],
    correctOption: 'بالإشمام أو الروم (الاختلاس)',
    explanation: 'أصلها (تأمنُنَا)، فأُدغمت النون الأولى في الثانية مع الإشارة إلى الضمة المحذوفة إما بالإشمام (ضم الشفتين بعيد النطق بالنون) أو بالروم (الاختلاس).',
    sourceRef: 'الباب الحادي عشر والسادس عشر',
  },
  {
    id: 'ht-16',
    format: 'mcq',
    category: 'الكلمات المخصوصة',
    statement: 'ما حكم الألف الأخيرة في كلمة «سَلَاسِلَا» (الإنسان ٤) وصلًا ووقفًا عند حفص؟',
    highlightWord: 'سَلَاسِلَا',
    surahRef: 'الإنسان ٤',
    options: [
      'تحذف وصلًا، ووقفًا فيها الوجهان: الإثبات أو الحذف',
      'تثبت وصلًا ووقفًا مثل المد الطبيعي',
      'تحذف وصلًا ووقفًا قولًا واحدًا',
      'تُقرأ بالتنوين وصلًا وبإثبات الألف وقفًا',
    ],
    correctOption: 'تحذف وصلًا، ووقفًا فيها الوجهان: الإثبات أو الحذف',
    explanation: 'تُقرأ (سَلَاسِلَ) بفتح اللام بلا تنوين ولا ألف وصلًا، وأما وقفًا فيجوز لحفص إثبات الألف (سَلَاسِلَا) أو حذفها وإسكان اللام (سَلَاسِلْ).',
    sourceRef: 'الباب الثالث عشر والسادس عشر',
  },
  {
    id: 'ht-17',
    format: 'boolean',
    category: 'الكلمات المخصوصة',
    statement: 'تُثبت الألف الثانية في «قَوَارِيرَا» الثانية من سورة الإنسان (الآية ١٦) عند الوقف عليها.',
    highlightWord: 'قَوَارِيرَا (الثانية)',
    surahRef: 'الإنسان ١٥-١٦',
    options: ['صح', 'خطأ'],
    correctOption: 'خطأ',
    explanation: 'خطأ؛ (قَوَارِيرَا) الأولى تثبت ألفها وقفًا فقط ضمن الألفات السبع، أما الثانية فتحذف ألفها وصلًا ووقفًا.',
    sourceRef: 'الباب الثالث عشر والسادس عشر',
  },
  {
    id: 'ht-18',
    format: 'mcq',
    category: 'الكلمات المخصوصة',
    statement: 'بأي حرف تُقرأ الكلمتان «وَيَبْصُطُ» (البقرة) و«بَصْطَةً» (الأعراف) في رواية حفص؟',
    highlightWord: 'وَيَبْصُطُ · بَصْطَةً',
    surahRef: 'البقرة ٢٤٥ · الأعراف ٦٩',
    options: [
      'بالسين الخالصة فقط',
      'بالصاد الخالصة فقط',
      'بالصاد والسين والصاد أشهر',
      'بالزاي المفخمة',
    ],
    correctOption: 'بالسين الخالصة فقط',
    explanation: 'رغم رسمهما بالصاد، تقرأ (وَيَبْصُطُ) و(بَصْطَةً) بالسين الخالصة، بخلاف (الْمُصَيْطِرُونَ) بالطور التي فيها الوجهان و(بِمُصَيْطِرٍ) بالغاشية التي بالصاد.',
    sourceRef: 'الباب السادس عشر · ما يراعى لحفص',
  },
  {
    id: 'ht-19',
    format: 'boolean',
    category: 'الكلمات المخصوصة',
    statement: 'يجوز في كلمة «الْمُصَيْطِرُونَ» بسورة الطور القراءة بالصاد أو بالسين، والصاد أشهر.',
    highlightWord: 'الْمُصَيْطِرُونَ',
    surahRef: 'الطور ٣٧',
    options: ['صح', 'خطأ'],
    correctOption: 'صح',
    explanation: 'صح؛ في (الْمُصَيْطِرُونَ) بالطور وجهان لحفص: الصاد (أشهر) والسين، أما (بِمُصَيْطِرٍ) بالغاشية فبالصاد الخالصة.',
    sourceRef: 'الباب السادس عشر · ما يراعى لحفص',
  },
  {
    id: 'ht-20',
    format: 'mcq',
    category: 'الكلمات المخصوصة',
    statement: 'ما حكم الضاد في مواضع «ضَعْفٍ / ضَعْفًا» الثلاثة في سورة الروم (آية ٥٤) لحفص؟',
    highlightWord: 'ضَعْفٍ · ضَعْفًا',
    surahRef: 'الروم ٥٤',
    options: [
      'فتح الضاد وضمها، والفتح مقدم في الأداء',
      'فتح الضاد فقط',
      'ضم الضاد فقط',
      'كسر الضاد في الموضع الأول وفتحها في الباقي',
    ],
    correctOption: 'فتح الضاد وضمها، والفتح مقدم في الأداء',
    explanation: 'يجوز لحفص في المواضع الثلاثة من الروم ٥٤ فتح الضاد أو ضمها (مع مراعاة توحيد القراءة في الثلاثة)، والفتح مقدم.',
    sourceRef: 'الباب السادس عشر · ما يراعى لحفص',
  },
  {
    id: 'ht-21',
    format: 'boolean',
    category: 'الكلمات المخصوصة',
    statement: 'تُقرأ «وَلَيَكُونًا» (يوسف) و«لَنَسْفَعًا» (العلق) بالنون وصلًا وبالألف وقفًا.',
    highlightWord: 'وَلَيَكُونًا · لَنَسْفَعًا',
    surahRef: 'يوسف ٣٢ · العلق ١٥',
    options: ['صح', 'خطأ'],
    correctOption: 'صح',
    explanation: 'صح؛ هذه نون التوكيد الخفيفة المتصلة بالفعل، وقد رُسمت وعوملت معاملة التنوين المنصوب فتُبدل ألفًا وقفًا وتُعامل كنون ساكنة وصلًا.',
    sourceRef: 'الباب الثالث والسادس عشر',
  },
  {
    id: 'ht-22',
    format: 'boolean',
    category: 'السكتات الواجبة',
    statement: 'تُقرأ جملة «مِنْ مَرْقَدِنَا ۜ هَٰذَا» في سورة يس بسكتة واجبة على الألف بمقدار حركتين بلا تنفس.',
    highlightWord: 'مِنْ مَرْقَدِنَا ۜ هَٰذَا',
    surahRef: 'يس ٥٢',
    options: ['صح', 'خطأ'],
    correctOption: 'صح',
    explanation: 'صح؛ السكت على ألف (مرقدنا) واجب لحفص من الشاطبية لبيان انتهاء كلام الكفار وابتداء الرد عليهم (هذا ما وعد الرحمن).',
    sourceRef: 'الباب الرابع عشر · السكت الواجب',
  },
];
