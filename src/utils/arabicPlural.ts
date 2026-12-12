export interface ArabicNounForms {
  singular: string;
  dual: string;
  plural: string;
  accusative: string;
}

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
