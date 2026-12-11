import { useCallback, useEffect, useState } from 'react';
import { CHAPTERS_INDEX } from '../data/chaptersIndex';

const STORAGE_KEY = 'tajweed-completed-chapters';

function loadCompleted(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

export function useProgress() {
  const [completedIds, setCompletedIds] = useState<string[]>(loadCompleted);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage errors
    }
  }, [completedIds]);

  const toggleChapterComplete = useCallback((chapterId: string) => {
    setCompletedIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  }, []);

  const isChapterComplete = useCallback(
    (chapterId: string) => completedIds.includes(chapterId),
    [completedIds]
  );

  const totalChapters = CHAPTERS_INDEX.length;
  const completedCount = completedIds.filter((id) =>
    CHAPTERS_INDEX.some((ch) => ch.id === id)
  ).length;
  const percentage = Math.round((completedCount / totalChapters) * 100);

  return {
    completedIds,
    completedCount,
    totalChapters,
    percentage,
    toggleChapterComplete,
    isChapterComplete,
  };
}
