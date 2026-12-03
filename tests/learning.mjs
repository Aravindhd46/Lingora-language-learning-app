import assert from 'node:assert/strict';
import { createServer } from 'vite';
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' });
try {
  const { activeDayStreak } = await server.ssrLoadModule('/src/streak.ts');
  const date = (day, hours = 9) => new Date(2026, 2, day, hours).getTime();
  assert.equal(activeDayStreak([date(7), date(8), date(8, 10), date(9)], new Date(date(9))), 3);
  assert.equal(activeDayStreak([date(7), date(8)], new Date(date(9))), 2);
  assert.equal(activeDayStreak([date(6), date(9, 20), NaN], new Date(date(9))), 0);
  const { allLessons } = await server.ssrLoadModule('/src/content.ts');
  const { resolveDisplayMode } = await server.ssrLoadModule('/src/learning.tsx');
  const { normalizeSpeech } = await server.ssrLoadModule('/src/SpeakingPractice.tsx');
  assert.equal(resolveDisplayMode(undefined, true), 'roman');
  assert.equal(resolveDisplayMode(undefined, false), 'script');
  for (const mode of ['roman', 'equal', 'native', 'script']) assert.equal(resolveDisplayMode(mode, true), mode);
  assert.equal(normalizeSpeech('Ｍｉｚｕ o kudasai!'), 'mizuokudasai');
  assert.equal(normalizeSpeech('ನನಗೆ ನೀರು ಬೇಕು.'), normalizeSpeech('ನನಗೆ ನೀರು ಬೇಕು'));
  for (const code of ['kn', 'ja']) {
    const lessons = allLessons(code);
    assert(lessons.some((lesson) => lesson.id === code + '-water-request' && lesson.context));
    const words = new Set();
    let questions = 0;
    for (const lesson of lessons) {
      assert(lesson.id.startsWith(code + '-'));
      for (const word of lesson.vocab) {
        assert(word.roman && word.word && word.meaning && word.tamil);
        words.add(word.id);
      }
      for (const exercise of lesson.exercises) {
        assert(exercise.options.includes(exercise.answer));
        assert.equal(new Set(exercise.options).size, exercise.options.length);
        questions++;
      }
    }
    console.log({ code, lessons: lessons.length, uniqueVocabulary: words.size, questions });
  }
} finally { await server.close(); }
