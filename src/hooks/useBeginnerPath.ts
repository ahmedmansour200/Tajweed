import { useCallback, useEffect, useRef, useState } from 'react';
import { BEGINNER_CURRICULUM } from '../data/beginnerPathData';

const STORAGE_KEY = 'miftah-beginner-path-v1';

export const BEGINNER_LESSON_XP = 25;
export const BEGINNER_FINAL_XP = 35;

export interface PlacementResult {
  score: number;
  recommendedLesson: number;
  takenAt: string;
}

export interface BeginnerPathStoreV1 {
  version: 1;
  completedLessonIds: string[];
  unlockedLessonNumbers: number[];
  finalCheckCompleted: boolean;
  placement: PlacementResult | null;
}

export interface BeginnerPathController {
  completedLessonIds: string[];
  completedCount: number;
  totalLessons: number;
  finalCheckCompleted: boolean;
  placement: PlacementResult | null;
  isLessonCompleted: (lessonId: string) => boolean;
  isLessonUnlocked: (lessonNumber: number) => boolean;
  savePlacementResult: (score: number) => PlacementResult;
  unlockLessonManually: (lessonNumber: number) => void;
  completeLesson: (
    lessonId: string,
    maxPracticeStreak: number,
    onAwardXpAndStreak: (xp: number, streak: number) => void
  ) => { awarded: boolean; xp: number };
  completeFinalCheck: (
    maxStreak: number,
    onAwardXpAndStreak: (xp: number, streak: number) => void
  ) => { awarded: boolean; xp: number };
}

export function getRecommendedLessonForScore(score: number): number {
  if (score >= 5) return 9;
  if (score >= 3) return 4;
  return 1;
}

function createDefaultStore(): BeginnerPathStoreV1 {
  return {
    version: 1,
    completedLessonIds: [],
    unlockedLessonNumbers: [1],
    finalCheckCompleted: false,
    placement: null,
  };
}

function sanitizeStore(raw: unknown): BeginnerPathStoreV1 {
  const fallback = createDefaultStore();
  if (!raw || typeof raw !== 'object') return fallback;
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) return fallback;

  const validLessonIds = new Set(BEGINNER_CURRICULUM.map((l) => l.id));
  const completedLessonIds = Array.isArray(obj.completedLessonIds)
    ? Array.from(
        new Set(
          obj.completedLessonIds.filter(
            (id): id is string => typeof id === 'string' && validLessonIds.has(id)
          )
        )
      )
    : [];

  const unlockedLessonNumbers = Array.isArray(obj.unlockedLessonNumbers)
    ? Array.from(
        new Set([
          1,
          ...obj.unlockedLessonNumbers.filter(
            (n): n is number =>
              typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= 12
          ),
        ])
      )
    : [1];

  let placement: PlacementResult | null = null;
  if (obj.placement && typeof obj.placement === 'object') {
    const p = obj.placement as Record<string, unknown>;
    if (
      typeof p.score === 'number' &&
      p.score >= 0 &&
      p.score <= 5 &&
      typeof p.recommendedLesson === 'number' &&
      p.recommendedLesson >= 1 &&
      p.recommendedLesson <= 12
    ) {
      placement = {
        score: Math.floor(p.score),
        recommendedLesson: Math.floor(p.recommendedLesson),
        takenAt: typeof p.takenAt === 'string' ? p.takenAt : new Date().toISOString(),
      };
    }
  }

  return {
    version: 1,
    completedLessonIds,
    unlockedLessonNumbers,
    finalCheckCompleted: Boolean(obj.finalCheckCompleted),
    placement,
  };
}

function loadStore(): BeginnerPathStoreV1 {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultStore();
    return sanitizeStore(JSON.parse(raw));
  } catch {
    return createDefaultStore();
  }
}

function persistStore(store: BeginnerPathStoreV1): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage access errors
  }
}

export function useBeginnerPath(): BeginnerPathController {
  const [store, setStore] = useState<BeginnerPathStoreV1>(loadStore);
  const storeRef = useRef<BeginnerPathStoreV1>(store);

  useEffect(() => {
    storeRef.current = store;
    persistStore(store);
  }, [store]);

  const isLessonCompleted = useCallback(
    (lessonId: string) => store.completedLessonIds.includes(lessonId),
    [store.completedLessonIds]
  );

  const isLessonUnlocked = useCallback(
    (lessonNumber: number) => {
      if (lessonNumber <= 1) return true;
      if (store.unlockedLessonNumbers.includes(lessonNumber)) return true;
      const prevId = `lesson-${lessonNumber - 1}`;
      if (store.completedLessonIds.includes(prevId)) return true;
      if (store.placement && store.placement.recommendedLesson >= lessonNumber) return true;
      return false;
    },
    [store.completedLessonIds, store.placement, store.unlockedLessonNumbers]
  );

  const savePlacementResult = useCallback((score: number): PlacementResult => {
    const safeScore = Math.max(0, Math.min(5, Math.floor(score)));
    const recommendedLesson = getRecommendedLessonForScore(safeScore);
    const placement: PlacementResult = {
      score: safeScore,
      recommendedLesson,
      takenAt: new Date().toISOString(),
    };

    const prev = storeRef.current;
    const nextUnlocked = Array.from(
      new Set([...prev.unlockedLessonNumbers, recommendedLesson])
    );

    const next: BeginnerPathStoreV1 = {
      ...prev,
      placement,
      unlockedLessonNumbers: nextUnlocked,
    };
    storeRef.current = next;
    persistStore(next);
    setStore(next);
    return placement;
  }, []);

  const unlockLessonManually = useCallback((lessonNumber: number) => {
    const prev = storeRef.current;
    if (prev.unlockedLessonNumbers.includes(lessonNumber)) return;
    const next: BeginnerPathStoreV1 = {
      ...prev,
      unlockedLessonNumbers: [...prev.unlockedLessonNumbers, lessonNumber],
    };
    storeRef.current = next;
    persistStore(next);
    setStore(next);
  }, []);

  const completeLesson = useCallback(
    (
      lessonId: string,
      maxPracticeStreak: number,
      onAwardXpAndStreak: (xp: number, streak: number) => void
    ) => {
      const prev = storeRef.current;
      const alreadyDone = prev.completedLessonIds.includes(lessonId);
      const lessonNum = Number(lessonId.replace('lesson-', ''));
      const nextNum = Number.isFinite(lessonNum) && lessonNum < 12 ? lessonNum + 1 : 12;

      if (alreadyDone) {
        return { awarded: false, xp: 0 };
      }

      const next: BeginnerPathStoreV1 = {
        ...prev,
        completedLessonIds: [...prev.completedLessonIds, lessonId],
        unlockedLessonNumbers: Array.from(
          new Set([...prev.unlockedLessonNumbers, lessonNum, nextNum])
        ),
      };

      storeRef.current = next;
      persistStore(next);
      setStore(next);
      onAwardXpAndStreak(BEGINNER_LESSON_XP, Math.max(1, maxPracticeStreak));

      return { awarded: true, xp: BEGINNER_LESSON_XP };
    },
    []
  );

  const completeFinalCheck = useCallback(
    (
      maxStreak: number,
      onAwardXpAndStreak: (xp: number, streak: number) => void
    ) => {
      const prev = storeRef.current;
      if (prev.finalCheckCompleted) {
        return { awarded: false, xp: 0 };
      }

      const next: BeginnerPathStoreV1 = {
        ...prev,
        finalCheckCompleted: true,
      };
      storeRef.current = next;
      persistStore(next);
      setStore(next);
      onAwardXpAndStreak(BEGINNER_FINAL_XP, Math.max(1, maxStreak));

      return { awarded: true, xp: BEGINNER_FINAL_XP };
    },
    []
  );

  return {
    completedLessonIds: store.completedLessonIds,
    completedCount: store.completedLessonIds.length,
    totalLessons: BEGINNER_CURRICULUM.length,
    finalCheckCompleted: store.finalCheckCompleted,
    placement: store.placement,
    isLessonCompleted,
    isLessonUnlocked,
    savePlacementResult,
    unlockLessonManually,
    completeLesson,
    completeFinalCheck,
  };
}
