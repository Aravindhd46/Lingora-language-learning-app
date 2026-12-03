import { createHash } from "node:crypto";
import { writeFile } from "node:fs/promises";
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: "custom" });
try {
  const { allLessons } = await server.ssrLoadModule("/src/content.ts");
  const entries = new Map();
  const add = (locale, input) => {
    const text = input?.trim().normalize("NFC");
    if (!text) return;
    const key = createHash("sha256").update(locale + "\n" + text).digest("hex");
    entries.set(key, { locale, text, key });
  };
  add("ta-IN", "முதலில் சொற்களையும் அவற்றின் பொருளையும் கேளுங்கள். பின்னர் எடுத்துக்காட்டைப் படித்து உரக்கச் சொல்லிப் பாருங்கள்.");
  add("en-IN", "Read and hear the expressions, then practise choosing what to say.");
  for (const [language, locale] of [["kn", "kn-IN"], ["ja", "ja-JP"]]) {
    for (const lesson of allLessons(language)) {
      add("en-IN", lesson.context);
      lesson.dialogue?.forEach((line) => add(locale, line.native));
      lesson.exercises.forEach((exercise) => add("en-IN", exercise.explanation));
      for (const word of lesson.vocab) {
        add(locale, word.word);
        add(locale, word.example);
        add("en-IN", word.meaning);
        add("ta-IN", word.tamil);
      }
    }
  }
  await writeFile(process.argv[2], JSON.stringify([...entries.values()]));
  console.log("Unique bundled speech items:", entries.size);
} finally {
  await server.close();
}
