import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Flame,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import {
  HAFS_TRAPS_QUESTIONS,
  sampleRound,
  shuffleArray,
  type GameMistake,
  type HafsTrapQuestion,
} from '../../data/gamesData';
import type { RecordGameInput, RecordGameOutcome } from '../../hooks/useGameStats';
import type { RecordMistakeInput } from '../../hooks/useMistakes';
import { ARABIC_NOUNS, formatArabicCount, toArabicDigits } from '../../utils/arabicPlural';
import { GameSummary, type ScoreBreakdownItem } from './GameSummary';
import { QuestionCountSelector } from './QuestionCountSelector';

interface HafsTrapsGameProps {
  onCompleteRound: (input: RecordGameInput) => RecordGameOutcome;
  onRecordMistake?: (input: RecordMistakeInput) => void;
  onBackToHub: () => void;
  onActiveRoundChange?: (inProgress: boolean) => void;
  onRequestExit?: (action: () => void) => void;
}

interface PreparedTrap {
  question: HafsTrapQuestion;
  options: string[];
}

const DEFAULT_ROUND_SIZE = 10;

function buildTrapRound(count: number): PreparedTrap[] {
  return sampleRound(HAFS_TRAPS_QUESTIONS, count).map((q) => ({
    question: q,
    options: q.format === 'boolean' ? q.options : shuffleArray(q.options),
  }));
}

export const HafsTrapsGame: React.FC<HafsTrapsGameProps> = ({
  onCompleteRound,
  onRecordMistake,
  onBackToHub,
  onActiveRoundChange,
  onRequestExit,
}) => {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'summary'>('setup');
  const [questionCount, setQuestionCount] = useState<number>(DEFAULT_ROUND_SIZE);
  const [roundItems, setRoundItems] = useState<PreparedTrap[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [streakBonusCount, setStreakBonusCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [mistakes, setMistakes] = useState<GameMistake[]>([]);
  const [outcome, setOutcome] = useState<RecordGameOutcome>({
    isNewHighScore: false,
    isNewBestStreak: false,
  });

  const currentItem = roundItems[currentIdx];

  useEffect(() => {
    const inProgress = phase === 'playing' && (selectedOption !== null || currentIdx > 0);
    onActiveRoundChange?.(inProgress);
  }, [phase, selectedOption, currentIdx, onActiveRoundChange]);

  useEffect(() => {
    return () => onActiveRoundChange?.(false);
  }, [onActiveRoundChange]);

  const startNewRound = useCallback(
    (countOverride?: number) => {
      const targetCount = countOverride ?? questionCount;
      setRoundItems(buildTrapRound(targetCount));
      setCurrentIdx(0);
      setSelectedOption(null);
      setScore(0);
      setXpEarned(0);
      setStreakBonusCount(0);
      setCorrectCount(0);
      setStreak(0);
      setMaxStreak(0);
      setMistakes([]);
      setOutcome({ isNewHighScore: false, isNewBestStreak: false });
      setPhase('playing');
    },
    [questionCount]
  );

  const submitAnswer = useCallback(
    (option: string) => {
      if (phase !== 'playing' || !currentItem || selectedOption !== null) return;
      const q = currentItem.question;
      setSelectedOption(option);

      if (option === q.correctOption) {
        const nextStreak = streak + 1;
        const streakBonus = nextStreak >= 3 ? 5 : 0;
        setCorrectCount((c) => c + 1);
        setStreak(nextStreak);
        setMaxStreak((m) => Math.max(m, nextStreak));
        setScore((s) => s + 120 + streakBonus * 2);
        setXpEarned((x) => x + 20 + streakBonus);
        if (streakBonus > 0) setStreakBonusCount((c) => c + 1);
      } else {
        setStreak(0);
        const ctx = [q.category, q.highlightWord, q.surahRef].filter(Boolean).join(' · ');
        onRecordMistake?.({
          gameId: 'hafs-traps',
          questionId: q.id,
          prompt: q.statement,
          promptIsQuran: false,
          context: ctx,
          userAnswer: option,
          correctAnswer: q.correctOption,
          explanation: q.explanation,
          sourceRef: q.sourceRef,
        });
        setMistakes((prev) => [
          ...prev,
          {
            id: q.id,
            prompt: q.statement,
            promptIsQuran: false,
            context: ctx,
            userAnswer: option,
            correctAnswer: q.correctOption,
            explanation: q.explanation,
            sourceRef: q.sourceRef,
          },
        ]);
      }
    },
    [currentItem, onRecordMistake, phase, selectedOption, streak]
  );

  const handleNext = useCallback(() => {
    if (phase !== 'playing' || selectedOption === null) return;
    if (currentIdx + 1 < roundItems.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      const accuracy =
        roundItems.length > 0 ? Math.round((correctCount / roundItems.length) * 100) : 0;
      const result = onCompleteRound({
        gameId: 'hafs-traps',
        score,
        xpEarned,
        accuracy,
        maxStreak,
      });
      setOutcome(result);
      setPhase('summary');
    }
  }, [
    correctCount,
    currentIdx,
    maxStreak,
    onCompleteRound,
    phase,
    roundItems.length,
    score,
    selectedOption,
    xpEarned,
  ]);

  useEffect(() => {
    if (phase !== 'playing' || !currentItem) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (selectedOption === null) {
        const num = Number(e.key);
        if (num >= 1 && num <= currentItem.options.length) {
          e.preventDefault();
          submitAnswer(currentItem.options[num - 1]);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentItem, handleNext, phase, selectedOption, submitAnswer]);

  if (phase === 'setup') {
    return (
      <section className="bento-card p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl t-ikhfa grid place-items-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full t-ikhfa">
              حتى {formatArabicCount(HAFS_TRAPS_QUESTIONS.length, ARABIC_NOUNS.question)} · صح أم خطأ + اختيار من متعدد
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)] mt-1.5">
              تحدي استثناءات حفص
            </h2>
            <p className="text-sm text-[var(--muted)] mt-1">
              اختبر دقتك في الإظهار المطلق، السكتات الأربع، مستثنيات هاء الكناية، والكلمات المخصوصة لحفص من طريق الشاطبية.
            </p>
          </div>
        </div>

        <QuestionCountSelector
          maxCount={HAFS_TRAPS_QUESTIONS.length}
          value={questionCount}
          onChange={setQuestionCount}
          unitLabel="سؤال"
        />

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => startNewRound()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm sm:text-base font-bold cursor-pointer hover:opacity-95 min-h-[46px]"
          >
            <Play className="w-4 h-4" />
            <span>ابدأ التحدي ({formatArabicCount(questionCount, ARABIC_NOUNS.question)})</span>
          </button>
        </div>
      </section>
    );
  }

  if (phase === 'summary') {
    const scoreBreakdown: ScoreBreakdownItem[] = [
      {
        label: `إجابات صحيحة (${toArabicDigits(correctCount)} × ١٢٠ نقطة / +٢٠ XP)`,
        points: correctCount * 120,
        xp: correctCount * 20,
      },
    ];
    if (streakBonusCount > 0) {
      scoreBreakdown.push({
        label: `مكافأة السلسلة ٣+ (${toArabicDigits(streakBonusCount)} × +١٠ نقاط / +٥ XP)`,
        points: streakBonusCount * 10,
        xp: streakBonusCount * 5,
      });
    }

    return (
      <GameSummary
        gameTitle="تحدي استثناءات حفص"
        correctCount={correctCount}
        totalCount={roundItems.length}
        score={score}
        xpEarned={xpEarned}
        maxStreak={maxStreak}
        scoreBreakdown={scoreBreakdown}
        isNewHighScore={outcome.isNewHighScore}
        isNewBestStreak={outcome.isNewBestStreak}
        xpFormula="١٢٠ نقطة و +٢٠ XP لكل إجابة صحيحة، ومكافأة سلسلة (+١٠ نقاط و +٥ XP) عند ٣ إجابات متتالية فأكثر."
        mistakes={mistakes}
        onPlayAgain={() => startNewRound()}
        onChangeMode={() => setPhase('setup')}
        onBackToHub={onBackToHub}
      />
    );
  }

  if (!currentItem) return null;

  const q = currentItem.question;
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === q.correctOption;
  const progressPct = Math.round(((currentIdx + (isAnswered ? 1 : 0)) / roundItems.length) * 100);

  return (
    <div className="space-y-4">
      {/* Status Bar */}
      <div className="bento-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full t-ikhfa">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>السؤال {toArabicDigits(currentIdx + 1)} من {toArabicDigits(roundItems.length)}</span>
            </span>
            <span className="text-xs font-semibold text-[var(--muted)]">{q.category}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (onRequestExit) onRequestExit(() => setPhase('setup'));
                else setPhase('setup');
              }}
              title="تغيير عدد الأسئلة"
              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">تغيير العدد</span>
            </button>
            <button
              type="button"
              onClick={() => startNewRound()}
              title="جولة جديدة"
              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة</span>
            </button>
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full t-iqlab">
              <Flame className="w-3.5 h-3.5" />
              <span>{toArabicDigits(streak)}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{toArabicDigits(score)}</span>
            </span>
          </div>
        </div>

        <div className="w-full h-2 rounded-full bg-[var(--bg)] border border-[var(--line)] overflow-hidden">
          <div
            className="h-full bg-[var(--ikhfa)] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div
        className={`bento-card p-6 sm:p-8 space-y-5 ${
          isAnswered ? (isCorrect ? 'animate-game-correct' : 'animate-game-wrong') : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold px-3 py-1 rounded-full t-ikhfa">
            {q.format === 'boolean' ? 'صح أم خطأ' : 'اختيار من متعدد'} · {q.category}
          </span>
          {q.surahRef && (
            <span className="text-xs font-semibold text-[var(--muted)]">{q.surahRef}</span>
          )}
        </div>

        {q.highlightWord && (
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-center">
            <span className="font-display text-2xl sm:text-3xl font-bold text-[var(--accent)]">
              {q.highlightWord}
            </span>
          </div>
        )}

        <p className="text-base sm:text-xl font-bold text-[var(--fg)] leading-relaxed">
          {q.statement}
        </p>

        {/* Options */}
        {q.format === 'boolean' ? (
          <div className="grid grid-cols-2 gap-3">
            {currentItem.options.map((opt, idx) => {
              const isChosen = selectedOption === opt;
              const isRightOption = opt === q.correctOption;
              const isTrueBtn = opt === 'صح';

              let btnStyle =
                'border-[var(--line)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/50';
              if (isAnswered) {
                if (isRightOption) {
                  btnStyle = 'border-[var(--idgham)] bg-[var(--idgham-bg)] text-[var(--idgham)]';
                } else if (isChosen) {
                  btnStyle = 'border-[var(--madd)] bg-[var(--madd-bg)] text-[var(--madd)]';
                } else {
                  btnStyle = 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] opacity-60';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => submitAnswer(opt)}
                  className={`min-h-[60px] px-4 py-3 rounded-2xl border-2 font-bold text-base sm:text-lg flex items-center justify-center gap-2 transition-colors ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${btnStyle}`}
                >
                  <span className="hidden sm:inline text-xs font-semibold opacity-65">
                    [{toArabicDigits(idx + 1)}]
                  </span>
                  {isTrueBtn ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2.5 text-start">
            {currentItem.options.map((opt, idx) => {
              const isChosen = selectedOption === opt;
              const isRightOption = opt === q.correctOption;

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
                  onClick={() => submitAnswer(opt)}
                  className={`w-full min-h-[52px] px-4 py-3 rounded-2xl border-2 font-bold text-sm sm:text-base flex items-center justify-between gap-2 transition-colors text-start ${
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
        )}

        {/* Instant Feedback */}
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
                    <span>أحسنت! إجابة دقيقة</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" />
                    <span>الصواب: {q.correctOption}</span>
                  </>
                )}
              </div>
              <span className="text-[11px] font-semibold text-[var(--muted)]">{q.sourceRef}</span>
            </div>

            <p className="text-xs sm:text-sm text-[var(--fg)] leading-relaxed">{q.explanation}</p>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer hover:opacity-95 min-h-[42px]"
              >
                {currentIdx + 1 < roundItems.length ? 'السؤال التالي' : 'عرض النتيجة'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
