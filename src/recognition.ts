import { claimVoice, nativeVoice } from "./voice";

type BrowserRecognition = {
  lang: string;
  start(): void;
  abort(): void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
};

export function recognitionProvider() {
  return nativeVoice()?.SpeechRecognition ? "Android speech service" : "Browser speech service";
}

export function recognizeOnce(locale: string, signal: AbortSignal, timeout = 18000): Promise<string> {
  return new Promise((resolve, reject) => {
    let cleanup = () => {};
    let settled = false;
    const finish = (error?: string, transcript?: string) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      signal.removeEventListener("abort", abort);
      window.document?.removeEventListener("visibilitychange", onVisibility);
      release();
      cleanup();
      if (error) reject(new Error(error));
      else resolve(transcript?.trim() ?? "");
    };
    const abort = () => finish("Speech recognition cancelled.");
    const onVisibility = () => { if (window.document?.hidden) abort(); };
    const release = claimVoice(abort);
    const timer = window.setTimeout(() => finish("Listening timed out. Speak clearly and try again."), timeout);
    if (signal.aborted) { abort(); return; }
    signal.addEventListener("abort", abort, { once: true });
    window.document?.addEventListener("visibilitychange", onVisibility);

    const plugin = nativeVoice()?.SpeechRecognition;
    if (plugin) {
      void (async () => {
        try {
          const availability = await plugin.available();
          if (settled) return;
          if (!availability.available) { finish("Android speech recognition is unavailable."); return; }
          const permissions = await plugin.checkPermissions();
          if (settled) return;
          const result = permissions.speechRecognition === "granted" ? permissions : await plugin.requestPermissions();
          if (settled) return;
          if (result.speechRecognition !== "granted") { finish("Microphone access was denied."); return; }
          cleanup = () => { void plugin.stop().catch(() => {}); };
          const answer = await plugin.start({ language: locale, maxResults: 1, partialResults: false, popup: false });
          finish(undefined, answer.matches?.[0]);
        } catch (error) {
          finish(error instanceof Error ? error.message : String(error ?? "Android speech recognition could not start."));
        }
      })();
      return;
    }

    const browser = window as Window & {
      SpeechRecognition?: new () => BrowserRecognition;
      webkitSpeechRecognition?: new () => BrowserRecognition;
    };
    const Recognition = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    if (!Recognition) { finish("Speech recognition is unavailable in this browser."); return; }
    try {
      const recognizer = new Recognition();
      recognizer.lang = locale;
      cleanup = () => {
        recognizer.onresult = recognizer.onerror = recognizer.onend = null;
        try { recognizer.abort(); } catch { /* Recognition may already be closed. */ }
      };
      recognizer.onresult = (event) => finish(undefined, event.results[0]?.[0]?.transcript);
      recognizer.onerror = (event) => finish({
        "not-allowed": "Microphone access was denied.",
        "audio-capture": "No microphone is available.",
        "no-speech": "No speech was heard. Try again in a quieter place.",
        network: "The speech service could not connect.",
        "language-not-supported": "The speech service does not support this language.",
      }[event.error] ?? "The speech service could not recognise the phrase.");
      recognizer.onend = () => finish();
      recognizer.start();
    } catch {
      finish("Speech recognition could not start.");
    }
  });
}
