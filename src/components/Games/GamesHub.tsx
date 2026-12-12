import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  AudioWaveform,
  Award,
  Flame,
  Gamepad2,
  Layers,
  RotateCcw,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { GAMES_META, type GameId } from '../../data/gamesMeta';
import type {
  GameStatsState,
  PlayerRankInfo,
  RecordGameInput,
  RecordGameOutcome,
} from '../../hooks/useGameStats';
import type { RecordMistakeInput, StoredMistake } from '../../hooks/useMistakes';
import { PageLoader } from '../Layout/PageLoader';

const SpeedRuleGame = lazy(() =>
  import('./SpeedRuleGame').then((m) => ({ default: m.SpeedRuleGame }))
);
const LetterSorterGame = lazy(() =>
  import('./LetterSorterGame').then((m) => ({ default: m.LetterSorterGame }))
);
const MaddHarakatGame = lazy(() =>
  import('./MaddHarakatGame').then((m) => ({ default: m.MaddHarakatGame }))
);
const HafsTrapsGame = lazy(() =>
  import('./HafsTrapsGame').then((m) => ({ default: m.HafsTrapsGame }))
);
const MistakesReview = lazy(() =>
  import('./MistakesReview').then((m) => ({ default: m.MistakesReview }))
);

interface GamesHubProps {
  activeGameId: GameId | null;
  isMistakesView?: boolean;
  stats: GameStatsState;
  rank: PlayerRankInfo;
  mistakes: StoredMistake[];
  onSelectGame: (gameId: GameId | null) => void;
  onOpenMistakes: () => void;
  onRecordResult: (input: RecordGameInput) => RecordGameOutcome;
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
  stats,
  rank,
  mistakes,
  onSelectGame,
  onOpenMistakes,
  onRecordResult,
  onRecordMistake,
  onResolveMistake,
  onClearMistakes,
  onAwardXp,
}) => {
  const [isRoundInProgress, setIsRoundInProgress] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  useEffect(() => {
    setIsRoundInProgress(false);
    setShowExitConfirm(false);
  }, [activeGameId, isMistakesView]);

  const requestExitToHub = () => {
    if (isRoundInProgress) {
      setShowExitConfirm(true);
    } else {
      onSelectGame(null);
    }
  };

  const exitConfirmModal = showExitConfirm ? (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="تأكيد مغادرة الجولة"
      onClick={() => setShowExitConfirm(false)}
    >
      <div
        className="w-full max-w-md bento-card p-6 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-bold text-[var(--fg)]">
          هل تريد مغادرة الجولة الحالية؟
        </h3>
        <p className="text-sm text-[var(--muted)]">
          لقد بدأت الإجابة بالفعل، وإذا غادرت الآن فسيتم فقدان تقدمك في هذه الجولة.
        </p>
        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => setShowExitConfirm(false)}
            className="px-4 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer min-h-[44px]"
          >
            متابعة اللعب
          </button>
          <button
            type="button"
            onClick={() => {
              setShowExitConfirm(false);
              setIsRoundInProgress(false);
              onSelectGame(null);
            }}
            className="px-4 py-2.5 rounded-xl border border-[var(--madd)] t-madd text-sm font-bold cursor-pointer min-h-[44px]"
          >
            مغادرة الجولة
          </button>
        </div>
      </div>
    </div>
  ) : null;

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
            <span>{stats.totalXp} XP</span>
          </span>
        </div>

        <Suspense fallback={<PageLoader label="جارٍ تحميل سجل الأخطاء..." />}>
          <MistakesReview
            mistakes={mistakes}
            onResolveMistake={onResolveMistake}
            onClearAll={onClearMistakes}
            onAwardXp={onAwardXp}
            onActiveReviewChange={setIsRoundInProgress}
            onBackToHub={requestExitToHub}
          />
        </Suspense>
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
              <span>{stats.totalXp} XP</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full t-iqlab">
              <Flame className="w-3.5 h-3.5" />
              <span>{stats.bestStreak}</span>
            </span>
          </div>
        </div>

        <Suspense fallback={<PageLoader label="جارٍ تجهيز اللعبة..." />}>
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
              onBackToHub={requestExitToHub}
            />
          )}
          {activeGameId === 'madd-harakat' && (
            <MaddHarakatGame
              onCompleteRound={onRecordResult}
              onRecordMistake={onRecordMistake}
              onActiveRoundChange={setIsRoundInProgress}
              onBackToHub={requestExitToHub}
            />
          )}
          {activeGameId === 'hafs-traps' && (
            <HafsTrapsGame
              onCompleteRound={onRecordResult}
              onRecordMistake={onRecordMistake}
              onActiveRoundChange={setIsRoundInProgress}
              onBackToHub={requestExitToHub}
            />
          )}
        </Suspense>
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
              {stats.totalXp} <span className="text-xs text-[var(--gold)]">XP</span>
            </div>
          </div>
        </div>

        <div className="bento-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl t-iqlab grid place-items-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs text-[var(--muted)]">أطول سلسلة 🔥</div>
            <div className="text-xl font-bold text-[var(--fg)]">{stats.bestStreak}</div>
          </div>
        </div>

        <div className="bento-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs text-[var(--muted)]">الجولات المكتملة</div>
            <div className="text-xl font-bold text-[var(--fg)]">{stats.gamesPlayed}</div>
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
                التالي: {rank.nextXp} XP
              </div>
            )}
          </div>
        </div>
      </section>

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
                  {mistakes.length} بانتظار المراجعة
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
                    أعلى نتيجة: <strong className="text-[var(--fg)]">{rec.highScore}</strong>
                  </span>
                  <span>
                    الدقة: <strong className="text-[var(--fg)]">{rec.bestAccuracy}%</strong>
                  </span>
                  <span>
                    جولات: <strong className="text-[var(--fg)]">{rec.gamesPlayed}</strong>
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
