import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Minimize2,
} from 'lucide-react';
import { CHAPTERS_INDEX } from '../../data/chaptersIndex';
import type { ChapterContent } from '../../types/tajweed';
import { formatArabicCount } from '../../utils/arabicPlural';
import { ComparisonTable } from '../ComparisonTable';
import { ExampleTable } from '../ExampleTable';
import { LetterExplorer } from '../Interactive/LetterExplorer';
import { MaddExplorer } from '../Interactive/MaddExplorer';
import { RichText } from '../RichText';
import { RuleCard } from '../RuleCard';
import { VerseBox } from '../VerseBox';
import { NoteBox } from './NoteBox';

interface ChapterViewProps {
  chapter: ChapterContent;
  fontScale: number;
  isFocusMode: boolean;
  isCompleted: boolean;
  onExitFocusMode: () => void;
  onToggleComplete: (id: string) => void;
  onNavigate: (chapterId: string) => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  fontScale,
  isFocusMode,
  isCompleted,
  onExitFocusMode,
  onToggleComplete,
  onNavigate,
}) => {
  const { meta, lead, toc, blocks } = chapter;
  const location = useLocation();

  useEffect(() => {
    const rawHash = location.hash.replace(/^#/, '');
    if (!rawHash) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(rawHash);
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const highlightTarget = el.closest('article') ?? el;
      highlightTarget.classList.remove('section-highlight');
      void highlightTarget.offsetWidth;
      highlightTarget.classList.add('section-highlight');
      window.setTimeout(() => {
        highlightTarget.classList.remove('section-highlight');
      }, 2100);
    }, 80);

    return () => window.clearTimeout(timer);
  }, [chapter.meta.id, location.hash]);

  const currentIndex = CHAPTERS_INDEX.findIndex((c) => c.id === meta.id);
  const prevChapter = currentIndex > 0 ? CHAPTERS_INDEX[currentIndex - 1] : null;
  const nextChapter =
    currentIndex >= 0 && currentIndex < CHAPTERS_INDEX.length - 1
      ? CHAPTERS_INDEX[currentIndex + 1]
      : null;

  const rulesCount = blocks.filter((b) => b.type === 'rule').length;
  const versesCount = blocks.filter((b) => b.type === 'verse').length;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article
      className={`mx-auto ${isFocusMode ? 'max-w-3xl py-6' : 'max-w-4xl'}`}
      style={{ fontSize: `${fontScale}rem` }}
    >
      {isFocusMode && (
        <button
          type="button"
          onClick={onExitFocusMode}
          className="fixed bottom-5 start-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--accent)] text-[var(--on-accent)] shadow-lg text-sm font-bold cursor-pointer hover:opacity-95"
        >
          <Minimize2 className="w-4 h-4" />
          <span>إنهاء وضع التركيز</span>
        </button>
      )}

      {/* Chapter Header + Top Bento Summary Row */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
            {meta.numLabel}
          </span>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]">
            {meta.pages}
          </span>
          {meta.category && (
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
              {meta.category}
            </span>
          )}
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--fg)] leading-tight">
          {meta.title}
        </h1>

        {lead && (
          <p className="text-sm sm:text-base text-[var(--muted)] max-w-3xl leading-relaxed">
            <RichText segments={lead} />
          </p>
        )}

        {/* Top Bento Summary Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
          <div className="bento-card p-3.5 flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-[var(--accent)] shrink-0" />
            <div>
              <div className="text-xs text-[var(--muted)]">مباحث الباب</div>
              <div className="text-sm font-bold text-[var(--fg)]">
                {rulesCount > 0
                  ? formatArabicCount(rulesCount, {
                      singular: 'محور رئيسي واحد',
                      dual: 'محوران رئيسيان',
                      plural: 'محاور رئيسية',
                      accusative: 'محورًا رئيسيًا',
                    })
                  : 'ملخص شامل'}
              </div>
            </div>
          </div>

          <div className="bento-card p-3.5">
            <div className="text-xs text-[var(--muted)]">شواهد المتون</div>
            <div className="text-sm font-bold text-[var(--gold)]">
              {versesCount > 0
                ? formatArabicCount(versesCount, {
                    singular: 'بيت واحد مضبوط',
                    dual: 'بيتان مضبوطان',
                    plural: 'أبيات مضبوطة',
                    accusative: 'بيتًا مضبوطًا',
                  })
                : 'أمثلة قرآنية موثقة'}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(meta.id)}
            className={`col-span-2 sm:col-span-1 bento-card p-3.5 min-h-[44px] flex items-center justify-center gap-2 text-sm font-bold cursor-pointer transition-colors ${
              isCompleted
                ? 't-idgham border-[var(--idgham)]/40'
                : 'hover:border-[var(--accent)] text-[var(--fg)]'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>تمت مراجعة الباب ✓</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>تحديد الباب كمُراجع</span>
              </>
            )}
          </button>
        </div>

        {toc.length > 1 && (
          <div className="flex flex-wrap gap-2 pt-1" aria-label="محتويات الباب">
            {toc.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="px-3.5 py-2 min-h-[44px] rounded-full border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Chapter Content Blocks */}
      <div className="mt-4">
        {blocks.map((block, idx) => {
          if (block.type === 'definitions') {
            return (
              <section
                key={idx}
                id={idx === 0 ? 'noon-defs' : undefined}
                className="mt-5"
              >
                {block.heading && (
                  <h3 className="text-lg font-bold text-[var(--fg)] mb-3">
                    {block.heading}
                  </h3>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {block.items.map((card, cIdx) => (
                    <div key={cIdx} className="bento-card p-4 sm:p-5">
                      <h3 className="text-base font-bold text-[var(--accent)]">
                        {card.title}
                      </h3>
                      {card.paragraphs.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="mt-2 text-sm sm:text-base leading-relaxed"
                        >
                          <RichText segments={para} />
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (block.type === 'rule') {
            return (
              <RuleCard
                key={block.rule.id ?? idx}
                rule={block.rule}
                bottomSubCardsHeading={block.bottomSubCardsHeading}
                bottomSubCards={block.bottomSubCards}
              />
            );
          }

          if (block.type === 'verse') {
            return <VerseBox key={block.verse.id} verse={block.verse} />;
          }

          if (block.type === 'note') {
            return <NoteBox key={idx} note={block.note} />;
          }

          if (block.type === 'table') {
            return (
              <section key={idx} className="mt-5">
                {block.title && (
                  <h3 className="text-lg font-bold text-[var(--fg)] mb-2">
                    {block.title}
                  </h3>
                )}
                <ExampleTable data={block.table} variant="izhar" solo />
              </section>
            );
          }

          if (block.type === 'subcards') {
            return (
              <section key={idx} className="mt-5">
                {block.heading && (
                  <h3 className="text-lg font-bold text-[var(--fg)] mb-2">
                    {block.heading}
                  </h3>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {block.items.map((sub, sIdx) => (
                    <div key={sIdx} className="bento-card p-4">
                      <h4
                        className="text-sm font-bold mb-1.5"
                        style={{ color: `var(--${sub.variant ?? 'izhar'})` }}
                      >
                        {sub.title}
                      </h4>
                      {sub.segments && (
                        <p className="text-sm sm:text-base">
                          <RichText segments={sub.segments} />
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (block.type === 'comparison') {
            return (
              <section key={idx} id="compare-table" className="mt-6">
                {block.title && (
                  <h3 className="text-lg font-bold text-[var(--fg)] mb-2">
                    {block.title}
                  </h3>
                )}
                <ComparisonTable rows={block.rows} />
              </section>
            );
          }

          if (block.type === 'letterExplorer') {
            return (
              <LetterExplorer key={idx} defaultMode={block.defaultMode} />
            );
          }

          if (block.type === 'maddExplorer') {
            return <MaddExplorer key={idx} />;
          }

          return null;
        })}
      </div>

      {/* Bottom Completion Button + Prev / Next Chapter Bento Cards */}
      <div className="mt-8 space-y-4">
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => onToggleComplete(meta.id)}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl border text-sm sm:text-base font-bold cursor-pointer transition-colors ${
              isCompleted
                ? 't-idgham border-[var(--idgham)]/40'
                : 'bg-[var(--accent)] border-[var(--accent)] text-[var(--on-accent)]'
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>
              {isCompleted ? 'تمت مراجعة هذا الباب ✓' : 'تحديد الباب كمُراجع ✓'}
            </span>
          </button>
        </div>

        <nav
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          aria-label="التنقل بين الأبواب"
        >
          {prevChapter ? (
            <button
              type="button"
              onClick={() => onNavigate(prevChapter.id)}
              className="bento-card p-4 text-start hover:border-[var(--accent)] hover:shadow-sm transition-all cursor-pointer flex items-center gap-3"
            >
              <ArrowRight className="w-5 h-5 text-[var(--accent)] shrink-0" />
              <div>
                <div className="text-xs font-semibold text-[var(--accent)]">
                  الباب السابق
                </div>
                <div className="text-sm font-bold text-[var(--fg)]">
                  {prevChapter.shortTitle}
                </div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextChapter && (
            <button
              type="button"
              onClick={() => onNavigate(nextChapter.id)}
              className="bento-card p-4 text-end hover:border-[var(--accent)] hover:shadow-sm transition-all cursor-pointer flex items-center justify-end gap-3"
            >
              <div>
                <div className="text-xs font-semibold text-[var(--accent)]">
                  الباب التالي
                </div>
                <div className="text-sm font-bold text-[var(--fg)]">
                  {nextChapter.shortTitle}
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-[var(--accent)] shrink-0" />
            </button>
          )}
        </nav>
      </div>
    </article>
  );
};
