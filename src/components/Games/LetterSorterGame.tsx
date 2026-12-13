import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Layers,
  Play,
  SlidersHorizontal,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  LETTER_SORTER_MODES,
  sampleBalancedLetterCards,
  type GameMistake,
  type LetterSorterCard,
  type LetterSorterMode,
} from '../../data/gamesData';
import type { RecordGameInput, RecordGameOutcome } from '../../hooks/useGameStats';
import type { RecordMistakeInput } from '../../hooks/useMistakes';
import { ARABIC_NOUNS, formatArabicCount, toArabicDigits } from '../../utils/arabicPlural';
import { GameSummary, type ScoreBreakdownItem } from './GameSummary';
import { QuestionCountSelector } from './QuestionCountSelector';

interface LetterSorterGameProps {
  onCompleteRound: (input: RecordGameInput) => RecordGameOutcome;
  onRecordMistake?: (input: RecordMistakeInput) => void;
  onBackToHub: () => void;
  onActiveRoundChange?: (inProgress: boolean) => void;
  onRequestExit?: (action: () => void) => void;
}

const DEFAULT_ROUND_SIZE = 12;
const MAX_COMMON_LETTERS = 28;

function getComboMultiplier(streak: number): number {
  if (streak >= 7) return 5;
  if (streak >= 4) return 3;
  if (streak >= 2) return 2;
  return 1;
}

export const LetterSorterGame: React.FC<LetterSorterGameProps> = ({
  onCompleteRound,
  onRecordMistake,
  onBackToHub,
  onActiveRoundChange,
  onRequestExit,
}) => {
  const [phase, setPhase] = useState<'select-mode' | 'playing' | 'summary'>('select-mode');
  const [questionCount, setQuestionCount] = useState<number>(DEFAULT_ROUND_SIZE);
  const [activeMode, setActiveMode] = useState<LetterSorterMode | null>(null);
  const [cards, setCards] = useState<LetterSorterCard[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedBucketId, setSelectedBucketId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [comboBonusPoints, setComboBonusPoints] = useState(0);
  const [comboBonusXp, setComboBonusXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [mistakes, setMistakes] = useState<GameMistake[]>([]);
  const [outcome, setOutcome] = useState<RecordGameOutcome>({
    isNewHighScore: false,
    isNewBestStreak: false,
  });

  const currentCard = cards[currentIdx];

  useEffect(() => {
    const inProgress = phase === 'playing' && (selectedBucketId !== null || currentIdx > 0);
    onActiveRoundChange?.(inProgress);
  }, [phase, selectedBucketId, currentIdx, onActiveRoundChange]);

  useEffect(() => {
    return () => onActiveRoundChange?.(false);
  }, [onActiveRoundChange]);

  const startMode = useCallback(
    (mode: LetterSorterMode, countOverride?: number) => {
      const requested = countOverride ?? questionCount;
      const effectiveCount =
        requested >= MAX_COMMON_LETTERS ? mode.cards.length : requested;
      setActiveMode(mode);
      setCards(sampleBalancedLetterCards(mode, effectiveCount));
      setCurrentIdx(0);
      setSelectedBucketId(null);
      setScore(0);
      setXpEarned(0);
      setComboBonusPoints(0);
      setComboBonusXp(0);
      setCorrectCount(0);
      setStreak(0);
      setMaxStreak(0);
      setMistakes([]);
      setOutcome({ isNewHighScore: false, isNewBestStreak: false });
      setPhase('playing');
    },
    [questionCount]
  );

  const chooseBucket = useCallback(
    (bucketId: string) => {
      if (phase !== 'playing' || !activeMode || !currentCard || selectedBucketId !== null) {
        return;
      }

      setSelectedBucketId(bucketId);
      const isCorrect = bucketId === currentCard.bucketId;

      if (isCorrect) {
        const nextStreak = streak + 1;
        const multiplier = getComboMultiplier(nextStreak);
        const gainedScore = 50 * multiplier;
        const gainedXp = 10 * multiplier;

        setCorrectCount((c) => c + 1);
        setStreak(nextStreak);
        setMaxStreak((m) => Math.max(m, nextStreak));
        setScore((s) => s + gainedScore);
        setXpEarned((x) => x + gainedXp);
        if (multiplier > 1) {
          setComboBonusPoints((p) => p + 50 * (multiplier - 1));
          setComboBonusXp((x) => x + 10 * (multiplier - 1));
        }
      } else {
        setStreak(0);
        const userBucket = activeMode.buckets.find((b) => b.id === bucketId);
        const correctBucket = activeMode.buckets.find((b) => b.id === currentCard.bucketId);
        const qId = `${activeMode.id}:${currentCard.letter}`;

        onRecordMistake?.({
          gameId: 'letter-sorter',
          questionId: qId,
          modeId: activeMode.id,
          prompt: `${currentCard.letter} (${currentCard.name})`,
          context: `${activeMode.title} · مثال: ${currentCard.example}`,
          userAnswer: userBucket?.label ?? bucketId,
          correctAnswer: correctBucket?.label ?? currentCard.bucketId,
          explanation: currentCard.explanation,
          sourceRef: activeMode.sourceRef,
        });

        setMistakes((prev) => [
          ...prev,
          {
            id: `${activeMode.id}-${currentCard.letter}`,
            prompt: `${currentCard.letter} (${currentCard.name})`,
            context: `${activeMode.title} · مثال: ${currentCard.example}`,
            userAnswer: userBucket?.label ?? bucketId,
            correctAnswer: correctBucket?.label ?? currentCard.bucketId,
            explanation: currentCard.explanation,
            sourceRef: activeMode.sourceRef,
          },
        ]);
      }
    },
    [activeMode, currentCard, onRecordMistake, phase, selectedBucketId, streak]
  );

  const handleNext = useCallback(() => {
    if (phase !== 'playing' || selectedBucketId === null) return;
    if (currentIdx + 1 < cards.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedBucketId(null);
    } else {
      const accuracy = cards.length > 0 ? Math.round((correctCount / cards.length) * 100) : 0;
      const result = onCompleteRound({
        gameId: 'letter-sorter',
        score,
        xpEarned,
        accuracy,
        maxStreak,
      });
      setOutcome(result);
      setPhase('summary');
    }
  }, [
    cards.length,
    correctCount,
    currentIdx,
    maxStreak,
    onCompleteRound,
    phase,
    score,
    selectedBucketId,
    xpEarned,
  ]);

  useEffect(() => {
    if (phase !== 'playing' || !activeMode) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (selectedBucketId === null) {
        const num = Number(e.key);
        if (num >= 1 && num <= activeMode.buckets.length) {
          e.preventDefault();
          chooseBucket(activeMode.buckets[num - 1].id);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeMode, chooseBucket, handleNext, phase, selectedBucketId]);

  if (phase === 'select-mode') {
    return (
      <section className="space-y-4">
        <div className="bento-card p-6 sm:p-7 space-y-5">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl t-idgham grid place-items-center shrink-0">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full t-idgham">
                حتى ٢٨ حرفًا · يدعم اختصارات ١–٥ على لوحة المفاتيح
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)] mt-1.5">
                صنّف الحرف
              </h2>
              <p className="text-sm text-[var(--muted)] mt-1">
                حدّد عدد الحروف ثم اختر الباب الذي تود التدرب عليه. حافظ على سلسلة الإجابات الصحيحة لمضاعفة نقاطك (×٢، ×٣، ×٥).
              </p>
            </div>
          </div>

          <QuestionCountSelector
            maxCount={MAX_COMMON_LETTERS}
            value={questionCount}
            onChange={setQuestionCount}
            unitLabel="حرف"
            presets={[6, 12, 20]}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {LETTER_SORTER_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => startMode(mode)}
              className="bento-card p-5 text-start hover:border-[var(--accent)] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-4 group"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[var(--accent)]">
                    {mode.sourceRef}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--bg)] border border-[var(--line)] text-[var(--muted)]">
                    {formatArabicCount(mode.buckets.length, ARABIC_NOUNS.category)}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-[var(--fg)] group-hover:text-[var(--accent)] mt-2">
                  {mode.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--muted)] mt-1 leading-relaxed">
                  {mode.description}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {mode.buckets.map((b) => (
                    <span
                      key={b.id}
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full t-${b.variant}`}
                    >
                      {b.label}
                    </span>
                  ))}
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)]">
                  <Play className="w-3.5 h-3.5" />
                  <span>ابدأ التصنيف</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    );
  }

  if (phase === 'summary' && activeMode) {
    const scoreBreakdown: ScoreBreakdownItem[] = [
      {
        label: `إجابات صحيحة (${toArabicDigits(correctCount)} × ٥٠ نقطة / +١٠ XP)`,
        points: correctCount * 50,
        xp: correctCount * 10,
      },
    ];
    if (comboBonusPoints > 0 || comboBonusXp > 0) {
      scoreBreakdown.push({
        label: 'مكافأة مضاعف السلسلة (×٢ / ×٣ / ×٥)',
        points: comboBonusPoints,
        xp: comboBonusXp,
      });
    }

    return (
      <GameSummary
        gameTitle={`صنّف الحرف · ${activeMode.title}`}
        correctCount={correctCount}
        totalCount={cards.length}
        score={score}
        xpEarned={xpEarned}
        maxStreak={maxStreak}
        scoreBreakdown={scoreBreakdown}
        isNewHighScore={outcome.isNewHighScore}
        isNewBestStreak={outcome.isNewBestStreak}
        xpFormula="٥٠ نقطة و +١٠ XP لكل إجابة صحيحة، وتُضرب في معامل السلسلة المتتالية (×٢ من الإجابة ٢، ×٣ من الإجابة ٤، ×٥ من الإجابة ٧ فأكثر)."
        mistakes={mistakes}
        onPlayAgain={() => startMode(activeMode)}
        onChangeMode={() => setPhase('select-mode')}
        onBackToHub={onBackToHub}
      />
    );
  }

  if (!activeMode || !currentCard) return null;

  const isAnswered = selectedBucketId !== null;
  const isCorrect = selectedBucketId === currentCard.bucketId;
  const combo = getComboMultiplier(streak);
  const progressPct = Math.round(((currentIdx + (isAnswered ? 1 : 0)) / cards.length) * 100);
  const correctBucket = activeMode.buckets.find((b) => b.id === currentCard.bucketId);

  const gridColsClass =
    activeMode.buckets.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : activeMode.buckets.length === 3
        ? 'grid-cols-1 sm:grid-cols-3'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="space-y-4">
      {/* Status Bar */}
      <div className="bento-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              البطاقة {toArabicDigits(currentIdx + 1)} من {toArabicDigits(cards.length)}
            </span>
            <span className="text-xs font-semibold text-[var(--fg)]">{activeMode.title}</span>
            <button
              type="button"
              onClick={() => {
                if (onRequestExit) onRequestExit(() => setPhase('select-mode'));
                else setPhase('select-mode');
              }}
              className="inline-flex items-center gap-1 text-xs text-[var(--muted)] hover:text-[var(--accent)] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>تغيير المسار</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                combo >= 2 ? 't-iqlab' : 'bg-[var(--bg)] border border-[var(--line)] text-[var(--muted)]'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>×{toArabicDigits(combo)}</span>
              {streak > 0 && <span>({toArabicDigits(streak)})</span>}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{toArabicDigits(score)}</span>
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

      {/* Letter Card */}
      <div
        className={`bento-card p-6 sm:p-8 text-center space-y-6 ${
          isAnswered ? (isCorrect ? 'animate-game-correct' : 'animate-game-wrong') : ''
        }`}
      >
        <div className="space-y-1">
          <div className="text-xs font-bold text-[var(--muted)]">
            أين يُصنّف هذا الحرف في «{activeMode.title}»؟
          </div>

          <div className="my-2 inline-flex flex-col items-center justify-center w-32 h-32 sm:w-36 sm:h-36 rounded-3xl border-2 border-[var(--line)] bg-[var(--bg)] shadow-xs">
            <span className="font-display text-6xl sm:text-7xl font-bold text-[var(--fg)] leading-none">
              {currentCard.letter}
            </span>
            <span className="text-xs font-semibold text-[var(--muted)] mt-2">
              {currentCard.name}
            </span>
          </div>
        </div>

        {/* Buckets */}
        <div className={`grid ${gridColsClass} gap-3 text-start`}>
          {activeMode.buckets.map((bucket, idx) => {
            const isChosen = selectedBucketId === bucket.id;
            const isRightBucket = bucket.id === currentCard.bucketId;

            let btnStyle =
              'border-[var(--line)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/50';
            if (isAnswered) {
              if (isRightBucket) {
                btnStyle = 'border-[var(--idgham)] bg-[var(--idgham-bg)] text-[var(--idgham)]';
              } else if (isChosen) {
                btnStyle = 'border-[var(--madd)] bg-[var(--madd-bg)] text-[var(--madd)]';
              } else {
                btnStyle = 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] opacity-60';
              }
            }

            return (
              <button
                key={bucket.id}
                type="button"
                disabled={isAnswered}
                onClick={() => chooseBucket(bucket.id)}
                className={`p-4 rounded-2xl border-2 transition-colors flex items-center justify-between gap-2 min-h-[64px] ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                } ${btnStyle}`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="hidden sm:grid w-6 h-6 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-xs font-bold text-[var(--muted)] place-items-center shrink-0">
                    {toArabicDigits(idx + 1)}
                  </span>
                  <div className="min-w-0">
                    <div className="font-bold text-sm sm:text-base leading-snug">
                      {bucket.label}
                    </div>
                    <div className="text-[11px] opacity-80 truncate">{bucket.hint}</div>
                  </div>
                </div>
                {isAnswered && isRightBucket && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                {isAnswered && isChosen && !isRightBucket && <XCircle className="w-5 h-5 shrink-0" />}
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
                    <span>
                      أحسنت! {currentCard.name}: {correctBucket?.label}
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" />
                    <span>الصواب: {correctBucket?.label}</span>
                  </>
                )}
              </div>
              <span className="q text-sm font-bold text-[var(--accent)] bg-[var(--surface)] px-2.5 py-0.5 rounded-lg border border-[var(--line)]">
                {currentCard.example}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[var(--fg)] leading-relaxed">
              {currentCard.explanation}
            </p>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer hover:opacity-95 min-h-[42px]"
              >
                {currentIdx + 1 < cards.length ? 'الحرف التالي' : 'عرض النتيجة'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
