import { grammarFor } from "./practiceGrammar";
import type { Exercise, Lesson, Unit, Vocab } from "./content";

export const practiceModes = [
  "Daily revision",
  "Vocabulary",
  "Grammar",
  "Listening",
  "Speaking",
  "Reading",
  "Writing",
  "Translation",
  "Sentence builder",
  "Context recall",
  "Dialogue practice",
  "Match the pairs",
  "Flashcards",
  "Mistakes",
  "Saved words",
  "Mixed practice",
  "Unit practice",
] as const;
export type PracticeMode = (typeof practiceModes)[number];
export type Difficulty = "Adaptive" | "Easy" | "Medium" | "Hard";
export type Rating = "Again" | "Hard" | "Good" | "Easy";
export type PracticeConfig = {
  mode: PracticeMode;
  count: number | null;
  difficulty: Difficulty;
  source: "course" | "learned" | "saved" | "mistakes";
  unitId?: string;
};
export const defaultPractice: PracticeConfig = {
  mode: "Daily revision",
  count: 10,
  difficulty: "Adaptive",
  source: "course",
};

export type PracticeAttempt = {
  at: number;
  correct: boolean;
  mode?: PracticeMode;
  rating?: Rating;
};
type Attempts = Record<string, PracticeAttempt[]>;
const day = 86_400_000;

export function reviewStatus(attempts: PracticeAttempt[] = []) {
  let interval = 0;
  for (const attempt of attempts) {
    if (!attempt.correct || attempt.rating === "Again") interval = 0;
    else if (attempt.rating === "Hard") interval = Math.max(1, Math.round(interval * 1.2));
    else if (attempt.rating === "Easy") interval = Math.max(4, interval * 3);
    else interval = Math.max(1, interval * 2);
    interval = Math.min(interval, 90);
  }
  const last = attempts[attempts.length - 1];
  return {
    due: last ? last.at + interval * day : 0,
    interval,
    mastery: interval >= 14,
    missed: last?.correct === false,
  };
}

export function choiceCount(
  difficulty: Difficulty,
  attempts: PracticeAttempt[] = [],
  mode?: PracticeMode,
) {
  if (difficulty !== "Adaptive") return difficulty === "Easy" ? 2 : difficulty === "Hard" ? 4 : 3;
  const recent = attempts.filter((attempt) => !mode || attempt.mode === mode).slice(-5);
  if (recent.length < 3) return 3;
  const accuracy = recent.filter((attempt) => attempt.correct).length / recent.length;
  return accuracy >= 0.8 ? 4 : accuracy <= 0.4 ? 2 : 3;
}

type DialogueLine = NonNullable<Lesson["dialogue"]>[number];

export type PracticeItem =
  | { id: string; kind: "dialogue"; mode: "Dialogue practice"; before: DialogueLine; target: DialogueLine; context?: string }
  | { id: string; kind: "word"; mode: PracticeMode; word: Vocab }
  | { id: string; kind: "question"; mode: PracticeMode; question: Exercise; words: Vocab[] }
  | { id: string; kind: "pairs"; mode: "Match the pairs"; words: Vocab[] };

export function buildPracticeDeck(
  units: Unit[],
  config: PracticeConfig,
  history: { completed: string[]; saved: string[]; mistakes: string[]; attempts: Attempts },
  now = Date.now(),
) {
  const { attempts } = history;
  const source =
    config.mode === "Saved words"
      ? "saved"
      : config.mode === "Mistakes"
        ? "mistakes"
        : config.source;
  const lessons = units
    .filter((unit) => !config.unitId || config.unitId === unit.id)
    .flatMap((unit) => unit.lessons)
    .filter((lesson) => source !== "learned" || history.completed.includes(lesson.id));
  const dialogues: PracticeItem[] = source === "saved" ? [] : lessons.flatMap((lesson) =>
    (lesson.dialogue ?? []).flatMap((target, index, lines) => {
      const before = lines[index - 1];
      if (!before || before.speaker === target.speaker) return [];
      const id = lesson.id + "-dialogue-" + index;
      if (source === "mistakes" && !reviewStatus(attempts[id]).missed) return [];
      return [{ id, kind: "dialogue", mode: "Dialogue practice", before, target, context: lesson.context }];
    }),
  );
  if (config.mode === "Dialogue practice") return dialogues;
  const savedIds = new Set(history.saved);
  const mistakeIds = new Set(history.mistakes);
  const words = [
    ...new Map(lessons.flatMap((lesson) => lesson.vocab).map((word) => [word.id, word])).values(),
  ]
    .map((word) => ({ word, review: reviewStatus(attempts[word.id]) }))
    .filter(({ word }) => source !== "saved" || savedIds.has(word.id))
    .filter(({ review }) => source !== "mistakes" || review.missed)
    .filter(({ review }) => config.mode !== "Daily revision" || review.due <= now)
    .sort(
      (a, b) => Number(b.review.missed) - Number(a.review.missed) || a.review.due - b.review.due,
    )
    .map(({ word }) => word);
  const questions: PracticeItem[] =
    source === "saved"
      ? []
      : lessons.flatMap((lesson) =>
          [...lesson.exercises, ...grammarFor(lesson.id)]
            .filter((question) =>
              source === "mistakes"
                ? attempts[question.id]?.slice(-1)[0]?.correct === false ||
                  (!attempts[question.id]?.length && mistakeIds.has(question.id))
                : config.mode !== "Grammar" || question.category === "grammar",
            )
            .map((question) => ({
              id: question.id,
              kind: "question",
              mode: config.mode,
              question,
              words: lesson.vocab,
            })),
        );
  if (config.mode === "Grammar")
    return questions.filter(
      (item) => item.kind === "question" && item.question.category === "grammar",
    );
  if (config.mode === "Match the pairs") {
    const unique = [...new Map(words.map((word) => [word.meaning, word])).values()];
    const pairs: PracticeItem[] = [];
    for (let index = 0; index < unique.length - 1;) {
      const size = unique.length - index === 4 ? 2 : 3;
      const group = unique.slice(index, index + size);
      index += size;
      pairs.push({ id: group[0].id, kind: "pairs", mode: config.mode, words: group });
    }
    return pairs;
  }
  const mixed: PracticeMode[] = ["Vocabulary", "Listening", "Translation", "Flashcards"];
  const deck: PracticeItem[] = words
    .filter(
      (word) => config.mode !== "Sentence builder" || word.roman.trim().split(/\s+/).length > 1,
    )
    .filter((word) => config.mode !== "Context recall" || Boolean(contextRecall(word)))
    .map((word, index) => ({
      id: word.id,
      kind: "word",
      word,
      mode:
        config.mode === "Mixed practice" || config.mode === "Unit practice"
          ? mixed[index % mixed.length]
          : config.mode,
    }));
  return config.mode === "Mistakes" || (source === "mistakes" && config.mode === "Vocabulary")
    ? [...deck, ...questions, ...dialogues]
    : deck;
}

export function arrange<T>(values: readonly T[], seed: number): T[] {
  const copy = [...values];
  for (let index = copy.length - 1; index > 0; index--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const target = seed % (index + 1);
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  return copy;
}

export function phraseParts(word: Vocab, native: boolean) {
  const expression = native ? word.word : word.roman;
  const spaced = expression.trim().split(/\s+/);
  if (!native || spaced.length > 1) return spaced;
  const runtime = Intl as typeof Intl & {
    Segmenter?: new (locale: string, options: { granularity: "word" }) => {
      segment(value: string): Iterable<{ segment: string }>;
    };
  };
  const locale = word.id.startsWith("kn-") ? "kn" : "ja";
  return runtime.Segmenter
    ? Array.from(new runtime.Segmenter(locale, { granularity: "word" }).segment(expression), (entry) => entry.segment)
    : [expression];
}

export function contextRecall(word: Vocab) {
  if (!word.example?.includes(word.word) || normalizedAnswer(word.example) === normalizedAnswer(word.word)) return null;
  const native = word.example.replace(word.word, "_____");
  const romanExample = word.exampleRoman ?? "";
  const index = romanExample.toLowerCase().indexOf(word.roman.toLowerCase());
  const roman = index < 0 ? "" : romanExample.slice(0, index) + "_____" + romanExample.slice(index + word.roman.length);
  return { native, roman };
}

export function normalizedAnswer(text: string) {
  return text
    .normalize("NFKC")
    .toLocaleLowerCase()
    .trim()
    .replace(/[\p{Z}\p{P}\s]+/gu, "");
}

export function matchAnswer(value: string, expected: readonly string[]) {
  return (
    Boolean(normalizedAnswer(value)) &&
    expected.some((answer) => normalizedAnswer(value) === normalizedAnswer(answer))
  );
}
