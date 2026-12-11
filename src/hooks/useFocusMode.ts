import { useCallback, useEffect, useState } from 'react';

const FONT_SCALE_KEY = 'tajweed-font-scale';

export function useFocusMode() {
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [fontScale, setFontScale] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(FONT_SCALE_KEY));
      if (saved >= 0.85 && saved <= 1.35) return saved;
    } catch {
      // Ignore
    }
    return 1;
  });

  useEffect(() => {
    try {
      localStorage.setItem(FONT_SCALE_KEY, String(fontScale));
    } catch {
      // Ignore
    }
  }, [fontScale]);

  const toggleFocusMode = useCallback(() => {
    setIsFocusMode((prev) => !prev);
  }, []);

  const exitFocusMode = useCallback(() => {
    setIsFocusMode(false);
  }, []);

  const increaseFont = useCallback(() => {
    setFontScale((prev) => Math.min(1.3, Number((prev + 0.08).toFixed(2))));
  }, []);

  const decreaseFont = useCallback(() => {
    setFontScale((prev) => Math.max(0.88, Number((prev - 0.08).toFixed(2))));
  }, []);

  return {
    isFocusMode,
    fontScale,
    toggleFocusMode,
    exitFocusMode,
    increaseFont,
    decreaseFont,
  };
}
