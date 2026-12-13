import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Gamepad2, GraduationCap, Home, Sparkles, X } from 'lucide-react';
import { CHAPTERS_INDEX } from '../../data/chaptersIndex';
import { chapterPath, ROUTES } from '../../routes';
import { toArabicDigits } from '../../utils/arabicPlural';

interface SidebarProps {
  activeNavKey: string;
  isOpen: boolean;
  isCollapsed: boolean;
  isFocusMode: boolean;
  totalXp: number;
  isChapterComplete: (id: string) => boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = React.memo(
  ({
    activeNavKey,
    isOpen,
    isCollapsed,
    isFocusMode,
    totalXp,
    isChapterComplete,
    onCloseMobile,
  }) => {
    useEffect(() => {
      if (!isOpen) return;

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onCloseMobile();
        }
      };
      window.addEventListener('keydown', onKeyDown);

      const media = window.matchMedia('(min-width: 1024px)');
      const onMediaChange = (e: MediaQueryListEvent) => {
        if (e.matches) onCloseMobile();
      };
      media.addEventListener('change', onMediaChange);

      const prevOverflow = document.body.style.overflow;
      if (!media.matches) {
        document.body.style.overflow = 'hidden';
      }

      return () => {
        window.removeEventListener('keydown', onKeyDown);
        media.removeEventListener('change', onMediaChange);
        document.body.style.overflow = prevOverflow;
      };
    }, [isOpen, onCloseMobile]);

    if (isFocusMode) return null;

    return (
      <>
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px] z-40 lg:hidden"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
        )}

        <aside
          aria-label="فهرس أبواب الكتاب"
          className={`fixed inset-y-0 start-0 z-50 w-[min(85vw,285px)] max-w-full bg-[var(--surface)] border-e border-[var(--line)] flex flex-col shadow-2xl lg:shadow-none lg:sticky lg:top-0 lg:bottom-auto lg:self-start lg:z-20 lg:h-dvh shrink-0 transition-[transform,opacity,width] duration-200 ease-out ${
            isOpen
              ? 'translate-x-0 visible pointer-events-auto'
              : 'translate-x-full invisible pointer-events-none lg:translate-x-0 lg:visible lg:pointer-events-auto'
          } ${
            isCollapsed
              ? 'lg:w-0 lg:overflow-hidden lg:border-e-0 lg:opacity-0 lg:pointer-events-none'
              : 'lg:w-[285px] lg:opacity-100'
          }`}
        >
          <div className="px-4 py-3.5 border-b border-[var(--line)] flex items-center justify-between gap-2">
            <Link to={ROUTES.HOME} onClick={onCloseMobile} className="block">
              <div className="font-display text-2xl font-bold text-[var(--accent)] leading-tight">
                مفتاح التلاوة
              </div>
              <div className="text-xs text-[var(--muted)]">
                في علم التجويد · ١٦ بابًا
              </div>
            </Link>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="إغلاق القائمة"
              className="lg:hidden min-w-[44px] min-h-[44px] grid place-items-center rounded-xl border border-[var(--line)] bg-[var(--bg)] text-[var(--fg)] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto sidebar-scroll p-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] space-y-1">
            <Link
              to={ROUTES.HOME}
              onClick={onCloseMobile}
              aria-current={activeNavKey === ROUTES.HOME ? 'page' : undefined}
              className={`w-full text-start px-3 py-2 rounded-xl border flex items-center gap-2.5 text-sm font-semibold transition-colors min-h-[44px] ${
                activeNavKey === ROUTES.HOME
                  ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                  : 'border-transparent hover:bg-[var(--bg)] text-[var(--fg)]'
              }`}
            >
              <Home className="w-4 h-4 shrink-0" />
              <span>الرئيسية (لوحة الأبواب)</span>
            </Link>

            <Link
              to={ROUTES.BEGINNER}
              onClick={onCloseMobile}
              aria-current={activeNavKey === ROUTES.BEGINNER ? 'page' : undefined}
              className={`w-full text-start px-3 py-2 rounded-xl border flex items-center gap-2.5 text-sm font-semibold transition-colors min-h-[44px] ${
                activeNavKey === ROUTES.BEGINNER
                  ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                  : 'border-transparent hover:bg-[var(--bg)] text-[var(--fg)]'
              }`}
            >
              <GraduationCap className="w-4 h-4 text-[var(--accent)] shrink-0" />
              <span>مسار المبتدئ</span>
            </Link>

            <Link
              to={ROUTES.TOOLS}
              onClick={onCloseMobile}
              aria-current={activeNavKey === ROUTES.TOOLS ? 'page' : undefined}
              className={`w-full text-start px-3 py-2 rounded-xl border flex items-center gap-2.5 text-sm font-semibold transition-colors min-h-[44px] ${
                activeNavKey === ROUTES.TOOLS
                  ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                  : 'border-transparent hover:bg-[var(--bg)] text-[var(--fg)]'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[var(--gold)] shrink-0" />
              <span>الأدوات التفاعلية</span>
            </Link>

            <Link
              to={ROUTES.GAMES}
              onClick={onCloseMobile}
              aria-current={activeNavKey === ROUTES.GAMES ? 'page' : undefined}
              className={`w-full text-start px-3 py-2 rounded-xl border flex items-center justify-between gap-2 text-sm font-semibold transition-colors min-h-[44px] ${
                activeNavKey === ROUTES.GAMES
                  ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                  : 'border-transparent hover:bg-[var(--bg)] text-[var(--fg)]'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Gamepad2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <span className="truncate">ساحة الألعاب والتحديات</span>
              </span>
              {totalXp > 0 && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)] shrink-0">
                  <bdi dir="ltr">{toArabicDigits(totalXp)} XP</bdi>
                </span>
              )}
            </Link>

            <div className="text-[11px] font-bold text-[var(--muted)] px-2 pt-3 pb-1">
              أبواب الكتاب
            </div>

            {CHAPTERS_INDEX.map((ch) => {
              const target = chapterPath(ch.id);
              const isActive = activeNavKey === target;
              const done = isChapterComplete(ch.id);
              return (
                <Link
                  key={ch.id}
                  to={target}
                  onClick={onCloseMobile}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-start px-2.5 py-2 rounded-xl border flex items-center gap-2.5 transition-colors min-h-[44px] ${
                    isActive
                      ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                      : 'border-transparent hover:bg-[var(--bg)] text-[var(--fg)]'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-bold grid place-items-center shrink-0 ${
                      isActive
                        ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                        : 'bg-[var(--bg)] text-[var(--muted)]'
                    }`}
                  >
                    {toArabicDigits(ch.number)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-[13px] font-semibold leading-snug truncate">
                      {ch.shortTitle}
                    </div>
                    <div className="text-[11px] text-[var(--muted)]">{ch.pages}</div>
                  </div>
                  {done && (
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--idgham)] shrink-0"
                      aria-label="تمت المراجعة"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </aside>
      </>
    );
  }
);

Sidebar.displayName = 'Sidebar';
