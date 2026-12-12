export interface ArabicNounForms {
  singular: string;
  dual: string;
  plural: string;
  accusative: string;
}

export const ARABIC_NOUNS = {
  rule: {
    singular: 'محور رئيسي واحد',
    dual: 'محوران رئيسيان',
    plural: 'محاور رئيسية',
    accusative: 'محورًا رئيسيًا',
  },
  verse: {
    singular: 'بيت واحد',
    dual: 'بيتان مضبوطان',
    plural: 'أبيات مضبوطة',
    accusative: 'بيتًا مضبوطًا',
  },
  question: {
    singular: 'سؤال واحد',
    dual: 'سؤالان',
    plural: 'أسئلة',
    accusative: 'سؤالًا',
  },
  questionGenitive: {
    singular: 'سؤال واحد',
    dual: 'سؤالين',
    plural: 'أسئلة',
    accusative: 'سؤالًا',
  },
  category: {
    singular: 'تصنيف واحد',
    dual: 'تصنيفان',
    plural: 'تصنيفات',
    accusative: 'تصنيفًا',
  },
  letter: {
    singular: 'حرف واحد',
    dual: 'حرفان',
    plural: 'حروف',
    accusative: 'حرفًا',
  },
  mistake: {
    singular: 'خطأ واحد',
    dual: 'خطآن',
    plural: 'أخطاء',
    accusative: 'خطأً',
  },
} as const satisfies Record<string, ArabicNounForms>;

export function formatArabicCount(count: number, forms: ArabicNounForms): string {
  const n = Math.max(0, Math.floor(count));
  if (n === 1) return forms.singular;
  if (n === 2) return forms.dual;
  const mod100 = n % 100;
  if (mod100 >= 3 && mod100 <= 10) {
    return `${n} ${forms.plural}`;
  }
  return `${n} ${forms.accusative}`;
}
