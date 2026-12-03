import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { createServer } from "vite";
import { once } from "node:events";
import { createLingoraServer } from "../../server/index.mjs";

const require = createRequire(import.meta.url);
const playwrightModule = process.env.LINGORA_PLAYWRIGHT_MODULE
  ?? (process.env.NODE_REPL_NODE_MODULE_DIRS
    ? resolve(process.env.NODE_REPL_NODE_MODULE_DIRS, "playwright")
    : "playwright");
const { chromium } = require(playwrightModule);
const backend = createLingoraServer({ filename: ":memory:", environment: {} });
backend.listen(0, "127.0.0.1");
await once(backend, "listening");
const vite = await createServer({
  server: {
    host: "127.0.0.1",
    port: Number(process.env.LINGORA_BROWSER_TEST_PORT ?? 18443),
    strictPort: true,
    proxy: { "/api": { target: "http://127.0.0.1:" + backend.address().port, changeOrigin: false } },
    hmr: false,
  },
});

let browser;
const failures = [];
async function test(name, fn) {
  try {
    await fn();
    console.log("PASS", name);
  } catch (error) {
    failures.push(new Error(name, { cause: error }));
    console.error("FAIL", name, error);
  }
}

try {
  await vite.listen();
  const baseURL = vite.resolvedUrls.local[0];
  assert.equal((await fetch(baseURL)).status, 200);
  browser = await chromium.launch({
    channel: process.env.LINGORA_BROWSER_CHANNEL || "chrome",
    headless: true,
    args: ["--use-fake-device-for-media-stream"],
  });
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error));
  const byButton = (name) => page.getByRole("button", { name, exact: typeof name === "string" });
  const go = (name) => page.getByRole("navigation").getByRole("button", { name, exact: true }).click();

  await test("guest onboarding reaches Kannada home", async () => {
    await page.goto(baseURL, { waitUntil: "domcontentloaded" });
    await byButton("Skip").click();
    await byButton("Continue as guest").click();
    for (let i = 0; i < 4; i++) await byButton("Continue").click();
    await byButton("Start learning").click();
    await byButton("Change Language: Kannada").waitFor();
  });

  await test("course selection requires confirmation and persists across reload", async () => {
    await byButton("Change Language: Kannada").click();
    await byButton(/Japanese/).click();
    assert.equal(await byButton(/Japanese/).getAttribute("aria-pressed"), "true");
    await byButton("Continue").click();
    await byButton("Change Language: Japanese").waitFor();
    await go("Learn");
    await page.getByRole("heading", { name: /Japanese/ }).first().waitFor();
    assert.equal(await byButton(/Change Language/).count(), 0);
    await page.reload({ waitUntil: "domcontentloaded" });
    await byButton("Change Language: Japanese").waitFor();
  });

  await test("display preference reaches the lesson and supports recording playback", async () => {
    await go("Profile");
    await page.getByLabel("Language display").selectOption("script");
    await go("Home");
    await byButton("Continue lesson").click();
    const word = page.locator(".vocab-stage .word-text").first();
    for (let step = 0; step < 3 && !(await word.isVisible()); step++) {
      await byButton(/^(Continue|Start lesson|Start learning|Let's begin)$/i).click();
    }
    await word.waitFor();
    assert.match(await word.innerText(), /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u);
    assert.equal(await word.locator("span").count(), 0);

    await context.grantPermissions(["microphone"], { origin: new URL(baseURL).origin });
    await byButton("Record and listen back").click();
    await byButton("Stop recording").waitFor();
    // Recording needs a short audio interval before stopping.
    await new Promise((resolve) => setTimeout(resolve, 350));
    await byButton("Stop recording").click();
    const audio = page.locator("audio[aria-label='Your recording']");
    await audio.waitFor();
    const playback = await audio.evaluate(async (element) => {
      await element.play();
      return !element.paused && element.currentSrc.startsWith("blob:");
    });
    assert.equal(playback, true);
    await page.reload({ waitUntil: "domcontentloaded" });
    await byButton("Change Language: Japanese").waitFor();
    await go("Profile");
    assert.equal(await page.getByLabel("Language display").inputValue(), "script");
  });

  await test("unlimited flashcards reveal, grade, finish and persist a mistake", async () => {
    await go("Practice");
    await byButton("Build a custom session").click();
    await page.getByLabel("Question count").selectOption("unlimited");
    await page.getByLabel("Practice type").selectOption("Flashcards");
    await byButton("Start practice").click();
    await byButton("Reveal meaning").click();
    await byButton("Again").click();
    await byButton("Finish session").click();
    await page.getByText(/1 attempted/i).waitFor();
    await byButton("Back to practice").click();
    await byButton(/Review mistakes/).click();
    await page.locator(".practice-session").waitFor();
  });

  await test("authored dialogue, listening, sentence ordering, revision and lesson completion", async () => {
    await page.reload({ waitUntil: "domcontentloaded" });
    await byButton("Change Language: Japanese").waitFor();
    await go("Profile");
    await page.getByLabel("Language display").selectOption("roman");
    await go("Learn");
    await byButton(/Getting around by train/).click();
    await byButton(/Changing trains/).click();
    await byButton("Listen to the introduction").waitFor();
    await byButton("Continue").click();
    for (let i = 0; i < 4; i++) await byButton("Continue").click();
    await page.locator(".lesson-dialogue").getByText("Traveller").waitFor();
    await page.locator(".lesson-dialogue").getByText("Do I change trains at the next station?").waitFor();
    assert.equal(await byButton("Listen to this line").count(), 2);
    await byButton("Practise the dialogue").click();
    assert.equal(await byButton("Finish reply").isEnabled(), false);
    await page.getByLabel("Your reply").fill("Hai. Kakueki teisha ni notte kudasai.");
    await byButton("Check reply").click();
    await page.getByText("Matches the model reply.").waitFor();
    await byButton("Finish reply").click();
    await page.getByText("You reached the end of this dialogue.").waitFor();
    await byButton("Practise again").click();
    await byButton("Show model reply").click();
    await byButton("Listen to the model reply").waitFor();
    await byButton("Finish reply").click();
    await page.getByText("You reached the end of this dialogue.").waitFor();
    await byButton("Continue").click();
    for (const choice of ["Norikae", "Kakueki teisha", "Kyuukou", "Tsugi no eki"]) {
      await page.locator(".answer-list").getByRole("button", { name: new RegExp(choice, "i") }).click();
      await byButton("Check answer").click();
      const feedback = await page.locator(".lesson-footer .feedback").innerText();
      assert.match(feedback, /right!/, choice + ": " + feedback);
      await byButton("Continue").click();
    }

    await page.getByRole("heading", { name: "Listen, then choose the meaning" }).waitFor();
    await byButton("Play slowly").waitFor();
    await byButton("Express train").click();
    await page.getByText("Listen again and try another meaning.").waitFor();
    await byButton("The next station").click();
    await page.getByText("Correct.", { exact: true }).waitFor();
    await byButton("Continue").click();

    await page.getByText("BUILD THE PHRASE", { exact: true }).waitFor();
    for (const token of ["Tsugi", "no", "eki"]) await byButton(token).click();
    await byButton("Check phrase").click();
    await page.getByText("Correct.", { exact: true }).waitFor();
    await byButton("Continue").click();

    await page.getByRole("heading", { name: "What you can say now" }).waitFor();
    assert.equal(await page.locator(".lesson-dialogue li").count(), 4);
    await page.getByRole("heading", { name: "Recall the missing expression" }).waitFor();
    const cloze = page.getByLabel("Missing expression");
    await cloze.fill("wrong answer");
    await byButton("Check expression").click();
    await page.getByText("Try again using the meaning and the rest of the sentence.").waitFor();
    await cloze.fill("Norikae");
    await byButton("Check expression").click();
    await page.locator(".context-recall").getByText("Correct.", { exact: true }).waitFor();
    await byButton("Complete lesson").click();
    await page.getByText("100%", { exact: true }).waitFor();
    await byButton("Back to home").click();
    await go("Learn");
    await page.getByText(/^1 of \d+ lessons complete$/).waitFor();
  });

  await test("dedicated context recall and dialogue practice grade authored answers", async () => {
    await go("Practice");
    const start = async (mode) => {
      await byButton("Build a custom session").click();
      await page.getByLabel("Practice type").selectOption(mode);
      await page.locator("select").filter({ has: page.locator('option[value="ja-course-transport"]') }).selectOption("ja-course-transport");
      await byButton("Start practice").click();
    };
    const finish = async () => {
      await byButton("Finish session").click();
      await page.getByText(/1 attempted/i).waitFor();
      await page.getByText("100%", { exact: true }).waitFor();
      await byButton("Back to practice").click();
    };

    await start("Context recall");
    await page.getByRole("heading", { name: "Recall the missing expression" }).waitFor();
    await page.getByText("I will buy a ticket.", { exact: true }).waitFor();
    await page.getByLabel("Answer", { exact: true }).fill("Kippu");
    await byButton("Check answer").click();
    await page.getByRole("heading", { name: "Well done" }).waitFor();
    await finish();

    await start("Dialogue practice");
    await page.getByRole("heading", { name: "Respond as Traveller" }).waitFor();
    await byButton("Listen to the other speaker").waitFor();
    await page.getByLabel("Answer", { exact: true }).fill("Katamichi no kippu o ichimai onegai shimasu.");
    await byButton("Check answer").click();
    await page.getByRole("heading", { name: "Well done" }).waitFor();
    await byButton("Listen to the model reply").waitFor();
    await finish();
  });

  await test("mobile viewport fits the app without horizontal document overflow", async () => {
    assert.deepEqual(pageErrors, []);
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      const { documentFits, shellFits } = await page.evaluate(() => {
        const shell = document.querySelector(".phone-shell");
        return {
          documentFits: document.documentElement.scrollWidth <= innerWidth,
          shellFits: shell.clientWidth > 0 && shell.scrollWidth <= shell.clientWidth,
        };
      });
      assert.equal(documentFits, true, "document overflow at " + width);
      assert.equal(shellFits, true, "app-shell overflow at " + width);
    }
  });
} finally {
  await browser?.close();
  await vite.close();
  await new Promise((resolve) => backend.close(resolve));
}

if (failures.length) throw new AggregateError(failures, "Lingora browser smoke tests failed");
