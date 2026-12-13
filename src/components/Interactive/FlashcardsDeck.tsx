import React, { useEffect, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { FLASHCARDS_DATA } from '../../data/flashcardsData';
import {
  getFlashcardId,
  LEITNER_BOXES,
  LEITNER_BOX_INTERVAL_LABELS,
  LEITNER_DAILY_SESSION_BASE_XP,
  LEITNER_MAX_DAILY_XP,
  LEITNER_XP_PER_PROMOTED_CARD,
  type DailyXpClaimResult,
  type FlashcardsLeitnerController,
  type LeitnerBox,
} from '../../hooks/useFlashcardsLeitner';
import type { FlashcardItem } from '../../types/tajweed';
import { ARABIC_NOUNS, formatArabicCount, toArabicDigits } from '../../utils/arabicPlural';
import { formatArabicDateShort, formatArabicRelativeDueDate } from '../../utils/localDate';

interface FlashcardsDeckProps {
  leitner: FlashcardsLeitnerController;
  onAwardXp: (amount: number) => void;
}

interface ReviewQueueEntry {
  card: FlashcardItem;
  isRetry: boolean;
}

export const FlashcardsDeck: React.FC<FlashcardsDeckProps> = ({ leitner, onAwardXp }) => {
  const {
    todayKey,
    cards,
    dueCards,
    dueCount,
    boxCounts,
    nextDue,
    hasClaimedDailyXpToday,
    dailyXpClaimedAmount,
    reviewCard,
    claimDailyReviewBonus,
  } = leitner;

  // Mode switcher ('review' default, 'browse' keeps existing browse-all mode unchanged)
  const [mode, setMode] = useState<'review' | 'browse'>('review');

  // Browse-all mode state (unchanged behavior)
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Leitner review session state
  const [sessionQueue, setSessionQueue] = useState<ReviewQueueEntry[]>(() =>
    dueCards.map((card) => ({ card, isRetry: false }))
  );
  const [sessionStep, setSessionStep] = useState(0);
  const [requeuedIds, setRequeuedIds] = useState<string[]>([]);
  const [promotedIds, setPromotedIds] = useState<string[]>([]);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [reviewFlipped, setReviewFlipped] = useState(false);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [sessionXpResult, setSessionXpResult] = useState<DailyXpClaimResult | null>(null);
  const [sessionDateKey, setSessionDateKey] = useState(todayKey);

  // Reset session cleanly if the local calendar day rolls over
  useEffect(() => {
    if (sessionDateKey !== todayKey) {
      setSessionDateKey(todayKey);
      setSessionQueue(dueCards.map((card) => ({ card, isRetry: false })));
      setSessionStep(0);
      setRequeuedIds([]);
      setPromotedIds([]);
      setMissedIds([]);
      setReviewFlipped(false);
      setSessionComplete(false);
      setSessionXpResult(null);
    }
  }, [dueCards, sessionDateKey, todayKey]);

  const startNewReviewSession = () => {
    setSessionQueue(dueCards.map((card) => ({ card, isRetry: false })));
    setSessionStep(0);
    setRequeuedIds([]);
    setPromotedIds([]);
    setMissedIds([]);
    setReviewFlipped(false);
    setSessionComplete(false);
    setSessionXpResult(null);
  };

  const handleModeSwitch = (nextMode: 'review' | 'browse') => {
    if (nextMode === 'review' && mode !== 'review') {
      // If returning to review mode when no active session is running, refresh from dueCards
      if (sessionComplete || sessionQueue.length === 0) {
        startNewReviewSession();
      }
    }
    setMode(nextMode);
  };

  const handleRateCard = (known: boolean) => {
    const entry = sessionQueue[sessionStep];
    if (!entry) return;
    const cardId = getFlashcardId(entry.card);

    reviewCard(cardId, known);

    let nextQueue = sessionQueue;
    let nextRequeuedIds = requeuedIds;
    let nextPromotedIds = promotedIds;
    let nextMissedIds = missedIds;

    if (known) {
      if (!promotedIds.includes(cardId)) {
        nextPromotedIds = [...promotedIds, cardId];
      }
    } else {
      if (!missedIds.includes(cardId)) {
        nextMissedIds = [...missedIds, cardId];
      }
      if (!requeuedIds.includes(cardId)) {
        nextRequeuedIds = [...requeuedIds, cardId];
        nextQueue = [...sessionQueue, { card: entry.card, isRetry: true }];
      }
    }

    setSessionQueue(nextQueue);
    setRequeuedIds(nextRequeuedIds);
    setPromotedIds(nextPromotedIds);
    setMissedIds(nextMissedIds);
    setReviewFlipped(false);

    if (sessionStep + 1 < nextQueue.length) {
      setSessionStep((s) => s + 1);
    } else {
      const claim = claimDailyReviewBonus(nextPromotedIds.length, onAwardXp);
      setSessionXpResult(claim);
      setSessionComplete(true);
    }
  };

  // Browse mode navigation
  const browseCard = FLASHCARDS_DATA[index];
  const handleNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % FLASHCARDS_DATA.length);
  };
  const handlePrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 + FLASHCARDS_DATA.length) % FLASHCARDS_DATA.length);
  };

  const currentReviewEntry = sessionQueue[sessionStep];
  const masteredCount = boxCounts[5];
  const activeReviewProgressPct =
    sessionQueue.length > 0
      ? Math.round((sessionStep / sessionQueue.length) * 100)
      : 100;

  return (
    <div className="bento-card p-5 sm:p-6 space-y-5" id="flashcards-deck">
      {/* Header + Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[var(--gold)]" />
            <h3 className="text-lg font-bold text-[var(--fg)]">
              بطاقات المراجعة السريعة
            </h3>
          </div>
          <p className="text-sm text-[var(--muted)] mt-0.5">
            {mode === 'review'
              ? 'مراجعة ذكية بنظام لايتنر ذي الصناديق الخمسة لتثبيت أحكام التجويد.'
              : 'اضغط على البطاقة لقلبها واختبار حفظك لأحكام التجويد.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="وضع عرض البطاقات"
          className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[var(--bg)] border border-[var(--line)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'review'}
            onClick={() => handleModeSwitch('review')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer min-h-[44px] ${
              mode === 'review'
                ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                : 'text-[var(--muted)] hover:text-[var(--fg)]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>مراجعة اليوم</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                mode === 'review'
                  ? 'bg-white/20 text-[var(--on-accent)]'
                  : dueCount > 0
                  ? 'bg-[var(--gold-soft)] text-[var(--gold)]'
                  : 't-idgham'
              }`}
            >
              {dueCount > 0 ? toArabicDigits(dueCount) : '✓'}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'browse'}
            onClick={() => handleModeSwitch('browse')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer min-h-[44px] ${
              mode === 'browse'
                ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                : 'text-[var(--muted)] hover:text-[var(--fg)]'
            }`}
          >
            <span>تصفح الكل</span>
          </button>
        </div>
      </div>

      {mode === 'browse' ? (
        /* Existing Browse-All Mode (unchanged) */
        <div>
          <div className="flex items-center justify-end mb-3">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
              {toArabicDigits(index + 1)} / {toArabicDigits(FLASHCARDS_DATA.length)} · {browseCard.category}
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
                  {browseCard.front}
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
                    {browseCard.back}
                  </p>
                  {browseCard.example && (
                    <p className="q text-[var(--accent)] bg-[var(--surface)] px-3 py-1.5 rounded-xl border border-[var(--line)] inline-block">
                      {browseCard.example}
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer min-h-[44px]"
            >
              <ChevronRight className="w-4 h-4" />
              <span>السابق</span>
            </button>

            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-semibold cursor-pointer min-h-[44px]"
            >
              <RotateCw className="w-4 h-4" />
              <span>{flipped ? 'إخفاء الإجابة' : 'إظهار الإجابة'}</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer min-h-[44px]"
            >
              <span>التالي</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Leitner Spaced Repetition Review Mode */
        <div className="space-y-5">
          {/* Stats Summary: Due Today + 5 Leitner Boxes */}
          <section
            aria-label="ملخص صناديق لايتنر"
            className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    dueCount > 0
                      ? 'bg-[var(--gold-soft)] text-[var(--gold)]'
                      : 't-idgham'
                  }`}
                >
                  {dueCount > 0
                    ? formatArabicCount(dueCount, ARABIC_NOUNS.dueCard)
                    : 'لا بطاقات مستحقة اليوم'}
                </span>
                <span className="text-xs font-semibold text-[var(--muted)]">
                  متقنة (صندوق ٥): {toArabicDigits(masteredCount)} / {toArabicDigits(FLASHCARDS_DATA.length)}
                </span>
              </div>

              {hasClaimedDailyXpToday && (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                  <Sparkles className="w-3 h-3" />
                  <span>
                    مكافأة اليوم: <bdi dir="ltr">+{toArabicDigits(dailyXpClaimedAmount)} XP</bdi>
                  </span>
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {LEITNER_BOXES.map((box) => {
                const count = boxCounts[box];
                const isActiveBox =
                  !sessionComplete &&
                  currentReviewEntry &&
                  (cards[getFlashcardId(currentReviewEntry.card)]?.box ?? 1) === box;

                return (
                  <div
                    key={box}
                    className={`rounded-xl border p-2.5 text-center transition-colors ${
                      isActiveBox
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]/60'
                        : 'border-[var(--line)] bg-[var(--surface)]'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-[var(--muted)]">
                      صندوق {toArabicDigits(box)}
                    </div>
                    <div className="text-lg font-bold text-[var(--fg)] tabular-nums leading-snug">
                      {toArabicDigits(count)}
                    </div>
                    <div className="text-[11px] text-[var(--muted)]">
                      {LEITNER_BOX_INTERVAL_LABELS[box]}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Session Active / Completion / Empty State */}
          {sessionComplete ? (
            <section
              aria-label="نتيجة جلسة المراجعة"
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-5 text-center"
            >
              <div className="w-12 h-12 mx-auto rounded-2xl t-idgham grid place-items-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div>
                <h4 className="font-display text-2xl font-bold text-[var(--fg)]">
                  {dueCount === 0 ? 'أتممت مراجعة اليوم!' : 'انتهت جلسة المراجعة'}
                </h4>
                <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
                  {dueCount === 0 && nextDue
                    ? `الموعد القادم للمراجعة: ${formatArabicRelativeDueDate(
                        nextDue.dateKey,
                        todayKey
                      )} (${formatArabicDateShort(nextDue.dateKey)}) — ${formatArabicCount(
                        nextDue.count,
                        ARABIC_NOUNS.card
                      )}`
                    : dueCount > 0
                    ? `بقي ${formatArabicCount(dueCount, ARABIC_NOUNS.dueCard)} في الصندوق ١ يمكنك مراجعتها الآن.`
                    : 'تمت جدولة جميع البطاقات وفق نظام لايتنر.'}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3">
                  <div className="text-[11px] text-[var(--muted)]">تمت مراجعتها</div>
                  <div className="text-xl font-bold text-[var(--fg)] tabular-nums">
                    {toArabicDigits(sessionQueue.length)}
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3">
                  <div className="text-[11px] text-[var(--muted)]">تمت ترقيتها</div>
                  <div className="text-xl font-bold text-[var(--idgham)] tabular-nums">
                    {toArabicDigits(promotedIds.length)}
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3">
                  <div className="text-[11px] text-[var(--muted)]">المتبقي اليوم</div>
                  <div className="text-xl font-bold text-[var(--gold)] tabular-nums">
                    {toArabicDigits(dueCount)}
                  </div>
                </div>
              </div>

              {/* XP Breakdown (matching GameSummary style) */}
              {sessionXpResult && (
                <div className="text-start bg-[var(--bg)] border border-[var(--line)] rounded-2xl p-4 space-y-2.5">
                  <div className="text-xs font-bold text-[var(--fg)]">
                    تفصيل احتساب XP
                  </div>
                  {sessionXpResult.awarded ? (
                    <>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--muted)]">
                          <span>إتمام جلسة المراجعة اليومية</span>
                          <span className="font-bold text-[var(--fg)] tabular-nums">
                            <bdi dir="ltr">+{toArabicDigits(sessionXpResult.baseXp)} XP</bdi>
                          </span>
                        </div>
                        {sessionXpResult.masteryXp > 0 && (
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--muted)]">
                            <span>
                              بطاقات متقنة ({toArabicDigits(sessionXpResult.promotedCount)} ×{' '}
                              <bdi dir="ltr">+{toArabicDigits(LEITNER_XP_PER_PROMOTED_CARD)} XP</bdi>)
                            </span>
                            <span className="font-bold text-[var(--fg)] tabular-nums">
                              <bdi dir="ltr">+{toArabicDigits(sessionXpResult.masteryXp)} XP</bdi>
                            </span>
                          </div>
                        )}
                        <div className="pt-2 mt-1 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2 font-bold text-[var(--fg)]">
                          <span>المجموع</span>
                          <span className="text-[var(--gold)] tabular-nums">
                            <bdi dir="ltr">+{toArabicDigits(sessionXpResult.totalXp)} XP</bdi>
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] text-[var(--muted)] leading-relaxed pt-1">
                        مكافأة المراجعة اليومية تُمنح مرة واحدة في اليوم: +{toArabicDigits(LEITNER_DAILY_SESSION_BASE_XP)} XP لإتمام الجلسة و +{toArabicDigits(LEITNER_XP_PER_PROMOTED_CARD)} XP لكل بطاقة تمت ترقيتها (بحد أقصى +{toArabicDigits(LEITNER_MAX_DAILY_XP)} XP يوميًا).
                      </p>
                    </>
                  ) : (
                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      تمت إضافة مكافأة المراجعة اليومية (+{toArabicDigits(sessionXpResult.alreadyClaimedAmount)} XP) مسبقًا لهذا اليوم — جلسات التكرار الإضافية اليوم تُحتسب للمراجعة دون نقاط إضافية (+٠ XP).
                    </p>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-3">
                {dueCount > 0 && (
                  <button
                    type="button"
                    onClick={startNewReviewSession}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer min-h-[44px]"
                  >
                    <RotateCw className="w-4 h-4" />
                    <span>مراجعة المتبقي اليوم ({toArabicDigits(dueCount)})</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleModeSwitch('browse')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer min-h-[44px]"
                >
                  <span>تصفح جميع البطاقات</span>
                </button>
              </div>
            </section>
          ) : sessionQueue.length === 0 || !currentReviewEntry ? (
            /* Empty State when nothing is due today */
            <section
              aria-label="لا توجد بطاقات مستحقة"
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8 text-center space-y-4"
            >
              <div className="w-12 h-12 mx-auto rounded-2xl t-idgham grid place-items-center">
                <CalendarClock className="w-6 h-6" />
              </div>

              <div className="space-y-1.5">
                <h4 className="font-display text-2xl font-bold text-[var(--fg)]">
                  لا توجد بطاقات مستحقة اليوم!
                </h4>
                <p className="text-xs sm:text-sm text-[var(--muted)] max-w-md mx-auto">
                  {nextDue
                    ? `أحسنت! الموعد القادم للمراجعة: ${formatArabicRelativeDueDate(
                        nextDue.dateKey,
                        todayKey
                      )} (${formatArabicDateShort(nextDue.dateKey)}) — ${formatArabicCount(
                        nextDue.count,
                        ARABIC_NOUNS.card
                      )}.`
                    : 'أحسنت! أنجزت مراجعة جميع البطاقات المستحقة لهذا اليوم.'}
                </p>
              </div>

              {hasClaimedDailyXpToday && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)] text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    تمت إضافة مكافأة اليوم (<bdi dir="ltr">+{toArabicDigits(dailyXpClaimedAmount)} XP</bdi>)
                  </span>
                </div>
              )}

              <div>
                <button
                  type="button"
                  onClick={() => handleModeSwitch('browse')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer min-h-[44px]"
                >
                  <span>تصفح جميع البطاقات</span>
                </button>
              </div>
            </section>
          ) : (
            /* Active Review Card */
            (() => {
              const reviewCardItem = currentReviewEntry.card;
              const cardId = getFlashcardId(reviewCardItem);
              const cardBox: LeitnerBox = cards[cardId]?.box ?? 1;
              const nextKnownBox = Math.min(5, cardBox + 1) as LeitnerBox;

              return (
                <div className="space-y-4">
                  {/* Session Progress */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                          تقدم الجلسة: {toArabicDigits(sessionStep)} / {toArabicDigits(sessionQueue.length)}
                        </span>
                        <span className="font-bold px-2.5 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                          صندوق {toArabicDigits(cardBox)} · {reviewCardItem.category}
                        </span>
                        {currentReviewEntry.isRetry && (
                          <span className="font-bold px-2.5 py-1 rounded-full t-iqlab">
                            إعادة في الجلسة
                          </span>
                        )}
                      </div>

                      <span className="font-semibold text-[var(--muted)] tabular-nums">
                        البطاقة {toArabicDigits(sessionStep + 1)} من {toArabicDigits(sessionQueue.length)}
                      </span>
                    </div>

                    <div
                      className="w-full h-2 rounded-full bg-[var(--bg)] border border-[var(--line)] overflow-hidden"
                      role="progressbar"
                      aria-valuenow={activeReviewProgressPct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="تقدم جلسة المراجعة"
                    >
                      <div
                        className="h-full bg-[var(--accent)] transition-all duration-300"
                        style={{ width: `${activeReviewProgressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Flip Card */}
                  <button
                    type="button"
                    onClick={() => setReviewFlipped((prev) => !prev)}
                    className="w-full text-start flashcard-perspective cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-2xl"
                    aria-pressed={reviewFlipped}
                    aria-label={reviewFlipped ? 'عرض السؤال' : 'إظهار الإجابة'}
                  >
                    <div
                      key={`${cardId}-${sessionStep}`}
                      className={`flashcard-inner${reviewFlipped ? ' flipped' : ''}`}
                    >
                      {/* Front */}
                      <div className="flashcard-face">
                        <span className="text-xs font-semibold text-[var(--accent)]">
                          السؤال · اضغط للقلب
                        </span>
                        <p className="text-lg sm:text-xl font-bold text-[var(--fg)] leading-relaxed my-auto py-4">
                          {reviewCardItem.front}
                        </p>
                        <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>اقلب البطاقة ثم قيّم حفظك</span>
                        </div>
                      </div>

                      {/* Back */}
                      <div className="flashcard-face flashcard-back">
                        <span className="text-xs font-bold text-[var(--accent)]">
                          الإجابة المعتمدة
                        </span>
                        <div className="my-auto py-3 space-y-2">
                          <p className="text-base sm:text-lg font-medium text-[var(--fg)] leading-relaxed">
                            {reviewCardItem.back}
                          </p>
                          {reviewCardItem.example && (
                            <p className="q text-[var(--accent)] bg-[var(--surface)] px-3 py-1.5 rounded-xl border border-[var(--line)] inline-block">
                              {reviewCardItem.example}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-[var(--accent)]">
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>اختر تقييمك بالأسفل</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Action Controls */}
                  {!reviewFlipped ? (
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => setReviewFlipped(true)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer min-h-[44px]"
                      >
                        <RotateCw className="w-4 h-4" />
                        <span>إظهار الإجابة</span>
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleRateCard(true)}
                        className="w-full px-4 py-3 rounded-2xl t-idgham border-2 border-[var(--idgham)]/50 hover:border-[var(--idgham)] text-start cursor-pointer min-h-[52px] flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <div className="text-sm sm:text-base font-bold">أعرفها</div>
                          <div className="text-[11px] opacity-90">
                            {cardBox < 5
                              ? `إلى صندوق ${toArabicDigits(nextKnownBox)} · ${LEITNER_BOX_INTERVAL_LABELS[nextKnownBox]}`
                              : `تبقى في صندوق ٥ · ${LEITNER_BOX_INTERVAL_LABELS[5]}`}
                          </div>
                        </div>
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRateCard(false)}
                        className="w-full px-4 py-3 rounded-2xl t-madd border-2 border-[var(--madd)]/50 hover:border-[var(--madd)] text-start cursor-pointer min-h-[52px] flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <div className="text-sm sm:text-base font-bold">لا أعرفها</div>
                          <div className="text-[11px] opacity-90">
                            {currentReviewEntry.isRetry
                              ? 'عودة للصندوق ١ · مستحقة اليوم'
                              : 'عودة للصندوق ١ · تُعاد مرة واحدة في الجلسة'}
                          </div>
                        </div>
                        <XCircle className="w-5 h-5 shrink-0" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })()
          )}
        </div>
      )}
    </div>
  );
};
