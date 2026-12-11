import React from 'react';
import { CheckCircle2, Home, Sparkles, X } from 'lucide-react';
import {
  CHAPTERS_INDEX,
  HOME_ROUTE_ID,
  TOOLS_ROUTE_ID,
} from '../../data/chaptersIndex';

interface SidebarProps {
  activeRoute: string;
  isOpen: boolean;
  isCollapsed: boolean;
  isFocusMode: boolean;
  isChapterComplete: (id: string) => boolean;
  onSelectRoute: (routeId: string) => void;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeRoute,
  isOpen,
  isCollapsed,
  isFocusMode,
  isChapterComplete,
  onSelectRoute,
  onCloseMobile,
}) => {
  if (isFocusMode) return null;

  const handleSelect = (id: string) => {
    onSelectRoute(id);
    onCloseMobile();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/45 z-40 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="فهرس أبواب الكتاب"
        className={`fixed lg:sticky top-0 inset-y-0 start-0 z-50 lg:z-20 h-screen bg-[var(--surface)] border-e border-[var(--line)] flex flex-col transition-all duration-200 ${
          isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        } ${isCollapsed ? 'lg:w-0 lg:overflow-hidden lg:border-e-0' : 'w-[285px] shrink-0'}`}
      >
        <div className="px-4 py-3.5 border-b border-[var(--line)] flex items-center justify-between gap-2">
          <div>
            <div className="font-display text-2xl font-bold text-[var(--accent)] leading-tight">
              غاية المريد
            </div>
            <div className="text-xs text-[var(--muted)]">
              في علم التجويد · ١٦ بابًا
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="إغلاق القائمة"
            className="lg:hidden p-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] text-[var(--fg)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
          <button
            type="button"
            onClick={() => handleSelect(HOME_ROUTE_ID)}
            aria-current={activeRoute === HOME_ROUTE_ID ? 'page' : undefined}
            className={`w-full text-start px-3 py-2 rounded-xl border flex items-center gap-2.5 text-sm font-semibold cursor-pointer transition-colors ${
              activeRoute === HOME_ROUTE_ID
                ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent hover:bg-[var(--bg)] text-[var(--fg)]'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>الرئيسية (لوحة الأبواب)</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect(TOOLS_ROUTE_ID)}
            aria-current={activeRoute === TOOLS_ROUTE_ID ? 'page' : undefined}
            className={`w-full text-start px-3 py-2 rounded-xl border flex items-center gap-2.5 text-sm font-semibold cursor-pointer transition-colors ${
              activeRoute === TOOLS_ROUTE_ID
                ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent hover:bg-[var(--bg)] text-[var(--fg)]'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[var(--gold)] shrink-0" />
            <span>الأدوات التفاعلية</span>
          </button>

          <div className="text-[11px] font-bold text-[var(--muted)] px-2 pt-3 pb-1">
            أبواب الكتاب
          </div>

          {CHAPTERS_INDEX.map((ch) => {
            const isActive = activeRoute === ch.id;
            const done = isChapterComplete(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleSelect(ch.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-start px-2.5 py-2 rounded-xl border flex items-center gap-2.5 cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                    : 'border-transparent hover:bg-[var(--bg)] text-[var(--fg)]'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-lg text-xs font-bold grid place-items-center shrink-0 ${
                    isActive
                      ? 'bg-[var(--accent)] text-white dark:text-[#0B0F14]'
                      : 'bg-[var(--bg)] text-[var(--muted)]'
                  }`}
                >
                  {ch.number}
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
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
};
