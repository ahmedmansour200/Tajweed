import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

interface PageLoaderProps {
  label?: string;
  delayMs?: number;
}

export const PageLoader: React.FC<PageLoaderProps> = ({
  label = 'جارٍ تحميل المحتوى...',
  delayMs = 300,
}) => {
  const [visible, setVisible] = useState(delayMs === 0);

  useEffect(() => {
    if (delayMs === 0) return;
    const timer = window.setTimeout(() => setVisible(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [delayMs]);

  if (!visible) return null;

  return (
    <div
      className="bento-card p-10 max-w-4xl mx-auto flex flex-col items-center justify-center gap-3 text-center"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="w-7 h-7 text-[var(--accent)] animate-spin" />
      <p className="text-sm font-semibold text-[var(--muted)]">{label}</p>
    </div>
  );
};
