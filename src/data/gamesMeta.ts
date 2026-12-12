import type { RuleVariant } from '../types/tajweed';

export type GameId = 'speed-rule' | 'letter-sorter' | 'madd-harakat' | 'hafs-traps';

export interface GameMeta {
  id: GameId;
  title: string;
  shortTitle: string;
  subtitle: string;
  badge: string;
  variant: RuleVariant;
  questionCountLabel: string;
}

export const GAMES_META: GameMeta[] = [
  {
    id: 'speed-rule',
    title: 'تحدي الحكم السريع',
    shortTitle: 'الحكم السريع',
    subtitle: 'حدّد الحكم التجويدي الصحيح للمقطع القرآني المظلّل من بين ٤ خيارات، مع خيار تحدي ١٥ ثانية.',
    badge: 'وضع عادي أو مؤقّت · عدد مخصص',
    variant: 'izhar',
    questionCountLabel: 'حتى ٢٤ سؤالًا',
  },
  {
    id: 'letter-sorter',
    title: 'صنّف الحرف',
    shortTitle: 'صنّف الحرف',
    subtitle: 'اختر الموضع أو الحكم الصحيح للحرف في ٤ مسارات: النون الساكنة، لام التعريف، التفخيم والترقيق، والصفات.',
    badge: '٤ مسارات · نظام مضاعفة النقاط',
    variant: 'idgham',
    questionCountLabel: 'حتى ٢٨ حرفًا',
  },
  {
    id: 'madd-harakat',
    title: 'كم حركة؟',
    shortTitle: 'كم حركة؟',
    subtitle: 'اختبر مقدار المد بالحركات وصلًا ووقفًا برواية حفص عن عاصم من طريق الشاطبية.',
    badge: 'طريق الشاطبية · كشف السبب والنوع',
    variant: 'madd',
    questionCountLabel: 'حتى ٢٠ سؤالًا',
  },
  {
    id: 'hafs-traps',
    title: 'تحدي استثناءات حفص',
    shortTitle: 'استثناءات حفص',
    subtitle: 'أسئلة سريعة (صح أم خطأ واختيار متعدد) حول السكتات الأربع، الإظهار المطلق، هاء الكناية، والكلمات المخصوصة.',
    badge: 'صح أم خطأ + اختيار · فخاخ التلاوة',
    variant: 'ikhfa',
    questionCountLabel: 'حتى ٢٢ سؤالًا',
  },
];

export const GAMES_META_BY_ID: Record<GameId, GameMeta> = {
  'speed-rule': GAMES_META[0],
  'letter-sorter': GAMES_META[1],
  'madd-harakat': GAMES_META[2],
  'hafs-traps': GAMES_META[3],
};

export function isGameId(val: string | undefined): val is GameId {
  return (
    val === 'speed-rule' ||
    val === 'letter-sorter' ||
    val === 'madd-harakat' ||
    val === 'hafs-traps'
  );
}
