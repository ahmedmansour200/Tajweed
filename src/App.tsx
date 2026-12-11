import React, { useCallback, useEffect, useState } from 'react';
import { ComparisonTable } from './components/ComparisonTable';
import { ChapterView } from './components/Content/ChapterView';
import { BentoHome } from './components/Dashboard/BentoHome';
import { SearchModal } from './components/Dashboard/SearchModal';
import { FlashcardsDeck } from './components/Interactive/FlashcardsDeck';
import { LetterExplorer } from './components/Interactive/LetterExplorer';
import { MaddExplorer } from './components/Interactive/MaddExplorer';
import { Footer } from './components/Layout/Footer';
import { Sidebar } from './components/Layout/Sidebar';
import { TopBar } from './components/Layout/TopBar';
import { CHAPTERS_BY_ID } from './data/chapters';
import { HOME_ROUTE_ID, TOOLS_ROUTE_ID } from './data/chaptersIndex';
import { COMPARISON_ROWS } from './data/noonMeemData';
import { useFocusMode } from './hooks/useFocusMode';
import { useProgress } from './hooks/useProgress';
import { useTheme } from './hooks/useTheme';

function parseRouteFromHash(): string {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (raw === TOOLS_ROUTE_ID || CHAPTERS_BY_ID[raw]) {
    return raw;
  }
  return HOME_ROUTE_ID;
}

export const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const {
    completedCount,
    totalChapters,
    percentage,
    toggleChapterComplete,
    isChapterComplete,
  } = useProgress();
  const {
    isFocusMode,
    fontScale,
    toggleFocusMode,
    exitFocusMode,
    increaseFont,
    decreaseFont,
  } = useFocusMode();

  const [activeRoute, setActiveRoute] = useState<string>(parseRouteFromHash);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setActiveRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateTo = useCallback(
    (routeId: string, anchorId?: string) => {
      setActiveRoute(routeId);
      window.location.hash = `#/${routeId}`;
      if (routeId === HOME_ROUTE_ID && isFocusMode) {
        exitFocusMode();
      }
      if (anchorId) {
        setTimeout(() => {
          const el = document.getElementById(anchorId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [exitFocusMode, isFocusMode]
  );

  const activeChapter = CHAPTERS_BY_ID[activeRoute];
  const breadcrumbTitle =
    activeRoute === TOOLS_ROUTE_ID
      ? 'الأدوات التفاعلية'
      : activeChapter?.meta.shortTitle;

  return (
    <div className="flex min-h-screen w-full min-w-0">
      <Sidebar
        activeRoute={activeRoute}
        isOpen={isMobileDrawerOpen}
        isCollapsed={isSidebarCollapsed}
        isFocusMode={isFocusMode}
        isChapterComplete={isChapterComplete}
        onSelectRoute={navigateTo}
        onCloseMobile={() => setIsMobileDrawerOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          theme={theme}
          activeRoute={activeRoute}
          breadcrumbTitle={breadcrumbTitle}
          isSidebarCollapsed={isSidebarCollapsed}
          isFocusMode={isFocusMode}
          onToggleTheme={toggleTheme}
          onOpenMobileMenu={() => setIsMobileDrawerOpen(true)}
          onToggleDesktopSidebar={() => setIsSidebarCollapsed((prev) => !prev)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onNavigateHome={() => navigateTo(HOME_ROUTE_ID)}
          onToggleFocusMode={toggleFocusMode}
          onIncreaseFont={increaseFont}
          onDecreaseFont={decreaseFont}
        />

        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 min-w-0">
          {activeRoute === HOME_ROUTE_ID && (
            <BentoHome
              completedCount={completedCount}
              totalChapters={totalChapters}
              percentage={percentage}
              isChapterComplete={isChapterComplete}
              onNavigate={navigateTo}
              onOpenSearch={() => setIsSearchOpen(true)}
            />
          )}

          {activeRoute === TOOLS_ROUTE_ID && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <header>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  مختبر التجويد
                </span>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--fg)] mt-3">
                  الأدوات التفاعلية للمراجعة والتطبيق
                </h1>
                <p className="text-sm sm:text-base text-[var(--muted)] mt-1">
                  استكشف أحكام الحروف الهجائية الثمانية والعشرين، وقارن بين أنواع
                  المدود، واختبر حفظك ببطاقات المراجعة السريعة.
                </p>
              </header>

              <LetterExplorer defaultMode="noon" />
              <MaddExplorer />
              <FlashcardsDeck />

              <section className="pt-2">
                <h2 className="text-lg font-bold text-[var(--fg)] mb-2">
                  جدول المقارنة السريعة لأحكام النون والميم
                </h2>
                <ComparisonTable rows={COMPARISON_ROWS} />
              </section>
            </div>
          )}

          {activeChapter && (
            <ChapterView
              chapter={activeChapter}
              fontScale={fontScale}
              isFocusMode={isFocusMode}
              isCompleted={isChapterComplete(activeChapter.meta.id)}
              onExitFocusMode={exitFocusMode}
              onToggleComplete={toggleChapterComplete}
              onNavigate={navigateTo}
            />
          )}

          <Footer />
        </main>
      </div>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={navigateTo}
      />
    </div>
  );
};

export default App;
