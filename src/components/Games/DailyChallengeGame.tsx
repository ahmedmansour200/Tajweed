import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Flame,
  Lock,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { GAMES_META_BY_ID } from '../../data/gamesMeta';
import {
  DAILY_BASE_POINTS_PER_CORRECT,
  DAILY_BASE_XP_PER_CORRECT,
  DAILY_STREAK_BONUS_POINTS,
  DAILY_STREAK_BONUS_XP,
  type DailyChallengeController,
  type DailyHistoryEntry,
} from '../../hooks/useDailyChallenge';
import type { RecordMistakeInput } from '../../hooks/useMistakes';
import { ARABIC_NOUNS, formatArabicCount, formatArabicPercent, toArabicDigits } from '../../utils/arabicPlural';
import type { DailyQuestionItem } from '../../utils/dailyChallengeGenerator';
import { formatArabicDateShort } from '../../utils/localDate';

interface DailyChallengeGameProps {
  daily: DailyChallengeController;
  onCompleteDaily: (xpEarned: number, maxStreak: number) => void;
  onRecordMistake?: (input: RecordMistakeInput) => void;
  onBackToHub: () => void;
  onActiveRoundChange?: (inProgress: boolean) => void;
}

interface PendingReveal {
  question: DailyQuestionItem;
  questionIndex: number;
  selectedOption: string;
  isCorrect: boolean;
  isLast: boolean;
}

const HistoryStrip: React.FC<{ history: DailyHistoryEntry[] }> = ({ history }) => (
  <section
    aria-label="سجل آخر ٧ أيام"
    className="bento-card p-4 sm:p-5 space-y-3"
  >
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <CalendarDays className="w-4 h-4 text-[var(--accent)]" />
        <h3 className="text-sm font-bold text-[var(--fg)]">سجل آخر ٧ أيام</h3>
      </div>
      <span className="text-[11px] text-[var(--muted)]">
        {toArabicDigits(history.filter((h) => h.status === 'completed').length)} / {toArabicDigits(7)} مكتمل
      </span>
    </div>

    <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
      {history.map((entry) => {
        const isDone = entry.status === 'completed';
        const isPending = entry.status === 'pending';

        return (
          <div
            key={entry.dateKey}
            className={`rounded-xl border p-2 text-center flex flex-col items-center justify-between gap-1 ${
              isDone
                ? 'border-[var(--idgham)]/40 bg-[var(--idgham-bg)]'
                : isPending
                ? 'border-[var(--gold)]/40 bg-[var(--gold-soft)]'
                : 'border-[var(--line)] bg-[var(--bg)] opacity-75'
            }`}
          >
            <span className="text-[10px] sm:text-[11px] font-bold text-[var(--fg)] truncate max-w-full">
              {entry.label}
            </span>
            {isDone ? (
              <CheckCircle2 className="w-4 h-4 text-[var(--idgham)] shrink-0" />
            ) : isPending ? (
              <Sparkles className="w-4 h-4 text-[var(--gold)] shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 text-[var(--muted)] shrink-0" />
            )}
            <span className="text-[10px] font-bold tabular-nums text-[var(--muted)]">
              {isDone ? `${toArabicDigits(entry.correctCount)}/${toArabicDigits(entry.totalCount)}` : isPending ? 'اليوم' : 'فائت'}
            </span>
          </div>
        );
      })}
    </div>
  </section>
);

export const DailyChallengeGame: React.FC<DailyChallengeGameProps> = ({
  daily,
  onCompleteDaily,
  onRecordMistake,
  onBackToHub,
  onActiveRoundChange,
}) => {
  const { todayKey, questions, status, inProgress, todayResult, history7Days, submitDailyAnswer } =
    daily;

  const [pendingReveal, setPendingReveal] = useState<PendingReveal | null>(null);

  // Clear pending reveal if midnight rolls over
  useEffect(() => {
    setPendingReveal(null);
  }, [todayKey]);

  const answeredCount = inProgress?.answers.length ?? 0;
  const isChallengeActive =
    (status === 'in_progress' || pendingReveal !== null) &&
    (status !== 'completed' || pendingReveal !== null);

  useEffect(() => {
    onActiveRoundChange?.(isChallengeActive);
  }, [isChallengeActive, onActiveRoundChange]);

  useEffect(() => {
    return () => onActiveRoundChange?.(false);
  }, [onActiveRoundChange]);

  const handleSelectOption = useCallback(
    (question: DailyQuestionItem, questionIndex: number, option: string) => {
      if (pendingReveal || status === 'completed') return;

      const isLast = questionIndex + 1 >= questions.length;
      const { isCorrect } = submitDailyAnswer(question, option, onCompleteDaily);

      if (!isCorrect) {
        onRecordMistake?.({
          gameId: question.gameId,
          questionId: question.questionId,
          modeId: question.modeId,
          prompt: question.prompt,
          promptIsQuran: question.promptIsQuran,
          context: question.context,
          userAnswer: option,
          correctAnswer: question.correctAnswer,
          explanation: question.explanation,
          sourceRef: question.sourceRef,
        });
      }

      setPendingReveal({
        question,
        questionIndex,
        selectedOption: option,
        isCorrect,
        isLast,
      });
    },
    [onCompleteDaily, onRecordMistake, pendingReveal, questions.length, status, submitDailyAnswer]
  );

  const handleContinue = useCallback(() => {
    setPendingReveal(null);
  }, []);

  // Keyboard shortcuts (1-4 to answer, Enter/Space to advance)
  const activeQuestionIndex = pendingReveal ? pendingReveal.questionIndex : answeredCount;
  const activeQuestion = pendingReveal ? pendingReveal.question : questions[activeQuestionIndex];

  useEffect(() => {
    if (status === 'completed' && !pendingReveal) return;
    if (!activeQuestion) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (!pendingReveal) {
        const num = Number(e.key);
        if (num >= 1 && num <= activeQuestion.options.length) {
          e.preventDefault();
          handleSelectOption(activeQuestion, activeQuestionIndex, activeQuestion.options[num - 1]);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleContinue();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeQuestion, activeQuestionIndex, handleContinue, handleSelectOption, pendingReveal, status]);

  // Completed State (with replay lock, XP breakdown, 7-day history, and full answer review)
  if (status === 'completed' && todayResult && !pendingReveal) {
    const accuracy =
      todayResult.totalCount > 0
        ? Math.round((todayResult.correctCount / todayResult.totalCount) * 100)
        : 0;
    const basePoints = todayResult.correctCount * DAILY_BASE_POINTS_PER_CORRECT;
    const baseXp = todayResult.correctCount * DAILY_BASE_XP_PER_CORRECT;
    const streakBonusPoints = Math.max(0, todayResult.score - basePoints);
    const streakBonusXp = Math.max(0, todayResult.xpEarned - baseXp);

    const answerByKey = new Map(todayResult.answers.map((a) => [a.questionKey, a]));

    return (
      <div className="space-y-6">
        <section className="bento-card p-6 sm:p-8 text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--gold-soft)] text-[var(--gold)] grid place-items-center">
            <Trophy className="w-7 h-7" />
          </div>

          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full t-idgham">
              <Lock className="w-3.5 h-3.5" />
              <span>مكتمل اليوم · {formatArabicDateShort(todayKey)}</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)]">
              أتممت تحدي اليوم!
            </h2>
            <p className="text-xs sm:text-sm text-[var(--muted)]">
              لا يمكن إعادة تحدي اليوم لكسب نقاط إضافية — يمكنك مراجعة إجاباتك أدناه والعودة غدًا لتحدٍ جديد.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
              <div className="text-xs text-[var(--muted)]">الدقة</div>
              <div className="text-2xl font-bold text-[var(--accent)] mt-0.5">
                {formatArabicPercent(accuracy)}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
              <div className="text-xs text-[var(--muted)]">الإجابات الصحيحة</div>
              <div className="text-2xl font-bold text-[var(--fg)] mt-0.5">
                {toArabicDigits(todayResult.correctCount)}{' '}
                <span className="text-sm font-medium text-[var(--muted)]">
                  / {toArabicDigits(todayResult.totalCount)}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
              <div className="text-xs text-[var(--muted)]">النقاط المكتسبة</div>
              <div className="text-2xl font-bold text-[var(--gold)] mt-0.5 inline-flex items-center gap-1">
                <Sparkles className="w-4 h-4" />
                <bdi dir="ltr">+{toArabicDigits(todayResult.xpEarned)} XP</bdi>
              </div>
              <div className="text-[11px] text-[var(--muted)]">
                النتيجة: {toArabicDigits(todayResult.score)}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
              <div className="text-xs text-[var(--muted)]">أعلى سلسلة</div>
              <div className="text-2xl font-bold text-[var(--iqlab)] mt-0.5 inline-flex items-center gap-1">
                <Flame className="w-4 h-4" />
                <span>{toArabicDigits(todayResult.maxStreak)}</span>
              </div>
            </div>
          </div>

          {/* Itemized XP Breakdown */}
          <div className="text-start bg-[var(--bg)] border border-[var(--line)] rounded-2xl p-4 space-y-2.5">
            <div className="text-xs font-bold text-[var(--fg)]">
              تفصيل احتساب النقاط و XP
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--muted)]">
                <span>
                  إجابات صحيحة ({toArabicDigits(todayResult.correctCount)} × {toArabicDigits(DAILY_BASE_POINTS_PER_CORRECT)} نقطة /{' '}
                  <bdi dir="ltr">+{toArabicDigits(DAILY_BASE_XP_PER_CORRECT)} XP</bdi>)
                </span>
                <span className="font-bold text-[var(--fg)] tabular-nums">
                  +{toArabicDigits(basePoints)} نقطة · <bdi dir="ltr">+{toArabicDigits(baseXp)} XP</bdi>
                </span>
              </div>
              {streakBonusXp > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--muted)]">
                  <span>
                    مكافأة السلسلة ٣+ (+{toArabicDigits(DAILY_STREAK_BONUS_POINTS)} نقاط /{' '}
                    <bdi dir="ltr">+{toArabicDigits(DAILY_STREAK_BONUS_XP)} XP</bdi>)
                  </span>
                  <span className="font-bold text-[var(--fg)] tabular-nums">
                    +{toArabicDigits(streakBonusPoints)} نقطة · <bdi dir="ltr">+{toArabicDigits(streakBonusXp)} XP</bdi>
                  </span>
                </div>
              )}
              <div className="pt-2 mt-1 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2 font-bold text-[var(--fg)]">
                <span>المجموع</span>
                <span className="text-[var(--gold)] tabular-nums">
                  {toArabicDigits(todayResult.score)} نقطة · <bdi dir="ltr">+{toArabicDigits(todayResult.xpEarned)} XP</bdi>
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={onBackToHub}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer min-h-[44px]"
            >
              <ArrowRight className="w-4 h-4" />
              <span>العودة لساحة الألعاب</span>
            </button>
          </div>
        </section>

        <HistoryStrip history={history7Days} />

        {/* Full Answer Review */}
        <section aria-label="مراجعة إجابات تحدي اليوم" className="bento-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-[var(--fg)]">
              مراجعة إجابات اليوم ({formatArabicCount(questions.length, ARABIC_NOUNS.question)})
            </h3>
            <span className="text-xs text-[var(--muted)]">
              الإجابات الخاطئة أُضيفت تلقائيًا إلى «أخطائي»
            </span>
          </div>

          <div className="space-y-3">
            {questions.map((q, idx) => {
              const ans = answerByKey.get(q.key);
              const isCorrect = ans?.isCorrect ?? false;
              const meta = GAMES_META_BY_ID[q.gameId];

              return (
                <article
                  key={q.key}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full t-${meta.variant}`}>
                      {toArabicDigits(idx + 1)}. {q.badgeLabel}
                    </span>
                    {q.context && (
                      <span className="text-xs text-[var(--muted)]">{q.context}</span>
                    )}
                  </div>

                  <p
                    className={
                      q.promptIsQuran
                        ? 'font-display text-2xl font-bold text-[var(--fg)]'
                        : 'text-sm sm:text-base font-bold text-[var(--fg)]'
                    }
                  >
                    {q.prompt}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ${
                        isCorrect ? 't-idgham' : 't-madd'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5" />
                      )}
                      <span>إجابتك: {ans?.selectedOption ?? '—'}</span>
                    </span>

                    {!isCorrect && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg t-idgham">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>الصواب: {q.correctAnswer}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--fg)] leading-relaxed">
                    {q.explanation}
                  </p>
                  <div className="text-[11px] font-semibold text-[var(--muted)]">
                    المصدر: {q.sourceRef}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  if (!activeQuestion) return null;

  const isAnswered = pendingReveal !== null;
  const isCorrect = pendingReveal?.isCorrect ?? false;
  const selectedOption = pendingReveal?.selectedOption ?? null;
  const gameMeta = GAMES_META_BY_ID[activeQuestion.gameId];
  const currentScore = inProgress?.score ?? 0;
  const currentStreak = inProgress?.streak ?? 0;
  const progressPct = Math.round(
    ((activeQuestionIndex + (isAnswered ? 1 : 0)) / questions.length) * 100
  );

  return (
    <div className="space-y-5">
      {/* Top Status Bar */}
      <div className="bento-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              تحدي اليوم · السؤال {toArabicDigits(activeQuestionIndex + 1)} من {toArabicDigits(questions.length)}
            </span>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full t-${gameMeta.variant}`}>
              {activeQuestion.badgeLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full t-iqlab">
              <Flame className="w-3.5 h-3.5" />
              <span>{toArabicDigits(currentStreak)}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{toArabicDigits(currentScore)}</span>
            </span>
          </div>
        </div>

        <div className="w-full h-2 rounded-full bg-[var(--bg)] border border-[var(--line)] overflow-hidden">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div
        className={`bento-card p-6 sm:p-8 text-center space-y-5 ${
          isAnswered ? (isCorrect ? 'animate-game-correct' : 'animate-game-wrong') : ''
        }`}
      >
        {activeQuestion.context && (
          <div className="text-xs font-bold text-[var(--muted)]">
            {activeQuestion.context}
          </div>
        )}

        {activeQuestion.promptType === 'speed-rule' ? (
          <div
            className="font-display text-4xl sm:text-5xl font-bold text-[var(--fg)] py-3 leading-relaxed select-none"
            dir="rtl"
          >
            {activeQuestion.before}
            <span className="text-[var(--madd)] underline decoration-[var(--madd)]/70 decoration-2 underline-offset-8">
              {activeQuestion.target}
            </span>
            {activeQuestion.after}
          </div>
        ) : activeQuestion.promptType === 'madd-harakat' ? (
          <div className="font-display text-4xl sm:text-5xl font-bold text-[var(--fg)] py-3 leading-relaxed">
            {activeQuestion.prompt}
          </div>
        ) : activeQuestion.promptType === 'letter-sorter' ? (
          <div className="space-y-3 py-2">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] font-display text-4xl font-bold grid place-items-center">
              {activeQuestion.letter}
            </div>
            <p className="text-base sm:text-lg font-bold text-[var(--fg)]">
              {activeQuestion.prompt}
            </p>
          </div>
        ) : (
          <p className="text-lg sm:text-xl font-bold text-[var(--fg)] leading-relaxed py-2">
            {activeQuestion.prompt}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-start">
          {activeQuestion.options.map((opt, idx) => {
            const isChosen = selectedOption === opt;
            const isRightOption = opt === activeQuestion.correctAnswer;

            let btnStyle =
              'border-[var(--line)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/50';
            if (isAnswered) {
              if (isRightOption) {
                btnStyle = 'border-[var(--idgham)] bg-[var(--idgham-bg)] text-[var(--idgham)]';
              } else if (isChosen) {
                btnStyle = 'border-[var(--madd)] bg-[var(--madd-bg)] text-[var(--madd)]';
              } else {
                btnStyle = 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] opacity-65';
              }
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(activeQuestion, activeQuestionIndex, opt)}
                className={`w-full min-h-[54px] px-4 py-3 rounded-2xl border-2 font-bold text-sm sm:text-base flex items-center justify-between gap-2 transition-colors ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                } ${btnStyle}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="hidden sm:grid w-6 h-6 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-xs text-[var(--muted)] place-items-center shrink-0">
                    {toArabicDigits(idx + 1)}
                  </span>
                  <span>{opt}</span>
                </div>
                {isAnswered && isRightOption && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                {isAnswered && isChosen && !isRightOption && <XCircle className="w-5 h-5 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Instant Educational Feedback */}
        {isAnswered && (
          <div
            className={`rounded-2xl border p-4 text-start space-y-2 ${
              isCorrect
                ? 'border-[var(--idgham)]/40 bg-[var(--idgham-bg)]'
                : 'border-[var(--madd)]/40 bg-[var(--madd-bg)]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                  isCorrect ? 'text-[var(--idgham)]' : 'text-[var(--madd)]'
                }`}
              >
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>إجابة صحيحة! ({activeQuestion.correctAnswer})</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" />
                    <span>الصواب: {activeQuestion.correctAnswer}</span>
                  </>
                )}
              </div>
              <span className="text-[11px] font-semibold text-[var(--muted)]">
                {activeQuestion.sourceRef}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[var(--fg)] leading-relaxed">
              {activeQuestion.explanation}
            </p>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={handleContinue}
                className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer hover:opacity-95 min-h-[44px]"
              >
                {pendingReveal.isLast ? 'عرض نتيجة اليوم' : 'السؤال التالي'}
              </button>
            </div>
          </div>
        )}
      </div>

      <HistoryStrip history={history7Days} />
    </div>
  );
};
