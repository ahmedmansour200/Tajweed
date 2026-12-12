import React from 'react';
import { Loader2 } from 'lucide-react';

interface PageLoaderProps {
  label?: string;
}

export const PageLoader: React.FC<PageLoaderProps> = ({
  label = 'جارٍ تحميل المحتوى...',
}) => {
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
