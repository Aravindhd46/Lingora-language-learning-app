import { bundledVoice, cachedVoice, claimVoice, nativeVoice, saveVoice, voiceCacheKey } from "./voice";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { api } from "./account";
import { Volume2 } from "lucide-react";
import type { Vocab } from "./content";

export const displayModes = {
  roman: "Romanisation first",
  equal: "Romanisation and native script equally",
  native: "Native script first",
  script: "Native script only",
} as const;

export type DisplayMode = keyof typeof displayModes;

export function resolveDisplayMode(saved: DisplayMode | undefined, legacy: boolean): DisplayMode {
  return saved && Object.prototype.hasOwnProperty.call(displayModes, saved) ? saved : legacy ? "roman" : "script";
}

export function WordText({ word, mode, compact = false }: {
  word: Vocab;
  mode: DisplayMode;
  compact?: boolean;
}) {
  const nativeFirst = mode === "native" || mode === "script";
  return (
    <div className={`word-text word-text-${mode}${compact ? " word-text-compact" : ""}`}>
      <b>{nativeFirst ? word.word : word.roman}</b>
      {mode !== "script" && <span>{nativeFirst ? word.roman : word.word}</span>}
    </div>
  );
}

export function SpeechButton({ word, slow = false }: { word: Vocab; slow?: boolean }) {
  return <SpeakText text={word.word} locale={word.id.startsWith("kn-") ? "kn-IN" : "ja-JP"} slow={slow} />;
}

export const VoiceAccount = createContext<string | undefined>(undefined);

type SpeechProps = {
  text: string;
  locale: string;
  slow?: boolean;
  auto?: boolean;
  label?: string;
};

export function SpeakText(props: SpeechProps) {
  return <SpeechControl key={props.locale + props.text} {...props} />;
}

function SpeechControl({ text, locale, slow = false, auto = false, label }: SpeechProps) {
  const accountId = useContext(VoiceAccount);
  const [error, setError] = useState("");
  const [offerOnline, setOfferOnline] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "playing">("idle");
  const [recording, setRecording] = useState("");
  const current = useRef<() => void>(() => {});
  useEffect(() => () => current.current(), []);
  useEffect(() => () => { if (recording) URL.revokeObjectURL(recording); }, [recording]);

  async function play(online = false) {
    const controller = new AbortController();
    const rate = slow ? 0.65 : 1;
    let audio: HTMLAudioElement | undefined;
    let url: string | undefined;
    let stopEngine = () => {};
    let timer = 0;
    const cancel = () => {
      controller.abort();
      window.clearTimeout(timer);
      audio?.pause();
      if (url) URL.revokeObjectURL(url);
      stopEngine();
      setState("idle");
    };
    const release = claimVoice(cancel);
    current.current = () => { cancel(); release(); };
    timer = window.setTimeout(() => {
      current.current();
      setError("Audio did not finish. Try again.");
    }, 40000);
    setRecording("");
    setState("loading");
    setError("");
    setOfferOnline(false);
    const signal = controller.signal;

    async function playClip(response: Response, showControls: boolean, playbackRate = 1) {
      const blob = await response.blob();
      url = URL.createObjectURL(blob);
      if (signal.aborted) { URL.revokeObjectURL(url); return; }

      audio = new Audio(url);
      audio.playbackRate = playbackRate;
      audio.preservesPitch = true;
      await new Promise<void>((resolve, reject) => {
        audio!.onended = () => resolve();
        audio!.onerror = () => reject(new Error("Audio could not be decoded."));
        signal.addEventListener("abort", () => resolve(), { once: true });
        audio!.play().then(() => { if (!signal.aborted) setState("playing"); }).catch((error) => {
          if (showControls) resolve();
          else reject(error);
        });
      });
      if (showControls && !signal.aborted) setRecording(URL.createObjectURL(blob));
    }

    try {
      const key = voiceCacheKey(text, locale, slow);
      const bundled = await bundledVoice(text, locale, signal);
      if (bundled) { await playClip(bundled, false, rate); return; }
      const cached = await cachedVoice(key);
      if (signal.aborted) return;
      if (cached) { await playClip(cached, online); return; }
      if (online) {
        const capability = await api<{ locales: string[] }>("/speech/status", { signal });
        if (!capability.locales.includes(locale)) throw new Error("Online audio is unavailable for this language.");
        const response = await fetch("/api/speech/synthesize", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json", "X-Lingora-Account": accountId ?? "" },
          body: JSON.stringify({ text, locale, slow }),
          signal,
        });
        if (!response.ok || !response.headers.get("content-type")?.startsWith("audio/")) {
          throw new Error("Online audio could not be loaded. Try again.");
        }
        await saveVoice(key, response.clone());
        await playClip(response, true);
        return;
      }
      const native = nativeVoice()?.TextToSpeech;
      if (native) {
        const supported = await native.isLanguageSupported({ lang: locale });
        if (signal.aborted) return;
        if (supported.supported) {
          stopEngine = () => { void native.stop().catch(() => {}); };
          setState("playing");
          await native.speak({ text, lang: locale, rate });
          return;
        }
      } else {
        const speech = window.speechSynthesis;
        const voices = speech?.getVoices() ?? [];
        const voice = voices.find((item) => item.lang.toLowerCase() === locale.toLowerCase())
          ?? voices.find((item) => item.lang.toLowerCase().split("-")[0] === locale.toLowerCase().split("-")[0]);
        if (voice && typeof SpeechSynthesisUtterance !== "undefined") {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = locale;
          utterance.voice = voice;
          utterance.rate = rate;
          stopEngine = () => speech.cancel();
          setState("playing");
          await new Promise<void>((resolve, reject) => {
            signal.addEventListener("abort", () => resolve(), { once: true });
            utterance.onend = () => resolve();
            utterance.onerror = () => reject(new Error("Device speech playback failed."));
            speech.speak(utterance);
          });
          return;
        }
      }
      throw new Error(native
        ? `Android speech cannot play ${locale}. Install that language in Android text-to-speech settings or use configured online audio.`
        : `No matching ${locale} voice is available on this device.`);
    } catch (problem) {
      if (!signal.aborted) {
        setError(problem instanceof Error ? problem.message : "Audio playback failed.");
        setOfferOnline(Boolean(accountId));
      }
    } finally {
      if (!signal.aborted) {
        stopEngine = () => {};
        cancel();
        release();
      }
    }
  }

  useEffect(() => {
    if (!auto) return;
    const timer = window.setTimeout(() => void play(), 120);
    return () => window.clearTimeout(timer);
  }, [auto]);

  return (
    <div className="speech-control">
      <button type="button" aria-label={label ?? (slow ? "Play slowly" : "Play pronunciation")} onClick={() => void play()}>
        <Volume2 size={18} />
        {(slow || label) && <small>{label ?? "Slow"}</small>}
      </button>
      {state !== "idle" && <button type="button" onClick={() => current.current()}>{state === "loading" ? "Cancel audio" : "Stop audio"}</button>}
      {offerOnline && state === "idle" && (
        <button type="button" className="secondary-button" onClick={() => void play(true)}>Get online audio</button>
      )}
      {recording && <audio controls src={recording} aria-label="Online pronunciation audio" onPlay={(event) => { const player = event.currentTarget; claimVoice(() => player.pause()); }} />}
      {error && <small className="speech-status" role="status">{error}</small>}
    </div>
  );
}
