import {
  HAFS_TRAPS_QUESTIONS,
  LETTER_SORTER_MODES,
  MADD_HARAKAT_QUESTIONS,
  SPEED_RULE_QUESTIONS,
  type LetterSorterModeId,
} from '../data/gamesData';
import type { GameId } from '../data/gamesMeta';

export const DAILY_CHALLENGE_QUESTION_COUNT = 5;

export interface DailyQuestionItem {
  key: string;
  gameId: GameId;
  questionId: string;
  modeId?: LetterSorterModeId;
  promptType: 'speed-rule' | 'madd-harakat' | 'hafs-traps' | 'letter-sorter';
  // Display fields
  prompt: string;
  promptIsQuran: boolean;
  before?: string;
  target?: string;
  after?: string;
  highlightWord?: string;
  letter?: string;
  letterName?: string;
  example?: string;
  context?: string;
  badgeLabel: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  sourceRef: string;
}

function fnv1a32(str: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildNormalizedPool(rng: () => number): Record<GameId, DailyQuestionItem[]> {
  const speedRule: DailyQuestionItem[] = SPEED_RULE_QUESTIONS.map((q) => ({
    key: `speed-rule:${q.id}`,
    gameId: 'speed-rule',
    questionId: q.id,
    promptType: 'speed-rule',
    prompt: `${q.before}${q.target}${q.after}`,
    promptIsQuran: true,
    before: q.before,
    target: q.target,
    after: q.after,
    context: q.surahRef,
    badgeLabel: 'الحكم السريع',
    options: seededShuffle([q.correctRule, ...q.distractors], rng),
    correctAnswer: q.correctRule,
    explanation: q.explanation,
    sourceRef: q.sourceRef,
  }));

  const maddHarakat: DailyQuestionItem[] = MADD_HARAKAT_QUESTIONS.map((q) => ({
    key: `madd-harakat:${q.id}`,
    gameId: 'madd-harakat',
    questionId: q.id,
    promptType: 'madd-harakat',
    prompt: q.word,
    promptIsQuran: true,
    context: `${q.context} · ${q.surahRef}`,
    badgeLabel: 'كم حركة؟',
    options: [...q.options],
    correctAnswer: q.correctOption,
    explanation: `${q.maddType} (${q.ruling}) — ${q.explanation}`,
    sourceRef: q.sourceRef,
  }));

  const hafsTraps: DailyQuestionItem[] = HAFS_TRAPS_QUESTIONS.map((q) => ({
    key: `hafs-traps:${q.id}`,
    gameId: 'hafs-traps',
    questionId: q.id,
    promptType: 'hafs-traps',
    prompt: q.statement,
    promptIsQuran: false,
    highlightWord: q.highlightWord,
    context: [q.category, q.highlightWord, q.surahRef].filter(Boolean).join(' · '),
    badgeLabel: 'استثناءات حفص',
    options: q.format === 'boolean' ? [...q.options] : seededShuffle(q.options, rng),
    correctAnswer: q.correctOption,
    explanation: q.explanation,
    sourceRef: q.sourceRef,
  }));

  const letterSorter: DailyQuestionItem[] = [];
  for (const mode of LETTER_SORTER_MODES) {
    const bucketLabels = mode.buckets.map((b) => b.label);
    const bucketById = new Map(mode.buckets.map((b) => [b.id, b.label]));
    for (const card of mode.cards) {
      const correctLabel = bucketById.get(card.bucketId);
      if (!correctLabel) continue;
      letterSorter.push({
        key: `letter-sorter:${mode.id}:${card.letter}`,
        gameId: 'letter-sorter',
        questionId: `${mode.id}-${card.letter}`,
        modeId: mode.id,
        promptType: 'letter-sorter',
        prompt: `صنّف حرف «${card.name}» (${card.letter}) في مسار: ${mode.title}`,
        promptIsQuran: false,
        letter: card.letter,
        letterName: card.name,
        example: card.example,
        context: `${mode.title} · مثال: ${card.example}`,
        badgeLabel: 'صنّف الحرف',
        options: bucketLabels,
        correctAnswer: correctLabel,
        explanation: card.explanation,
        sourceRef: mode.sourceRef,
      });
    }
  }

  return {
    'speed-rule': speedRule,
    'madd-harakat': maddHarakat,
    'hafs-traps': hafsTraps,
    'letter-sorter': letterSorter,
  };
}

export function generateDailyChallengeQuestions(dateKey: string): DailyQuestionItem[] {
  const rng = createMulberry32(fnv1a32(`miftah-daily-challenge:${dateKey}`));
  const pools = buildNormalizedPool(rng);

  const gameOrder = seededShuffle<GameId>(
    ['speed-rule', 'madd-harakat', 'hafs-traps', 'letter-sorter'],
    rng
  );

  const shuffledByGame: Record<GameId, DailyQuestionItem[]> = {
    'speed-rule': seededShuffle(pools['speed-rule'], rng),
    'madd-harakat': seededShuffle(pools['madd-harakat'], rng),
    'hafs-traps': seededShuffle(pools['hafs-traps'], rng),
    'letter-sorter': seededShuffle(pools['letter-sorter'], rng),
  };

  const selected: DailyQuestionItem[] = [];
  const usedKeys = new Set<string>();

  // Guarantee mixing at least 2 (in practice 4) distinct game types
  for (const gameId of gameOrder) {
    if (selected.length >= DAILY_CHALLENGE_QUESTION_COUNT) break;
    const candidate = shuffledByGame[gameId][0];
    if (candidate && !usedKeys.has(candidate.key)) {
      selected.push(candidate);
      usedKeys.add(candidate.key);
    }
  }

  // Fill remaining slots from the combined remaining pool
  const remainingPool = seededShuffle(
    gameOrder.flatMap((gameId) => shuffledByGame[gameId].slice(1)),
    rng
  );

  for (const item of remainingPool) {
    if (selected.length >= DAILY_CHALLENGE_QUESTION_COUNT) break;
    if (!usedKeys.has(item.key)) {
      selected.push(item);
      usedKeys.add(item.key);
    }
  }

  return seededShuffle(selected, rng);
}

export function resolveQuestionsByKeys(keys: readonly string[]): DailyQuestionItem[] {
  const rng = createMulberry32(fnv1a32('miftah-beginner-path'));
  const pools = buildNormalizedPool(rng);
  const byKey = new Map<string, DailyQuestionItem>();
  for (const list of Object.values(pools)) {
    for (const item of list) {
      byKey.set(item.key, item);
    }
  }
  return keys
    .map((key) => byKey.get(key))
    .filter((item): item is DailyQuestionItem => item !== undefined);
}
