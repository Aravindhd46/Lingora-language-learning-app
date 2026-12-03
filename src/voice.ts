type NativeTts = {
  isLanguageSupported(options: {lang: string}): Promise<{supported: boolean}>;
  speak(options: {text: string; lang: string; rate: number}): Promise<void>;
  stop(): Promise<void>;
};

type NativeRecognition = {
  available(): Promise<{available: boolean}>;
  checkPermissions(): Promise<{speechRecognition: string}>;
  requestPermissions(): Promise<{speechRecognition: string}>;
  start(options: {language: string; maxResults: number; partialResults: boolean; popup: boolean}): Promise<{matches?: string[]}>;
  stop(): Promise<void>;
};

export function nativeVoice() {
  const scope = window as Window & {androidBridge?: unknown; Capacitor?: {
    getPlatform?: () => string;
    Plugins?: {TextToSpeech?: NativeTts; SpeechRecognition?: NativeRecognition};
  }};
  const capacitor = scope.Capacitor;
  return (capacitor?.getPlatform?.() === "android" || scope.androidBridge) ? capacitor?.Plugins : undefined;
}

let active: (() => void) | undefined;

export function stopVoice() {
  const stop = active;
  active = undefined;
  stop?.();
}

export function claimVoice(stop: () => void) {
  stopVoice();
  active = stop;
  return () => { if (active === stop) active = undefined; };
}

export function voiceCacheKey(text: string, locale: string, slow: boolean) {
  return new URL("/__lingora_voice__/" + encodeURIComponent(locale) + "/" +
    (slow ? "slow/" : "normal/") + encodeURIComponent(text.normalize("NFC")), location.origin).href;
}

export async function cachedVoice(key: string) {
  try { return (await caches.open("lingora-pronunciation-v1")).match(key); }
  catch { return undefined; }
}

export async function saveVoice(key: string, response: Response) {
  try {
    const cache = await caches.open("lingora-pronunciation-v1");
    const keys = await cache.keys();
    if (keys.length >= 400) await cache.delete(keys[0]);
    await cache.put(key, response);
  } catch { /* Playback still works with storage disabled. */ }
}

let bundledIndex: Promise<Set<string>> | undefined;
export async function bundledVoice(text: string, locale: string, signal: AbortSignal) {
  if (!nativeVoice() || !crypto.subtle) return undefined;
  try {
    bundledIndex ??= fetch("/voice/index.json").then(async (response) => {
      if (!response.ok) throw new Error("No bundled voices");
      return new Set<string>(await response.json());
    }).catch(() => new Set<string>());
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(locale + "\n" + text.trim().normalize("NFC")));
    const key = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    if (!(await bundledIndex).has(key) || signal.aborted) return undefined;
    const response = await fetch("/voice/" + key + ".mp3", { signal });
    return response.ok ? response : undefined;
  } catch { return undefined; }
}
