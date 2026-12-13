import { useCallback, useEffect, useRef, useState } from 'react';
import type { GameId } from '../data/gamesMeta';

const STORAGE_KEY = 'tajweed-game-stats-v1';

export interface GameRecord {
  highScore: number;
  bestAccuracy: number;
  gamesPlayed: number;
}

export interface GameStatsState {
  totalXp: number;
  bestStreak: number;
  gamesPlayed: number;
  perGame: Record<GameId, GameRecord>;
}

export interface RecordGameInput {
  gameId: GameId;
  score: number;
  xpEarned: number;
  accuracy: number;
  maxStreak: number;
}

export interface RecordGameOutcome {
  isNewHighScore: boolean;
  isNewBestStreak: boolean;
}

export interface PlayerRankInfo {
  title: string;
  nextXp: number | null;
}

const DEFAULT_RECORD: GameRecord = {
  highScore: 0,
  bestAccuracy: 0,
  gamesPlayed: 0,
};

function createEmptyStats(): GameStatsState {
  return {
    totalXp: 0,
    bestStreak: 0,
    gamesPlayed: 0,
    perGame: {
      'speed-rule': { ...DEFAULT_RECORD },
      'letter-sorter': { ...DEFAULT_RECORD },
      'madd-harakat': { ...DEFAULT_RECORD },
      'hafs-traps': { ...DEFAULT_RECORD },
    },
  };
}

function sanitizeRecord(raw: unknown): GameRecord {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_RECORD };
  const obj = raw as Record<string, unknown>;
  return {
    highScore: typeof obj.highScore === 'number' && obj.highScore >= 0 ? obj.highScore : 0,
    bestAccuracy:
      typeof obj.bestAccuracy === 'number' && obj.bestAccuracy >= 0
        ? Math.min(100, obj.bestAccuracy)
        : 0,
    gamesPlayed:
      typeof obj.gamesPlayed === 'number' && obj.gamesPlayed >= 0 ? obj.gamesPlayed : 0,
  };
}

function loadStats(): GameStatsState {
  const empty = createEmptyStats();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return empty;

    const perGameRaw =
      parsed.perGame && typeof parsed.perGame === 'object'
        ? (parsed.perGame as Record<string, unknown>)
        : {};

    return {
      totalXp: typeof parsed.totalXp === 'number' && parsed.totalXp >= 0 ? parsed.totalXp : 0,
      bestStreak:
        typeof parsed.bestStreak === 'number' && parsed.bestStreak >= 0 ? parsed.bestStreak : 0,
      gamesPlayed:
        typeof parsed.gamesPlayed === 'number' && parsed.gamesPlayed >= 0 ? parsed.gamesPlayed : 0,
      perGame: {
        'speed-rule': sanitizeRecord(perGameRaw['speed-rule']),
        'letter-sorter': sanitizeRecord(perGameRaw['letter-sorter']),
        'madd-harakat': sanitizeRecord(perGameRaw['madd-harakat']),
        'hafs-traps': sanitizeRecord(perGameRaw['hafs-traps']),
      },
    };
  } catch {
    return empty;
  }
}

export function getPlayerRank(xp: number): PlayerRankInfo {
  if (xp >= 1200) {
    return { title: 'مقرئ حافظ للأحكام', nextXp: null };
  }
  if (xp >= 600) {
    return { title: 'متمكن في الأحكام', nextXp: 1200 };
  }
  if (xp >= 200) {
    return { title: 'طالب متقن', nextXp: 600 };
  }
  return { title: 'مبتدئ التجويد', nextXp: 200 };
}

export function useGameStats() {
  const [stats, setStats] = useState<GameStatsState>(loadStats);
  const statsRef = useRef<GameStatsState>(stats);

  useEffect(() => {
    statsRef.current = stats;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage access errors
    }
  }, [stats]);

  const recordGameResult = useCallback((input: RecordGameInput): RecordGameOutcome => {
    const prev = statsRef.current;
    const prevRecord = prev.perGame[input.gameId] ?? DEFAULT_RECORD;
    const isNewHighScore = input.score > 0 && input.score > prevRecord.highScore;
    const isNewBestStreak = input.maxStreak > 0 && input.maxStreak > prev.bestStreak;

    const next: GameStatsState = {
      totalXp: prev.totalXp + Math.max(0, input.xpEarned),
      bestStreak: Math.max(prev.bestStreak, input.maxStreak),
      gamesPlayed: prev.gamesPlayed + 1,
      perGame: {
        ...prev.perGame,
        [input.gameId]: {
          highScore: Math.max(prevRecord.highScore, input.score),
          bestAccuracy: Math.max(prevRecord.bestAccuracy, input.accuracy),
          gamesPlayed: prevRecord.gamesPlayed + 1,
        },
      },
    };

    statsRef.current = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage access errors
    }
    setStats(next);

    return { isNewHighScore, isNewBestStreak };
  }, []);

  const recordDailyChallengeResult = useCallback(
    (xpEarned: number, maxStreak: number) => {
      const safeXp = Math.max(0, Math.floor(xpEarned));
      const safeStreak = Math.max(0, Math.floor(maxStreak));
      const prev = statsRef.current;
      const next: GameStatsState = {
        ...prev,
        totalXp: prev.totalXp + safeXp,
        bestStreak: Math.max(prev.bestStreak, safeStreak),
      };
      statsRef.current = next;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage access errors
      }
      setStats(next);
    },
    []
  );

  const awardXp = useCallback((xpAmount: number) => {
    const safeAmount = Math.max(0, Math.floor(xpAmount));
    if (safeAmount === 0) return;
    const prev = statsRef.current;
    const next: GameStatsState = {
      ...prev,
      totalXp: prev.totalXp + safeAmount,
    };
    statsRef.current = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage access errors
    }
    setStats(next);
  }, []);

  const resetStats = useCallback(() => {
    const empty = createEmptyStats();
    statsRef.current = empty;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(empty));
    } catch {
      // Ignore storage access errors
    }
    setStats(empty);
  }, []);

  const rank = getPlayerRank(stats.totalXp);

  return {
    stats,
    rank,
    recordGameResult,
    recordDailyChallengeResult,
    awardXp,
    resetStats,
  };
}
