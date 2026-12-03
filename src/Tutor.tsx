import { SpeakText } from "./learning";
import { recognizeOnce } from "./recognition";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, BookOpen, Languages, MessageCircle, Mic, Send, Star } from "lucide-react";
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
  const recognition = useRef<AbortController | null>(null);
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
      recognition.current?.abort();
      recognition.current = null;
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

  function audioPhrase(content: string) {
    const nativeLines = language === "kn"
      ? content.match(/[\p{Script=Kannada}\s,.!?]+/gu)
      : content.match(/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}、。！？ー々・\s]+/gu);
    return nativeLines?.join(" ").trim().slice(0, 600) ?? "";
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

  async function dictate() {
    if (recognition.current) { recognition.current.abort(); return; }
    const controller = new AbortController();
    recognition.current = controller;
    setError("");
    setListening(true);
    try {
      const result = await recognizeOnce(language === "kn" ? "kn-IN" : "ja-JP", controller.signal);
      if (result) setText(result.slice(0, 2000));
      else setError("No speech was recognised.");
    } catch (error) {
      if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Voice input failed.");
    } finally {
      if (recognition.current === controller) {
        recognition.current = null;
        setListening(false);
      }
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
            {message.role === "assistant" && audioPhrase(message.content) && <>
              <SpeakText text={audioPhrase(message.content)} locale={language === "kn" ? "kn-IN" : "ja-JP"} label="Listen to phrases" />
              <SpeakText text={audioPhrase(message.content)} locale={language === "kn" ? "kn-IN" : "ja-JP"} label="Listen slowly" slow />
            </>}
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
        <button type="button" aria-label={listening ? "Stop dictation" : "Dictate a message"} onClick={dictate} disabled={busy}><Mic /></button>
        <input value={text} onChange={(event) => setText(event.target.value)} maxLength={2000} aria-label="Message to Lio" placeholder={listening ? "Listening" : "Type your reply"} />
        <button className="send-button" aria-label="Send message" disabled={busy || !historyReady || !text.trim()}><Send /></button>
      </form>
      <p className="chat-disclaimer">Messages go to the configured AI provider. Dictation may use your browser’s speech service.</p>
    </main>
  );
}

