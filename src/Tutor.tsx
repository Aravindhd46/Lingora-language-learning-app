import { useEffect, useRef, useState } from "react";
import { ArrowLeft, BookOpen, Languages, MessageCircle, Mic, Send, Star, Volume2 } from "lucide-react";
import { api } from "./account";
import { allLessons, languageMeta, type LanguageCode } from "./content";

const modes = [
  { id: "conversation", label: "Free conversation", icon: MessageCircle },
  { id: "roleplay", label: "Real-life roleplay", icon: Star },
  { id: "grammar", label: "Grammar help", icon: BookOpen },
  { id: "vocabulary", label: "Vocabulary help", icon: Languages },
  { id: "translation", label: "Translation help", icon: Languages },
  { id: "revision", label: "Review learned material", icon: BookOpen },
] as const;
export type TutorMode = typeof modes[number]["id"];
type Message = { role: "user" | "assistant"; content: string };
type Recognition = {
  lang: string;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
};

export function TutorDashboard({ language, signedIn, onChat, onSignIn }: {
  language: LanguageCode;
  signedIn: boolean;
  onChat: (mode: TutorMode, scenario?: string) => void;
  onSignIn: () => void;
}) {
  const [status, setStatus] = useState("checking");
  useEffect(() => {
    const controller = new AbortController();
    api<{ configured: boolean }>("/tutor/status", { signal: controller.signal })
      .then(({ configured }) => setStatus(configured ? "ready" : "unconfigured"))
      .catch(() => { if (!controller.signal.aborted) setStatus("offline"); });
    return () => controller.abort();
  }, []);
  const ready = status === "ready" && signedIn;
  const scenarios = allLessons(language).filter((lesson) => lesson.dialogue?.length);
  const [selectedScenario, setSelectedScenario] = useState("");
  const scenario = scenarios.find((lesson) => lesson.id === selectedScenario) ?? scenarios[0];
  return (
    <main className="screen dashboard">
      <header className="page-header">
        <div><span className="eyebrow">AI TUTOR</span><h1>Speak with confidence</h1></div>
      </header>
      <section className="tutor-hero">
        <img src="/assets/lingora-companion.png" alt="Lingora practice companion" />
        <h2>Practise {languageMeta[language].name} with Lio</h2>
        <p role="status">{{
          checking: "Checking tutor availability.",
          unconfigured: "The tutor needs a configured AI provider.",
          offline: "The tutor server is currently unavailable.",
          ready: signedIn ? "Choose how you want to practise today." : "Sign in to use the tutor and save your conversations.",
        }[status]}</p>
        {ready && <button className="primary-button" onClick={() => onChat("conversation")}><MessageCircle /> Start a conversation</button>}
        {status === "ready" && !signedIn && <button className="primary-button" onClick={onSignIn}>Sign in</button>}
      </section>
      {ready && <>
        <div className="mode-list">
          {modes.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => onChat(id)}><span><Icon /></span><b>{label}</b></button>
          ))}
        </div>
        {scenario && <div className="mode-list">
          <label className="display-preference">
            <span>Practise a lesson scenario</span>
            <select value={scenario.id} onChange={(event) => setSelectedScenario(event.target.value)}>
              {scenarios.map((lesson) => <option key={lesson.id} value={lesson.id}>{lesson.title}</option>)}
            </select>
          </label>
          <button type="button" onClick={() => onChat("roleplay", scenario.title)}><span><Star /></span><b>Start roleplay</b></button>
        </div>}
      </>}
    </main>
  );
}

export function TutorChat({ language, mode, scenario, learningContext, accountId, onBack }: {
  language: LanguageCode;
  mode: TutorMode;
  scenario?: string;
  learningContext: string;
  accountId: string;
  onBack: () => void;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(true);
  const [historyReady, setHistoryReady] = useState(false);
  const [error, setError] = useState("");
  const [listening, setListening] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const messageArea = useRef<HTMLDivElement>(null);
  const speaking = useRef(false);
  const recognition = useRef<Recognition | null>(null);
  const activeRequest = useRef<AbortController | null>(null);
  const query = "/tutor/history?" + new URLSearchParams({ language, mode });

  function loadHistory() {
    const controller = new AbortController();
    activeRequest.current = controller;
    setBusy(true);
    setError("");
    api<{ messages: Message[] }>(query, { signal: controller.signal }, accountId)
      .then(({ messages }) => { setMessages(messages); setHistoryReady(true); })
      .catch(() => { if (!controller.signal.aborted) setError("Conversation history could not be loaded."); })
      .finally(() => { if (!controller.signal.aborted) setBusy(false); });
  }
  useEffect(() => {
    loadHistory();
    return () => {
      activeRequest.current?.abort();
      if (speaking.current) window.speechSynthesis?.cancel();
      if (recognition.current) {
        recognition.current.onresult = recognition.current.onerror = recognition.current.onend = null;
        recognition.current.abort();
      }
    };
  }, [query, accountId]);

  useEffect(() => {
    const area = messageArea.current;
    if (area) area.scrollTop = area.scrollHeight;
  }, [messages, busy]);

  async function clearHistory() {
    setConfirmClear(false);
    setBusy(true);
    setError("");
    const controller = new AbortController();
    activeRequest.current = controller;
    try {
      await api(query, { method: "DELETE", signal: controller.signal }, accountId);
      setMessages([]);
    } catch (problem) {
      if (!controller.signal.aborted) setError(problem instanceof Error ? problem.message : "History could not be cleared.");
    } finally {
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  function readReply(content: string) {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
      return setError("Audio playback is unavailable in this browser.");
    }
    const target = language === "kn" ? /\p{Script=Kannada}/u : /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;
    const textForAudio = content.split(/\n+|(?<=[.!?。！？])\s+/u).filter((sentence) => target.test(sentence)).join(" ");
    if (!textForAudio) return setError("This reply has no native-script phrase to read.");
    const locale = language === "kn" ? "kn-IN" : "ja-JP";
    const voice = window.speechSynthesis.getVoices().find((item) => item.lang.toLowerCase().startsWith(language));
    if (!voice) return setError("No " + languageMeta[language].name + " playback voice is available.");
    setError("");
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textForAudio);
    utterance.lang = locale;
    utterance.voice = voice;
    speaking.current = true;
    utterance.onend = () => { speaking.current = false; };
    utterance.onerror = (event) => {
      speaking.current = false;
      if (!["canceled", "interrupted"].includes(event.error)) setError("Playback was interrupted.");
    };
    window.speechSynthesis.speak(utterance);
  }

  async function send() {
    const value = text.trim();
    if (!value || busy || !historyReady) return;
    const userMessage = { role: "user" as const, content: value };
    const pending = [...messages, userMessage];
    const controller = new AbortController();
    activeRequest.current = controller;
    setError("");
    setBusy(true);
    try {
      const { reply } = await api<{ reply: string }>("/tutor/chat", {
        method: "POST",
        signal: controller.signal,
        body: JSON.stringify({
          language, mode, messages: pending.slice(-20),
          context: [scenario ? "Roleplay scenario: " + scenario : "", learningContext].join("\n").slice(0, 3000),
        }),
      }, accountId);
      setMessages([...pending, { role: "assistant", content: reply }]);
      setText("");
    } catch (problem) {
      if (!controller.signal.aborted) setError(problem instanceof Error ? problem.message : "The tutor could not respond.");
    } finally {
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  function dictate() {
    const browser = window as Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
    const Recognizer = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    if (!Recognizer) return setError("Voice input is unavailable in this browser.");
    const session = new Recognizer();
    session.lang = language === "kn" ? "kn-IN" : "ja-JP";
    session.onresult = (event) => setText(event.results[0]?.[0]?.transcript.slice(0, 2000) ?? "");
    session.onerror = () => setError("Voice input failed. Check microphone access or type your message.");
    session.onend = () => { setListening(false); recognition.current = null; };
    try {
      setError("");
      session.start();
      recognition.current = session;
      setListening(true);
    } catch {
      setError("Voice input could not start.");
    }
  }

  return (
    <main className="chat-screen">
      <header className="chat-header">
        <button onClick={onBack} aria-label="Back to AI Tutor"><ArrowLeft /></button>
        <div className="chat-avatar">Li</div>
        <div><b>Lio</b><span>{languageMeta[language].name}</span></div>
        <button type="button" className="text-button" disabled={!messages.length || busy} onClick={() => setConfirmClear(true)}>Clear history</button>
      </header>
      <div className="scenario-label"><span>{scenario ?? modes.find(({ id }) => id === mode)?.label}</span></div>
      <div className="messages" ref={messageArea} role="log" aria-label="Tutor conversation">
        {messages.map((message, index) => (
          <div key={index} className={message.role === "assistant" ? "message ai" : "message user"}>
            <span className="sender">{message.role === "assistant" ? "Lio" : "You"}</span>
            <p style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{message.content}</p>
            {message.role === "assistant" && <button type="button" onClick={() => readReply(message.content)}><Volume2 /> Listen to phrases</button>}
          </div>
        ))}
        {!messages.length && historyReady && !busy && <p>Send a message to begin.</p>}
        {busy && <p role="status">{historyReady ? "Lio is preparing a reply." : "Loading your conversation."}</p>}
        {error && <p role="alert">{error}</p>}
        {!busy && !historyReady && <button className="secondary-button" onClick={loadHistory}>Retry loading</button>}
      </div>
      {confirmClear && (
        <div className="modal-backdrop">
          <div className="bottom-sheet form-stack" role="dialog" aria-modal="true" aria-labelledby="clear-tutor-title">
            <h2 id="clear-tutor-title">Clear this conversation?</h2>
            <p>Saved messages for this mode and language will be permanently removed from your account.</p>
            <button type="button" className="primary-button" onClick={() => void clearHistory()}>Clear conversation</button>
            <button type="button" className="secondary-button" onClick={() => setConfirmClear(false)}>Keep conversation</button>
          </div>
        </div>
      )}
      <form className="chat-input" onSubmit={(event) => { event.preventDefault(); void send(); }}>
        <button type="button" aria-label="Dictate a message" onClick={dictate} disabled={listening || busy}><Mic /></button>
        <input value={text} onChange={(event) => setText(event.target.value)} maxLength={2000} aria-label="Message to Lio" placeholder={listening ? "Listening" : "Type your reply"} />
        <button className="send-button" aria-label="Send message" disabled={busy || !historyReady || !text.trim()}><Send /></button>
      </form>
      <p className="chat-disclaimer">Messages go to the configured AI provider. Dictation may use your browser’s speech service.</p>
    </main>
  );
}

