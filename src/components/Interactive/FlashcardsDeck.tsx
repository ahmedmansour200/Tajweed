import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Sparkles } from 'lucide-react';
import { FLASHCARDS_DATA } from '../../data/flashcardsData';

export const FlashcardsDeck: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = FLASHCARDS_DATA[index];

  const handleNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % FLASHCARDS_DATA.length);
  };

  const handlePrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 + FLASHCARDS_DATA.length) % FLASHCARDS_DATA.length);
  };

  return (
    <div className="bento-card p-5 sm:p-6" id="flashcards-deck">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[var(--gold)]" />
            <h3 className="text-lg font-bold text-[var(--fg)]">
              بطاقات المراجعة السريعة
            </h3>
          </div>
          <p className="text-sm text-[var(--muted)] mt-0.5">
            اضغط على البطاقة لقلبها واختبار حفظك لأحكام التجويد.
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
          {index + 1} / {FLASHCARDS_DATA.length} · {card.category}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((prev) => !prev)}
        className="w-full text-start flashcard-perspective cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-2xl"
        aria-pressed={flipped}
        aria-label={flipped ? 'عرض السؤال' : 'إظهار الإجابة'}
      >
        <div className={`flashcard-inner${flipped ? ' flipped' : ''}`}>
          {/* Front */}
          <div className="flashcard-face">
            <span className="text-xs font-semibold text-[var(--accent)]">
              السؤال · اضغط للقلب
            </span>
            <p className="text-lg sm:text-xl font-bold text-[var(--fg)] leading-relaxed my-auto py-4">
              {card.front}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
              <RotateCw className="w-3.5 h-3.5" />
              <span>اقلب البطاقة للإجابة</span>
            </div>
          </div>

          {/* Back */}
          <div className="flashcard-face flashcard-back">
            <span className="text-xs font-bold text-[var(--accent)]">
              الإجابة المعتمدة
            </span>
            <div className="my-auto py-3 space-y-2">
              <p className="text-base sm:text-lg font-medium text-[var(--fg)] leading-relaxed">
                {card.back}
              </p>
              {card.example && (
                <p className="q text-[var(--accent)] bg-[var(--surface)] px-3 py-1.5 rounded-xl border border-[var(--line)] inline-block">
                  {card.example}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[var(--accent)]">
              <RotateCw className="w-3.5 h-3.5" />
              <span>اضغط للعودة للسؤال</span>
            </div>
          </div>
        </div>
      </button>

      <div className="flex items-center justify-between gap-3 mt-4">
        <button
          type="button"
          onClick={handlePrev}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer min-h-[42px]"
        >
          <ChevronRight className="w-4 h-4" />
          <span>السابق</span>
        </button>

        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent)] text-white dark:text-[#0B0F14] text-sm font-semibold cursor-pointer min-h-[42px]"
        >
          <RotateCw className="w-4 h-4" />
          <span>{flipped ? 'إخفاء الإجابة' : 'إظهار الإجابة'}</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer min-h-[42px]"
        >
          <span>التالي</span>
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
