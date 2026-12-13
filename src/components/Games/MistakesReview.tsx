import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  HAFS_TRAPS_QUESTIONS,
  LETTER_SORTER_MODES,
  MADD_HARAKAT_QUESTIONS,
  SPEED_RULE_QUESTIONS,
  shuffleArray,
} from '../../data/gamesData';
import { GAMES_META_BY_ID, type GameId } from '../../data/gamesMeta';
import type { StoredMistake } from '../../hooks/useMistakes';
import { ARABIC_NOUNS, formatArabicCount, toArabicDigits } from '../../utils/arabicPlural';

interface MistakesReviewProps {
  mistakes: StoredMistake[];
  onResolveMistake: (key: string) => void;
  onClearAll: () => void;
  onAwardXp: (amount: number) => void;
  onBackToHub: () => void;
  onActiveReviewChange?: (inProgress: boolean) => void;
}

interface ReviewQuestionItem {
  mistake: StoredMistake;
  options: string[];
}

function buildOptionsForMistake(m: StoredMistake): string[] {
  if (m.gameId === 'speed-rule') {
    const q = SPEED_RULE_QUESTIONS.find((item) => item.id === m.questionId);
    if (q) return shuffleArray([q.correctRule, ...q.distractors]);
  }
  if (m.gameId === 'madd-harakat') {
    const q = MADD_HARAKAT_QUESTIONS.find((item) => item.id === m.questionId);
    if (q) return [...q.options];
  }
  if (m.gameId === 'hafs-traps') {
    const q = HAFS_TRAPS_QUESTIONS.find((item) => item.id === m.questionId);
    if (q) return [...q.options];
  }
  if (m.gameId === 'letter-sorter' && m.modeId) {
    const mode = LETTER_SORTER_MODES.find((item) => item.id === m.modeId);
    if (mode) return mode.buckets.map((b) => b.label);
  }
  return shuffleArray(
    Array.from(new Set([m.correctAnswer, m.lastUserAnswer].filter(Boolean)))
  );
}

export const MistakesReview: React.FC<MistakesReviewProps> = ({
  mistakes,
  onResolveMistake,
  onClearAll,
  onAwardXp,
  onBackToHub,
  onActiveReviewChange,
}) => {
  const [mode, setMode] = useState<'list' | 'review' | 'done'>('list');
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmExitReview, setConfirmExitReview] = useState(false);
  const [reviewQueue, setReviewQueue] = useState<ReviewQuestionItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [resolvedCount, setResolvedCount] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);

  const hasStartedReview = mode === 'review' && (selectedOption !== null || currentIdx > 0);

  useEffect(() => {
    onActiveReviewChange?.(hasStartedReview);
  }, [hasStartedReview, onActiveReviewChange]);

  useEffect(() => {
    return () => onActiveReviewChange?.(false);
  }, [onActiveReviewChange]);

  const groupedByGame = useMemo(() => {
    const map = new Map<GameId, StoredMistake[]>();
    for (const m of mistakes) {
      const arr = map.get(m.gameId) ?? [];
      arr.push(m);
      map.set(m.gameId, arr);
    }
    return Array.from(map.entries());
  }, [mistakes]);

  const startReview = () => {
    if (mistakes.length === 0) return;
    const queue = mistakes.map((m) => ({
      mistake: m,
      options: buildOptionsForMistake(m),
    }));
    setReviewQueue(queue);
    setCurrentIdx(0);
    setSelectedOption(null);
    setResolvedCount(0);
    setSessionXp(0);
    setMode('review');
  };

  const currentItem = reviewQueue[currentIdx];

  const handleAnswer = (opt: string) => {
    if (!currentItem || selectedOption !== null) return;
    setSelectedOption(opt);
    if (opt === currentItem.mistake.correctAnswer) {
      onResolveMistake(currentItem.mistake.key);
      onAwardXp(15);
      setResolvedCount((c) => c + 1);
      setSessionXp((x) => x + 15);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < reviewQueue.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setMode('done');
    }
  };

  if (mode === 'review' && currentItem) {
    const m = currentItem.mistake;
    const isCorrect = selectedOption === m.correctAnswer;
    const gameMeta = GAMES_META_BY_ID[m.gameId];

    return (
      <section className="space-y-4 max-w-3xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              if (hasStartedReview) {
                setConfirmExitReview(true);
              } else {
                setMode('list');
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer min-h-[44px]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة لقائمة الأخطاء</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              سؤال {toArabicDigits(currentIdx + 1)} من {toArabicDigits(reviewQueue.length)}
            </span>
            <span className="px-3 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)] inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <bdi dir="ltr">+{toArabicDigits(sessionXp)} XP</bdi>
            </span>
          </div>
        </div>

        <div className="bento-card p-5 sm:p-7 space-y-5">
          {confirmExitReview && (
            <div className="p-4 rounded-xl border border-[var(--madd)]/40 bg-[var(--madd-soft)] space-y-3">
              <p className="text-sm font-bold text-[var(--fg)]">
                هل تريد مغادرة جلسة المراجعة؟ لن تُستكمل الأسئلة المتبقية في هذه الجلسة.
              </p>
              <div className="flex flex-wrap items-center gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setConfirmExitReview(false)}
                  className="px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs sm:text-sm font-semibold text-[var(--fg)] cursor-pointer min-h-[44px]"
                >
                  متابعة المراجعة
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmExitReview(false);
                    setMode('list');
                  }}
                  className="px-4 py-2 rounded-xl bg-[var(--madd)] text-white text-xs sm:text-sm font-bold cursor-pointer min-h-[44px]"
                >
                  مغادرة للقائمة
                </button>
              </div>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full t-${gameMeta.variant}`}>
              {gameMeta.title}
            </span>
            {m.context && (
              <span className="text-xs text-[var(--muted)]">{m.context}</span>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-[var(--bg)] border border-[var(--line)] text-center">
            <p
              className={
                m.promptIsQuran
                  ? 'q text-2xl sm:text-3xl font-bold text-[var(--fg)]'
                  : 'text-lg sm:text-xl font-bold text-[var(--fg)]'
              }
            >
              {m.prompt}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {currentItem.options.map((opt) => {
              const isChosen = selectedOption === opt;
              const isRight = opt === m.correctAnswer;
              let btnClass =
                'border-[var(--line)] bg-[var(--bg)] hover:border-[var(--accent)] text-[var(--fg)]';

              if (selectedOption !== null) {
                if (isRight) {
                  btnClass = 't-idgham border-[var(--idgham)]';
                } else if (isChosen) {
                  btnClass = 't-madd border-[var(--madd)]';
                } else {
                  btnClass = 'border-[var(--line)] bg-[var(--bg)] opacity-60';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={selectedOption !== null}
                  onClick={() => handleAnswer(opt)}
                  className={`p-3.5 rounded-xl border text-sm sm:text-base font-bold transition-colors cursor-pointer disabled:cursor-default min-h-[48px] text-center ${btnClass}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="space-y-3 pt-1">
              <div
                className={`p-4 rounded-xl border text-sm space-y-1.5 ${
                  isCorrect
                    ? 't-idgham border-[var(--idgham)]/40'
                    : 't-madd border-[var(--madd)]/40'
                }`}
              >
                <div className="flex items-center gap-2 font-bold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>أحسنت! أُزيل هذا السؤال من قائمة أخطائك (<bdi dir="ltr">+١٥ XP</bdi>)</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 shrink-0" />
                      <span>الإجابة الصحيحة: {m.correctAnswer}</span>
                    </>
                  )}
                </div>
                {m.explanation && <p className="opacity-95">{m.explanation}</p>}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link
                  to={m.chapterLink}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>مراجعة الدرس في الباب</span>
                </Link>

                <button
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer min-h-[44px]"
                >
                  {currentIdx + 1 < reviewQueue.length ? 'السؤال التالي' : 'إنهاء المراجعة'}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  if (mode === 'done') {
    return (
      <section className="bento-card p-6 sm:p-8 max-w-2xl mx-auto text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-2xl t-idgham grid place-items-center">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)]">
          انتهت جولة مراجعة الأخطاء
        </h2>
        <p className="text-sm sm:text-base text-[var(--muted)]">
          أتقنت {toArabicDigits(resolvedCount)} من أصل {formatArabicCount(reviewQueue.length, ARABIC_NOUNS.questionGenitive)}، واكتسبت <bdi dir="ltr">+{toArabicDigits(sessionXp)} XP</bdi>.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setMode('list')}
            className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer min-h-[44px]"
          >
            العودة لقائمة أخطائي
          </button>
          <button
            type="button"
            onClick={onBackToHub}
            className="px-5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] cursor-pointer min-h-[44px]"
          >
            ساحة الألعاب
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-5 max-w-4xl mx-auto">
      <div className="bento-card p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <RotateCcw className="w-5 h-5 text-[var(--madd)]" />
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)]">
              أخطائي للمراجعة
            </h1>
            {mistakes.length > 0 && (
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full t-madd">
                {toArabicDigits(mistakes.length)}
              </span>
            )}
          </div>
          <p className="text-sm text-[var(--muted)] mt-1">
            تُحفظ هنا الأسئلة التي أخطأت فيها لتراجعها حتى تتقنها؛ وكل سؤال تجيبه بشكل صحيح يُزال تلقائيًا.
          </p>
        </div>

        {mistakes.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={startReview}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer min-h-[44px]"
            >
              <Play className="w-4 h-4" />
              <span>مراجعة أخطائي ({toArabicDigits(mistakes.length)})</span>
            </button>

            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--madd)] hover:border-[var(--madd)] cursor-pointer min-h-[44px]"
              >
                <Trash2 className="w-4 h-4" />
                <span>مسح الكل</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="px-3.5 py-2 rounded-xl t-madd border border-[var(--madd)] text-xs font-bold cursor-pointer min-h-[44px]"
                >
                  تأكيد المسح
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-3 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-xs font-semibold cursor-pointer min-h-[44px]"
                >
                  إلغاء
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {mistakes.length === 0 ? (
        <div className="bento-card p-8 sm:p-10 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl t-idgham grid place-items-center">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[var(--fg)]">
            سجلّك خالٍ من الأخطاء!
          </h2>
          <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
            لا توجد لديك أخطاء محفوظة حاليًا. جرّب أحد التحديات في ساحة الألعاب لاختبار إتقانك لأحكام التجويد.
          </p>
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer min-h-[44px]"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>الانتقال لساحة الألعاب</span>
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedByGame.map(([gameId, items]) => {
            const meta = GAMES_META_BY_ID[gameId];
            return (
              <div key={gameId} className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full t-${meta.variant}`}>
                    {meta.title}
                  </span>
                  <span className="text-xs text-[var(--muted)]">
                    ({toArabicDigits(items.length)})
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {items.map((m) => (
                    <article key={m.key} className="bento-card p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <p
                          className={
                            m.promptIsQuran
                              ? 'q text-xl font-bold text-[var(--fg)]'
                              : 'text-sm font-bold text-[var(--fg)]'
                          }
                        >
                          {m.prompt}
                        </p>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full t-madd shrink-0">
                          ×{toArabicDigits(m.wrongCount)}
                        </span>
                      </div>

                      {m.context && (
                        <div className="text-xs text-[var(--muted)]">{m.context}</div>
                      )}

                      <div className="text-xs space-y-1 bg-[var(--bg)] p-2.5 rounded-xl border border-[var(--line)]">
                        <div>
                          <span className="text-[var(--muted)]">آخر إجابة: </span>
                          <span className="font-semibold text-[var(--madd)]">
                            {m.lastUserAnswer}
                          </span>
                        </div>
                        <div>
                          <span className="text-[var(--muted)]">الصواب: </span>
                          <span className="font-bold text-[var(--idgham)]">
                            {m.correctAnswer}
                          </span>
                        </div>
                      </div>

                      {m.explanation && (
                        <p className="text-xs text-[var(--muted)] leading-relaxed">
                          {m.explanation}
                        </p>
                      )}

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <Link
                          to={m.chapterLink}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>مراجعة الدرس</span>
                        </Link>
                        <span className="text-[11px] text-[var(--muted)]">
                          {toArabicDigits(new Date(m.lastMissedAt).toLocaleDateString('ar-EG'))}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
