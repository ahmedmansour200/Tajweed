import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { BentoHome } from './components/Dashboard/BentoHome';
import { Footer } from './components/Layout/Footer';
import { PageLoader } from './components/Layout/PageLoader';
import { PwaInstallBanner } from './components/Layout/PwaInstallBanner';
import { PwaStatusBar } from './components/Layout/PwaStatusBar';
import { Sidebar } from './components/Layout/Sidebar';
import { TopBar } from './components/Layout/TopBar';
import { CHAPTERS_INDEX, CHAPTERS_META_BY_ID } from './data/chaptersIndex';
import { useFocusMode } from './hooks/useFocusMode';
import { useBeginnerPath } from './hooks/useBeginnerPath';
import { useDailyChallenge } from './hooks/useDailyChallenge';
import { useFlashcardsLeitner } from './hooks/useFlashcardsLeitner';
import { useGameStats } from './hooks/useGameStats';
import { useMistakes } from './hooks/useMistakes';
import { useProgress } from './hooks/useProgress';
import { useTheme } from './hooks/useTheme';
import { chapterPath, getRouteMeta, ROUTES } from './routes';
import { GamesPage } from './pages/GamesPage';
import { BeginnerPage } from './pages/BeginnerPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { ToolsPage } from './pages/ToolsPage';

const ChapterPage = lazy(() => import('./pages/ChapterPage'));
const SearchModal = lazy(() =>
  import('./components/Dashboard/SearchModal').then((m) => ({
    default: m.SearchModal,
  }))
);

const LegacyRouteFallback: React.FC<{ onOpenSearch: () => void }> = ({
  onOpenSearch,
}) => {
  const location = useLocation();
  const slug = location.pathname.replace(/^\/+|\/+$/g, '');
  if (slug && CHAPTERS_META_BY_ID[slug]) {
    return <Navigate to={chapterPath(slug)} replace />;
  }
  return <NotFoundPage onOpenSearch={onOpenSearch} />;
};

export const App: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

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
  const {
    stats: gameStats,
    rank: playerRank,
    recordGameResult,
    recordDailyChallengeResult,
    awardXp,
  } = useGameStats();
  const {
    mistakes,
    recordMistake,
    resolveMistake,
    clearAllMistakes,
  } = useMistakes();
  const flashcardsLeitner = useFlashcardsLeitner();
  const dailyChallenge = useDailyChallenge();
  const beginnerPath = useBeginnerPath();

  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const routeMeta = getRouteMeta(location.pathname);

  useEffect(() => {
    document.title = routeMeta.title;
  }, [routeMeta.title]);

  useEffect(() => {
    if (routeMeta.isHome && isFocusMode) {
      exitFocusMode();
    }
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname, location.hash, routeMeta.isHome, isFocusMode, exitFocusMode]);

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

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);
  const openMobileMenu = useCallback(() => setIsMobileDrawerOpen(true), []);
  const closeMobileMenu = useCallback(() => setIsMobileDrawerOpen(false), []);
  const toggleDesktopSidebar = useCallback(
    () => setIsSidebarCollapsed((prev) => !prev),
    []
  );
  const handleSearchNavigate = useCallback(
    (path: string) => {
      navigate(path);
    },
    [navigate]
  );

  return (
    <div className="flex min-h-screen w-full min-w-0">
      <Sidebar
        activeNavKey={routeMeta.activeNavKey}
        isOpen={isMobileDrawerOpen}
        isCollapsed={isSidebarCollapsed}
        isFocusMode={isFocusMode}
        totalXp={gameStats.totalXp}
        isChapterComplete={isChapterComplete}
        onCloseMobile={closeMobileMenu}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          theme={theme}
          isHome={routeMeta.isHome}
          isChapterRoute={routeMeta.isChapter}
          breadcrumbTitle={routeMeta.breadcrumb}
          isSidebarCollapsed={isSidebarCollapsed}
          isFocusMode={isFocusMode}
          onToggleTheme={toggleTheme}
          onOpenMobileMenu={openMobileMenu}
          onToggleDesktopSidebar={toggleDesktopSidebar}
          onOpenSearch={openSearch}
          onToggleFocusMode={toggleFocusMode}
          onIncreaseFont={increaseFont}
          onDecreaseFont={decreaseFont}
        />

        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 min-w-0">
          <PwaInstallBanner isHome={routeMeta.isHome} isFocusMode={isFocusMode} />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route
                path={ROUTES.HOME}
                element={
                  <BentoHome
                    completedCount={completedCount}
                    totalChapters={totalChapters || CHAPTERS_INDEX.length}
                    percentage={percentage}
                    gameStats={gameStats}
                    flashcardsDueCount={flashcardsLeitner.dueCount}
                    dailyChallenge={dailyChallenge}
                    beginnerCompletedCount={beginnerPath.completedCount}
                    beginnerTotalCount={beginnerPath.totalLessons}
                    isChapterComplete={isChapterComplete}
                    onOpenSearch={openSearch}
                  />
                }
              />
              <Route path="/home" element={<Navigate to={ROUTES.HOME} replace />} />
              <Route
                path={ROUTES.BEGINNER}
                element={
                  <BeginnerPage
                    beginner={beginnerPath}
                    onAwardXpAndStreak={recordDailyChallengeResult}
                    onRecordMistake={recordMistake}
                  />
                }
              />
              <Route
                path="/chapters/:chapterId"
                element={
                  <ChapterPage
                    fontScale={fontScale}
                    isFocusMode={isFocusMode}
                    isChapterComplete={isChapterComplete}
                    onExitFocusMode={exitFocusMode}
                    onToggleComplete={toggleChapterComplete}
                    onOpenSearch={openSearch}
                  />
                }
              />
              <Route
                path={ROUTES.TOOLS}
                element={
                  <ToolsPage
                    flashcardsLeitner={flashcardsLeitner}
                    onAwardXp={awardXp}
                  />
                }
              />
              <Route
                path="/tools/:toolId"
                element={
                  <ToolDetailPage
                    flashcardsLeitner={flashcardsLeitner}
                    onAwardXp={awardXp}
                    onOpenSearch={openSearch}
                  />
                }
              />
              <Route
                path={ROUTES.GAMES}
                element={
                  <GamesPage
                    stats={gameStats}
                    rank={playerRank}
                    mistakes={mistakes}
                    dailyChallenge={dailyChallenge}
                    onRecordResult={recordGameResult}
                    onCompleteDaily={recordDailyChallengeResult}
                    onRecordMistake={recordMistake}
                    onResolveMistake={resolveMistake}
                    onClearMistakes={clearAllMistakes}
                    onAwardXp={awardXp}
                    onOpenSearch={openSearch}
                  />
                }
              />
              <Route
                path={ROUTES.GAMES_DAILY}
                element={
                  <GamesPage
                    stats={gameStats}
                    rank={playerRank}
                    mistakes={mistakes}
                    dailyChallenge={dailyChallenge}
                    onRecordResult={recordGameResult}
                    onCompleteDaily={recordDailyChallengeResult}
                    onRecordMistake={recordMistake}
                    onResolveMistake={resolveMistake}
                    onClearMistakes={clearAllMistakes}
                    onAwardXp={awardXp}
                    onOpenSearch={openSearch}
                  />
                }
              />
              <Route
                path={ROUTES.GAMES_MISTAKES}
                element={
                  <GamesPage
                    stats={gameStats}
                    rank={playerRank}
                    mistakes={mistakes}
                    dailyChallenge={dailyChallenge}
                    onRecordResult={recordGameResult}
                    onCompleteDaily={recordDailyChallengeResult}
                    onRecordMistake={recordMistake}
                    onResolveMistake={resolveMistake}
                    onClearMistakes={clearAllMistakes}
                    onAwardXp={awardXp}
                    onOpenSearch={openSearch}
                  />
                }
              />
              <Route
                path="/games/:gameId"
                element={
                  <GamesPage
                    stats={gameStats}
                    rank={playerRank}
                    mistakes={mistakes}
                    dailyChallenge={dailyChallenge}
                    onRecordResult={recordGameResult}
                    onCompleteDaily={recordDailyChallengeResult}
                    onRecordMistake={recordMistake}
                    onResolveMistake={resolveMistake}
                    onClearMistakes={clearAllMistakes}
                    onAwardXp={awardXp}
                    onOpenSearch={openSearch}
                  />
                }
              />
              <Route
                path="*"
                element={<LegacyRouteFallback onOpenSearch={openSearch} />}
              />
            </Routes>
          </Suspense>

          <Footer />
        </main>
      </div>

      {isSearchOpen && (
        <Suspense fallback={null}>
          <SearchModal
            isOpen={isSearchOpen}
            onClose={closeSearch}
            onNavigate={handleSearchNavigate}
          />
        </Suspense>
      )}

      <PwaStatusBar />
    </div>
  );
};

export default App;
