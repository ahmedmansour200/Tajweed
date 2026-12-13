import React, { useCallback, useEffect, useState } from 'react';
import {
  AudioWaveform,
  CheckCircle2,
  Flame,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  MADD_HARAKAT_QUESTIONS,
  sampleRound,
  type GameMistake,
  type MaddHarakatQuestion,
} from '../../data/gamesData';
import type { RecordGameInput, RecordGameOutcome } from '../../hooks/useGameStats';
import type { RecordMistakeInput } from '../../hooks/useMistakes';
import { ARABIC_NOUNS, formatArabicCount, toArabicDigits } from '../../utils/arabicPlural';
import { GameSummary, type ScoreBreakdownItem } from './GameSummary';
import { QuestionCountSelector } from './QuestionCountSelector';

interface MaddHarakatGameProps {
  onCompleteRound: (input: RecordGameInput) => RecordGameOutcome;
  onRecordMistake?: (input: RecordMistakeInput) => void;
  onBackToHub: () => void;
  onActiveRoundChange?: (inProgress: boolean) => void;
  onRequestExit?: (action: () => void) => void;
}

const DEFAULT_ROUND_SIZE = 10;

export const MaddHarakatGame: React.FC<MaddHarakatGameProps> = ({
  onCompleteRound,
  onRecordMistake,
  onBackToHub,
  onActiveRoundChange,
  onRequestExit,
}) => {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'summary'>('setup');
  const [questionCount, setQuestionCount] = useState<number>(DEFAULT_ROUND_SIZE);
  const [questions, setQuestions] = useState<MaddHarakatQuestion[]>([]);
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

  const currentQ = questions[currentIdx];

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
      setQuestions(sampleRound(MADD_HARAKAT_QUESTIONS, targetCount));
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
      if (phase !== 'playing' || !currentQ || selectedOption !== null) return;
      setSelectedOption(option);

      if (option === currentQ.correctOption) {
        const nextStreak = streak + 1;
        const streakBonus = nextStreak >= 3 ? 5 : 0;
        setCorrectCount((c) => c + 1);
        setStreak(nextStreak);
        setMaxStreak((m) => Math.max(m, nextStreak));
        setScore((s) => s + 100 + streakBonus * 2);
        setXpEarned((x) => x + 15 + streakBonus);
        if (streakBonus > 0) setStreakBonusCount((c) => c + 1);
      } else {
        setStreak(0);
        const explanationText = `${currentQ.maddType} (${currentQ.ruling}) — ${currentQ.explanation}`;
        onRecordMistake?.({
          gameId: 'madd-harakat',
          questionId: currentQ.id,
          prompt: currentQ.word,
          promptIsQuran: true,
          context: `${currentQ.context} · ${currentQ.surahRef}`,
          userAnswer: option,
          correctAnswer: currentQ.correctOption,
          explanation: explanationText,
          sourceRef: currentQ.sourceRef,
        });
        setMistakes((prev) => [
          ...prev,
          {
            id: currentQ.id,
            prompt: currentQ.word,
            promptIsQuran: true,
            context: `${currentQ.context} · ${currentQ.surahRef}`,
            userAnswer: option,
            correctAnswer: currentQ.correctOption,
            explanation: explanationText,
            sourceRef: currentQ.sourceRef,
          },
        ]);
      }
    },
    [currentQ, onRecordMistake, phase, selectedOption, streak]
  );

  const handleNext = useCallback(() => {
    if (phase !== 'playing' || selectedOption === null) return;
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      const accuracy =
        questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
      const result = onCompleteRound({
        gameId: 'madd-harakat',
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
    questions.length,
    score,
    selectedOption,
    xpEarned,
  ]);

  useEffect(() => {
    if (phase !== 'playing' || !currentQ) return;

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
        if (num >= 1 && num <= currentQ.options.length) {
          e.preventDefault();
          submitAnswer(currentQ.options[num - 1]);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQ, handleNext, phase, selectedOption, submitAnswer]);

  if (phase === 'setup') {
    return (
      <section className="bento-card p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl t-madd grid place-items-center shrink-0">
            <AudioWaveform className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full t-madd">
              حتى {formatArabicCount(MADD_HARAKAT_QUESTIONS.length, ARABIC_NOUNS.question)} · رواية حفص عن عاصم · طريق الشاطبية
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)] mt-1.5">
              كم حركة؟
            </h2>
            <p className="text-sm text-[var(--muted)] mt-1">
              اختبر إتقانك لمقادير المدود وصلًا ووقفًا برواية حفص من طريق الشاطبية، مع كشف نوع المد وحكمه وسببه فور كل إجابة.
            </p>
          </div>
        </div>

        <QuestionCountSelector
          maxCount={MADD_HARAKAT_QUESTIONS.length}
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
        label: `إجابات صحيحة (${toArabicDigits(correctCount)} × ١٠٠ نقطة / +١٥ XP)`,
        points: correctCount * 100,
        xp: correctCount * 15,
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
        gameTitle="كم حركة؟ (أحكام المدود)"
        correctCount={correctCount}
        totalCount={questions.length}
        score={score}
        xpEarned={xpEarned}
        maxStreak={maxStreak}
        scoreBreakdown={scoreBreakdown}
        isNewHighScore={outcome.isNewHighScore}
        isNewBestStreak={outcome.isNewBestStreak}
        xpFormula="١٠٠ نقطة و +١٥ XP لكل إجابة صحيحة، ومكافأة سلسلة (+١٠ نقاط و +٥ XP) عند ٣ إجابات متتالية فأكثر."
        mistakes={mistakes}
        onPlayAgain={() => startNewRound()}
        onChangeMode={() => setPhase('setup')}
        onBackToHub={onBackToHub}
      />
    );
  }

  if (!currentQ) return null;

  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQ.correctOption;
  const progressPct = Math.round(((currentIdx + (isAnswered ? 1 : 0)) / questions.length) * 100);

  return (
    <div className="space-y-4">
      {/* Top Status */}
      <div className="bento-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full t-madd">
              <AudioWaveform className="w-3.5 h-3.5" />
              <span>السؤال {toArabicDigits(currentIdx + 1)} من {toArabicDigits(questions.length)}</span>
            </span>
            <span className="text-xs font-semibold text-[var(--muted)]">
              رواية حفص عن عاصم · طريق الشاطبية
            </span>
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
              title="بدء جولة جديدة"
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
            className="h-full bg-[var(--madd)] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Madd Question Card */}
      <div
        className={`bento-card p-6 sm:p-8 text-center space-y-5 ${
          isAnswered ? (isCorrect ? 'animate-game-correct' : 'animate-game-wrong') : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
            الحالة: {currentQ.context}
          </span>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--line)] text-[var(--muted)]">
            {currentQ.surahRef}
          </span>
        </div>

        <div className="font-display text-4xl sm:text-5xl font-bold text-[var(--fg)] py-3 leading-relaxed">
          {currentQ.word}
        </div>

        <p className="text-xs sm:text-sm text-[var(--muted)]">
          كم مقدار المد في هذه الكلمة برواية حفص من طريق الشاطبية؟
        </p>

        {/* Harakat Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-start">
          {currentQ.options.map((opt, idx) => {
            const isChosen = selectedOption === opt;
            const isRightOption = opt === currentQ.correctOption;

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

        {/* Educational Reveal */}
        {isAnswered && (
          <div
            className={`rounded-2xl border p-4 text-start space-y-3 ${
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
                    <span>إجابة صحيحة! ({currentQ.correctOption})</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" />
                    <span>المقدار الصحيح: {currentQ.correctOption}</span>
                  </>
                )}
              </div>
              <span className="text-[11px] font-semibold text-[var(--muted)]">
                {currentQ.sourceRef}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-[var(--surface)] border border-[var(--line)] font-bold text-[var(--fg)]">
                نوع المد: {currentQ.maddType}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[var(--surface)] border border-[var(--line)] font-bold text-[var(--accent)]">
                الحكم: {currentQ.ruling}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]">
                السبب: {currentQ.reason}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[var(--fg)] leading-relaxed">
              {currentQ.explanation}
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer hover:opacity-95 min-h-[42px]"
              >
                {currentIdx + 1 < questions.length ? 'السؤال التالي' : 'عرض النتيجة'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
