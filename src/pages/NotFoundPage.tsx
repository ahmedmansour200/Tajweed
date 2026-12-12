import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Gamepad2, Home, Search, Sparkles } from 'lucide-react';
import { ROUTES } from '../routes';

interface NotFoundPageProps {
  onOpenSearch?: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onOpenSearch }) => {
  const location = useLocation();

  return (
    <section
      aria-label="صفحة غير موجودة"
      className="max-w-2xl mx-auto bento-card p-7 sm:p-10 text-center space-y-6 animate-game-pop"
    >
      <div className="w-16 h-16 mx-auto rounded-2xl t-madd grid place-items-center">
        <Compass className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="inline-block text-xs font-bold px-3 py-1 rounded-full t-madd">
          خطأ ٤٠٤ · مسار غير موجود
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--fg)]">
          عذرًا، الصفحة المطلوبة غير موجودة
        </h1>
        <p className="text-sm text-[var(--muted)]">
          تعذر العثور على المسار{' '}
          <code
            dir="ltr"
            className="px-2 py-0.5 rounded-md bg-[var(--bg)] border border-[var(--line)] text-xs text-[var(--fg)]"
          >
            {location.pathname}
          </code>{' '}
          داخل مفتاح التلاوة.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to={ROUTES.HOME}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold hover:opacity-95 transition-opacity min-h-[44px]"
        >
          <Home className="w-4 h-4" />
          <span>العودة للرئيسية</span>
        </Link>

        <Link
          to={ROUTES.GAMES}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] min-h-[44px]"
        >
          <Gamepad2 className="w-4 h-4 text-[var(--accent)]" />
          <span>ساحة الألعاب</span>
        </Link>

        <Link
          to={ROUTES.TOOLS}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] min-h-[44px]"
        >
          <Sparkles className="w-4 h-4 text-[var(--gold)]" />
          <span>الأدوات التفاعلية</span>
        </Link>

        {onOpenSearch && (
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer min-h-[44px]"
          >
            <Search className="w-4 h-4 text-[var(--accent)]" />
            <span>البحث في الأبواب</span>
          </button>
        )}
      </div>
    </section>
  );
};

export default NotFoundPage;
