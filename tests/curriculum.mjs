import { writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom" });
const normalize = (value) => value.normalize("NFKC").toLowerCase().replace(/[\p{Z}\p{P}]/gu, "");
const summaries = [];
const nativeScripts = {
  kn: /\p{Script=Kannada}/u,
  ja: /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u,
};
const requiredLatin = /\p{Script=Latin}/u;
const tamil = /\p{Script=Tamil}/u;

try {
  const { curriculum } = await server.ssrLoadModule("/src/content.ts");
  const { coursePath, coursePaths } = await server.ssrLoadModule("/src/coursePaths.ts");
  for (const code of ["kn", "ja"]) {
    const units = curriculum[code];
    assert.deepEqual(new Set(units.map(coursePath)), new Set(coursePaths));
    assert.deepEqual(units.map((unit) => unit.number), units.map((_, index) => index + 1));
    const ids = new Set();
    const expressions = new Map();
    const uniqueQuestions = new Set();
    const uniqueDialogs = new Set();
    let lessons = 0, questions = 0, dialogs = 0, populatedUnits = 0, nativeReview = 0;

    function checkId(id) {
      assert(id.startsWith(code + "-"), id + " belongs to a different course");
      assert(!ids.has(id), id + " is duplicated");
      ids.add(id);
    }

    for (const unit of units) {
      checkId(unit.id);
      if (unit.lessons.length) populatedUnits++;
      else assert(unit.roadmap, unit.id + " is an unexplained empty unit");
      for (const lesson of unit.lessons) {
        checkId(lesson.id);
        assert(lesson.title.trim() && lesson.duration > 0 && lesson.vocab.length && lesson.exercises.length, lesson.id + " is incomplete");
        assert(lesson.context?.trim(), lesson.id + " needs a teaching context");
        assert(lesson.dialogue?.length >= 2, lesson.id + " needs a usable dialogue");
        assert.equal(lesson.reviewStatus, "needs-native-review", lesson.id + " needs an explicit language review status");
        lessons++;
        if (lesson.reviewStatus === "needs-native-review") nativeReview++;

        for (const entry of lesson.vocab) {
          const label = lesson.id + " / " + entry.id;
          assert(entry.id.startsWith(code + "-"), label);
          assert(nativeScripts[code].test(entry.word), label + " native expression is missing");
          assert(requiredLatin.test(entry.roman), label + " romanisation is missing");
          assert(tamil.test(entry.tamil), label + " Tamil translation is missing");
          assert(nativeScripts[code].test(entry.example) && entry.exampleMeaning.trim(), label + " example is incomplete");
          const canonical = normalize(entry.word);
          assert(canonical.length > 0, label);
          expressions.set(canonical, entry);
          if (lesson.reviewStatus === "needs-native-review") {
            assert(requiredLatin.test(entry.exampleRoman ?? ""), label + " example romanisation is missing");
          }
        }

        for (const question of lesson.exercises) {
          checkId(question.id);
          assert(question.prompt.trim() && question.explanation.trim(), question.id + " missing prompt or explanation");
          assert(question.options.length >= 2 && question.options.includes(question.answer), question.id + " lacks a valid answer");
          assert.equal(new Set(question.options.map(normalize)).size, question.options.length, question.id + " has duplicate options");
          uniqueQuestions.add(normalize(question.prompt) + "/" + normalize(question.answer));
          questions++;
        }

        if (lesson.dialogue?.length) {
          assert(lesson.context?.trim(), lesson.id + " missing conversation context");
          assert(lesson.dialogue.length >= 2, lesson.id + " needs at least two dialogue turns");
          assert(new Set(lesson.dialogue.map(({ speaker }) => speaker)).size >= 2, lesson.id + " needs at least two speakers");
          for (const turn of lesson.dialogue) {
            assert(turn.speaker.trim() && nativeScripts[code].test(turn.native) && requiredLatin.test(turn.roman) && turn.meaning.trim(), lesson.id + " has an incomplete dialogue turn");
          }
          uniqueDialogs.add(lesson.dialogue.map((turn) => normalize(turn.native)).join("/"));
          dialogs++;
        }
      }
    }

    assert.equal(uniqueQuestions.size, questions, code + " duplicate question and answer");
    assert.equal(uniqueDialogs.size, dialogs, code + " duplicate dialogue");
    const summary = {
      code, populatedUnits, roadmapUnits: units.length - populatedUnits, lessons,
      distinctNativeExpressions: expressions.size, questions, distinctQuestionAnswerPairs: uniqueQuestions.size,
      dialogs, distinctDialogs: uniqueDialogs.size, lessonsMarkedForNativeReview: nativeReview,
    };
    summaries.push(summary);
    console.log(summary);
  }
} finally {
  await server.close();
}

if (process.argv.includes("--write-report")) {
  const sum = (field) => summaries.reduce((total, item) => total + item[field], 0);
  const columns = ["populatedUnits", "lessons", "distinctNativeExpressions", "distinctQuestionAnswerPairs", "distinctDialogs", "lessonsMarkedForNativeReview"];
  const table = summaries.map((course) => "| " + (course.code === "kn" ? "Kannada" : "Japanese") +
    " | " + columns.map((key) => course[key]).join(" | ") + " |");
  table.push("| **Combined** | " + columns.map(sum).join(" | ") + " |");
  table.push("| **Minimum per course** | 30 | 150 | 1,500 | 3,000 | 100 | - |");
  table.push("| **Combined minimum** | 60 | 300 | 3,000 | 6,000 | 200 | - |");
  const result = [
    "# Lingora curriculum coverage", "",
    "| Course | Populated units | Available lessons | Distinct native expressions | Distinct question/answer pairs | Distinct dialogues | Lessons awaiting language review |",
    "| --- | ---: | ---: | ---: | ---: | ---: | ---: |", ...table, "",
    "Counts come from the integrated curriculum. Expression, exercise and dialogue totals use normalized content rather than IDs. Runtime-generated practice variations, stand-alone grammar practice questions and unused roadmap entries are excluded.",
    "", "Available lessons include introductions, context, lesson examples and authored dialogues. Structural checks do not establish that every available lesson satisfies every production criterion. Native-speaker review of Kannada and Japanese and review of Tamil translations remain necessary.",
    "", "Refresh this report with `node tests/curriculum.mjs --write-report`.", "",
  ].join("\n");
  await writeFile(new URL("../CURRICULUM_COVERAGE.md", import.meta.url), result);
}
