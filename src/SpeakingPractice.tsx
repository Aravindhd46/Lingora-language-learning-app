import { useEffect, useRef, useState } from "react";
import type { Vocab } from "./content";

type Recognition = {
  lang: string;
  start(): void;
  abort(): void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

export function normalizeSpeech(text: string) {
  return text.normalize("NFKC").toLowerCase().replace(/[\p{P}\p{Z}\s]/gu, "");
}

export function SpeakingPractice({ word }: { word: Vocab }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const active = useRef<Recognition | null>(null);
  useEffect(() => () => {
    const recognition = active.current;
    if (!recognition) return;
    recognition.onresult = recognition.onerror = recognition.onend = null;
    recognition.abort();
  }, []);

  function listen() {
    const browser = window as Window & {
      SpeechRecognition?: new () => Recognition;
      webkitSpeechRecognition?: new () => Recognition;
    };
    const SpeechRecognition = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setStatus("Speech recognition is unavailable in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = word.id.startsWith("kn-") ? "kn-IN" : "ja-JP";
    let heard = false;
    setStatus("");
    recognition.onresult = (event) => {
      heard = true;
      const transcript = event.results[0]?.[0]?.transcript ?? "";
      const match = [word.word, word.roman].some((expected) =>
        normalizeSpeech(expected) === normalizeSpeech(transcript),
      );
      setStatus(match
        ? `Recognised “${transcript}”. The phrase matches the target.`
        : `Recognised “${transcript}”. Listen to the target and try the full phrase again.`);
    };
    recognition.onerror = () => {
      heard = true;
      setStatus("Speech recognition failed. Check microphone access and try again.");
    };
    recognition.onend = () => {
      active.current = null;
      setBusy(false);
      if (!heard) setStatus("No speech was recognised. Try again.");
    };
    try {
      recognition.start();
      active.current = recognition;
      setBusy(true);
    } catch {
      setStatus("Speech recognition could not start. Try again.");
    }
  }

  return (
    <div className="speaking-practice">
      <button type="button" className="secondary-button" disabled={busy} onClick={listen}>
        {busy ? "Listening…" : "Say it aloud"}
      </button>
      <small>Checks the phrase using browser speech recognition. The browser may use an online service.</small>
      {status && <p role="status">{status}</p>}
    </div>
  );
}
