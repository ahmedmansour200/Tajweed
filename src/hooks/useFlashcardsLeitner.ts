import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FLASHCARDS_DATA } from '../data/flashcardsData';
import type { FlashcardItem } from '../types/tajweed';
import {
  addDaysToDateKey,
  getLocalDateKey,
  isValidDateKey,
  useLocalTodayKey,
} from '../utils/localDate';

const STORAGE_KEY = 'miftah-flashcards-leitner-v1';

export type LeitnerBox = 1 | 2 | 3 | 4 | 5;

export const LEITNER_BOXES: LeitnerBox[] = [1, 2, 3, 4, 5];

export const LEITNER_INTERVAL_DAYS: Record<LeitnerBox, number> = {
  1: 0,
  2: 1,
  3: 3,
  4: 7,
  5: 14,
};

export const LEITNER_BOX_INTERVAL_LABELS: Record<LeitnerBox, string> = {
  1: 'اليوم',
  2: 'يوم واحد',
  3: '٣ أيام',
  4: '٧ أيام',
  5: '١٤ يومًا',
};

export const LEITNER_DAILY_SESSION_BASE_XP = 20;
export const LEITNER_XP_PER_PROMOTED_CARD = 1;
export const LEITNER_MAX_DAILY_XP = 30;

export interface LeitnerCardProgress {
  box: LeitnerBox;
  dueDate: string;
  lastReviewedAt?: string;
}

export interface LeitnerStoreV1 {
  version: 1;
  cards: Record<string, LeitnerCardProgress>;
  lastDailyXpBonusDate: string | null;
  lastDailyXpAmount: number;
}

export interface NextDueSummary {
  dateKey: string;
  count: number;
}

export interface DailyXpClaimResult {
  awarded: boolean;
  totalXp: number;
  baseXp: number;
  masteryXp: number;
  promotedCount: number;
  alreadyClaimedAmount: number;
}

export interface FlashcardsLeitnerController {
  todayKey: string;
  cards: Record<string, LeitnerCardProgress>;
  dueCards: FlashcardItem[];
  dueCount: number;
  boxCounts: Record<LeitnerBox, number>;
  nextDue: NextDueSummary | null;
  hasClaimedDailyXpToday: boolean;
  dailyXpClaimedAmount: number;
  reviewCard: (cardId: string, known: boolean) => void;
  claimDailyReviewBonus: (
    promotedCount: number,
    onAwardXp: (amount: number) => void
  ) => DailyXpClaimResult;
}

function fnv1aHex(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export function getFlashcardId(card: FlashcardItem): string {
  if (typeof card.id === 'string' && card.id.trim().length > 0) {
    return card.id.trim();
  }
  return `fc-${fnv1aHex(`${card.category}::${card.front}`)}`;
}

function isValidBox(val: unknown): val is LeitnerBox {
  return (
    typeof val === 'number' &&
    Number.isInteger(val) &&
    val >= 1 &&
    val <= 5
  );
}

function createDefaultStore(todayKey: string): LeitnerStoreV1 {
  const cards: Record<string, LeitnerCardProgress> = {};
  for (const card of FLASHCARDS_DATA) {
    cards[getFlashcardId(card)] = {
      box: 1,
      dueDate: todayKey,
    };
  }
  return {
    version: 1,
    cards,
    lastDailyXpBonusDate: null,
    lastDailyXpAmount: 0,
  };
}

function sanitizeCardProgress(raw: unknown): LeitnerCardProgress | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (!isValidBox(obj.box) || !isValidDateKey(obj.dueDate)) {
    return null;
  }
  return {
    box: obj.box,
    dueDate: obj.dueDate,
    lastReviewedAt:
      typeof obj.lastReviewedAt === 'string' ? obj.lastReviewedAt : undefined,
  };
}

function loadLeitnerStore(todayKey: string): LeitnerStoreV1 {
  const fallback = createDefaultStore(todayKey);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || parsed.version !== 1 || !parsed.cards || typeof parsed.cards !== 'object') {
      return fallback;
    }

    const rawCards = parsed.cards as Record<string, unknown>;
    const cards: Record<string, LeitnerCardProgress> = {};
    for (const card of FLASHCARDS_DATA) {
      const id = getFlashcardId(card);
      const sanitized = sanitizeCardProgress(rawCards[id]);
      cards[id] = sanitized ?? { box: 1, dueDate: todayKey };
    }

    const lastDailyXpBonusDate = isValidDateKey(parsed.lastDailyXpBonusDate)
      ? parsed.lastDailyXpBonusDate
      : null;
    const lastDailyXpAmount =
      typeof parsed.lastDailyXpAmount === 'number' && parsed.lastDailyXpAmount >= 0
        ? Math.floor(parsed.lastDailyXpAmount)
        : 0;

    return {
      version: 1,
      cards,
      lastDailyXpBonusDate,
      lastDailyXpAmount,
    };
  } catch {
    return fallback;
  }
}

function persistLeitnerStore(store: LeitnerStoreV1): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage access errors
  }
}

export function useFlashcardsLeitner(): FlashcardsLeitnerController {
  const todayKey = useLocalTodayKey();
  const [store, setStore] = useState<LeitnerStoreV1>(() => loadLeitnerStore(getLocalDateKey()));
  const storeRef = useRef<LeitnerStoreV1>(store);

  useEffect(() => {
    storeRef.current = store;
    persistLeitnerStore(store);
  }, [store]);

  const reviewCard = useCallback(
    (cardId: string, known: boolean) => {
      const prev = storeRef.current;
      const current = prev.cards[cardId] ?? { box: 1 as LeitnerBox, dueDate: todayKey };
      const nextBox: LeitnerBox = known
        ? (Math.min(5, current.box + 1) as LeitnerBox)
        : 1;
      const nextDueDate = addDaysToDateKey(todayKey, LEITNER_INTERVAL_DAYS[nextBox]);

      const next: LeitnerStoreV1 = {
        ...prev,
        cards: {
          ...prev.cards,
          [cardId]: {
            box: nextBox,
            dueDate: nextDueDate,
            lastReviewedAt: new Date().toISOString(),
          },
        },
      };

      storeRef.current = next;
      persistLeitnerStore(next);
      setStore(next);
    },
    [todayKey]
  );

  const claimDailyReviewBonus = useCallback(
    (promotedCount: number, onAwardXp: (amount: number) => void): DailyXpClaimResult => {
      const prev = storeRef.current;
      const safePromoted = Math.max(0, Math.floor(promotedCount));

      if (prev.lastDailyXpBonusDate === todayKey) {
        return {
          awarded: false,
          totalXp: 0,
          baseXp: 0,
          masteryXp: 0,
          promotedCount: safePromoted,
          alreadyClaimedAmount: prev.lastDailyXpAmount,
        };
      }

      const baseXp = LEITNER_DAILY_SESSION_BASE_XP;
      const masteryXp = Math.min(
        LEITNER_MAX_DAILY_XP - LEITNER_DAILY_SESSION_BASE_XP,
        safePromoted * LEITNER_XP_PER_PROMOTED_CARD
      );
      const totalXp = baseXp + masteryXp;

      const next: LeitnerStoreV1 = {
        ...prev,
        lastDailyXpBonusDate: todayKey,
        lastDailyXpAmount: totalXp,
      };

      storeRef.current = next;
      persistLeitnerStore(next);
      setStore(next);
      onAwardXp(totalXp);

      return {
        awarded: true,
        totalXp,
        baseXp,
        masteryXp,
        promotedCount: safePromoted,
        alreadyClaimedAmount: totalXp,
      };
    },
    [todayKey]
  );

  const dueCards = useMemo(() => {
    const indexed = FLASHCARDS_DATA.map((card, idx) => {
      const id = getFlashcardId(card);
      const progress = store.cards[id] ?? { box: 1 as LeitnerBox, dueDate: todayKey };
      return { card, idx, progress };
    });

    return indexed
      .filter((item) => item.progress.dueDate <= todayKey)
      .sort((a, b) => {
        if (a.progress.box !== b.progress.box) {
          return a.progress.box - b.progress.box;
        }
        return a.idx - b.idx;
      })
      .map((item) => item.card);
  }, [store.cards, todayKey]);

  const boxCounts = useMemo(() => {
    const counts: Record<LeitnerBox, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const card of FLASHCARDS_DATA) {
      const id = getFlashcardId(card);
      const box = store.cards[id]?.box ?? 1;
      counts[box] += 1;
    }
    return counts;
  }, [store.cards]);

  const nextDue = useMemo<NextDueSummary | null>(() => {
    let earliest: string | null = null;
    for (const card of FLASHCARDS_DATA) {
      const id = getFlashcardId(card);
      const dueDate = store.cards[id]?.dueDate ?? todayKey;
      if (dueDate > todayKey) {
        if (!earliest || dueDate < earliest) {
          earliest = dueDate;
        }
      }
    }
    if (!earliest) return null;

    let count = 0;
    for (const card of FLASHCARDS_DATA) {
      const id = getFlashcardId(card);
      const dueDate = store.cards[id]?.dueDate ?? todayKey;
      if (dueDate === earliest) {
        count += 1;
      }
    }
    return { dateKey: earliest, count };
  }, [store.cards, todayKey]);

  const hasClaimedDailyXpToday = store.lastDailyXpBonusDate === todayKey;
  const dailyXpClaimedAmount = hasClaimedDailyXpToday ? store.lastDailyXpAmount : 0;

  return {
    todayKey,
    cards: store.cards,
    dueCards,
    dueCount: dueCards.length,
    boxCounts,
    nextDue,
    hasClaimedDailyXpToday,
    dailyXpClaimedAmount,
    reviewCard,
    claimDailyReviewBonus,
  };
}
