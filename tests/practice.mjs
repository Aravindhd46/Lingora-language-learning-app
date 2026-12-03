import assert from "node:assert/strict";
import { createServer } from "vite";

const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
});
try {
  const { arrange, buildPracticeDeck, choiceCount, contextRecall, defaultPractice, matchAnswer, reviewStatus } =
    await server.ssrLoadModule("/src/practice.ts");
  const day = 86_400_000;
  const attempt = (correct, rating, at = day) => ({ correct, rating, at, mode: "Vocabulary" });
  assert.equal(reviewStatus().due, 0);
  assert.equal(reviewStatus([attempt(true, "Good"), attempt(true, "Good")]).due, 3 * day);
  assert.equal(reviewStatus([attempt(true, "Easy"), attempt(true, "Hard")]).interval, 5);
  assert.equal(reviewStatus([attempt(true, "Easy"), attempt(false, "Again")]).due, day);
  assert.equal(
    reviewStatus([attempt(true, "Easy"), attempt(true, "Easy"), attempt(true, "Easy")]).mastery,
    true,
  );
  assert.equal(
    choiceCount("Adaptive", [attempt(true), attempt(true), attempt(true)], "Vocabulary"),
    4,
  );
  assert.equal(
    choiceCount("Adaptive", [attempt(true), attempt(false), attempt(false)], "Vocabulary"),
    2,
  );
  assert.equal(
    choiceCount("Adaptive", [attempt(true), attempt(true), attempt(true)], "Listening"),
    3,
  );
  assert.equal(choiceCount("Hard"), 4);
  assert(matchAnswer("Nanage neeru BEKU!", ["nanage neeru beku"]));
  assert(matchAnswer("水 を ください。", ["水をください"]));
  assert(!matchAnswer("???", ["?"]));
  assert.deepEqual(arrange([1, 2, 3, 4], 984), arrange([1, 2, 3, 4], 984));
  assert.deepEqual(arrange([1, 2, 3, 4], 984).sort(), [1, 2, 3, 4]);

  const words = [
    { id: "kn-water", word: "ನೀರು", roman: "Neeru", meaning: "Water" },
    { id: "kn-need-water", word: "ನೀರು ಬೇಕು", roman: "Neeru beku", meaning: "I want water" },
    { id: "kn-food", word: "ಊಟ", roman: "Oota", meaning: "Meal" },
    { id: "kn-go", word: "ಹೋಗಿ", roman: "Hogi", meaning: "Go" },
  ];
  const units = [
    {
      id: "available",
      lessons: [
        {
          id: "learned",
          vocab: words.slice(0, 3),
          exercises: [
            { id: "old", category: "grammar", answer: "test answer" },
            { id: "fixed", answer: "another answer" },
          ],
        },
      ],
    },
    { id: "other", lessons: [{ id: "unlearned", vocab: words.slice(3), exercises: [] }] },
  ];
  const history = {
    completed: ["learned"],
    saved: ["kn-need-water"],
    mistakes: ["old", "fixed"],
    attempts: {
      "kn-food": [attempt(true, "Good")],
      "kn-water": [attempt(false, "Again")],
      fixed: [attempt(true)],
    },
  };
  function deck(mode, config = {}, at = day) {
    return buildPracticeDeck(units, { ...defaultPractice, ...config, mode }, history, at);
  }
  assert.deepEqual(
    deck("Daily revision").map((item) => item.id),
    ["kn-water", "kn-need-water", "kn-go"],
  );
  assert.deepEqual(
    deck("Saved words").map((item) => item.id),
    ["kn-need-water"],
  );
  assert.deepEqual(
    deck("Mistakes").map((item) => item.id),
    ["kn-water", "old"],
  );
  assert.deepEqual(
    deck("Grammar").map((item) => item.id),
    ["old"],
  );
  assert.deepEqual(
    deck("Sentence builder").map((item) => item.id),
    ["kn-need-water"],
  );
  assert.deepEqual(
    deck("Unit practice", { unitId: "other" }).map((item) => item.id),
    ["kn-go"],
  );
  assert.equal(deck("Vocabulary", { source: "learned" }).length, 3);
  assert.deepEqual(
    deck("Match the pairs")
      .flatMap((item) => item.words.map((word) => word.id))
      .sort(),
    words.map((word) => word.id).sort(),
  );
  assert.equal(new Set(deck("Mixed practice").map((item) => item.mode)).size, 4);
  const { curriculum } = await server.ssrLoadModule("/src/content.ts");
  for (const language of ["kn", "ja"]) {
    const recall = buildPracticeDeck(curriculum[language], { ...defaultPractice, mode: "Context recall" }, history);
    assert(recall.length >= 10);
    assert(recall.every((item) => item.kind === "word" && contextRecall(item.word)?.native.includes("_____")));
    const dialog = buildPracticeDeck(curriculum[language], { ...defaultPractice, mode: "Dialogue practice" }, history);
    assert(dialog.length >= 10);
    assert(dialog.every((item) =>
      item.kind === "dialogue" && item.id.startsWith(language + "-") && item.before.speaker !== item.target.speaker,
    ));
    assert.equal(new Set(dialog.map((item) => item.id)).size, dialog.length);
    const scoped = buildPracticeDeck(
      curriculum[language],
      { ...defaultPractice, mode: "Dialogue practice", unitId: curriculum[language][0].id },
      history,
    );
    assert(scoped.length > 0 && scoped.length < dialog.length);
    const missed = buildPracticeDeck(
      curriculum[language],
      { ...defaultPractice, mode: "Mistakes" },
      { ...history, attempts: { [dialog[0].id]: [attempt(false)] } },
    );
    assert(missed.some((item) => item.id === dialog[0].id));
    const languageDeck = buildPracticeDeck(
      curriculum[language],
      { ...defaultPractice, mode: "Grammar" },
      history,
    );
    assert(languageDeck.length >= 5);
    assert(
      languageDeck.every(
        ({ question }) =>
          question.id.startsWith(language + "-") &&
          question.options.includes(question.answer) &&
          new Set(question.options).size === question.options.length,
      ),
    );
  }
  console.log("Practice domain checks passed.");
} finally {
  await server.close();
}
