import { useCallback, useEffect, useState } from 'react';
import type { GameId } from '../data/gamesMeta';
import type { LetterSorterModeId } from '../data/gamesData';
import { chapterPath } from '../routes';

const STORAGE_KEY = 'miftah-mistakes-v1';

export interface StoredMistake {
  key: string;
  gameId: GameId;
  questionId: string;
  modeId?: LetterSorterModeId;
  prompt: string;
  promptIsQuran?: boolean;
  context?: string;
  correctAnswer: string;
  lastUserAnswer: string;
  explanation: string;
  sourceRef?: string;
  chapterLink: string;
  wrongCount: number;
  lastMissedAt: string;
}

interface MistakesStoreV1 {
  version: 1;
  items: StoredMistake[];
}

export interface RecordMistakeInput {
  gameId: GameId;
  questionId: string;
  modeId?: LetterSorterModeId;
  prompt: string;
  promptIsQuran?: boolean;
  context?: string;
  correctAnswer: string;
  userAnswer: string;
  explanation: string;
  sourceRef?: string;
}

export function resolveChapterLink(sourceRef?: string): string {
  const ref = sourceRef ?? '';
  if (ref.includes('الإقلاب')) return `${chapterPath('noon')}#iqlab`;
  if (ref.includes('الإدغام')) return `${chapterPath('noon')}#idgham`;
  if (ref.includes('الإخفاء الشفوي')) return `${chapterPath('meem')}#m-ikhfa`;
  if (ref.includes('الميم الساكنة') || ref.includes('المتماثلين') || ref.includes('الإظهار الشفوي')) {
    return chapterPath('meem');
  }
  if (ref.includes('الإخفاء')) return `${chapterPath('noon')}#ikhfa`;
  if (ref.includes('الإظهار المطلق')) return `${chapterPath('noon')}#idgham`;
  if (ref.includes('الإظهار')) return `${chapterPath('noon')}#izhar`;
  if (ref.includes('النون الساكنة')) return chapterPath('noon');
  if (ref.includes('المشدد') || ref.includes('الغنة')) return `${chapterPath('shadda')}#shadda-rule`;
  if (ref.includes('اللام')) return `${chapterPath('lamat')}#lam-al`;
  if (ref.includes('المد')) return `${chapterPath('madd')}#madd-farie`;
  if (ref.includes('الصفات') || ref.includes('القلقلة')) return `${chapterPath('sifat')}#sifat-opposites`;
  if (ref.includes('التفخيم') || ref.includes('الترقيق')) return `${chapterPath('tafkheem')}#tafkheem-groups`;
  if (ref.includes('السكت')) return `${chapterPath('waqf-ibtida')}#sakt-qat`;
  if (ref.includes('هاء الكناية')) return `${chapterPath('hathf-kinaayah')}#kinaayah-rules`;
  if (ref.includes('حفص')) return `${chapterPath('hamza-hafs')}#hafs-21`;
  return chapterPath('noon');
}

function createEmptyStore(): MistakesStoreV1 {
  return { version: 1, items: [] };
}

function sanitizeMistake(raw: unknown): StoredMistake | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  if (
    typeof o.key !== 'string' ||
    typeof o.gameId !== 'string' ||
    typeof o.questionId !== 'string' ||
    typeof o.prompt !== 'string' ||
    typeof o.correctAnswer !== 'string'
  ) {
    return null;
  }
  return {
    key: o.key,
    gameId: o.gameId as GameId,
    questionId: o.questionId,
    modeId: typeof o.modeId === 'string' ? (o.modeId as LetterSorterModeId) : undefined,
    prompt: o.prompt,
    promptIsQuran: Boolean(o.promptIsQuran),
    context: typeof o.context === 'string' ? o.context : undefined,
    correctAnswer: o.correctAnswer,
    lastUserAnswer: typeof o.lastUserAnswer === 'string' ? o.lastUserAnswer : '',
    explanation: typeof o.explanation === 'string' ? o.explanation : '',
    sourceRef: typeof o.sourceRef === 'string' ? o.sourceRef : undefined,
    chapterLink:
      typeof o.chapterLink === 'string'
        ? o.chapterLink
        : resolveChapterLink(typeof o.sourceRef === 'string' ? o.sourceRef : undefined),
    wrongCount:
      typeof o.wrongCount === 'number' && o.wrongCount >= 1 ? Math.floor(o.wrongCount) : 1,
    lastMissedAt:
      typeof o.lastMissedAt === 'string' ? o.lastMissedAt : new Date().toISOString(),
  };
}

function loadMistakes(): MistakesStoreV1 {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyStore();
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.items)) {
      return createEmptyStore();
    }
    const items = parsed.items
      .map(sanitizeMistake)
      .filter((x): x is StoredMistake => x !== null);
    return { version: 1, items };
  } catch {
    return createEmptyStore();
  }
}

export function useMistakes() {
  const [store, setStore] = useState<MistakesStoreV1>(loadMistakes);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage access errors
    }
  }, [store]);

  const recordMistake = useCallback((input: RecordMistakeInput) => {
    const key = `${input.gameId}:${input.questionId}`;
    const now = new Date().toISOString();
    const chapterLink = resolveChapterLink(input.sourceRef);

    setStore((prev) => {
      const idx = prev.items.findIndex((item) => item.key === key);
      if (idx !== -1) {
        const updated = [...prev.items];
        const existing = updated[idx];
        updated[idx] = {
          ...existing,
          lastUserAnswer: input.userAnswer,
          wrongCount: existing.wrongCount + 1,
          lastMissedAt: now,
        };
        return { version: 1, items: updated };
      }

      const nextItem: StoredMistake = {
        key,
        gameId: input.gameId,
        questionId: input.questionId,
        modeId: input.modeId,
        prompt: input.prompt,
        promptIsQuran: input.promptIsQuran,
        context: input.context,
        correctAnswer: input.correctAnswer,
        lastUserAnswer: input.userAnswer,
        explanation: input.explanation,
        sourceRef: input.sourceRef,
        chapterLink,
        wrongCount: 1,
        lastMissedAt: now,
      };
      return { version: 1, items: [nextItem, ...prev.items] };
    });
  }, []);

  const resolveMistake = useCallback((key: string) => {
    setStore((prev) => ({
      version: 1,
      items: prev.items.filter((item) => item.key !== key),
    }));
  }, []);

  const clearAllMistakes = useCallback(() => {
    setStore(createEmptyStore());
  }, []);

  const sortedMistakes = [...store.items].sort((a, b) => {
    if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
    return b.lastMissedAt.localeCompare(a.lastMissedAt);
  });

  return {
    mistakes: sortedMistakes,
    mistakesCount: store.items.length,
    recordMistake,
    resolveMistake,
    clearAllMistakes,
  };
}
