import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Gamepad2,
  GraduationCap,
  HelpCircle,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Unlock,
  XCircle,
} from 'lucide-react';
import {
  BEGINNER_CURRICULUM,
  BEGINNER_LESSONS_BY_ID,
  PLACEMENT_QUIZ_KEYS,
  type BeginnerLesson,
} from '../../data/beginnerPathData';
import {
  BEGINNER_LESSON_XP,
  type BeginnerPathController,
} from '../../hooks/useBeginnerPath';
import type { RecordMistakeInput } from '../../hooks/useMistakes';
import { ROUTES } from '../../routes';
import {
  ARABIC_NOUNS,
  formatArabicCount,
  formatArabicPercent,
  toArabicDigits,
} from '../../utils/arabicPlural';
import {
  resolveQuestionsByKeys,
  type DailyQuestionItem,
} from '../../utils/dailyChallengeGenerator';

interface BeginnerPathViewProps {
  beginner: BeginnerPathController;
  onAwardXpAndStreak: (xp: number, streak: number) => void;
  onRecordMistake: (input: RecordMistakeInput) => void;
}

const QuestionPromptBlock: React.FC<{ question: DailyQuestionItem }> = ({ question }) => {
  if (question.promptType === 'speed-rule') {
    return (
      <div
        className="font-display text-3xl sm:text-4xl font-bold text-[var(--fg)] py-2 leading-relaxed select-none"
        dir="rtl"
      >
        {question.before}
        <span className="text-[var(--madd)] underline decoration-[var(--madd)]/70 decoration-2 underline-offset-8">
          {question.target}
        </span>
        {question.after}
      </div>
    );
  }
  if (question.promptType === 'madd-harakat') {
    return (
      <div className="font-display text-3xl sm:text-4xl font-bold text-[var(--fg)] py-2 leading-relaxed">
        {question.prompt}
      </div>
    );
  }
  if (question.promptType === 'letter-sorter') {
    return (
      <div className="space-y-2 py-1">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] font-display text-3xl font-bold grid place-items-center">
          {question.letter}
        </div>
        <p className="text-sm sm:text-base font-bold text-[var(--fg)]">{question.prompt}</p>
      </div>
    );
  }
  return (
    <p className="text-base sm:text-lg font-bold text-[var(--fg)] leading-relaxed py-1">
      {question.prompt}
    </p>
  );
};

export const BeginnerPathView: React.FC<BeginnerPathViewProps> = ({
  beginner,
  onAwardXpAndStreak,
  onRecordMistake,
}) => {
  const {
    completedCount,
    totalLessons,
    placement,
    isLessonCompleted,
    isLessonUnlocked,
    savePlacementResult,
    unlockLessonManually,
    completeLesson,
  } = beginner;

  const [view, setView] = useState<'map' | 'placement' | 'lesson'>('map');
  const [activeLessonId, setActiveLessonId] = useState<string>('lesson-1');

  // Placement Quiz state
  const placementQuestions = useMemo(
    () => resolveQuestionsByKeys(PLACEMENT_QUIZ_KEYS),
    []
  );
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelected, setQuizSelected] = useState<string | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  // Active Lesson practice state
  const activeLesson: BeginnerLesson | undefined = BEGINNER_LESSONS_BY_ID[activeLessonId];
  const lessonQuestions = useMemo(
    () => (activeLesson ? resolveQuestionsByKeys(activeLesson.questionKeys) : []),
    [activeLesson]
  );
  const [lessonAnswers, setLessonAnswers] = useState<Record<string, string>>({});
  const [lessonCompletionFeedback, setLessonCompletionFeedback] = useState<{
    lessonId: string;
    awarded: boolean;
    xp: number;
  } | null>(null);

  const openLesson = (lessonId: string, lessonNum: number) => {
    if (!BEGINNER_LESSONS_BY_ID[lessonId]) return;
    if (!isLessonUnlocked(lessonNum)) {
      unlockLessonManually(lessonNum);
    }
    setActiveLessonId(lessonId);
    setLessonAnswers({});
    setLessonCompletionFeedback(null);
    setView('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startPlacementQuiz = () => {
    setQuizIdx(0);
    setQuizSelected(null);
    setQuizCorrectCount(0);
    setQuizDone(false);
    setView('placement');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlacementAnswer = (q: DailyQuestionItem, opt: string) => {
    if (quizSelected !== null) return;
    setQuizSelected(opt);
    const isCorrect = opt === q.correctAnswer;
    if (isCorrect) {
      setQuizCorrectCount((c) => c + 1);
    } else {
      onRecordMistake({
        gameId: q.gameId,
        questionId: q.questionId,
        modeId: q.modeId,
        prompt: q.prompt,
        promptIsQuran: q.promptIsQuran,
        context: q.context,
        userAnswer: opt,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        sourceRef: q.sourceRef,
      });
    }
  };

  const handlePlacementNext = () => {
    if (quizIdx + 1 < placementQuestions.length) {
      setQuizIdx((i) => i + 1);
      setQuizSelected(null);
    } else {
      savePlacementResult(quizCorrectCount);
      setQuizDone(true);
    }
  };

  const handleLessonQuestionAnswer = (q: DailyQuestionItem, opt: string) => {
    if (lessonAnswers[q.key] !== undefined) return;
    setLessonAnswers((prev) => ({ ...prev, [q.key]: opt }));
    if (opt !== q.correctAnswer) {
      onRecordMistake({
        gameId: q.gameId,
        questionId: q.questionId,
        modeId: q.modeId,
        prompt: q.prompt,
        promptIsQuran: q.promptIsQuran,
        context: q.context,
        userAnswer: opt,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        sourceRef: q.sourceRef,
      });
    }
  };

  const handleCompleteLesson = () => {
    if (!activeLesson) return;
    let streak = 0;
    let maxStreak = 0;
    for (const q of lessonQuestions) {
      if (lessonAnswers[q.key] === q.correctAnswer) {
        streak += 1;
        maxStreak = Math.max(maxStreak, streak);
      } else {
        streak = 0;
      }
    }
    const res = completeLesson(activeLesson.id, maxStreak, onAwardXpAndStreak);
    setLessonCompletionFeedback({
      lessonId: activeLesson.id,
      awarded: res.awarded,
      xp: res.xp,
    });
  };

  const progressPct = Math.round((completedCount / totalLessons) * 100);

  // ==========================
  // Placement Quiz View
  // ==========================
  if (view === 'placement') {
    const q = placementQuestions[quizIdx];
    if (quizDone && placement) {
      const score = placement.score;
      const recText =
        score <= 2
          ? 'بداية ممتازة! ننصحك بالبدء من الدرس ١ لبناء أساس متين خطوة بخطوة دون استعجال.'
          : score <= 4
          ? 'ما شاء الله، لديك خلفية طيبة! يمكنك تخطي الأساسيات والبدء من الدرس ٤ (أو البدء من الدرس ١ متى شئت).'
          : 'أحسنت! إتقانك للأساسيات ممتاز — ننصحك بالبدء من الدرس ٩ (عند اكتماله) أو استكشاف الأبواب الكاملة وساحة الألعاب مباشرة.';

      const recLessonAvailable = Boolean(
        BEGINNER_LESSONS_BY_ID[`lesson-${placement.recommendedLesson}`]
      );

      return (
        <div className="space-y-5 max-w-3xl mx-auto">
          <button
            type="button"
            onClick={() => setView('map')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer min-h-[44px]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة لخريطة المسار</span>
          </button>

          <section className="bento-card p-6 sm:p-8 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center">
              <Compass className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                نتيجة تحديد المستوى: {toArabicDigits(score)} من {toArabicDigits(5)}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)]">
                نقطة البداية المقترحة لك
              </h2>
              <p className="text-sm sm:text-base text-[var(--muted)] max-w-xl mx-auto leading-relaxed">
                {recText}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {recLessonAvailable ? (
                <button
                  type="button"
                  onClick={() =>
                    openLesson(
                      `lesson-${placement.recommendedLesson}`,
                      placement.recommendedLesson
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer min-h-[44px]"
                >
                  <Play className="w-4 h-4" />
                  <span>
                    ابدأ من الدرس {toArabicDigits(placement.recommendedLesson)}
                  </span>
                </button>
              ) : (
                <>
                  <Link
                    to={ROUTES.GAMES}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold min-h-[44px]"
                  >
                    <Gamepad2 className="w-4 h-4" />
                    <span>انتقل لساحة الألعاب</span>
                  </Link>
                  <Link
                    to={ROUTES.HOME}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] min-h-[44px]"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>استكشف الأبواب الـ ١٦</span>
                  </Link>
                </>
              )}

              <button
                type="button"
                onClick={() => openLesson('lesson-1', 1)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer min-h-[44px]"
              >
                <span>البدء من الدرس ١</span>
              </button>

              <button
                type="button"
                onClick={startPlacementQuiz}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-sm font-semibold text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>إعادة الاختبار</span>
              </button>
            </div>
          </section>
        </div>
      );
    }

    if (!q) return null;
    const isAnswered = quizSelected !== null;
    const isCorrect = quizSelected === q.correctAnswer;

    return (
      <div className="space-y-4 max-w-3xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setView('map')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer min-h-[44px]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة لخريطة المسار</span>
          </button>

          <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
            اختبار تحديد المستوى · السؤال {toArabicDigits(quizIdx + 1)} من{' '}
            {toArabicDigits(placementQuestions.length)}
          </span>
        </div>

        <div className="bento-card p-5 sm:p-7 text-center space-y-5">
          {q.context && (
            <div className="text-xs font-bold text-[var(--muted)]">{q.context}</div>
          )}

          <QuestionPromptBlock question={q} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-start">
            {q.options.map((opt) => {
              const isChosen = quizSelected === opt;
              const isRight = opt === q.correctAnswer;
              let btnStyle =
                'border-[var(--line)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--accent)]';
              if (isAnswered) {
                if (isRight) btnStyle = 'border-[var(--idgham)] bg-[var(--idgham-bg)] text-[var(--idgham)]';
                else if (isChosen) btnStyle = 'border-[var(--madd)] bg-[var(--madd-bg)] text-[var(--madd)]';
                else btnStyle = 'border-[var(--line)] bg-[var(--bg)] opacity-60';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handlePlacementAnswer(q, opt)}
                  className={`w-full min-h-[48px] px-4 py-3 rounded-2xl border-2 font-bold text-sm sm:text-base flex items-center justify-between gap-2 transition-colors ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {isAnswered && isRight && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                  {isAnswered && isChosen && !isRight && <XCircle className="w-5 h-5 shrink-0" />}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div
              className={`rounded-2xl border p-4 text-start space-y-2 ${
                isCorrect
                  ? 'border-[var(--idgham)]/40 bg-[var(--idgham-bg)]'
                  : 'border-[var(--madd)]/40 bg-[var(--madd-bg)]'
              }`}
            >
              <div className="font-bold text-sm">
                {isCorrect
                  ? `أحسنت! (${q.correctAnswer})`
                  : `لا بأس، كل خطأ فرصة للتعلّم — الصواب: ${q.correctAnswer}`}
              </div>
              <p className="text-xs sm:text-sm text-[var(--fg)] leading-relaxed">
                {q.explanation}
              </p>
              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={handlePlacementNext}
                  className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer min-h-[44px]"
                >
                  {quizIdx + 1 < placementQuestions.length ? 'السؤال التالي' : 'عرض النتيجة'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==========================
  // Active Lesson View
  // ==========================
  if (view === 'lesson' && activeLesson) {
    const alreadyCompleted = isLessonCompleted(activeLesson.id);
    const nextLessonId = `lesson-${activeLesson.number + 1}`;
    const hasNextLessonInStep1 = Boolean(BEGINNER_LESSONS_BY_ID[nextLessonId]);
    const showXpBreakdown =
      lessonCompletionFeedback?.lessonId === activeLesson.id ? lessonCompletionFeedback : null;

    return (
      <div className="space-y-5 max-w-3xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setView('map')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs sm:text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer min-h-[44px]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة لخريطة المسار</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              الدرس {toArabicDigits(activeLesson.number)} من {toArabicDigits(totalLessons)}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--bg)] border border-[var(--line)] text-[var(--muted)]">
              {activeLesson.durationLabel}
            </span>
          </div>
        </div>

        {/* Lesson Explanation + Key Terms */}
        <article className="bento-card p-5 sm:p-7 space-y-5">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)]">
              {activeLesson.title}
            </h1>
            <p className="text-sm text-[var(--muted)] mt-1">{activeLesson.summary}</p>
          </div>

          <div className="space-y-3 text-sm sm:text-base text-[var(--fg)] leading-relaxed">
            {activeLesson.explanation.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {activeLesson.keyTerms.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <h2 className="text-sm font-bold text-[var(--accent)]">
                المصطلحات الأساسية في هذا الدرس
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {activeLesson.keyTerms.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 space-y-1"
                  >
                    <div className="text-xs font-bold text-[var(--fg)]">{item.term}</div>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      {item.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Qur'anic Examples */}
          <div className="space-y-2.5 pt-2">
            <h2 className="text-sm font-bold text-[var(--gold)]">
              أمثلة قرآنية موثقة من أبواب الكتاب
            </h2>
            <div className="grid grid-cols-1 gap-2.5">
              {activeLesson.examples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5 flex flex-wrap items-center justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="q text-xl sm:text-2xl font-bold text-[var(--accent)]">
                        {ex.text}
                      </span>
                      {ex.surahRef && (
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]">
                          {ex.surahRef}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--muted)]">{ex.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Practice Questions (No timers, gentle feedback, wrong answers -> أخطائي) */}
        <section className="bento-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-bold text-[var(--fg)]">
              تطبيق سريع على الدرس ({formatArabicCount(lessonQuestions.length, ARABIC_NOUNS.question)})
            </h2>
            <span className="text-xs text-[var(--muted)]">بلا مؤقت · للتدرب والتثبيت</span>
          </div>

          <div className="space-y-4">
            {lessonQuestions.map((q, qIdx) => {
              const chosen = lessonAnswers[q.key];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === q.correctAnswer;

              return (
                <div
                  key={q.key}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
                    <span className="font-bold text-[var(--accent)]">
                      سؤال {toArabicDigits(qIdx + 1)}
                    </span>
                    {q.context && <span>{q.context}</span>}
                  </div>

                  <div className="text-center">
                    <QuestionPromptBlock question={q} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const isThisChosen = chosen === opt;
                      const isRight = opt === q.correctAnswer;
                      let btnStyle =
                        'border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)]';
                      if (isAnswered) {
                        if (isRight) btnStyle = 'border-[var(--idgham)] bg-[var(--idgham-bg)] text-[var(--idgham)]';
                        else if (isThisChosen) btnStyle = 'border-[var(--madd)] bg-[var(--madd-bg)] text-[var(--madd)]';
                        else btnStyle = 'border-[var(--line)] bg-[var(--surface)] opacity-60';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleLessonQuestionAnswer(q, opt)}
                          className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition-colors ${
                            isAnswered ? 'cursor-default' : 'cursor-pointer'
                          } ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {isAnswered && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                          {isAnswered && isThisChosen && !isRight && (
                            <XCircle className="w-4 h-4 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`rounded-xl border p-3 text-xs leading-relaxed space-y-1 ${
                        isCorrect
                          ? 'border-[var(--idgham)]/40 bg-[var(--idgham-bg)]'
                          : 'border-[var(--madd)]/40 bg-[var(--madd-bg)]'
                      }`}
                    >
                      <div className="font-bold">
                        {isCorrect
                          ? `أحسنت! (${q.correctAnswer})`
                          : `لا بأس، الصواب: ${q.correctAnswer} (أُضيف إلى «أخطائي» لتراجعه بسهولة)`}
                      </div>
                      <p>{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Deep Link + Complete Lesson + XP Breakdown */}
        <section className="bento-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to={activeLesson.deepLink}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-xs sm:text-sm font-bold text-[var(--accent)] hover:border-[var(--accent)] min-h-[44px]"
            >
              <BookOpen className="w-4 h-4" />
              <span>{activeLesson.deepLinkLabel}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCompleteLesson}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer min-h-[44px] ${
                  alreadyCompleted
                    ? 't-idgham border border-[var(--idgham)]/40'
                    : 'bg-[var(--accent)] text-[var(--on-accent)] hover:opacity-95'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {alreadyCompleted
                    ? 'الدرس مكتمل ✓'
                    : `أتممت الدرس (+${toArabicDigits(BEGINNER_LESSON_XP)} XP)`}
                </span>
              </button>

              {hasNextLessonInStep1 && (alreadyCompleted || showXpBreakdown) && (
                <button
                  type="button"
                  onClick={() => openLesson(nextLessonId, activeLesson.number + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--gold-soft)] text-[var(--gold)] text-sm font-bold cursor-pointer min-h-[44px]"
                >
                  <span>الدرس التالي</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {showXpBreakdown && (
            <div className="bg-[var(--bg)] border border-[var(--line)] rounded-2xl p-4 space-y-2 text-xs">
              <div className="font-bold text-[var(--fg)]">تفصيل احتساب XP</div>
              {showXpBreakdown.awarded ? (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[var(--muted)]">
                    إتمام الدرس {toArabicDigits(activeLesson.number)} لأول مرة
                  </span>
                  <span className="font-bold text-[var(--gold)]">
                    <bdi dir="ltr">+{toArabicDigits(showXpBreakdown.xp)} XP</bdi>
                  </span>
                </div>
              ) : (
                <p className="text-[var(--muted)]">
                  تم احتساب نقاط هذا الدرس مسبقًا — يمكنك مراجعته في أي وقت دون تكرار النقاط (+٠ XP).
                </p>
              )}
            </div>
          )}
        </section>
      </div>
    );
  }

  // ==========================
  // Path Map View (Default)
  // ==========================
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <header className="bento-card p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>مسار المبتدئ · من الصفر إلى الإتقان</span>
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--fg)]">
              رحلة المبتدئ في علم التجويد
            </h1>
            <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl">
              ١٢ درسًا قصيرًا ومرتبًا (٣–٥ دقائق للدرس) تأخذ بيدك خطوة بخطوة مع أمثلة من كتاب الله وتطبيق لطيف دون مؤقت.
            </p>
          </div>

          <button
            type="button"
            onClick={startPlacementQuiz}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--gold-soft)] text-[var(--gold)] border border-[var(--gold)]/35 text-xs sm:text-sm font-bold cursor-pointer hover:border-[var(--gold)] min-h-[44px] shrink-0"
          >
            <HelpCircle className="w-4 h-4" />
            <span>
              {placement ? 'إعادة اختبار تحديد المستوى' : 'اختبار تحديد المستوى (٥ أسئلة)'}
            </span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2 pt-2 border-t border-[var(--line)]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span className="text-[var(--fg)]">
              أكملت {toArabicDigits(completedCount)} من {toArabicDigits(totalLessons)}
            </span>
            <span className="text-[var(--accent)]">{formatArabicPercent(progressPct)}</span>
          </div>
          <div
            className="w-full h-2.5 rounded-full bg-[var(--bg)] border border-[var(--line)] overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="نسبة إنجاز مسار المبتدئ"
          >
            <div
              className="h-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {placement && (
          <div className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)]/50 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[var(--fg)]">
              نتيجة تحديد المستوى: {toArabicDigits(placement.score)} من {toArabicDigits(5)} · البداية المقترحة: الدرس{' '}
              {toArabicDigits(placement.recommendedLesson)}
            </span>
            <span className="text-[var(--muted)]">يمكنك اختيار أي درس بحرية</span>
          </div>
        )}
      </header>

      {/* Vertical Progress Map */}
      <section aria-label="خريطة دروس مسار المبتدئ" className="space-y-3">
        {BEGINNER_CURRICULUM.map((item) => {
          const completed = isLessonCompleted(item.id);
          const unlocked = isLessonUnlocked(item.number);
          const hasContent = Boolean(BEGINNER_LESSONS_BY_ID[item.id]);

          return (
            <div
              key={item.id}
              className={`bento-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 transition-colors ${
                completed
                  ? 'border-[var(--idgham)]/40'
                  : unlocked && hasContent
                  ? 'border-[var(--accent)]/40'
                  : 'opacity-85'
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0 flex-1">
                <div
                  className={`w-10 h-10 rounded-xl font-bold text-sm grid place-items-center shrink-0 ${
                    completed
                      ? 't-idgham'
                      : unlocked && hasContent
                      ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                      : 'bg-[var(--bg)] border border-[var(--line)] text-[var(--muted)]'
                  }`}
                >
                  {completed ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : !unlocked ? (
                    <Lock className="w-4 h-4" />
                  ) : (
                    toArabicDigits(item.number)
                  )}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-bold text-base text-[var(--fg)]">
                      {toArabicDigits(item.number)}. {item.title}
                    </h2>
                    {completed && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full t-idgham">
                        مكتمل ✓
                      </span>
                    )}
                    {!hasContent && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--bg)] border border-[var(--line)] text-[var(--muted)]">
                        المرحلة ٢
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--muted)] mt-0.5">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 ms-auto">
                {hasContent ? (
                  unlocked ? (
                    <button
                      type="button"
                      onClick={() => openLesson(item.id, item.number)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer min-h-[44px] ${
                        completed
                          ? 'border border-[var(--line)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--accent)]'
                          : 'bg-[var(--accent)] text-[var(--on-accent)] hover:opacity-95'
                      }`}
                    >
                      <span>{completed ? 'مراجعة الدرس' : 'ابدأ الدرس'}</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openLesson(item.id, item.number)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-xs font-semibold text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer min-h-[44px]"
                    >
                      <Unlock className="w-3.5 h-3.5" />
                      <span>فتح دون ترتيب</span>
                    </button>
                  )
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--muted)] px-3 py-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>قريبًا بعد المراجعة</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
