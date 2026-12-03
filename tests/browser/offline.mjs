import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { build } from "vite";
import { once } from "node:events";
import { createLingoraServer } from "../../server/index.mjs";

const require = createRequire(import.meta.url);
const playwrightModule = process.env.LINGORA_PLAYWRIGHT_MODULE
  ?? (process.env.NODE_REPL_NODE_MODULE_DIRS
    ? resolve(process.env.NODE_REPL_NODE_MODULE_DIRS, "playwright")
    : "playwright");
const { chromium } = require(playwrightModule);

const buildOptions = { outDir: "node_modules/.lingora-offline-test", emptyOutDir: true };
await build({ build: buildOptions });
const server = createLingoraServer({ filename: ":memory:", environment: {}, webRoot: buildOptions.outDir });
server.listen(Number(process.env.LINGORA_OFFLINE_TEST_PORT ?? 18444), "127.0.0.1");
await once(server, "listening");
let browser;

try {
  const baseURL = "http://127.0.0.1:" + server.address().port;
  browser = await chromium.launch({ channel: process.env.LINGORA_BROWSER_CHANNEL || "chrome", headless: true });
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error));
  const btn = (name) => page.getByRole("button", { name, exact: true });

  await page.goto(baseURL, { waitUntil: "domcontentloaded" });
  await btn("Skip").click();
  await btn("Continue as guest").click();
  for (let i = 0; i < 4; i++) await btn("Continue").click();
  await btn("Start learning").click();
  await btn("Change Language: Kannada").waitFor();
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");

  const cached = await page.evaluate(async () => {
    const names = (await caches.keys()).filter((name) => name.startsWith("lingora-shell-"));
    return (await Promise.all(names.map(async (name) => (await (await caches.open(name)).keys())
      .map((request) => new URL(request.url).pathname)))).flat();
  });
  assert(cached.includes("/index.html"));
  assert(cached.includes("/manifest.webmanifest"));
  assert(cached.includes("/assets/lingora-companion.png"));
  assert(cached.some((path) => /^\/assets\/index-.+\.js$/.test(path)));
  assert(cached.some((path) => /^\/assets\/index-.+\.css$/.test(path)));
  const manifest = await fetch(new URL("/manifest.webmanifest", baseURL)).then((response) => response.json());
  assert.equal(manifest.display, "standalone");
  assert.deepEqual(manifest.icons.map(({ sizes }) => sizes), ["192x192", "512x512"]);

  await context.setOffline(true);
  const response = await page.reload({ waitUntil: "domcontentloaded" });
  assert.equal(response?.fromServiceWorker(), true);
  await btn("Continue lesson").click().catch(async (error) => {
    throw new Error((await page.locator("body").innerText()).slice(0, 400), { cause: error });
  });
  const word = page.locator(".vocab-stage .word-text").first();
  for (let step = 0; step < 3 && !(await word.isVisible()); step++) {
    await page.getByRole("button", { name: /^(Continue|Start lesson|Start learning|Let's begin)$/i }).click();
  }
  await word.waitFor();
  assert.match(await word.innerText(), /[\p{Script=Kannada}]/u);
  assert.deepEqual(errors, []);
  console.log("PASS production PWA manifest, shell precache, service-worker offline reload and Kannada lesson opening");

  const credential = { name: "Lingora Test Learner", email: "learner@example.test", password: "test-password-that-stays-local" };
  async function openAuth(context) {
    const auth = await context.newPage();
    await auth.goto(baseURL, { waitUntil: "domcontentloaded" });
    await auth.getByRole("button", { name: "Skip", exact: true }).click();
    return auth;
  }

  const first = await browser.newContext({ baseURL });
  const signup = await openAuth(first);
  await signup.getByRole("button", { name: "Create an account" }).click();
  await signup.getByLabel("Full name").fill(credential.name);
  await signup.getByLabel("Email address").fill(credential.email);
  await signup.getByLabel("Password").fill(credential.password);
  await signup.getByRole("button", { name: "Sign up", exact: true }).click();
  await signup.getByRole("button", { name: /Japanese/ }).click();
  for (let i = 0; i < 4; i++) await signup.getByRole("button", { name: "Continue", exact: true }).click();
  await signup.getByRole("button", { name: "Start learning" }).click();
  await signup.getByRole("button", { name: "Change Language: Japanese" }).waitFor();
  await signup.getByRole("navigation").getByRole("button", { name: "Profile" }).click();
  const persisted = signup.waitForResponse((response) =>
    response.url().endsWith("/api/progress") && response.request().method() === "PUT" &&
    response.ok() && response.request().postDataJSON()?.state?.displayMode === "equal");
  await signup.getByLabel("Language display").selectOption("equal");
  await persisted;
  const userProgress = await first.request.get("/api/progress").then((response) => response.json());
  assert.equal(userProgress.state.language, "ja");
  assert.equal(userProgress.state.displayMode, "equal");
  assert(await first.cookies().then((cookies) => cookies.some((cookie) => cookie.name === "lingora_session" && cookie.httpOnly)));

  const second = await browser.newContext({ baseURL });
  assert.equal(await second.request.get("/api/progress").then((response) => response.status()), 401);
  const login = await openAuth(second);
  await login.getByRole("button", { name: "I already have an account" }).click();
  await login.getByLabel("Email address").fill(credential.email);
  await login.getByLabel("Password").fill("wrong-password");
  await login.getByRole("button", { name: "Log in", exact: true }).click();
  await login.getByRole("alert").waitFor();
  await login.getByLabel("Password").fill(credential.password);
  await login.getByRole("button", { name: "Log in", exact: true }).click();
  await login.getByRole("button", { name: "Change Language: Japanese" }).waitFor();
  await login.getByRole("navigation").getByRole("button", { name: "Profile" }).click();
  assert.equal(await login.getByLabel("Language display").inputValue(), "equal");

  await login.getByRole("navigation").getByRole("button", { name: "AI Tutor" }).click();
  await login.getByText("The tutor needs a configured AI provider.").waitFor();
  assert.equal(await login.getByRole("button", { name: "Start a conversation" }).count(), 0);
  await login.getByRole("navigation").getByRole("button", { name: "Profile" }).click();
  await login.getByRole("button", { name: "Sign out" }).click();
  await login.getByRole("button", { name: "Continue as guest" }).waitFor();
  assert.equal(await second.request.get("/api/progress").then((response) => response.status()), 401);
  assert.equal(await first.request.get("/api/progress").then((response) => response.status()), 200);
  console.log("PASS production registration, invalid login, cross-browser progress, tutor unavailable state and isolated logout");

  await signup.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await first.setOffline(true);
  await signup.reload({ waitUntil: "domcontentloaded" });
  await signup.getByRole("button", { name: "Change Language: Japanese" }).waitFor();
  await signup.getByRole("navigation").getByRole("button", { name: "Profile" }).click();
  await signup.getByText("Progress saved on this device. Sync is unavailable.").waitFor();
  assert.equal(await signup.getByLabel("Language display").inputValue(), "equal");
  await signup.getByLabel("Language display").selectOption("native");

  const resumed = signup.waitForResponse((response) =>
    response.url().endsWith("/api/progress") && response.request().method() === "PUT" &&
    response.ok() && response.request().postDataJSON()?.state?.displayMode === "native");
  await first.setOffline(false);
  await resumed;
  assert.equal(await first.request.get("/api/progress").then(async (response) =>
    (await response.json()).state.displayMode), "native");
  console.log("PASS authenticated offline reload, saved preference and reconnect sync");

  await signup.addInitScript(() => {
    Object.defineProperty(SpeechSynthesis.prototype, "getVoices", { value: () => [] });
  });
  let onlineLocales = ["ja-JP"];
  let onlineRequests = 0;
  await signup.route("**/api/speech/status", (route) =>
    route.fulfill({ json: { configured: onlineLocales.length > 0, locales: onlineLocales } }));
  const wave = Buffer.alloc(44 + 1600);
  wave.write("RIFF", 0);
  wave.writeUInt32LE(wave.length - 8, 4);
  wave.write("WAVEfmt ", 8);
  wave.writeUInt32LE(16, 16);
  wave.writeUInt16LE(1, 20); // PCM
  wave.writeUInt16LE(1, 22); // mono
  wave.writeUInt32LE(8000, 24);
  wave.writeUInt32LE(16000, 28);
  wave.writeUInt16LE(2, 32);
  wave.writeUInt16LE(16, 34);
  wave.write("data", 36);
  wave.writeUInt32LE(1600, 40);
  await signup.route("**/api/speech/synthesize", (route) => {
    onlineRequests++;
    const request = route.request();
    assert.equal(request.method(), "POST");
    assert(request.headers()["x-lingora-account"]);
    const body = request.postDataJSON();
    assert.equal(body.locale, "ja-JP");
    assert.equal(body.slow, false);
    assert(body.text.length > 0);
    return route.fulfill({ contentType: "audio/wav", body: wave });
  });
  await signup.reload({ waitUntil: "domcontentloaded" });
  const authBtn = (name) => signup.getByRole("button", { name, exact: true });
  await authBtn("Change Language: Japanese").waitFor();
  await authBtn("Continue lesson").click();
  await authBtn("Continue").click();
  await authBtn("Play pronunciation").click();
  await signup.getByText("No matching ja-JP voice is available on this device.").waitFor();
  assert.equal(onlineRequests, 0);
  await authBtn("Get online audio").click();
  await signup.getByLabel("Online pronunciation audio").waitFor();
  await signup.waitForFunction(() => document.querySelector('audio[aria-label="Online pronunciation audio"]')?.readyState >= 1);
  assert.equal(onlineRequests, 1);

  onlineLocales = [];
  await authBtn("Play slowly").click();
  await authBtn("Get online audio").click();
  await signup.getByText("Online audio is unavailable for this language.").waitFor();
  assert.equal(onlineRequests, 1);
  assert.deepEqual(errors, []);
  console.log("PASS signed-in online audio opt-in, Japanese request/response, missing locale and no upload before click");

} finally {
  await browser?.close();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
}
