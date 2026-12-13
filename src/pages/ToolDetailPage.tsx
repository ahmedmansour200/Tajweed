import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, AudioWaveform, Compass, Sparkles, Table2 } from 'lucide-react';
import { ComparisonTable } from '../components/ComparisonTable';
import { FlashcardsDeck } from '../components/Interactive/FlashcardsDeck';
import { LetterExplorer } from '../components/Interactive/LetterExplorer';
import { MaddExplorer } from '../components/Interactive/MaddExplorer';
import { COMPARISON_ROWS } from '../data/noonMeemData';
import type { FlashcardsLeitnerController } from '../hooks/useFlashcardsLeitner';
import { isToolId, ROUTES, TOOL_ITEMS, TOOL_ITEMS_BY_ID, type ToolId } from '../routes';
import { ARABIC_NOUNS, formatArabicCount } from '../utils/arabicPlural';
import { NotFoundPage } from './NotFoundPage';

interface ToolDetailPageProps {
  flashcardsLeitner: FlashcardsLeitnerController;
  onAwardXp: (amount: number) => void;
  onOpenSearch?: () => void;
}

const TOOL_ICON_MAP: Record<ToolId, React.ReactNode> = {
  letters: <Compass className="w-4 h-4" />,
  madd: <AudioWaveform className="w-4 h-4" />,
  flashcards: <Sparkles className="w-4 h-4" />,
  comparison: <Table2 className="w-4 h-4" />,
};

export const ToolDetailPage: React.FC<ToolDetailPageProps> = ({
  flashcardsLeitner,
  onAwardXp,
  onOpenSearch,
}) => {
  const { toolId } = useParams<{ toolId: string }>();

  if (!isToolId(toolId)) {
    return <NotFoundPage onOpenSearch={onOpenSearch} />;
  }

  const meta = TOOL_ITEMS_BY_ID[toolId];

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={ROUTES.TOOLS}
          className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة لمختبر الأدوات</span>
        </Link>

        <nav aria-label="التنقل بين الأدوات" className="flex flex-wrap gap-1.5">
          {TOOL_ITEMS.map((item) => {
            const active = item.id === toolId;
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-full text-xs font-bold border transition-colors ${
                  active
                    ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--on-accent)]'
                    : 'bg-[var(--surface)] border-[var(--line)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--fg)]'
                }`}
              >
                {TOOL_ICON_MAP[item.id]}
                <span>{item.shortTitle}</span>
                {item.id === 'flashcards' && (
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      active
                        ? 'bg-white/20 text-[var(--on-accent)]'
                        : flashcardsLeitner.dueCount > 0
                        ? 'bg-[var(--gold-soft)] text-[var(--gold)]'
                        : 't-idgham'
                    }`}
                  >
                    {flashcardsLeitner.dueCount > 0
                      ? formatArabicCount(flashcardsLeitner.dueCount, ARABIC_NOUNS.dueCard)
                      : 'مكتمل اليوم'}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)]">
          {meta.title}
        </h1>
        <p className="text-sm text-[var(--muted)] mt-1">{meta.description}</p>
      </header>

      {toolId === 'letters' && <LetterExplorer defaultMode="noon" />}
      {toolId === 'madd' && <MaddExplorer />}
      {toolId === 'flashcards' && (
        <FlashcardsDeck leitner={flashcardsLeitner} onAwardXp={onAwardXp} />
      )}
      {toolId === 'comparison' && <ComparisonTable rows={COMPARISON_ROWS} />}
    </div>
  );
};

export default ToolDetailPage;
