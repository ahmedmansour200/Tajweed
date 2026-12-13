import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  AudioWaveform,
  Award,
  CalendarDays,
  CheckCircle2,
  Flame,
  Gamepad2,
  Layers,
  RotateCcw,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { GAMES_META, type GameId } from '../../data/gamesMeta';
import type { DailyChallengeController } from '../../hooks/useDailyChallenge';
import type {
  GameStatsState,
  PlayerRankInfo,
  RecordGameInput,
  RecordGameOutcome,
} from '../../hooks/useGameStats';
import type { RecordMistakeInput, StoredMistake } from '../../hooks/useMistakes';
import { ARABIC_NOUNS, formatArabicCount, formatArabicPercent, toArabicDigits } from '../../utils/arabicPlural';
import { DAILY_CHALLENGE_QUESTION_COUNT } from '../../utils/dailyChallengeGenerator';
import { DailyChallengeGame } from './DailyChallengeGame';
import { HafsTrapsGame } from './HafsTrapsGame';
import { LetterSorterGame } from './LetterSorterGame';
import { MaddHarakatGame } from './MaddHarakatGame';
import { MistakesReview } from './MistakesReview';
import { SpeedRuleGame } from './SpeedRuleGame';

interface GamesHubProps {
  activeGameId: GameId | null;
  isMistakesView?: boolean;
  isDailyView?: boolean;
  stats: GameStatsState;
  rank: PlayerRankInfo;
  mistakes: StoredMistake[];
  dailyChallenge: DailyChallengeController;
  onSelectGame: (gameId: GameId | null) => void;
  onOpenDaily: () => void;
  onOpenMistakes: () => void;
  onRecordResult: (input: RecordGameInput) => RecordGameOutcome;
  onCompleteDaily: (xpEarned: number, maxStreak: number) => void;
  onRecordMistake: (input: RecordMistakeInput) => void;
  onResolveMistake: (key: string) => void;
  onClearMistakes: () => void;
  onAwardXp: (amount: number) => void;
}

const GAME_ICON_MAP: Record<GameId, React.ReactNode> = {
  'speed-rule': <Zap className="w-5 h-5" />,
  'letter-sorter': <Layers className="w-5 h-5" />,
  'madd-harakat': <AudioWaveform className="w-5 h-5" />,
  'hafs-traps': <AlertTriangle className="w-5 h-5" />,
};

export const GamesHub: React.FC<GamesHubProps> = ({
  activeGameId,
  isMistakesView = false,
  isDailyView = false,
  stats,
  rank,
  mistakes,
  dailyChallenge,
  onSelectGame,
  onOpenDaily,
  onOpenMistakes,
  onRecordResult,
  onCompleteDaily,
  onRecordMistake,
  onResolveMistake,
  onClearMistakes,
  onAwardXp,
}) => {
  const [isRoundInProgress, setIsRoundInProgress] = useState(false);
  const [pendingExitAction, setPendingExitAction] = useState<(() => void) | null>(null);

  useEffect(() => {
    setIsRoundInProgress(false);
    setPendingExitAction(null);
  }, [activeGameId, isMistakesView, isDailyView]);

  const requestConfirmedExit = (action: () => void) => {
    if (isRoundInProgress) {
      setPendingExitAction(() => action);
    } else {
      action();
    }
  };

  const requestExitToHub = () => {
    requestConfirmedExit(() => onSelectGame(null));
  };

  const exitConfirmModal = pendingExitAction ? (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="تأكيد الخروج من الجولة"
      onClick={() => setPendingExitAction(null)}
    >
      <div
        className="w-full max-w-md bento-card p-6 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-bold text-[var(--fg)]">
          هل تريد الخروج؟
        </h3>
        <p className="text-sm text-[var(--muted)]">
          سيتم فقدان تقدم هذه الجولة إذا خرجت الآن.
        </p>
        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => setPendingExitAction(null)}
            className="px-4 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer min-h-[44px]"
          >
            متابعة اللعب
          </button>
          <button
            type="button"
            onClick={() => {
              const action = pendingExitAction;
              setPendingExitAction(null);
              setIsRoundInProgress(false);
              action();
            }}
            className="px-4 py-2.5 rounded-xl border border-[var(--madd)] t-madd text-sm font-bold cursor-pointer min-h-[44px]"
          >
            خروج
          </button>
        </div>
      </div>
    </div>
  ) : null;

  if (isDailyView) {
    return (
      <div className="space-y-5 max-w-4xl mx-auto">
        {exitConfirmModal}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={requestExitToHub}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer min-h-[44px]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة لساحة الألعاب</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
              <Sparkles className="w-3.5 h-3.5" />
              <bdi dir="ltr">{toArabicDigits(stats.totalXp)} XP</bdi>
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full t-iqlab">
              <Flame className="w-3.5 h-3.5" />
              <span>{toArabicDigits(stats.bestStreak)}</span>
            </span>
          </div>
        </div>

        <DailyChallengeGame
          daily={dailyChallenge}
          onCompleteDaily={onCompleteDaily}
          onRecordMistake={onRecordMistake}
          onActiveRoundChange={setIsRoundInProgress}
          onBackToHub={requestExitToHub}
        />
      </div>
    );
  }

  if (isMistakesView) {
    return (
      <div className="space-y-5 max-w-4xl mx-auto">
        {exitConfirmModal}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={requestExitToHub}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer min-h-[44px]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة لساحة الألعاب</span>
          </button>

          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
            <Sparkles className="w-3.5 h-3.5" />
            <bdi dir="ltr">{toArabicDigits(stats.totalXp)} XP</bdi>
          </span>
        </div>

        <MistakesReview
          mistakes={mistakes}
          onResolveMistake={onResolveMistake}
          onClearAll={onClearMistakes}
          onAwardXp={onAwardXp}
          onActiveReviewChange={setIsRoundInProgress}
          onBackToHub={requestExitToHub}
        />
      </div>
    );
  }

  if (activeGameId !== null) {
    const activeMeta = GAMES_META.find((g) => g.id === activeGameId);
    return (
      <div className="space-y-5 max-w-4xl mx-auto">
        {exitConfirmModal}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={requestExitToHub}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer min-h-[44px]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة لساحة الألعاب</span>
          </button>

          <div className="flex items-center gap-2">
            {activeMeta && (
              <span className="hidden sm:inline-block text-xs font-bold text-[var(--muted)]">
                {activeMeta.title}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
              <Sparkles className="w-3.5 h-3.5" />
              <bdi dir="ltr">{toArabicDigits(stats.totalXp)} XP</bdi>
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full t-iqlab">
              <Flame className="w-3.5 h-3.5" />
              <span>{toArabicDigits(stats.bestStreak)}</span>
            </span>
          </div>
        </div>

        {activeGameId === 'speed-rule' && (
          <SpeedRuleGame
            onCompleteRound={onRecordResult}
            onRecordMistake={onRecordMistake}
            onActiveRoundChange={setIsRoundInProgress}
            onBackToHub={requestExitToHub}
          />
        )}
        {activeGameId === 'letter-sorter' && (
          <LetterSorterGame
            onCompleteRound={onRecordResult}
            onRecordMistake={onRecordMistake}
            onActiveRoundChange={setIsRoundInProgress}
            onRequestExit={requestConfirmedExit}
            onBackToHub={requestExitToHub}
          />
        )}
        {activeGameId === 'madd-harakat' && (
          <MaddHarakatGame
            onCompleteRound={onRecordResult}
            onRecordMistake={onRecordMistake}
            onActiveRoundChange={setIsRoundInProgress}
            onRequestExit={requestConfirmedExit}
            onBackToHub={requestExitToHub}
          />
        )}
        {activeGameId === 'hafs-traps' && (
          <HafsTrapsGame
            onCompleteRound={onRecordResult}
            onRecordMistake={onRecordMistake}
            onActiveRoundChange={setIsRoundInProgress}
            onRequestExit={requestConfirmedExit}
            onBackToHub={requestExitToHub}
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <header>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
          <Gamepad2 className="w-3.5 h-3.5" />
          <span>ساحة الألعاب والتحديات</span>
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--fg)] mt-3">
          تدرب على أحكام التجويد بالتحدي واللعب
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] mt-1">
          أربعة تحديات تفاعلية مستخلصة بدقة من كتاب «غاية المريد» برواية حفص عن عاصم، مع شرح فوري بعد كل سؤال ومراجعة للأخطاء.
        </p>
      </header>

      {/* Player Stats Bento Bar */}
      <section
        aria-label="إحصائيات اللاعب"
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        <div className="bento-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--gold-soft)] text-[var(--gold)] grid place-items-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs text-[var(--muted)]">إجمالي النقاط</div>
            <div className="text-xl font-bold text-[var(--fg)] truncate">
              <bdi dir="ltr">
                {toArabicDigits(stats.totalXp)} <span className="text-xs text-[var(--gold)]">XP</span>
              </bdi>
            </div>
          </div>
        </div>

        <div className="bento-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl t-iqlab grid place-items-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs text-[var(--muted)]">أطول سلسلة 🔥</div>
            <div className="text-xl font-bold text-[var(--fg)]">
              {toArabicDigits(stats.bestStreak)}
            </div>
          </div>
        </div>

        <div className="bento-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs text-[var(--muted)]">الجولات المكتملة</div>
            <div className="text-xl font-bold text-[var(--fg)]">
              {toArabicDigits(stats.gamesPlayed)}
            </div>
          </div>
        </div>

        <div className="bento-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl t-idgham grid place-items-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs text-[var(--muted)]">المستوى الحالي</div>
            <div className="text-sm font-bold text-[var(--fg)] truncate">{rank.title}</div>
            {rank.nextXp !== null && (
              <div className="text-[11px] text-[var(--muted)]">
                التالي: <bdi dir="ltr">{toArabicDigits(rank.nextXp)} XP</bdi>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Daily Challenge Entry Card */}
      {(() => {
        const { status: dailyStatus, inProgress: dailyInProgress, todayResult } = dailyChallenge;
        const answeredCount = dailyInProgress?.answers.length ?? 0;
        const statusBadgeText =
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

        const actionLabel =
          dailyStatus === 'completed'
            ? 'عرض النتيجة والإجابات'
            : dailyStatus === 'in_progress'
            ? 'متابعة التحدي'
            : 'ابدأ تحدي اليوم';

        return (
          <button
            type="button"
            onClick={onOpenDaily}
            className="w-full bento-card p-4 sm:p-5 text-start border-[var(--gold)]/40 hover:shadow-md hover:border-[var(--gold)] transition-all cursor-pointer flex flex-wrap items-center justify-between gap-3 group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-[var(--gold-soft)] text-[var(--gold)] grid place-items-center shrink-0">
                {dailyStatus === 'completed' ? (
                  <CheckCircle2 className="w-5 h-5 text-[var(--idgham)]" />
                ) : (
                  <CalendarDays className="w-5 h-5" />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-bold text-base sm:text-lg text-[var(--fg)] group-hover:text-[var(--gold)]">
                    تحدي اليوم
                  </h2>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      dailyStatus === 'completed'
                        ? 't-idgham'
                        : 'bg-[var(--gold-soft)] text-[var(--gold)]'
                    }`}
                  >
                    {statusBadgeText}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--muted)] mt-0.5">
                  ٥ أسئلة يومية متجددة تمزج بين أنماط الألعاب المختلفة مع سجل آخر ٧ أيام.
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[var(--gold)]">
              <span>{actionLabel}</span>
              <ArrowLeft className="w-4 h-4" />
            </span>
          </button>
        );
      })()}

      {/* My Mistakes Entry Card */}
      <button
        type="button"
        onClick={onOpenMistakes}
        className="w-full bento-card p-4 sm:p-5 text-start hover:shadow-md hover:border-[var(--madd)]/40 transition-all cursor-pointer flex flex-wrap items-center justify-between gap-3 group"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-2xl t-madd grid place-items-center shrink-0">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-bold text-base sm:text-lg text-[var(--fg)] group-hover:text-[var(--madd)]">
                أخطائي للمراجعة
              </h2>
              {mistakes.length > 0 && (
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full t-madd">
                  {formatArabicCount(mistakes.length, ARABIC_NOUNS.mistake)} بانتظار المراجعة
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-0.5">
              {mistakes.length > 0
                ? 'أعد حل الأسئلة التي أخطأت فيها لإتقانها وإزالتها من القائمة.'
                : 'سجلّك نظيف حاليًا — أي خطأ في الألعاب سيُحفظ هنا تلقائيًا.'}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[var(--madd)]">
          <span>فتح السجل</span>
          <ArrowLeft className="w-4 h-4" />
        </span>
      </button>

      {/* 2x2 Bento Grid of the 4 Games */}
      <section aria-label="الألعاب المتاحة" className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {GAMES_META.map((game) => {
          const rec = stats.perGame[game.id];
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => onSelectGame(game.id)}
              className="bento-card p-5 sm:p-6 text-start hover:shadow-md hover:border-[var(--accent)]/50 transition-all cursor-pointer flex flex-col justify-between gap-5 group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className={`w-11 h-11 rounded-2xl t-${game.variant} grid place-items-center`}>
                    {GAME_ICON_MAP[game.id]}
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[var(--bg)] border border-[var(--line)] text-[var(--muted)]">
                    {game.questionCountLabel}
                  </span>
                </div>

                <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full t-${game.variant}`}>
                  {game.badge}
                </span>

                <h2 className="font-bold text-lg sm:text-xl text-[var(--fg)] group-hover:text-[var(--accent)] mt-2.5">
                  {game.title}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--muted)] mt-1 leading-relaxed">
                  {game.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
                  <span>
                    أعلى نتيجة: <strong className="text-[var(--fg)]">{toArabicDigits(rec.highScore)}</strong>
                  </span>
                  <span>
                    الدقة: <strong className="text-[var(--fg)]">{formatArabicPercent(rec.bestAccuracy)}</strong>
                  </span>
                  <span>
                    جولات: <strong className="text-[var(--fg)]">{toArabicDigits(rec.gamesPlayed)}</strong>
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[var(--accent)]">
                  <span>ابدأ التحدي</span>
                  <ArrowLeft className="w-4 h-4" />
                </span>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
};
