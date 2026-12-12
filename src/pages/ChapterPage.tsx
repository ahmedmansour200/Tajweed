import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChapterView } from '../components/Content/ChapterView';
import { PageLoader } from '../components/Layout/PageLoader';
import { getCachedChapter, loadChapterById } from '../data/chapters/loader';
import { CHAPTERS_META_BY_ID } from '../data/chaptersIndex';
import { chapterPath } from '../routes';
import type { ChapterContent } from '../types/tajweed';
import { NotFoundPage } from './NotFoundPage';

interface ChapterPageProps {
  fontScale: number;
  isFocusMode: boolean;
  isChapterComplete: (id: string) => boolean;
  onExitFocusMode: () => void;
  onToggleComplete: (id: string) => void;
  onOpenSearch?: () => void;
}

export const ChapterPage: React.FC<ChapterPageProps> = ({
  fontScale,
  isFocusMode,
  isChapterComplete,
  onExitFocusMode,
  onToggleComplete,
  onOpenSearch,
}) => {
  const { chapterId } = useParams<{ chapterId: string }>();
  const navigate = useNavigate();

  const isValidId = Boolean(chapterId && CHAPTERS_META_BY_ID[chapterId]);

  const [chapter, setChapter] = useState<ChapterContent | null>(() =>
    chapterId ? getCachedChapter(chapterId) ?? null : null
  );

  useEffect(() => {
    if (!chapterId || !isValidId) {
      setChapter(null);
      return;
    }

    const cached = getCachedChapter(chapterId);
    if (cached) {
      setChapter(cached);
      return;
    }

    let cancelled = false;
    setChapter(null);
    loadChapterById(chapterId).then((loaded) => {
      if (!cancelled) {
        setChapter(loaded);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [chapterId, isValidId]);

  if (!chapterId || !isValidId) {
    return <NotFoundPage onOpenSearch={onOpenSearch} />;
  }

  if (!chapter) {
    return <PageLoader label={`جارٍ تحميل ${CHAPTERS_META_BY_ID[chapterId].shortTitle}...`} />;
  }

  return (
    <ChapterView
      chapter={chapter}
      fontScale={fontScale}
      isFocusMode={isFocusMode}
      isCompleted={isChapterComplete(chapter.meta.id)}
      onExitFocusMode={onExitFocusMode}
      onToggleComplete={onToggleComplete}
      onNavigate={(id) => navigate(chapterPath(id))}
    />
  );
};

export default ChapterPage;
