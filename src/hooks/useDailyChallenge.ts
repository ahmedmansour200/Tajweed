import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  DAILY_CHALLENGE_QUESTION_COUNT,
  generateDailyChallengeQuestions,
  type DailyQuestionItem,
} from '../utils/dailyChallengeGenerator';
import {
  addDaysToDateKey,
  formatArabicDateShort,
  getLocalDateKey,
  isValidDateKey,
  useLocalTodayKey,
} from '../utils/localDate';

const STORAGE_KEY = 'miftah-daily-challenge-v1';

export const DAILY_BASE_POINTS_PER_CORRECT = 100;
export const DAILY_BASE_XP_PER_CORRECT = 15;
export const DAILY_STREAK_BONUS_THRESHOLD = 3;
export const DAILY_STREAK_BONUS_POINTS = 10;
export const DAILY_STREAK_BONUS_XP = 5;

export interface DailyAnswerRecord {
  questionKey: string;
  selectedOption: string;
  isCorrect: boolean;
}

export interface DailyInProgressState {
  dateKey: string;
  answers: DailyAnswerRecord[];
  score: number;
  xpEarned: number;
  streak: number;
  maxStreak: number;
  streakBonusCount: number;
}

export interface DailyCompletedDayRecord {
  dateKey: string;
  score: number;
  xpEarned: number;
  correctCount: number;
  totalCount: number;
  maxStreak: number;
  completedAt: string;
  answers: DailyAnswerRecord[];
}

interface DailyChallengeStoreV1 {
  version: 1;
  inProgress: DailyInProgressState | null;
  days: Record<string, DailyCompletedDayRecord>;
}

export type DailyChallengeStatus = 'not_started' | 'in_progress' | 'completed';

export interface DailyHistoryEntry {
  dateKey: string;
  label: string;
  shortDate: string;
  status: 'completed' | 'missed' | 'pending';
  correctCount: number;
  totalCount: number;
  score: number;
}

export interface DailyChallengeController {
  todayKey: string;
  questions: DailyQuestionItem[];
  status: DailyChallengeStatus;
  inProgress: DailyInProgressState | null;
  todayResult: DailyCompletedDayRecord | null;
  history7Days: DailyHistoryEntry[];
  submitDailyAnswer: (
    question: DailyQuestionItem,
    selectedOption: string,
    onCompleteDaily: (xpEarned: number, maxStreak: number) => void
  ) => {
    isCorrect: boolean;
    completedNow: boolean;
  };
}

function createEmptyStore(): DailyChallengeStoreV1 {
  return {
    version: 1,
    inProgress: null,
    days: {},
  };
}

function sanitizeAnswers(raw: unknown): DailyAnswerRecord[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .filter(
      (item) =>
        typeof item.questionKey === 'string' &&
        typeof item.selectedOption === 'string' &&
        typeof item.isCorrect === 'boolean'
    )
    .map((item) => ({
      questionKey: item.questionKey as string,
      selectedOption: item.selectedOption as string,
      isCorrect: item.isCorrect as boolean,
    }));
}

function sanitizeInProgress(raw: unknown): DailyInProgressState | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (!isValidDateKey(obj.dateKey)) return null;
  const answers = sanitizeAnswers(obj.answers);
  return {
    dateKey: obj.dateKey,
    answers,
    score: typeof obj.score === 'number' && obj.score >= 0 ? Math.floor(obj.score) : 0,
    xpEarned: typeof obj.xpEarned === 'number' && obj.xpEarned >= 0 ? Math.floor(obj.xpEarned) : 0,
    streak: typeof obj.streak === 'number' && obj.streak >= 0 ? Math.floor(obj.streak) : 0,
    maxStreak: typeof obj.maxStreak === 'number' && obj.maxStreak >= 0 ? Math.floor(obj.maxStreak) : 0,
    streakBonusCount:
      typeof obj.streakBonusCount === 'number' && obj.streakBonusCount >= 0
        ? Math.floor(obj.streakBonusCount)
        : 0,
  };
}

function sanitizeCompletedDay(raw: unknown): DailyCompletedDayRecord | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (!isValidDateKey(obj.dateKey)) return null;
  const totalCount =
    typeof obj.totalCount === 'number' && obj.totalCount > 0
      ? Math.floor(obj.totalCount)
      : DAILY_CHALLENGE_QUESTION_COUNT;
  const correctCount =
    typeof obj.correctCount === 'number' && obj.correctCount >= 0
      ? Math.min(totalCount, Math.floor(obj.correctCount))
      : 0;

  return {
    dateKey: obj.dateKey,
    score: typeof obj.score === 'number' && obj.score >= 0 ? Math.floor(obj.score) : 0,
    xpEarned: typeof obj.xpEarned === 'number' && obj.xpEarned >= 0 ? Math.floor(obj.xpEarned) : 0,
    correctCount,
    totalCount,
    maxStreak: typeof obj.maxStreak === 'number' && obj.maxStreak >= 0 ? Math.floor(obj.maxStreak) : 0,
    completedAt: typeof obj.completedAt === 'string' ? obj.completedAt : new Date().toISOString(),
    answers: sanitizeAnswers(obj.answers),
  };
}

function loadDailyStore(): DailyChallengeStoreV1 {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyStore();
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || parsed.version !== 1) return createEmptyStore();

    const days: Record<string, DailyCompletedDayRecord> = {};
    if (parsed.days && typeof parsed.days === 'object') {
      for (const [key, val] of Object.entries(parsed.days as Record<string, unknown>)) {
        if (!isValidDateKey(key)) continue;
        const sanitized = sanitizeCompletedDay(val);
        if (sanitized) {
          days[key] = sanitized;
        }
      }
    }

    return {
      version: 1,
      inProgress: sanitizeInProgress(parsed.inProgress),
      days,
    };
  } catch {
    return createEmptyStore();
  }
}

function persistDailyStore(store: DailyChallengeStoreV1): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage access errors
  }
}

function getEmptyProgress(dateKey: string): DailyInProgressState {
  return {
    dateKey,
    answers: [],
    score: 0,
    xpEarned: 0,
    streak: 0,
    maxStreak: 0,
    streakBonusCount: 0,
  };
}

export function useDailyChallenge(): DailyChallengeController {
  const todayKey = useLocalTodayKey();
  const [store, setStore] = useState<DailyChallengeStoreV1>(() => loadDailyStore());
  const storeRef = useRef<DailyChallengeStoreV1>(store);

  // Sync ref and localStorage on state changes
  useEffect(() => {
    storeRef.current = store;
    persistDailyStore(store);
  }, [store]);

  // If midnight rolls over while open, discard stale inProgress from yesterday without touching completed days
  useEffect(() => {
    const current = storeRef.current;
    if (current.inProgress && current.inProgress.dateKey !== todayKey) {
      const next: DailyChallengeStoreV1 = {
        ...current,
        inProgress: null,
      };
      storeRef.current = next;
      persistDailyStore(next);
      setStore(next);
    }
  }, [todayKey]);

  const questions = useMemo(() => generateDailyChallengeQuestions(todayKey), [todayKey]);
  const todayResult = store.days[todayKey] ?? null;
  const activeInProgress =
    store.inProgress && store.inProgress.dateKey === todayKey && !todayResult
      ? store.inProgress
      : null;

  const status: DailyChallengeStatus = todayResult
    ? 'completed'
    : activeInProgress && activeInProgress.answers.length > 0
    ? 'in_progress'
    : 'not_started';

  const submitDailyAnswer = useCallback(
    (
      question: DailyQuestionItem,
      selectedOption: string,
      onCompleteDaily: (xpEarned: number, maxStreak: number) => void
    ) => {
      const prev = storeRef.current;
      // Replay lock: if today is already completed, ignore mutations
      if (prev.days[todayKey]) {
        return {
          isCorrect: selectedOption === question.correctAnswer,
          completedNow: false,
        };
      }

      const currentProgress =
        prev.inProgress && prev.inProgress.dateKey === todayKey
          ? prev.inProgress
          : getEmptyProgress(todayKey);

      // Guard against answering the same question twice
      if (currentProgress.answers.some((a) => a.questionKey === question.key)) {
        return {
          isCorrect: selectedOption === question.correctAnswer,
          completedNow: false,
        };
      }

      const isCorrect = selectedOption === question.correctAnswer;
      const nextStreak = isCorrect ? currentProgress.streak + 1 : 0;
      const streakBonus =
        isCorrect && nextStreak >= DAILY_STREAK_BONUS_THRESHOLD ? 1 : 0;
      const gainedScore = isCorrect
        ? DAILY_BASE_POINTS_PER_CORRECT + streakBonus * DAILY_STREAK_BONUS_POINTS
        : 0;
      const gainedXp = isCorrect
        ? DAILY_BASE_XP_PER_CORRECT + streakBonus * DAILY_STREAK_BONUS_XP
        : 0;

      const nextAnswers: DailyAnswerRecord[] = [
        ...currentProgress.answers,
        {
          questionKey: question.key,
          selectedOption,
          isCorrect,
        },
      ];

      const nextScore = currentProgress.score + gainedScore;
      const nextXp = currentProgress.xpEarned + gainedXp;
      const nextMaxStreak = Math.max(currentProgress.maxStreak, nextStreak);
      const nextStreakBonusCount = currentProgress.streakBonusCount + streakBonus;

      const isFinished = nextAnswers.length >= questions.length;

      if (isFinished) {
        const correctCount = nextAnswers.filter((a) => a.isCorrect).length;
        const completedRecord: DailyCompletedDayRecord = {
          dateKey: todayKey,
          score: nextScore,
          xpEarned: nextXp,
          correctCount,
          totalCount: questions.length,
          maxStreak: nextMaxStreak,
          completedAt: new Date().toISOString(),
          answers: nextAnswers,
        };

        const nextStore: DailyChallengeStoreV1 = {
          version: 1,
          inProgress: null,
          days: {
            ...prev.days,
            [todayKey]: completedRecord,
          },
        };

        storeRef.current = nextStore;
        persistDailyStore(nextStore);
        setStore(nextStore);
        onCompleteDaily(nextXp, nextMaxStreak);

        return { isCorrect, completedNow: true };
      }

      const nextProgress: DailyInProgressState = {
        dateKey: todayKey,
        answers: nextAnswers,
        score: nextScore,
        xpEarned: nextXp,
        streak: nextStreak,
        maxStreak: nextMaxStreak,
        streakBonusCount: nextStreakBonusCount,
      };

      const nextStore: DailyChallengeStoreV1 = {
        ...prev,
        inProgress: nextProgress,
      };

      storeRef.current = nextStore;
      persistDailyStore(nextStore);
      setStore(nextStore);

      return { isCorrect, completedNow: false };
    },
    [questions.length, todayKey]
  );

  const history7Days = useMemo<DailyHistoryEntry[]>(() => {
    const entries: DailyHistoryEntry[] = [];
    for (let offset = 0; offset < 7; offset += 1) {
      const key = addDaysToDateKey(todayKey, -offset);
      const record = store.days[key];
      let label = formatArabicDateShort(key);
      if (offset === 0) label = 'اليوم';
      else if (offset === 1) label = 'أمس';

      entries.push({
        dateKey: key,
        label,
        shortDate: formatArabicDateShort(key),
        status: record ? 'completed' : offset === 0 ? 'pending' : 'missed',
        correctCount: record?.correctCount ?? 0,
        totalCount: record?.totalCount ?? DAILY_CHALLENGE_QUESTION_COUNT,
        score: record?.score ?? 0,
      });
    }
    return entries;
  }, [store.days, todayKey]);

  return {
    todayKey: todayKey || getLocalDateKey(),
    questions,
    status,
    inProgress: activeInProgress,
    todayResult,
    history7Days,
    submitDailyAnswer,
  };
}
