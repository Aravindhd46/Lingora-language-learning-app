import { useEffect, useRef, useState } from "react";
import type { Vocab } from "./content";
import { recognitionProvider, recognizeOnce } from "./recognition";

export function normalizeSpeech(text: string) {
  return text.normalize("NFKC").toLowerCase().replace(/[\p{P}\p{Z}\s]/gu, "");
}

export function SpeakingPractice({ word }: { word: Vocab }) {
  const [status, setStatus] = useState("");
  const [transcript, setTranscript] = useState("");
  const [busy, setBusy] = useState(false);
  const active = useRef<AbortController | null>(null);
  useEffect(() => {
    const onHidden = () => { if (document.hidden) active.current?.abort(); };
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      document.removeEventListener("visibilitychange", onHidden);
      active.current?.abort();
      active.current = null;
    };
  }, []);

  async function listen() {
    if (active.current) { active.current.abort(); return; }
    const controller = new AbortController();
    active.current = controller;
    setStatus("");
    setTranscript("");
    setBusy(true);
    try {
      const result = await recognizeOnce(word.id.startsWith("kn-") ? "kn-IN" : "ja-JP", controller.signal);
      if (!result) { setStatus("No speech was recognised. Try again in a quiet place."); return; }
      setTranscript(result);
      const match = [word.word, word.roman].some((expected) => normalizeSpeech(expected) === normalizeSpeech(result));
      setStatus(match
        ? "The transcript matches the target phrase."
        : "The transcript differs from the target. Replay the model, then try the whole phrase slowly.");
    } catch (error) {
      if (active.current === controller) setStatus(error instanceof Error ? error.message : "Speech recognition failed.");
    } finally {
      if (active.current === controller) { active.current = null; setBusy(false); }
    }
  }

  return (
    <div className="speaking-practice">
      <button type="button" className="secondary-button" onClick={() => void listen()}>
        {busy ? "Stop listening" : "Say it aloud"}
      </button>
      <small>{recognitionProvider()}. Transcript feedback checks the words heard.</small>
      {busy && <p role="status">Listening. Speak the displayed expression.</p>}
      {transcript && <p>Recognised: {transcript}</p>}
      {status && <p role="status">{status}</p>}
    </div>
  );
}
