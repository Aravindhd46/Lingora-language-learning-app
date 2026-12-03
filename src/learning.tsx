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
  label?: string;
};

export function SpeakText(props: SpeechProps) {
  return <SpeechControl key={props.locale + props.text} {...props} />;
}

function SpeechControl({ text, locale, slow = false, label }: SpeechProps) {
  const accountId = useContext(VoiceAccount);
  const [error, setError] = useState("");
  const [offerOnline, setOfferOnline] = useState(false);
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState("");
  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => pending.current?.abort(), [text, locale]);
  useEffect(() => () => { if (recording) URL.revokeObjectURL(recording); }, [recording]);

  function play() {
    const speech = window.speechSynthesis;
    const voices = speech?.getVoices() ?? [];
    const voice = voices.find((item) => item.lang.toLowerCase() === locale.toLowerCase())
      ?? voices.find((item) => item.lang.toLowerCase().split("-")[0] === locale.toLowerCase().split("-")[0]);
    if (!voice || typeof SpeechSynthesisUtterance === "undefined") {
      setError(`No matching ${locale} voice is available on this device.`);
      setOfferOnline(Boolean(accountId));
      return;
    }
    setOfferOnline(false);
    setError("");
    speech.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.voice = voice;
    utterance.rate = slow ? 0.65 : 1;
    utterance.onerror = (event) => {
      if (event.error === "canceled" || event.error === "interrupted") return;
      setError("Device speech playback failed.");
      setOfferOnline(Boolean(accountId));
    };
    speech.speak(utterance);
  }

  async function fetchAudio() {
    if (!accountId || pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setLoading(true);
    setError("");
    try {
      const capability = await api<{ locales: string[] }>("/speech/status", { signal: controller.signal });
      if (!capability.locales.includes(locale)) {
        setError("Online audio is unavailable for this language.");
        return;
      }
      const response = await fetch("/api/speech/synthesize", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", "X-Lingora-Account": accountId },
        body: JSON.stringify({ text, locale, slow }),
        signal: controller.signal,
      });
      if (!response.ok || !response.headers.get("content-type")?.startsWith("audio/")) {
        setError("Online audio could not be loaded. Try again.");
        return;
      }
      const blob = await response.blob();
      if (!controller.signal.aborted) setRecording(URL.createObjectURL(blob));
    } catch {
      if (!controller.signal.aborted) setError("Online audio could not be loaded. Try again.");
    } finally {
      pending.current = null;
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  return (
    <div className="speech-control">
      <button type="button" aria-label={label ?? (slow ? "Play slowly" : "Play pronunciation")} onClick={play}>
        <Volume2 size={18} />
        {(slow || label) && <small>{label ?? "Slow"}</small>}
      </button>
      {offerOnline && !recording && (
        <button type="button" className="secondary-button" disabled={loading} onClick={fetchAudio}>
          {loading ? "Loading audio" : "Get online audio"}
        </button>
      )}
      {recording && <audio controls src={recording} aria-label="Online pronunciation audio" />}
      {error && <small className="speech-status" role="status">{error}</small>}
    </div>
  );
}
