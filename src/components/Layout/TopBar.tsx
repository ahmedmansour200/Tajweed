import React from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  Home,
  Menu,
  Moon,
  PanelRightClose,
  PanelRightOpen,
  Search,
  Sun,
} from 'lucide-react';
import { ROUTES } from '../../routes';
import type { ThemeMode } from '../../types/tajweed';

interface TopBarProps {
  theme: ThemeMode;
  isHome: boolean;
  isChapterRoute: boolean;
  breadcrumbTitle?: string;
  isSidebarCollapsed: boolean;
  isFocusMode: boolean;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onToggleDesktopSidebar: () => void;
  onOpenSearch: () => void;
  onToggleFocusMode: () => void;
  onIncreaseFont: () => void;
  onDecreaseFont: () => void;
}

export const TopBar: React.FC<TopBarProps> = React.memo(
  ({
    theme,
    isHome,
    isChapterRoute,
    breadcrumbTitle,
    isSidebarCollapsed,
    isFocusMode,
    onToggleTheme,
    onOpenMobileMenu,
    onToggleDesktopSidebar,
    onOpenSearch,
    onToggleFocusMode,
    onIncreaseFont,
    onDecreaseFont,
  }) => {
    if (isFocusMode) return null;

    return (
      <header className="sticky top-0 z-30 bg-[var(--surface)]/95 backdrop-blur-xs border-b border-[var(--line)]">
        <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="فتح فهرس الأبواب"
            className="lg:hidden min-w-[44px] min-h-[44px] grid place-items-center rounded-xl border border-[var(--line)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onToggleDesktopSidebar}
            aria-label={isSidebarCollapsed ? 'إظهار الفهرس الجانبي' : 'إخفاء الفهرس الجانبي'}
            className="hidden lg:grid place-items-center min-w-[44px] min-h-[44px] rounded-xl border border-[var(--line)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer shrink-0"
          >
            {isSidebarCollapsed ? (
              <PanelRightOpen className="w-4 h-4" />
            ) : (
              <PanelRightClose className="w-4 h-4" />
            )}
          </button>

          {!isHome && (
            <div className="flex items-center gap-2 min-w-0">
              <Link
                to={ROUTES.HOME}
                className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] min-w-[44px] rounded-xl border border-[var(--line)] bg-[var(--bg)] text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] shrink-0"
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">الرئيسية</span>
              </Link>
              {breadcrumbTitle && (
                <span className="text-xs sm:text-sm font-semibold text-[var(--muted)] truncate hidden md:inline">
                  / {breadcrumbTitle}
                </span>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex-1 min-w-0 max-w-md ms-auto flex items-center gap-2 px-3.5 min-h-[44px] rounded-full border border-[var(--line)] bg-[var(--bg)] text-xs sm:text-sm text-[var(--muted)] hover:border-[var(--accent)] cursor-pointer text-start"
          >
            <Search className="w-4 h-4 shrink-0 text-[var(--accent)]" />
            <span className="sm:hidden">ابحث…</span>
            <span className="hidden sm:inline truncate">ابحث في الأبواب والأحكام...</span>
          </button>

          {isChapterRoute && (
            <div className="hidden sm:flex items-center gap-1 border border-[var(--line)] bg-[var(--bg)] rounded-xl p-0.5">
              <button
                type="button"
                onClick={onDecreaseFont}
                aria-label="تصغير الخط"
                title="تصغير الخط"
                className="min-w-[44px] min-h-[44px] grid place-items-center text-xs font-bold rounded-lg hover:bg-[var(--surface)] cursor-pointer"
              >
                أ-
              </button>
              <button
                type="button"
                onClick={onIncreaseFont}
                aria-label="تكبير الخط"
                title="تكبير الخط"
                className="min-w-[44px] min-h-[44px] grid place-items-center text-xs font-bold rounded-lg hover:bg-[var(--surface)] cursor-pointer"
              >
                أ+
              </button>
            </div>
          )}

          {isChapterRoute && (
            <button
              type="button"
              onClick={onToggleFocusMode}
              title="وضع التركيز"
              aria-label="وضع التركيز"
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] min-w-[44px] rounded-xl border border-[var(--line)] bg-[var(--bg)] text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer shrink-0"
            >
              <Eye className="w-4 h-4 text-[var(--accent)]" />
              <span className="hidden md:inline">وضع التركيز</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
            className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] min-w-[44px] rounded-xl border border-[var(--line)] bg-[var(--bg)] text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[var(--gold)]" />
            ) : (
              <Moon className="w-4 h-4 text-[var(--accent)]" />
            )}
            <span className="hidden sm:inline">{theme === 'dark' ? 'نهاري' : 'ليلي'}</span>
          </button>
        </div>
      </header>
    );
  }
);

TopBar.displayName = 'TopBar';
