import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Flame,
  Play,
  Sparkles,
  Timer,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  SPEED_RULE_QUESTIONS,
  sampleRound,
  shuffleArray,
  type GameMistake,
  type SpeedRuleQuestion,
} from '../../data/gamesData';
import type { RecordGameInput, RecordGameOutcome } from '../../hooks/useGameStats';
import type { RecordMistakeInput } from '../../hooks/useMistakes';
import { ARABIC_NOUNS, formatArabicCount, toArabicDigits } from '../../utils/arabicPlural';
import { GameSummary, type ScoreBreakdownItem } from './GameSummary';
import { QuestionCountSelector } from './QuestionCountSelector';

interface SpeedRuleGameProps {
  onCompleteRound: (input: RecordGameInput) => RecordGameOutcome;
  onRecordMistake?: (input: RecordMistakeInput) => void;
  onBackToHub: () => void;
  onActiveRoundChange?: (inProgress: boolean) => void;
}

interface PreparedQuestion {
  question: SpeedRuleQuestion;
  options: string[];
}

const DEFAULT_ROUND_SIZE = 10;
const TIMER_SECONDS = 15;

function buildRound(count: number): PreparedQuestion[] {
  return sampleRound(SPEED_RULE_QUESTIONS, count).map((q) => ({
    question: q,
    options: shuffleArray([q.correctRule, ...q.distractors]),
  }));
}

export const SpeedRuleGame: React.FC<SpeedRuleGameProps> = ({
  onCompleteRound,
  onRecordMistake,
  onBackToHub,
  onActiveRoundChange,
}) => {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'summary'>('setup');
  const [questionCount, setQuestionCount] = useState<number>(DEFAULT_ROUND_SIZE);
  const [isTimed, setIsTimed] = useState<boolean>(false);
  const [roundItems, setRoundItems] = useState<PreparedQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [score, setScore] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [speedBonusTotal, setSpeedBonusTotal] = useState(0);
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
    const inProgress = phase === 'playing' && (selectedAnswer !== null || currentIdx > 0);
    onActiveRoundChange?.(inProgress);
  }, [phase, selectedAnswer, currentIdx, onActiveRoundChange]);

  useEffect(() => {
    return () => onActiveRoundChange?.(false);
  }, [onActiveRoundChange]);

  const startRound = useCallback(
    (timedMode: boolean, countOverride?: number) => {
      const targetCount = countOverride ?? questionCount;
      setIsTimed(timedMode);
      setRoundItems(buildRound(targetCount));
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setTimeLeft(TIMER_SECONDS);
    setScore(0);
    setXpEarned(0);
    setSpeedBonusTotal(0);
    setStreakBonusCount(0);
    setCorrectCount(0);
    setStreak(0);
    setMaxStreak(0);
    setMistakes([]);
    setOutcome({ isNewHighScore: false, isNewBestStreak: false });
    setPhase('playing');
  }, [questionCount]);

  const submitAnswer = useCallback(
    (answer: string) => {
      if (phase !== 'playing' || !currentItem || selectedAnswer !== null) return;
      const q = currentItem.question;
      const isCorrect = answer === q.correctRule;
      setSelectedAnswer(answer);

      if (isCorrect) {
        const nextStreak = streak + 1;
        const speedBonus = isTimed ? Math.max(0, timeLeft) * 2 : 0;
        const streakBonus = nextStreak >= 3 ? 5 : 0;
        const gainedScore = 100 + speedBonus + streakBonus * 2;
        const gainedXp = (isTimed ? 20 : 15) + streakBonus;

        setCorrectCount((c) => c + 1);
        setStreak(nextStreak);
        setMaxStreak((m) => Math.max(m, nextStreak));
        setScore((s) => s + gainedScore);
        setXpEarned((x) => x + gainedXp);
        if (speedBonus > 0) setSpeedBonusTotal((b) => b + speedBonus);
        if (streakBonus > 0) setStreakBonusCount((c) => c + 1);
      } else {
        setStreak(0);
        const promptText = `${q.before}${q.target}${q.after}`;
        onRecordMistake?.({
          gameId: 'speed-rule',
          questionId: q.id,
          prompt: promptText,
          promptIsQuran: true,
          context: q.surahRef,
          userAnswer: answer,
          correctAnswer: q.correctRule,
          explanation: q.explanation,
          sourceRef: q.sourceRef,
        });
        setMistakes((prev) => [
          ...prev,
          {
            id: q.id,
            prompt: promptText,
            promptIsQuran: true,
            context: q.surahRef,
            userAnswer: answer,
            correctAnswer: q.correctRule,
            explanation: q.explanation,
            sourceRef: q.sourceRef,
          },
        ]);
      }
    },
    [currentItem, isTimed, onRecordMistake, phase, selectedAnswer, streak, timeLeft]
  );

  // Countdown timer when in timed mode
  useEffect(() => {
    if (phase !== 'playing' || !isTimed || selectedAnswer !== null) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase, isTimed, selectedAnswer, currentIdx]);

  // Trigger timeout answer once when timeLeft reaches 0
  useEffect(() => {
    if (phase === 'playing' && isTimed && selectedAnswer === null && timeLeft === 0) {
      submitAnswer('انتهى الوقت');
    }
  }, [isTimed, phase, selectedAnswer, submitAnswer, timeLeft]);

  const handleNext = useCallback(() => {
    if (phase !== 'playing' || selectedAnswer === null) return;
    if (currentIdx + 1 < roundItems.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedAnswer(null);
      setTimeLeft(TIMER_SECONDS);
    } else {
      const accuracy =
        roundItems.length > 0 ? Math.round((correctCount / roundItems.length) * 100) : 0;
      const result = onCompleteRound({
        gameId: 'speed-rule',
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
    selectedAnswer,
    xpEarned,
  ]);

  // Keyboard shortcuts (1-4 to answer, Enter/Space to advance)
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

      if (selectedAnswer === null) {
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
  }, [currentItem, handleNext, phase, selectedAnswer, submitAnswer]);

  if (phase === 'setup') {
    return (
      <section className="bento-card p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl t-izhar grid place-items-center shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full t-izhar">
              حتى {formatArabicCount(SPEED_RULE_QUESTIONS.length, ARABIC_NOUNS.question)} · غاية المريد
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)] mt-1.5">
              تحدي الحكم السريع
            </h2>
            <p className="text-sm text-[var(--muted)] mt-1">
              يظهر أمامك مقطع قرآني مع تظليل الحرفين المستهدفين؛ اختر الحكم التجويدي الصحيح قبل الانتقال للسؤال التالي.
            </p>
          </div>
        </div>

        <QuestionCountSelector
          maxCount={SPEED_RULE_QUESTIONS.length}
          value={questionCount}
          onChange={setQuestionCount}
          unitLabel="سؤال"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => startRound(false)}
            className="bento-card p-5 text-start hover:border-[var(--accent)] hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center">
                <Clock className="w-5 h-5" />
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--bg)] border border-[var(--line)] text-[var(--muted)]">
                +١٥ XP لكل إجابة
              </span>
            </div>
            <h3 className="font-bold text-base text-[var(--fg)] group-hover:text-[var(--accent)]">
              الوضع العادي (بلا وقت)
            </h3>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
              للتأمل الهادئ في موضع النون أو الميم أو اللام دون ضغط مؤقت.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)]">
              <Play className="w-3.5 h-3.5" />
              <span>ابدأ بالوضع العادي</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => startRound(true)}
            className="bento-card p-5 text-start hover:border-[var(--iqlab)] hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="w-10 h-10 rounded-xl t-iqlab grid place-items-center">
                <Timer className="w-5 h-5" />
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full t-iqlab">
                +٢٠ XP + مكافأة سرعة
              </span>
            </div>
            <h3 className="font-bold text-base text-[var(--fg)] group-hover:text-[var(--iqlab)]">
              تحدي الوقت (١٥ ثانية)
            </h3>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
              اختبر سرعة بديهتك في استخراج الحكم خلال ١٥ ثانية لكل سؤال.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--iqlab)]">
              <Zap className="w-3.5 h-3.5" />
              <span>ابدأ تحدي الوقت</span>
            </div>
          </button>
        </div>
      </section>
    );
  }

  if (phase === 'summary') {
    const baseXpPerCorrect = isTimed ? 20 : 15;
    const scoreBreakdown: ScoreBreakdownItem[] = [
      {
        label: `إجابات صحيحة (${toArabicDigits(correctCount)} × ١٠٠ نقطة / +${toArabicDigits(baseXpPerCorrect)} XP)`,
        points: correctCount * 100,
        xp: correctCount * baseXpPerCorrect,
      },
    ];
    if (isTimed && speedBonusTotal > 0) {
      scoreBreakdown.push({
        label: 'مكافأة السرعة (ضعف الثواني المتبقية)',
        points: speedBonusTotal,
        xp: 0,
      });
    }
    if (streakBonusCount > 0) {
      scoreBreakdown.push({
        label: `مكافأة السلسلة ٣+ (${toArabicDigits(streakBonusCount)} × +١٠ نقاط / +٥ XP)`,
        points: streakBonusCount * 10,
        xp: streakBonusCount * 5,
      });
    }

    return (
      <GameSummary
        gameTitle="تحدي الحكم السريع"
        correctCount={correctCount}
        totalCount={roundItems.length}
        score={score}
        xpEarned={xpEarned}
        maxStreak={maxStreak}
        scoreBreakdown={scoreBreakdown}
        isNewHighScore={outcome.isNewHighScore}
        isNewBestStreak={outcome.isNewBestStreak}
        xpFormula={
          isTimed
            ? 'الوضع الموقوت: ١٠٠ نقطة + (ضعف الثواني المتبقية) و +٢٠ XP لكل إجابة صحيحة، ومكافأة سلسلة (+١٠ نقاط و +٥ XP) عند ٣ إجابات متتالية فأكثر.'
            : 'الوضع العادي: ١٠٠ نقطة و +١٥ XP لكل إجابة صحيحة، ومكافأة سلسلة (+١٠ نقاط و +٥ XP) عند ٣ إجابات متتالية فأكثر.'
        }
        mistakes={mistakes}
        onPlayAgain={() => startRound(isTimed)}
        onChangeMode={() => setPhase('setup')}
        onBackToHub={onBackToHub}
      />
    );
  }

  if (!currentItem) return null;

  const q = currentItem.question;
  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === q.correctRule;
  const progressPct = Math.round(((currentIdx + (isAnswered ? 1 : 0)) / roundItems.length) * 100);
  const timerPct = Math.round((timeLeft / TIMER_SECONDS) * 100);
  const timerDanger = isTimed && timeLeft <= 5 && !isAnswered;

  return (
    <div className="space-y-4">
      {/* Top Status Bar */}
      <div className="bento-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              السؤال {toArabicDigits(currentIdx + 1)} من {toArabicDigits(roundItems.length)}
            </span>
            <span className="text-xs text-[var(--muted)]">
              {isTimed ? 'تحدي ١٥ ثانية' : 'الوضع العادي'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {isTimed && (
              <span
                className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                  timerDanger ? 't-madd' : 'bg-[var(--bg)] border border-[var(--line)] text-[var(--fg)]'
                }`}
              >
                <Timer className="w-3.5 h-3.5" />
                <span>{toArabicDigits(timeLeft)} ث</span>
              </span>
            )}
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
            className="h-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {isTimed && (
          <div className="w-full h-1.5 rounded-full bg-[var(--bg)] overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                timerDanger ? 'bg-[var(--madd)]' : 'bg-[var(--iqlab)]'
              }`}
              style={{ width: `${timerPct}%` }}
            />
          </div>
        )}
      </div>

      {/* Question Card */}
      <div
        className={`bento-card p-6 sm:p-8 text-center space-y-5 ${
          isAnswered ? (isCorrect ? 'animate-game-correct' : 'animate-game-wrong') : ''
        }`}
      >
        <div className="text-xs font-bold text-[var(--muted)]">
          ما الحكم التجويدي للموضع المظلّل؟ · {q.surahRef}
        </div>

        <div
          className="font-display text-4xl sm:text-5xl font-bold text-[var(--fg)] py-3 leading-relaxed select-none"
          dir="rtl"
        >
          {q.before}
          <span className="text-[var(--madd)] underline decoration-[var(--madd)]/70 decoration-2 underline-offset-8">
            {q.target}
          </span>
          {q.after}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-start">
          {currentItem.options.map((opt, idx) => {
            const isChosen = selectedAnswer === opt;
            const isRightOption = opt === q.correctRule;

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
                    <span>إجابة صحيحة! ({q.correctRule})</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" />
                    <span>
                      {selectedAnswer === 'انتهى الوقت'
                        ? `انتهى الوقت! الصواب: ${q.correctRule}`
                        : `الصواب: ${q.correctRule}`}
                    </span>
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
