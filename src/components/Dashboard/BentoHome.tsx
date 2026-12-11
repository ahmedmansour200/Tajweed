import React, { useState } from 'react';
import {
  ArrowLeft,
  AudioWaveform,
  BookOpen,
  CheckCircle2,
  Compass,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  CATEGORY_TABS,
  CHAPTERS_INDEX,
  TOOLS_ROUTE_ID,
} from '../../data/chaptersIndex';
import type { ChapterCategory } from '../../types/tajweed';

interface BentoHomeProps {
  completedCount: number;
  totalChapters: number;
  percentage: number;
  isChapterComplete: (id: string) => boolean;
  onNavigate: (routeId: string, anchorId?: string) => void;
  onOpenSearch: () => void;
}

export const BentoHome: React.FC<BentoHomeProps> = ({
  completedCount,
  totalChapters,
  percentage,
  isChapterComplete,
  onNavigate,
  onOpenSearch,
}) => {
  const [activeCategory, setActiveCategory] = useState<ChapterCategory>('الكل');

  const filteredChapters =
    activeCategory === 'الكل'
      ? CHAPTERS_INDEX
      : CHAPTERS_INDEX.filter((ch) => ch.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Row 1: Hero Bento (2 cols) + Progress Tracker Bento (1 col) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bento-card p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>مرجع تفاعلي برواية حفص عن عاصم</span>
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--fg)] mt-3 leading-tight">
              غاية المريد في علم التجويد
            </h1>
            <p className="text-sm sm:text-base text-[var(--muted)] mt-2 max-w-2xl">
              ملخص منظم وتفاعلي لجميع أبواب كتاب فضيلة الشيخ عطية قابل نصر (١٦ بابًا)،
              مع مستكشف الحروف الـ ٢٨، ودليل المدود، وبطاقات المراجعة السريعة.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] text-sm sm:text-base text-[var(--muted)] hover:border-[var(--accent)] transition-colors cursor-pointer text-start"
          >
            <Search className="w-5 h-5 text-[var(--accent)] shrink-0" />
            <span className="flex-1 truncate">
              ابحث فورًا في الأبواب، الأحكام، المصطلحات، أو الأمثلة القرآنية...
            </span>
            <kbd className="hidden sm:inline-block text-xs px-2 py-0.5 rounded-md border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]">
              Ctrl+K
            </kbd>
          </button>
        </div>

        <div className="bento-card p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-[var(--muted)]">
                تقدم المراجعة
              </span>
              <div className="text-3xl font-bold text-[var(--accent)] mt-1">
                {completedCount} <span className="text-lg text-[var(--muted)]">/ {totalChapters}</span>
              </div>
              <p className="text-xs text-[var(--muted)] mt-1">
                أبواب مُراجعة ومحفوظة تلقائيًا
              </p>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center font-bold text-sm">
              {percentage}%
            </div>
          </div>

          <div className="space-y-2">
            <div
              className="w-full h-2.5 rounded-full bg-[var(--bg)] overflow-hidden border border-[var(--line)]"
              role="progressbar"
              aria-valuenow={percentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="نسبة إنجاز الأبواب"
            >
              <div
                className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full t-izhar">
                إظهار
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full t-idgham">
                إدغام
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full t-iqlab">
                إقلاب
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full t-ikhfa">
                إخفاء
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full t-madd">
                مدود
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full t-qalqalah">
                قلقلة
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Row 2: Interactive Tools Bento Row */}
      <section aria-label="الأدوات التفاعلية">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="text-lg sm:text-xl font-bold text-[var(--fg)]">
            الأدوات التفاعلية السريعة
          </h2>
          <button
            type="button"
            onClick={() => onNavigate(TOOLS_ROUTE_ID)}
            className="text-xs sm:text-sm font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>فتح المختبر الكامل</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => onNavigate(TOOLS_ROUTE_ID, 'letter-explorer')}
            className="bento-card p-5 text-start hover:shadow-md hover:border-[var(--accent)]/40 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center mb-3">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--fg)] group-hover:text-[var(--accent)]">
              مستكشف الحروف (٢٨ حرفًا)
            </h3>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
              اعرف حكم كل حرف في النون والميم واللام القمرية والشمسية ومخرجه وصفاته.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(TOOLS_ROUTE_ID, 'madd-explorer')}
            className="bento-card p-5 text-start hover:shadow-md hover:border-[var(--madd)]/40 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl t-madd grid place-items-center mb-3">
              <AudioWaveform className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--fg)] group-hover:text-[var(--madd)]">
              دليل المدود السريع
            </h3>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
              مقارنة فورية لأنواع المدود، أسبابها (همز/سكون)، وحكمها، ومقدارها بالحركات.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(TOOLS_ROUTE_ID, 'flashcards-deck')}
            className="bento-card p-5 text-start hover:shadow-md hover:border-[var(--gold)]/50 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-[var(--gold-soft)] text-[var(--gold)] grid place-items-center mb-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--fg)] group-hover:text-[var(--gold)]">
              بطاقات المراجعة السريعة
            </h3>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
              اختبر حفظك للتعريفات ومجموعات الحروف ومستثنيات رواية حفص.
            </p>
          </button>
        </div>
      </section>

      {/* Row 3: 16 Chapters Bento Grid + Category Filter Tabs */}
      <section aria-label="أبواب الكتاب الستة عشر">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-[var(--fg)]">
            أبواب الكتاب ({filteredChapters.length})
          </h2>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="تصنيف الأبواب"
          >
            {CATEGORY_TABS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] border-[var(--accent)] text-white dark:text-[#0B0F14]'
                      : 'bg-[var(--surface)] border-[var(--line)] text-[var(--muted)] hover:border-[var(--accent)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredChapters.map((ch) => {
            const done = isChapterComplete(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigate(ch.id)}
                className="bento-card p-5 text-start hover:shadow-md hover:border-[var(--accent)]/40 transition-all cursor-pointer flex flex-col justify-between gap-4 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                      {ch.numLabel}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-[var(--muted)]">{ch.pages}</span>
                      {done && (
                        <CheckCircle2
                          className="w-4 h-4 text-[var(--idgham)]"
                          aria-label="مُراجع"
                        />
                      )}
                    </div>
                  </div>

                  <h3 className="font-bold text-base sm:text-lg text-[var(--fg)] mt-2.5 group-hover:text-[var(--accent)] leading-snug">
                    {ch.title}
                  </h3>
                </div>

                {ch.topicTags && ch.topicTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {ch.topicTags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-[var(--bg)] border border-[var(--line)] text-[var(--muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
