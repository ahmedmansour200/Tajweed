import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  AudioWaveform,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Compass,
  Flame,
  Gamepad2,
  GraduationCap,
  Layers,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CATEGORY_TABS, CHAPTERS_INDEX } from '../../data/chaptersIndex';
import { GAMES_META, type GameId } from '../../data/gamesMeta';
import type { DailyChallengeController } from '../../hooks/useDailyChallenge';
import type { GameStatsState } from '../../hooks/useGameStats';
import { chapterPath, gamePath, ROUTES } from '../../routes';
import type { ChapterCategory } from '../../types/tajweed';
import { ARABIC_NOUNS, formatArabicCount, formatArabicPercent, toArabicDigits } from '../../utils/arabicPlural';
import { DAILY_CHALLENGE_QUESTION_COUNT } from '../../utils/dailyChallengeGenerator';

interface BentoHomeProps {
  completedCount: number;
  totalChapters: number;
  percentage: number;
  gameStats: GameStatsState;
  flashcardsDueCount: number;
  dailyChallenge: DailyChallengeController;
  beginnerCompletedCount: number;
  beginnerTotalCount: number;
  isChapterComplete: (id: string) => boolean;
  onOpenSearch: () => void;
}

const QUICK_GAME_ICONS: Record<GameId, React.ReactNode> = {
  'speed-rule': <Zap className="w-3.5 h-3.5 text-[var(--izhar)]" />,
  'letter-sorter': <Layers className="w-3.5 h-3.5 text-[var(--idgham)]" />,
  'madd-harakat': <AudioWaveform className="w-3.5 h-3.5 text-[var(--madd)]" />,
  'hafs-traps': <AlertTriangle className="w-3.5 h-3.5 text-[var(--ikhfa)]" />,
};

const QUICK_RULE_PILLS = [
  { label: 'إظهار', className: 't-izhar', to: `${chapterPath('noon')}#izhar` },
  { label: 'إدغام', className: 't-idgham', to: `${chapterPath('noon')}#idgham` },
  { label: 'إقلاب', className: 't-iqlab', to: `${chapterPath('noon')}#iqlab` },
  { label: 'إخفاء', className: 't-ikhfa', to: `${chapterPath('noon')}#ikhfa` },
  { label: 'مدود', className: 't-madd', to: `${chapterPath('madd')}#madd-farie` },
  { label: 'قلقلة', className: 't-qalqalah', to: `${chapterPath('sifat')}#qalqalah` },
];

export const BentoHome: React.FC<BentoHomeProps> = React.memo(
  ({
    completedCount,
    totalChapters,
    percentage,
    gameStats,
    flashcardsDueCount,
    dailyChallenge,
    beginnerCompletedCount,
    beginnerTotalCount,
    isChapterComplete,
    onOpenSearch,
  }) => {
    const [activeCategory, setActiveCategory] = useState<ChapterCategory>('الكل');

    const filteredChapters = useMemo(
      () =>
        activeCategory === 'الكل'
          ? CHAPTERS_INDEX
          : CHAPTERS_INDEX.filter((ch) => ch.category === activeCategory),
      [activeCategory]
    );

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
                مفتاح التلاوة
              </h1>
              <p className="text-sm sm:text-base text-[var(--muted)] mt-2 max-w-2xl">
                ملخص منظم وتفاعلي لجميع أبواب كتاب «غاية المريد في علم التجويد» لفضيلة الشيخ عطية قابل نصر (١٦ بابًا)،
                مع مستكشف الحروف الـ ٢٨، ودليل المدود، وبطاقات المراجعة السريعة، وساحة الألعاب والتحديات.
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
                  {toArabicDigits(completedCount)}{' '}
                  <span className="text-lg text-[var(--muted)]">/ {toArabicDigits(totalChapters)}</span>
                </div>
                <p className="text-xs text-[var(--muted)] mt-1">
                  أبواب مُراجعة ومحفوظة تلقائيًا
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center font-bold text-sm">
                {formatArabicPercent(percentage)}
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

              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK_RULE_PILLS.map((pill) => (
                  <Link
                    key={pill.label}
                    to={pill.to}
                    className={`inline-flex items-center justify-center min-h-[44px] text-xs font-bold px-3.5 rounded-full hover:opacity-85 transition-opacity ${pill.className}`}
                  >
                    {pill.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Row 1.5: Beginner Path Prominent Entry Card */}
        <section aria-label="مسار المبتدئ">
          <Link
            to={ROUTES.BEGINNER}
            className="bento-card p-5 sm:p-6 border-[var(--accent)]/35 hover:border-[var(--accent)] hover:shadow-md transition-all flex flex-wrap items-center justify-between gap-4 group block"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                    ابدأ من الصفر
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                    أكملت {toArabicDigits(beginnerCompletedCount)} من {toArabicDigits(beginnerTotalCount)}
                  </span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--fg)] group-hover:text-[var(--accent)] mt-1">
                  مسار المبتدئ: رحلة منظمة في {toArabicDigits(beginnerTotalCount)} درسًا
                </h2>
                <p className="text-xs sm:text-sm text-[var(--muted)] mt-0.5">
                  لا تَتُه بين الأبواب الستة عشر — ابدأ باختبار تحديد المستوى ثم تعلّم الأساسيات خطوة بخطوة.
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-xs sm:text-sm font-bold shrink-0 min-h-[44px] ms-auto">
              <span>{beginnerCompletedCount > 0 ? 'تابع المسار' : 'ابدأ من الصفر'}</span>
              <ArrowLeft className="w-4 h-4" />
            </span>
          </Link>
        </section>

        {/* Row 2: Prominent Interactive Games Hub Bento Card */}
        <section aria-label="ساحة الألعاب والتحديات">
          <div className="bento-card p-5 sm:p-6 border-[var(--accent)]/35 bg-gradient-to-bl from-[var(--accent-soft)]/45 via-[var(--surface)] to-[var(--surface)] flex flex-col gap-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-[var(--accent)] text-[var(--on-accent)] grid place-items-center shrink-0">
                  <Gamepad2 className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                      جديد · ٤ ألعاب تفاعلية
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                      <Sparkles className="w-3 h-3" />
                      <bdi dir="ltr">{toArabicDigits(gameStats.totalXp)} XP</bdi>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full t-iqlab">
                      <Flame className="w-3 h-3" />
                      <span>أطول سلسلة: {toArabicDigits(gameStats.bestStreak)}</span>
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)] mt-1.5">
                    ساحة الألعاب والتحديات
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--muted)] mt-0.5 max-w-2xl">
                    اختبر سرعة استخراجك للأحكام، وصنّف الحروف، واضبط مقادير المدود، وتجاوز فخاخ استثناءات حفص مع تصحيح فوري من غاية المريد.
                  </p>
                </div>
              </div>

              <Link
                to={ROUTES.GAMES}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-xs sm:text-sm font-bold hover:opacity-95 transition-opacity shrink-0 min-h-[44px]"
              >
                <span>ادخل ساحة الألعاب</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[var(--line)]">
              <span className="text-xs font-semibold text-[var(--muted)] me-1">
                انطلاق سريع:
              </span>
              {GAMES_META.map((game) => (
                <Link
                  key={game.id}
                  to={gamePath(game.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-full border border-[var(--line)] bg-[var(--surface)] text-xs font-bold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  {QUICK_GAME_ICONS[game.id]}
                  <span>{game.title}</span>
                </Link>
              ))}
            </div>

            {/* Daily Challenge Entry Card */}
            {(() => {
              const { status: dailyStatus, inProgress: dailyInProgress, todayResult } =
                dailyChallenge;
              const answeredCount = dailyInProgress?.answers.length ?? 0;
              const statusText =
                dailyStatus === 'completed' && todayResult
                  ? `مكتمل اليوم · ${toArabicDigits(todayResult.correctCount)} من ${toArabicDigits(todayResult.totalCount)} (${toArabicDigits(todayResult.score)} نقطة)`
                  : dailyStatus === 'in_progress'
                  ? `قيد التقدم · ${toArabicDigits(answeredCount)} من ${formatArabicCount(
                      DAILY_CHALLENGE_QUESTION_COUNT,
                      ARABIC_NOUNS.questionGenitive
                    )}`
                  : `لم يبدأ بعد · ${formatArabicCount(
                      DAILY_CHALLENGE_QUESTION_COUNT,
                      ARABIC_NOUNS.question
                    )}`;

              const ctaText =
                dailyStatus === 'completed'
                  ? 'عرض النتيجة'
                  : dailyStatus === 'in_progress'
                  ? 'متابعة التحدي'
                  : 'ابدأ تحدي اليوم';

              return (
                <Link
                  to={ROUTES.GAMES_DAILY}
                  className="rounded-2xl border border-[var(--gold)]/35 bg-[var(--surface)] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 hover:border-[var(--gold)] transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[var(--gold-soft)] text-[var(--gold)] grid place-items-center shrink-0">
                      {dailyStatus === 'completed' ? (
                        <CheckCircle2 className="w-5 h-5 text-[var(--idgham)]" />
                      ) : (
                        <CalendarDays className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm sm:text-base text-[var(--fg)] group-hover:text-[var(--gold)]">
                          تحدي اليوم
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            dailyStatus === 'completed'
                              ? 't-idgham'
                              : 'bg-[var(--gold-soft)] text-[var(--gold)]'
                          }`}
                        >
                          {statusText}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--muted)] mt-0.5">
                        ٥ أسئلة يومية متجددة تجمع بين أنماط الألعاب المختلفة
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl bg-[var(--gold-soft)] text-[var(--gold)] text-xs sm:text-sm font-bold shrink-0">
                    <span>{ctaText}</span>
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                </Link>
              );
            })()}
          </div>
        </section>

        {/* Row 3: Interactive Tools Bento Row */}
        <section aria-label="الأدوات التفاعلية">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--fg)]">
              الأدوات التفاعلية السريعة
            </h2>
            <Link
              to={ROUTES.TOOLS}
              className="text-xs sm:text-sm font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1"
            >
              <span>فتح المختبر الكامل</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to={ROUTES.TOOL_LETTERS}
              className="bento-card p-5 text-start hover:shadow-md hover:border-[var(--accent)]/40 transition-all group block"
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
            </Link>

            <Link
              to={ROUTES.TOOL_MADD}
              className="bento-card p-5 text-start hover:shadow-md hover:border-[var(--madd)]/40 transition-all group block"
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
            </Link>

            <Link
              to={ROUTES.TOOL_FLASHCARDS}
              className="bento-card p-5 text-start hover:shadow-md hover:border-[var(--gold)]/50 transition-all group block"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--gold-soft)] text-[var(--gold)] grid place-items-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    flashcardsDueCount > 0
                      ? 'bg-[var(--gold-soft)] text-[var(--gold)]'
                      : 't-idgham'
                  }`}
                >
                  {flashcardsDueCount > 0
                    ? formatArabicCount(flashcardsDueCount, ARABIC_NOUNS.dueCard)
                    : 'مكتمل اليوم ✓'}
                </span>
              </div>
              <h3 className="font-bold text-base text-[var(--fg)] group-hover:text-[var(--gold)]">
                بطاقات المراجعة السريعة
              </h3>
              <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
                اختبر حفظك للتعريفات ومجموعات الحروف ومستثنيات رواية حفص.
              </p>
            </Link>
          </div>
        </section>

        {/* Row 4: 16 Chapters Bento Grid + Category Filter Tabs */}
        <section aria-label="أبواب الكتاب الستة عشر">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--fg)]">
              أبواب الكتاب ({toArabicDigits(filteredChapters.length)})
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
                    className={`px-3.5 min-h-[44px] rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--on-accent)]'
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
                <Link
                  key={ch.id}
                  to={chapterPath(ch.id)}
                  className="bento-card p-5 text-start hover:shadow-md hover:border-[var(--accent)]/40 transition-all flex flex-col justify-between gap-4 group"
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
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    );
  }
);

BentoHome.displayName = 'BentoHome';
