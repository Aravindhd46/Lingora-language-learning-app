import assert from "node:assert/strict";
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom" });
try {
  const { recognizeOnce, recognitionProvider } = await server.ssrLoadModule("/src/recognition.ts");
  globalThis.window = { setTimeout, clearTimeout };
  let stopped = 0;
  let options;
  const speech = {
    available: async () => ({ available: true }),
    checkPermissions: async () => ({ speechRecognition: "granted" }),
    start: async (request) => { options = request; return { matches: ["こんにちは"] }; },
    stop: async () => { stopped++; },
  };
  window.Capacitor = { getPlatform: () => "android", Plugins: { SpeechRecognition: speech } };
  assert.equal(recognitionProvider(), "Android speech service");
  assert.equal(await recognizeOnce("ja-JP", new AbortController().signal), "こんにちは");
  assert.equal(options.language, "ja-JP");
  assert.equal(stopped, 1);
  speech.start = () => new Promise(() => {});
  await assert.rejects(recognizeOnce("kn-IN", new AbortController().signal, 20), /timed out/);
  assert.equal(stopped, 2);
  const abort = new AbortController();
  const pending = recognizeOnce("kn-IN", abort.signal);
  await new Promise((resolve) => setTimeout(resolve, 0));
  abort.abort();
  await assert.rejects(pending, /cancelled/);
  assert.equal(stopped, 3);
  speech.checkPermissions = async () => ({ speechRecognition: "denied" });
  speech.requestPermissions = async () => ({ speechRecognition: "denied" });
  await assert.rejects(recognizeOnce("kn-IN", new AbortController().signal), /denied/);
  delete window.Capacitor;
  window.SpeechRecognition = class {
    start() { this.onerror({ error: "network" }); }
    abort() {}
  };
  await assert.rejects(recognizeOnce("ja-JP", new AbortController().signal), /could not connect/);
  console.log("Voice bridge mocks passed: transcript, locale, timeout, cancel, permission and browser error.");
} finally {
  delete globalThis.window;
  await server.close();
}
