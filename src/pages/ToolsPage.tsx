import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AudioWaveform, Compass, Sparkles, Table2 } from 'lucide-react';
import { ComparisonTable } from '../components/ComparisonTable';
import { FlashcardsDeck } from '../components/Interactive/FlashcardsDeck';
import { LetterExplorer } from '../components/Interactive/LetterExplorer';
import { MaddExplorer } from '../components/Interactive/MaddExplorer';
import { COMPARISON_ROWS } from '../data/noonMeemData';
import type { FlashcardsLeitnerController } from '../hooks/useFlashcardsLeitner';
import { TOOL_ITEMS, type ToolId } from '../routes';
import { ARABIC_NOUNS, formatArabicCount } from '../utils/arabicPlural';

interface ToolsPageProps {
  flashcardsLeitner: FlashcardsLeitnerController;
  onAwardXp: (amount: number) => void;
}

const TOOL_ICON_MAP: Record<ToolId, React.ReactNode> = {
  letters: <Compass className="w-4 h-4 text-[var(--accent)]" />,
  madd: <AudioWaveform className="w-4 h-4 text-[var(--madd)]" />,
  flashcards: <Sparkles className="w-4 h-4 text-[var(--gold)]" />,
  comparison: <Table2 className="w-4 h-4 text-[var(--izhar)]" />,
};

export const ToolsPage: React.FC<ToolsPageProps> = ({
  flashcardsLeitner,
  onAwardXp,
}) => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <header className="space-y-3">
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
          مختبر التجويد
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--fg)]">
          الأدوات التفاعلية للمراجعة والتطبيق
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)]">
          استكشف أحكام الحروف الهجائية الثمانية والعشرين، وقارن بين أنواع المدود، واختبر حفظك ببطاقات المراجعة السريعة، أو افتح كل أداة في صفحة مستقلة.
        </p>

        <nav
          aria-label="صفحات الأدوات المستقلة"
          className="flex flex-wrap items-center gap-2 pt-1"
        >
          {TOOL_ITEMS.map((tool) => (
            <Link
              key={tool.id}
              to={tool.path}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-full border border-[var(--line)] bg-[var(--surface)] text-xs font-bold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              {TOOL_ICON_MAP[tool.id]}
              <span>{tool.shortTitle}</span>
              {tool.id === 'flashcards' && (
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    flashcardsLeitner.dueCount > 0
                      ? 'bg-[var(--gold-soft)] text-[var(--gold)]'
                      : 't-idgham'
                  }`}
                >
                  {flashcardsLeitner.dueCount > 0
                    ? formatArabicCount(flashcardsLeitner.dueCount, ARABIC_NOUNS.dueCard)
                    : 'مكتمل اليوم'}
                </span>
              )}
              <ArrowLeft className="w-3 h-3 opacity-70" />
            </Link>
          ))}
        </nav>
      </header>

      <LetterExplorer defaultMode="noon" />
      <MaddExplorer />
      <FlashcardsDeck leitner={flashcardsLeitner} onAwardXp={onAwardXp} />

      <section className="pt-2">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h2 className="text-lg font-bold text-[var(--fg)]">
            جدول المقارنة السريعة لأحكام النون والميم
          </h2>
          <Link
            to={TOOL_ITEMS[3].path}
            className="text-xs font-bold text-[var(--accent)] hover:underline inline-flex items-center gap-1"
          >
            <span>فتح في صفحة مستقلة</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>
        <ComparisonTable rows={COMPARISON_ROWS} />
      </section>
    </div>
  );
};

export default ToolsPage;
