import { claimVoice, stopVoice } from "./voice";
import { useEffect, useRef, useState } from "react";

import { api } from "./account";
import type { Vocab } from "./content";

type Assessment = { feedback: string; transcript?: string; score?: number; provider: string };

export function Recorder({ word, accountId }: { word?: Vocab; accountId?: string }) {
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [assessmentError, setAssessmentError] = useState("");
  const [assessing, setAssessing] = useState(false);
  const audioData = useRef<Blob | null>(null);
  const upload = useRef<AbortController | null>(null);
  const [level, setLevel] = useState(0);
  const [clip, setClip] = useState("");
  const [status, setStatus] = useState("idle");
  const stop = useRef<(() => void) | null>(null);
  const dispose = useRef<(() => void) | null>(null);
  const generation = useRef(0);
  useEffect(() => {
    const onHidden = () => { if (document.hidden) stop.current?.(); };
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      generation.current++;
      document.removeEventListener("visibilitychange", onHidden);
      dispose.current?.();
      upload.current?.abort();
    };
  }, []);
  useEffect(() => () => { if (clip) URL.revokeObjectURL(clip); }, [clip]);

  async function start() {
    stopVoice();
    const request = ++generation.current;
    setStatus("requesting");
    setAssessment(null);
    setAssessmentError("");
    audioData.current = null;
    setClip("");
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const tracks = stream.getTracks();
      if (request !== generation.current) {
        tracks.forEach((track) => track.stop());
        return;
      }
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      const relinquish = claimVoice(() => stop.current?.());
      let sound: AudioContext | undefined;
      let meter = 0;
      try {
        sound = new AudioContext();
        const analyser = sound.createAnalyser();
        analyser.fftSize = 256;
        sound.createMediaStreamSource(stream).connect(analyser);
        const points = new Uint8Array(analyser.fftSize);
        meter = window.setInterval(() => {
          analyser.getByteTimeDomainData(points);
          const energy = Math.sqrt(points.reduce((sum, point) => sum + ((point - 128) / 128) ** 2, 0) / points.length);
          setLevel(Math.min(1, energy * 3));
        }, 100);
      } catch { /* Capture can continue without audio metering. */ }
      const timer = window.setTimeout(() => stop.current?.(), 15000);
      const release = () => {
        window.clearTimeout(timer);
        window.clearInterval(meter);
        if (sound) void sound.close().catch(() => {});
        relinquish();
        setLevel(0);
        tracks.forEach((track) => track.stop());
        dispose.current = stop.current = null;
      };
      stop.current = () => { if (recorder.state !== "inactive") recorder.stop(); };
      dispose.current = () => {
        recorder.onstop = recorder.onerror = null;
        stop.current?.();
        release();
      };
      recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
      recorder.onstop = () => {
        release();
        if (chunks.length) {
          audioData.current = new Blob(chunks, { type: recorder.mimeType });
          setClip(URL.createObjectURL(audioData.current));
          setStatus("idle");
        } else setStatus("empty");
      };
      recorder.onerror = () => {
        dispose.current?.();
        setStatus("error");
      };
      recorder.start();
      setStatus("recording");
    } catch {
      dispose.current?.();
      stream?.getTracks().forEach((track) => track.stop());
      if (request === generation.current) setStatus("error");
    }
  }

  async function assess() {
    const audio = audioData.current;
    if (!word || !accountId || !audio || upload.current) return;
    if (audio.size > 1572864) {
      setAssessmentError("The recording is too large. Make a shorter recording and try again.");
      return;
    }
    const controller = new AbortController();
    upload.current = controller;
    setAssessing(true);
    setAssessmentError("");
    setAssessment(null);
    try {
      const language = word.id.startsWith("kn-") ? "kn" : "ja";
      const capability = await api<{ languages: string[] }>("/pronunciation/status", { signal: controller.signal });
      if (!capability.languages.includes(language)) {
        setAssessmentError("Acoustic pronunciation assessment is unavailable for this course.");
        return;
      }
      const bytes = new Uint8Array(await audio.arrayBuffer());
      let binary = "";
      for (let offset = 0; offset < bytes.length; offset += 8192) {
        binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
      }
      const result = await api<Assessment>("/pronunciation/assess", {
        method: "POST",
        signal: controller.signal,
        body: JSON.stringify({
          language,
          expected: word.word,
          mimeType: audio.type,
          audioBase64: btoa(binary),
        }),
      }, accountId);
      setAssessment(result);
    } catch (error) {
      if (!controller.signal.aborted) {
        setAssessmentError(error instanceof Error ? error.message : "Assessment is unavailable.");
      }
    } finally {
      if (!controller.signal.aborted) setAssessing(false);
      upload.current = null;
    }
  }

  return (
    <div className="speaking-practice">
      <button type="button" className="secondary-button" disabled={status === "requesting" || assessing}
        onClick={status === "recording" ? () => stop.current?.() : start}>
        {status === "recording" ? "Stop recording" : status === "requesting" ? "Waiting for microphone" : "Record and listen back"}
      </button>
      {status === "recording" && <meter aria-label="Microphone input level" min={0} max={1} value={level} />}
      {clip && <audio controls src={clip} aria-label="Your recording" style={{ width: "100%" }} />}
      {status === "empty" && <p role="status">No audio was captured. Try again.</p>}
      {status === "error" && <p role="status">Recording is unavailable. Check browser microphone permissions.</p>}
      <small>Recording stops automatically after 15 seconds. Audio stays on this page unless you choose to send it for assessment.</small>
      {word && clip && !accountId && <small>Sign in to use a configured pronunciation provider.</small>}
      {word && clip && accountId && <>
        <button type="button" className="secondary-button" disabled={assessing} onClick={assess}>
          {assessing ? "Assessing recording" : "Send recording for pronunciation feedback"}
        </button>
        <small>The configured speech provider receives the recording and expected phrase.</small>
      </>}
      {assessmentError && <p role="status">{assessmentError}</p>}
      {assessment && <div role="status">
        <p>{assessment.feedback}</p>
        {assessment.transcript && <p>Transcript: {assessment.transcript}</p>}
        {assessment.score !== undefined && <p>Provider score: {assessment.score}/100</p>}
      </div>}
    </div>
  );
}
