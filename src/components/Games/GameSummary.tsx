import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { GameMistake } from '../../data/gamesData';
import { formatArabicPercent, toArabicDigits } from '../../utils/arabicPlural';

export interface ScoreBreakdownItem {
  label: string;
  points: number;
  xp: number;
}

interface GameSummaryProps {
  gameTitle: string;
  correctCount: number;
  totalCount: number;
  score: number;
  xpEarned: number;
  maxStreak: number;
  scoreBreakdown?: ScoreBreakdownItem[];
  xpFormula?: string;
  isNewHighScore: boolean;
  isNewBestStreak: boolean;
  mistakes: GameMistake[];
  onPlayAgain: () => void;
  onChangeMode?: () => void;
  onBackToHub: () => void;
}

export const GameSummary: React.FC<GameSummaryProps> = ({
  gameTitle,
  correctCount,
  totalCount,
  score,
  xpEarned,
  maxStreak,
  scoreBreakdown,
  xpFormula,
  isNewHighScore,
  isNewBestStreak,
  mistakes,
  onPlayAgain,
  onChangeMode,
  onBackToHub,
}) => {
  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const isSuccess = accuracy >= 70;
  const isPerfect = mistakes.length === 0 && totalCount > 0;

  let praiseHeading = 'أحسنت المحاولة!';
  if (isPerfect) praiseHeading = 'إتقان تام! علامة كاملة';
  else if (accuracy >= 80) praiseHeading = 'أداء متميز في الأحكام!';
  else if (accuracy >= 60) praiseHeading = 'تقدم طيب، واصل المراجعة!';

  return (
    <div className="space-y-6">
      {/* Celebration Card */}
      <section className="bento-card p-6 sm:p-8 relative overflow-hidden text-center">
        {isSuccess && (
          <div className="pointer-events-none select-none" aria-hidden="true">
            <span className="game-confetti-dot absolute top-5 start-10 w-2.5 h-2.5 rounded-full bg-[var(--gold)]" />
            <span className="game-confetti-dot absolute top-8 end-12 w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span className="game-confetti-dot absolute top-14 start-1/4 w-2 h-2 rounded-full bg-[var(--idgham)]" />
            <span className="game-confetti-dot absolute top-12 end-1/4 w-2.5 h-2.5 rounded-full bg-[var(--madd)]" />
            <span className="game-confetti-dot absolute bottom-10 start-16 w-2 h-2 rounded-full bg-[var(--izhar)]" />
            <span className="game-confetti-dot absolute bottom-12 end-16 w-2 h-2 rounded-full bg-[var(--gold)]" />
          </div>
        )}

        <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center mb-3">
          {isPerfect ? <Trophy className="w-7 h-7 text-[var(--gold)]" /> : <Award className="w-7 h-7" />}
        </div>

        <div className="text-xs font-bold text-[var(--muted)]">{gameTitle}</div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)] mt-1">
          {praiseHeading}
        </h2>

        {(isNewHighScore || isNewBestStreak) && (
          <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
            {isNewHighScore && (
              <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                <Trophy className="w-3.5 h-3.5" />
                <span>رقم قياسي جديد!</span>
              </span>
            )}
            {isNewBestStreak && (
              <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full t-iqlab">
                <Flame className="w-3.5 h-3.5" />
                <span>أطول سلسلة جديدة 🔥</span>
              </span>
            )}
          </div>
        )}

        {/* 4-Tile Bento Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
            <div className="text-xs text-[var(--muted)]">الدقة</div>
            <div className="text-2xl font-bold text-[var(--accent)] mt-0.5">
              {formatArabicPercent(accuracy)}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
            <div className="text-xs text-[var(--muted)]">الإجابات الصحيحة</div>
            <div className="text-2xl font-bold text-[var(--fg)] mt-0.5">
              {toArabicDigits(correctCount)}{' '}
              <span className="text-sm font-medium text-[var(--muted)]">
                / {toArabicDigits(totalCount)}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
            <div className="text-xs text-[var(--muted)]">النقاط المكتسبة</div>
            <div className="text-2xl font-bold text-[var(--gold)] mt-0.5 inline-flex items-center gap-1">
              <Sparkles className="w-4 h-4" />
              <bdi dir="ltr">+{toArabicDigits(xpEarned)} XP</bdi>
            </div>
            <div className="text-[11px] text-[var(--muted)]">
              نتيجة الجولة: {toArabicDigits(score)}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
            <div className="text-xs text-[var(--muted)]">أعلى سلسلة</div>
            <div className="text-2xl font-bold text-[var(--iqlab)] mt-0.5 inline-flex items-center gap-1">
              <Flame className="w-4 h-4" />
              <span>{toArabicDigits(maxStreak)}</span>
            </div>
          </div>
        </div>

        {(scoreBreakdown && scoreBreakdown.length > 0) || xpFormula ? (
          <div className="mt-4 text-start bg-[var(--bg)] border border-[var(--line)] rounded-2xl p-4 space-y-2.5">
            <div className="text-xs font-bold text-[var(--fg)]">
              تفصيل احتساب النقاط و XP
            </div>
            {scoreBreakdown && scoreBreakdown.length > 0 && (
              <div className="space-y-1.5 text-xs">
                {scoreBreakdown.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-wrap items-center justify-between gap-2 text-[var(--muted)]"
                  >
                    <span>{item.label}</span>
                    <span className="font-bold text-[var(--fg)] tabular-nums">
                      +{toArabicDigits(item.points)} نقطة · <bdi dir="ltr">+{toArabicDigits(item.xp)} XP</bdi>
                    </span>
                  </div>
                ))}
                <div className="pt-2 mt-1 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2 font-bold text-[var(--fg)]">
                  <span>المجموع</span>
                  <span className="text-[var(--gold)] tabular-nums">
                    {toArabicDigits(score)} نقطة · <bdi dir="ltr">+{toArabicDigits(xpEarned)} XP</bdi>
                  </span>
                </div>
              </div>
            )}
            {xpFormula && (
              <p className="text-[11px] text-[var(--muted)] leading-relaxed pt-1">
                {xpFormula}
              </p>
            )}
          </div>
        ) : null}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer hover:opacity-95 transition-opacity min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>جولة جديدة</span>
          </button>

          {onChangeMode && (
            <button
              type="button"
              onClick={onChangeMode}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer min-h-[44px]"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>تغيير الوضع</span>
            </button>
          )}

          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer min-h-[44px]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة لساحة الألعاب</span>
          </button>
        </div>
      </section>

      {/* Mistakes Review Section */}
      <section className="bento-card p-5 sm:p-6" aria-label="مراجعة الأخطاء">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h3 className="text-lg font-bold text-[var(--fg)]">
            مراجعة الأخطاء ({toArabicDigits(mistakes.length)})
          </h3>
          {mistakes.length > 0 && (
            <span className="text-xs text-[var(--muted)]">
              مرجع الشرح: غاية المريد في علم التجويد
            </span>
          )}
        </div>

        {mistakes.length === 0 ? (
          <div className="rounded-2xl border border-[var(--idgham)]/30 bg-[var(--idgham-bg)] p-4 flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-[var(--idgham)] shrink-0" />
            <div>
              <div className="font-bold text-sm text-[var(--idgham)]">
                علامة كاملة! لا توجد أخطاء في هذه الجولة
              </div>
              <p className="text-xs sm:text-sm text-[var(--fg)] mt-0.5">
                بارك الله فيك، أتقنت جميع أسئلة هذه الجولة بنجاح.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {mistakes.map((m, idx) => (
              <article
                key={`${m.id}-${idx}`}
                className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div
                    className={
                      m.promptIsQuran
                        ? 'font-display text-2xl font-bold text-[var(--fg)]'
                        : 'text-sm sm:text-base font-bold text-[var(--fg)]'
                    }
                  >
                    {m.prompt}
                  </div>
                  {m.context && (
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]">
                      {m.context}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg t-madd">
                    <XCircle className="w-3.5 h-3.5" />
                    <span>إجابتك: {m.userAnswer}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg t-idgham">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>الصواب: {m.correctAnswer}</span>
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[var(--fg)] leading-relaxed">
                  {m.explanation}
                </p>

                {m.sourceRef && (
                  <div className="text-[11px] font-semibold text-[var(--muted)]">
                    المصدر: {m.sourceRef}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
