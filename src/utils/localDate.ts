import { useEffect, useState } from 'react';
import { ARABIC_NOUNS, formatArabicCount, toArabicDigits } from './arabicPlural';

const DATE_KEY_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;

export interface ParsedLocalDate {
  year: number;
  month: number;
  day: number;
}

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseLocalDateKey(dateKey: string): ParsedLocalDate | null {
  const match = DATE_KEY_REGEX.exec(dateKey);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const check = new Date(year, month - 1, day);
  if (
    check.getFullYear() !== year ||
    check.getMonth() + 1 !== month ||
    check.getDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

export function isValidDateKey(val: unknown): val is string {
  return typeof val === 'string' && parseLocalDateKey(val) !== null;
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const parsed = parseLocalDateKey(dateKey);
  if (!parsed) return getLocalDateKey();
  const target = new Date(parsed.year, parsed.month - 1, parsed.day + days);
  return getLocalDateKey(target);
}

export function diffCalendarDays(fromKey: string, toKey: string): number {
  const a = parseLocalDateKey(fromKey);
  const b = parseLocalDateKey(toKey);
  if (!a || !b) return 0;
  const utcA = Date.UTC(a.year, a.month - 1, a.day);
  const utcB = Date.UTC(b.year, b.month - 1, b.day);
  return Math.round((utcB - utcA) / 86400000);
}

export function formatArabicDateShort(dateKey: string): string {
  const parsed = parseLocalDateKey(dateKey);
  if (!parsed) return dateKey;
  const date = new Date(parsed.year, parsed.month - 1, parsed.day);
  return toArabicDigits(
    date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' })
  );
}

export function formatArabicRelativeDueDate(dueDateKey: string, todayKey: string): string {
  const diff = diffCalendarDays(todayKey, dueDateKey);
  if (diff <= 0) return 'اليوم';
  if (diff === 1) return 'غدًا';
  if (diff === 2) return 'بعد يومين';
  return `بعد ${formatArabicCount(diff, ARABIC_NOUNS.dayGenitive)}`;
}

export function useLocalTodayKey(): string {
  const [todayKey, setTodayKey] = useState<string>(() => getLocalDateKey());

  useEffect(() => {
    const syncToday = () => {
      const current = getLocalDateKey();
      setTodayKey((prev) => (prev === current ? prev : current));
    };

    const scheduleMidnightRefresh = () => {
      const now = new Date();
      const nextMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0,
        0,
        1,
        0
      );
      const msUntilMidnight = Math.max(1000, nextMidnight.getTime() - now.getTime());
      return window.setTimeout(() => {
        syncToday();
      }, msUntilMidnight);
    };

    const timeoutId = scheduleMidnightRefresh();

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        syncToday();
      }
    };

    window.addEventListener('focus', syncToday);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener('focus', syncToday);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [todayKey]);

  return todayKey;
}
