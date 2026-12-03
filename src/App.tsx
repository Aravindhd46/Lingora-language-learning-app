import { activeDayStreak } from "./streak";
import { DialoguePractice, LessonRevision, ListeningActivity, SentenceActivity, lessonActivities, lessonLength } from "./lessonActivities";
import { coursePath, coursePaths, type CoursePath } from "./coursePaths";
import { GoogleSignIn } from "./GoogleSignIn";
import { AccountRecovery, readAccountAction } from "./AccountRecovery";
import { api, forgetLastAccount, isUnreachable, readLocal, useAccountProgress, type Account, type Progress } from "./account";
import { TutorChat, TutorDashboard, type TutorMode } from "./Tutor";
import { Recorder } from "./Recorder";
import { SpeakingPractice } from "./SpeakingPractice";
import { VoiceAccount, SpeakText, SpeechButton, WordText, displayModes, resolveDisplayMode, type DisplayMode } from "./learning";
import { useEffect, useState } from "react";
import { PracticePlayer } from "./PracticePlayer";
import { buildPracticeDeck, defaultPractice, practiceModes, type PracticeAttempt, type PracticeConfig, type PracticeItem, type PracticeMode } from "./practice";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  ChevronRight,
  CircleUserRound,
  Clock3,
  Flame,
  Headphones,
  Home,
  Languages,
  LockKeyhole,
  MessageCircle,
  Mic,
  Moon,
  MoreHorizontal,
  Play,
  RotateCcw,
  Search,
  Settings,
  Sparkles,
  Target,
  Trophy,
  UserRound,
  X,
  Zap,
} from "lucide-react";
import {
  allLessons,
  curriculum,
  languageMeta,
  type LanguageCode,
  type Lesson,
  type Vocab,
  type Unit,
} from "./content";

type Tab = "home" | "learn" | "practice" | "tutor" | "profile";
type Screen =
  | "splash"
  | "onboarding"
  | "auth"
  | "setup"
  | "app"
  | "lesson"
  | "lessonResult"
  | "practice"
  | "practiceResult"
  | "chat"
  | "saved";
type UserState = {
  onboarded: boolean;
  name: string;
  email: string;
  language: LanguageCode;
  teaching: "English" | "Tamil";
  narrate?: boolean;
  level: string;
  goal: number;
  completed: Record<LanguageCode, string[]>;
  lessonStep: Record<string, number>;
  lessonScores?: Record<string, number>;
  saved: string[];
  mistakes: string[];
  minutes: number;
  lessonActivity?: { language: LanguageCode; at: number; minutes: number }[];
  theme: "light" | "dark";
  romanisation: boolean;
  displayMode?: DisplayMode;
  practiceAttempts?: Record<string, PracticeAttempt[]>;
};

const initialState: UserState = {
  onboarded: false,
  name: "Guest learner",
  email: "",
  language: "kn",
  teaching: "English",
  level: "Complete beginner",
  goal: 10,
  completed: { kn: [], ja: [] },
  lessonStep: {},
  saved: [],
  mistakes: [],
  minutes: 0,
  theme: "light",
  romanisation: true,
};

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "learn", label: "Learn", icon: BookOpen },
  { id: "practice", label: "Practice", icon: Brain },
  { id: "tutor", label: "AI Tutor", icon: MessageCircle },
  { id: "profile", label: "Profile", icon: UserRound },
] as const;

function App() {
  const [state, setState] = useState<UserState>(initialState);
  const [guest, setGuest] = useState(false);
  const [accountAction, setAccountAction] = useState(readAccountAction);
  const progress = useAccountProgress(state);
  const [tutorMode, setTutorMode] = useState<TutorMode>("conversation");
  const [tutorScenario, setTutorScenario] = useState<string | undefined>();
  const [screen, setScreen] = useState<Screen>("splash");
  const [tab, setTab] = useState<Tab>("home");
  const [onboardPage, setOnboardPage] = useState(0);
  const [setupPage, setSetupPage] = useState(0);
  const [modal, setModal] = useState<"language" | "exit" | "custom" | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [lessonStartedAt, setLessonStartedAt] = useState(0);
  const [lessonStep, setLessonStep] = useState(0);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [lessonCorrect, setLessonCorrect] = useState(0);
  const [practiceConfig, setPracticeConfig] = useState(defaultPractice);
  const [practiceDeck, setPracticeDeck] = useState<PracticeItem[]>([]);
  const [practiceResult, setPracticeResult] = useState({ attempted: 0, correct: 0 });
  const [toast, setToast] = useState("");

  function adoptAccount(user: Account, remote: Progress<UserState>) {
    const accountState = progress.accept(user, remote);
    setGuest(false);
    setState({ ...initialState, ...accountState, name: user.name, email: user.email });
    setSetupPage(0);
    setTab("home");
    setScreen(accountState?.onboarded ? "app" : "setup");
  }

  useEffect(() => {
    if (accountAction) window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }, [accountAction]);

  useEffect(() => {
    if (!guest || progress.account) return;
    try { localStorage.setItem("lingora-guest", JSON.stringify(state)); } catch { /* Storage can be disabled. */ }
  }, [state, guest, progress.account]);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 6000);
    let active = true;
    async function restore() {
      let serverUser: Account | null = null;
      try {
        const { user } = await api<{ user: Account | null }>("/auth/session", { signal: controller.signal });
        serverUser = user;
        if (user) {
          const remote = await api<Progress<UserState>>("/progress", { signal: controller.signal }, user.id);
          if (active) adoptAccount(user, remote);
          return;
        }
        if (active) forgetLastAccount();
      } catch (error) {
        if (active && isUnreachable(error)) {
          const cached = progress.acceptOffline(serverUser?.id);
          if (cached) {
            setState({ ...initialState, ...cached.state, name: cached.user.name, email: cached.user.email });
            setScreen(cached.state.onboarded ? "app" : "setup");
            return;
          }
        } else if (active) forgetLastAccount();
      } finally {
        window.clearTimeout(timeout);
      }
      if (!active) return;
      if (new URLSearchParams(location.hash.slice(1)).has("googleSignInError")) {
        setScreen("auth");
        return;
      }
      const saved = readLocal<UserState>("lingora-guest") ?? readLocal<UserState>("lingora-state");
      if (saved?.onboarded) {
        setState({ ...initialState, ...saved, name: initialState.name, email: "" });
        setGuest(true);
        setScreen("app");
      } else setScreen("onboarding");
    }
    void restore();
    return () => { active = false; controller.abort(); window.clearTimeout(timeout); };
  }, []);
  async function retryAccountSync() {
    if (await progress.retry()) return;
    setState(initialState);
    setGuest(false);
    setScreen("auth");
  }

  useEffect(() => {
    if (progress.sync !== "offline" || !progress.account) return;
    const reconnect = () => { void retryAccountSync(); };
    window.addEventListener("online", reconnect);
    return () => window.removeEventListener("online", reconnect);
  }, [progress.account, progress.sync]);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const language = languageMeta[state.language];
  const lessons = allLessons(state.language);
  const completed = state.completed[state.language];

  const currentLesson = lessons.find((l) => !completed.includes(l.id)) || lessons[0];
  const allVocab = lessons
    .flatMap((l) => l.vocab)
    .filter((v, i, arr) => arr.findIndex((x) => x.id === v.id) === i);
  const practiceHistory = { completed, saved: state.saved, mistakes: state.mistakes, attempts: state.practiceAttempts ?? {} };
  const practiceUnits = curriculum[state.language];
  const revisionCount = buildPracticeDeck(practiceUnits, defaultPractice, practiceHistory).length;
  const mistakeCount = buildPracticeDeck(practiceUnits, { ...defaultPractice, mode: "Mistakes" }, practiceHistory).length;
  const savedWords = allVocab.filter((v) => state.saved.includes(v.id));

  const patch = (next: Partial<UserState>) => setState((s) => ({ ...s, ...next }));
  const notify = (message: string) => setToast(message);
  const switchLanguage = (code: LanguageCode) => {
    patch({ language: code });
    setModal(null);
    notify(`Switched to ${languageMeta[code].name}`);
  };
  const beginLesson = (lesson = currentLesson) => {
    setActiveLesson(lesson);
    setLessonStartedAt(Date.now());
    setLessonStep(state.lessonStep[lesson.id] || 0);
    setLessonCorrect(state.lessonScores?.[lesson.id] ?? 0);
    setAnswer("");
    setChecked(false);
    setScreen("lesson");
  };
  const finishLesson = () => {
    if (!activeLesson) return;
    const at = Date.now();
    const sessionMinutes = Math.max(0, (at - lessonStartedAt) / 60000);
    const nextCompleted = Array.from(new Set([...completed, activeLesson.id]));
    setState((s) => ({
      ...s,
      completed: { ...s.completed, [s.language]: nextCompleted },
      minutes: s.minutes + sessionMinutes,
      lessonActivity: [...(s.lessonActivity ?? []), { language: s.language, at, minutes: sessionMinutes }],
      lessonStep: { ...s.lessonStep, [activeLesson.id]: 0 },
      lessonScores: { ...s.lessonScores, [activeLesson.id]: 0 },
    }));
    setScreen("lessonResult");
  };

  const content = (() => {
    if (accountAction) return <AccountRecovery action={accountAction} onBack={(success) => {
      if (success && accountAction.kind === "reset") {
        progress.clearAccount();
        setState(initialState);
        setGuest(false);
        setScreen("auth");
      } else if (success && progress.account) {
        // Refresh verified status using the authoritative session.
        window.location.reload();
      } else if (!progress.account) setScreen("auth");
      setAccountAction(null);
    }} />;
    if (screen === "splash") return <Splash />;
    if (screen === "onboarding")
      return (
        <Onboarding page={onboardPage} setPage={setOnboardPage} onDone={() => setScreen("auth")} />
      );
    if (screen === "auth")
      return (
        <Auth
          onBack={() => setScreen(guest ? "app" : "onboarding")}
          onGuest={() => {
            if (guest) { setScreen("app"); return; }
            const previous = readLocal<UserState>("lingora-guest");
            setGuest(true);
            setState({ ...initialState, ...previous });
            setSetupPage(0);
            setScreen(previous?.onboarded ? "app" : "setup");
          }}
          onAccount={async (user) => {
            forgetLastAccount();
            const remote = await api<Progress<UserState>>("/progress", {}, user.id);
            adoptAccount(user, remote);
          }}
        />
      );
    if (screen === "setup")
      return (
        <Setup
          page={setupPage}
          state={state}
          patch={patch}
          next={() =>
            setupPage < 4
              ? setSetupPage(setupPage + 1)
              : (patch({ onboarded: true }), setScreen("app"))
          }
          back={() => setSetupPage(Math.max(0, setupPage - 1))}
        />
      );
    if (screen === "lesson" && activeLesson)
      return (
        <LessonPlayer key={activeLesson.id}
          accountId={progress.account?.id}
          lesson={activeLesson}
          step={lessonStep}
          answer={answer}
          checked={checked}
          teaching={state.teaching}
          narrate={state.narrate}
          displayMode={resolveDisplayMode(state.displayMode, state.romanisation)}
          saved={state.saved}
          onAnswer={setAnswer}
          onCheck={() => {
            setChecked(true);
            const exercise = activeLesson.exercises[lessonStep - activeLesson.vocab.length - 1];
            if (exercise && answer === exercise.answer) setLessonCorrect((n) => n + 1);
            else if (exercise)
              patch({ mistakes: Array.from(new Set([...state.mistakes, exercise.id])) });
          }}
          onNext={() => {
            const total = lessonLength(activeLesson);
            if (lessonStep >= total - 1) finishLesson();
            else {
              const next = lessonStep + 1;
              setLessonStep(next);
              setAnswer("");
              setChecked(false);
              patch({
                lessonStep: { ...state.lessonStep, [activeLesson.id]: next },
                lessonScores: { ...state.lessonScores, [activeLesson.id]: lessonCorrect },
              });
            }
          }}
          onExit={() => setModal("exit")}
          onBookmark={(id) => {
            patch({
              saved: state.saved.includes(id)
                ? state.saved.filter((x) => x !== id)
                : [...state.saved, id],
            });
            notify(state.saved.includes(id) ? "Removed from saved words" : "Saved for practice");
          }}
        />
      );
    if (screen === "lessonResult" && activeLesson)
      return (
        <LessonResult
          lesson={activeLesson}
          correct={lessonCorrect}
          onHome={() => {
            setScreen("app");
            setTab("home");
          }}
          onNext={() => {
            const index = lessons.findIndex((l) => l.id === activeLesson.id);
            beginLesson(lessons[(index + 1) % lessons.length]);
          }}
          onReview={() => startPractice()}
        />
      );
    if (screen === "practice")
      return (
        <PracticePlayer
          accountId={progress.account?.id}
          deck={practiceDeck}
          config={practiceConfig}
          distractors={allVocab}
          displayMode={resolveDisplayMode(state.displayMode, state.romanisation)}
          attempts={state.practiceAttempts ?? {}}
          onRecord={(id, attempt) => setState((current) => ({
            ...current,
            practiceAttempts: {
              ...current.practiceAttempts,
              [id]: [...(current.practiceAttempts?.[id] ?? []), attempt],
            },
          }))}
          onFinish={(result) => {
            setPracticeResult(result);
            setScreen("practiceResult");
          }}
          onExit={() => {
            setScreen("app");
            setTab("practice");
          }}
        />
      );
    if (screen === "practiceResult")
      return (
        <PracticeResult
          correct={practiceResult.correct}
          attempted={practiceResult.attempted}
          mode={practiceConfig.mode}
          onAgain={() => startPractice(practiceConfig)}
          onDone={() => {
            setScreen("app");
            setTab("practice");
          }}
        />
      );
    if (screen === "chat" && progress.account)
      return (
        <TutorChat
          language={state.language}
          accountId={progress.account.id}
          mode={tutorMode}
          scenario={tutorScenario}
          learningContext={`Learner level: ${state.level}. Teaching language: ${state.teaching}. Completed lessons: ${lessons.filter((lesson) => completed.includes(lesson.id)).map((lesson) => lesson.title).join(", ")}`}
          onBack={() => {
            setScreen("app");
            setTab("tutor");
          }}
        />
      );
    if (screen === "saved")
      return (
        <SavedWords
          words={savedWords}
          displayMode={resolveDisplayMode(state.displayMode, state.romanisation)}
          onBack={() => setScreen("app")}
          onRemove={(id) => patch({ saved: state.saved.filter((x) => x !== id) })}
        />
      );
    return (
      <AppShell tab={tab} setTab={setTab}>
        {tab === "home" && (
          <HomeDashboard
            state={state}
            lesson={currentLesson}
            completed={completed.length}
            onLesson={() => beginLesson()}
            onLanguage={() => setModal("language")}
            onPractice={(mode) => startPractice({ ...defaultPractice, mode })}
            onTab={setTab}
          />
        )}
        {tab === "learn" && (
          <LearnDashboard
            state={state}
            onLesson={beginLesson}
          />
        )}
        {tab === "practice" && (
          <PracticeDashboard
            state={state}
            due={revisionCount}
            mistakeCount={mistakeCount}
            saved={savedWords.length}
            onStart={(mode) => startPractice({ ...defaultPractice, mode: mode ?? "Daily revision" })}
            onCustom={() => setModal("custom")}
            onSaved={() => setScreen("saved")}
          />
        )}
        {tab === "tutor" && (
          <TutorDashboard
            language={state.language}
            signedIn={!!progress.account}
            onSignIn={() => setScreen("auth")}
            onChat={(mode, scenario) => {
              setTutorMode(mode);
              setTutorScenario(scenario);
              setScreen("chat");
            }}
          />
        )}
        {tab === "profile" && (
          <Profile
            state={state}
            patch={patch}
            account={progress.account}
            sync={progress.sync}
            signIn={() => setScreen("auth")}
            retrySync={() => void retryAccountSync()}
            reloadSync={async () => {
              const remote = await progress.reload();
              if (progress.account) setState({ ...initialState, ...remote, name: progress.account.name, email: progress.account.email });
            }}
            deleteAccount={async (password) => {
              await progress.deleteAccount(password);
              setState(initialState);
              setGuest(false);
              setScreen("auth");
            }}
            signOut={async () => {
              await progress.logout();
              setState(initialState);
              setGuest(false);
              setScreen("auth");
            }}
            reset={() => {
              localStorage.removeItem("lingora-guest");
              localStorage.removeItem("lingora-state");
              setGuest(false);
              setState(initialState);
              setScreen("onboarding");
            }}
          />
        )}
      </AppShell>
    );
  })();

  function startPractice(config = defaultPractice) {
    const deck = buildPracticeDeck(practiceUnits, config, practiceHistory);
    if (config.mode === "Unit practice" && !config.unitId) {
      notify("Choose a unit to start unit practice.");
      return;
    }
    if (!deck.length) {
      notify("There are no questions for this selection. Choose another scope or practice type.");
      return;
    }
    setPracticeDeck(deck);
    setPracticeConfig(config);
    setModal(null);
    setScreen("practice");
  }

  return (
    <VoiceAccount.Provider value={progress.account?.id}><div className="app-root">
      <div className="phone-shell">{content}</div>
      {modal === "language" && (
        <LanguageSheet
          current={state.language}
          state={state}
          onClose={() => setModal(null)}
          onSelect={switchLanguage}
        />
      )}
      {modal === "exit" && (
        <Dialog
          title="Leave this lesson?"
          description="Your progress is saved. Continue whenever you’re ready."
          onClose={() => setModal(null)}
          primary="Keep learning"
          secondary="Save & exit"
          onPrimary={() => setModal(null)}
          onSecondary={() => {
            setModal(null);
            setScreen("app");
            setTab("learn");
          }}
        />
      )}
      {modal === "custom" && (
        <CustomPractice units={practiceUnits} onClose={() => setModal(null)} onStart={startPractice} />
      )}
      {toast && (
        <div className="toast">
          <Check size={18} />
          {toast}
        </div>
      )}
    </div></VoiceAccount.Provider>
  );
}

function Splash() {
  return (
    <div className="splash">
      <div className="brand-mark">
        <Languages />
      </div>
      <h1>Lingora</h1>
      <p>Learn without limits.</p>
      <span className="splash-line" />
    </div>
  );
}

const onboarding = [
  {
    eyebrow: "LEARN",
    title: "Start your language journey",
    text: "Build useful vocabulary and understand grammar through simple, interactive lessons.",
  },
  {
    eyebrow: "PRACTISE",
    title: "Grow at your own pace",
    text: "Revise your weak areas and practise as much as you like—without hearts or limits.",
  },
  {
    eyebrow: "SPEAK",
    title: "Your personal AI language tutor",
    text: "Try real-life conversations and receive supportive, personalised feedback.",
  },
];

function Onboarding({
  page,
  setPage,
  onDone,
}: {
  page: number;
  setPage: (n: number) => void;
  onDone: () => void;
}) {
  const item = onboarding[page];
  return (
    <main className="onboarding screen">
      <header className="top-row">
        <div className="mini-brand">
          <span>Li</span> Lingora
        </div>
        <button className="text-button" onClick={onDone}>
          Skip
        </button>
      </header>
      <div className="hero-visual">
        <div className="visual-orbit orbit-a" />
        <div className="visual-orbit orbit-b" />
        <img src="/assets/lingora-companion.png" alt="Friendly language learning companion" />
      </div>
      <div className="onboard-copy">
        <span className="eyebrow">{item.eyebrow}</span>
        <h1>{item.title}</h1>
        <p>{item.text}</p>
      </div>
      <div className="onboard-footer">
        <div className="dots">
          {onboarding.map((_, i) => (
            <span key={i} className={i === page ? "active" : ""} />
          ))}
        </div>
        <button
          className="primary-button"
          onClick={() => (page < 2 ? setPage(page + 1) : onDone())}
        >
          {page === 2 ? "Get started" : "Next"}
          <ArrowRight size={20} />
        </button>
      </div>
    </main>
  );
}

function Auth({ onBack, onGuest, onAccount }: {
  onBack: () => void;
  onGuest: () => void;
  onAccount: (user: Account) => Promise<void>;
}) {
  const [mode, setMode] = useState<"welcome" | "login" | "signup" | "reset">("welcome");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [authenticated, setAuthenticated] = useState<Account | null>(null);
  if (mode === "reset") return <AccountRecovery action={null} onBack={() => setMode("login")} />;
  if (mode === "welcome")
    return (
      <main className="screen auth-screen">
        <button className="back-button" onClick={onBack} aria-label="Back">
          <ArrowLeft />
        </button>
        <div className="auth-art">
          <img src="/assets/lingora-companion.png" alt="" />
        </div>
        <div>
          <span className="eyebrow">WELCOME TO LINGORA</span>
          <h1>Words open worlds.</h1>
          <p className="subtext">
            Learn Kannada or Japanese with practical lessons, unlimited practice, and a supportive
            tutor.
          </p>
        </div>
        <div className="stack">
          <button className="primary-button" onClick={() => setMode("signup")}>
            Create an account
          </button>
          <button className="secondary-button" onClick={() => setMode("login")}>
            I already have an account
          </button>
          <GoogleSignIn />
          <button
            className="text-button center"
            onClick={onGuest}
          >
            Continue as guest
          </button>
        </div>
      </main>
    );
  const submit = async () => {
    if (busy) return;
    setError("");
    setBusy(true);
    try {
      const user = authenticated ?? (await api<{ user: Account }>(mode === "signup" ? "/auth/register" : "/auth/login", {
        method: "POST",
        body: JSON.stringify(mode === "signup" ? { name: name.trim(), email: email.trim(), password } : { email: email.trim(), password }),
      })).user;
      setAuthenticated(user);
      setPassword("");
      await onAccount(user);
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Account access is unavailable.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <main className="screen auth-screen">
      <button className="back-button" disabled={busy || !!authenticated} onClick={() => { setMode("welcome"); setPassword(""); setError(""); }} aria-label="Back">
        <ArrowLeft />
      </button>
      <div>
        <span className="eyebrow">{mode === "login" ? "WELCOME BACK" : "JOIN LINGORA"}</span>
        <h1>{mode === "login" ? "Continue learning" : "Create your account"}</h1>
        <p className="subtext">
          {mode === "login"
            ? "Your learning path is waiting."
            : "No subscriptions. No learning limits."}
        </p>
      </div>
      <form className="form-stack" onSubmit={(event) => { event.preventDefault(); void submit(); }}>
        {!authenticated && <fieldset disabled={busy} className="form-stack">
        {mode === "signup" && (
          <label>
            Full name
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" required maxLength={80} />
          </label>
        )}
        <label>
          Email address
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={mode === "signup" ? "At least 12 characters" : "Your password"}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            required
            minLength={mode === "signup" ? 12 : undefined}
            maxLength={128}
          />
        </label>
        </fieldset>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="primary-button" disabled={busy}>
          {busy ? "Please wait" : authenticated ? "Retry loading account" : mode === "login" ? "Log in" : "Sign up"}
          <ArrowRight size={20} />
        </button>
      </form>
      {!authenticated && <GoogleSignIn />}
      {mode === "login" && !authenticated && <button type="button" className="text-button center" disabled={busy}
        onClick={() => { setPassword(""); setError(""); setMode("reset"); }}>Forgot password?</button>}
    </main>
  );
}

function Setup({
  page,
  state,
  patch,
  next,
  back,
}: {
  page: number;
  state: UserState;
  patch: (p: Partial<UserState>) => void;
  next: () => void;
  back: () => void;
}) {
  const data = [
    {
      eyebrow: "YOUR LANGUAGE",
      title: "What would you like to learn?",
      desc: "You can add another language at any time.",
    },
    {
      eyebrow: "EXPLANATIONS",
      title: "Which language are you comfortable with?",
      desc: "We’ll use this for translations and guidance.",
    },
    {
      eyebrow: "YOUR LEVEL",
      title: "How much do you already know?",
      desc: "This helps us choose a comfortable starting point.",
    },
    {
      eyebrow: "DAILY RHYTHM",
      title: "How much time would you like?",
      desc: "A goal motivates you—it never limits learning.",
    },
    {
      eyebrow: "READY",
      title: "You’re ready to start!",
      desc: `Your ${languageMeta[state.language].name} learning path is prepared.`,
    },
  ][page];
  return (
    <main className="screen setup-screen">
      <header className="setup-header">
        <button className="back-button" onClick={back} disabled={page === 0}>
          <ArrowLeft />
        </button>
        <span>{page + 1} of 5</span>
      </header>
      <div className="thin-progress">
        <span style={{ width: `${(page + 1) * 20}%` }} />
      </div>
      {page === 4 && (
        <div className="success-orb">
          <Trophy />
        </div>
      )}
      <div className="setup-title">
        <span className="eyebrow">{data.eyebrow}</span>
        <h1>{data.title}</h1>
        <p>{data.desc}</p>
      </div>
      <div className="option-list">
        {page === 0 &&
          (Object.keys(languageMeta) as LanguageCode[]).map((code) => (
            <ChoiceCard
              key={code}
              selected={state.language === code}
              onClick={() => patch({ language: code })}
            >
              <span className={`language-glyph ${code}`}>{languageMeta[code].native}</span>
              <span>
                <b>{languageMeta[code].name}</b>
                <small>
                  {code === "kn"
                    ? "Learn everyday communication."
                    : "Explore language and culture."}
                </small>
              </span>
            </ChoiceCard>
          ))}
        {page === 1 &&
          ["English", "Tamil"].map((x) => (
            <ChoiceCard
              key={x}
              selected={state.teaching === x}
              onClick={() => patch({ teaching: x as "English" | "Tamil" })}
            >
              <Languages />
              <span>
                <b>{x === "Tamil" ? "Tamil · தமிழ்" : "English"}</b>
                <small>Translations and explanations</small>
              </span>
            </ChoiceCard>
          ))}
        {page === 2 &&
          [
            "Complete beginner",
            "Know a few words",
            "Understand basic conversations",
            "Intermediate learner",
          ].map((x, i) => (
            <ChoiceCard key={x} selected={state.level === x} onClick={() => patch({ level: x })}>
              <span className="choice-index">{i + 1}</span>
              <span>
                <b>{x}</b>
                <small>
                  {
                    [
                      "Starting fresh",
                      "A little familiarity",
                      "Ready for everyday phrases",
                      "Build fluency and range",
                    ][i]
                  }
                </small>
              </span>
            </ChoiceCard>
          ))}
        {page === 3 &&
          [
            [5, "Casual"],
            [10, "Regular"],
            [15, "Focused"],
            [20, "Intensive"],
            [0, "Flexible"],
          ].map(([n, label]) => (
            <ChoiceCard
              key={n}
              selected={state.goal === n}
              onClick={() => patch({ goal: n as number })}
            >
              <Clock3 />
              <span>
                <b>{n ? `${n} minutes` : "No fixed goal"}</b>
                <small>{label}</small>
              </span>
            </ChoiceCard>
          ))}
        {page === 4 && (
          <div className="ready-card">
            <div>
              <Check />
              <span>Learning language</span>
              <b>{languageMeta[state.language].name}</b>
            </div>
            <div>
              <Check />
              <span>Teaching language</span>
              <b>{state.teaching}</b>
            </div>
            <div>
              <Check />
              <span>Daily rhythm</span>
              <b>{state.goal ? `${state.goal} min` : "Flexible"}</b>
            </div>
          </div>
        )}
      </div>
      <button className="primary-button setup-cta" onClick={next}>
        {page === 4 ? "Start learning" : "Continue"}
        <ArrowRight size={20} />
      </button>
    </main>
  );
}

function ChoiceCard({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button className={`choice-card ${selected ? "selected" : ""}`} onClick={onClick}>
      {children}
      <span className="radio">{selected && <Check size={14} />}</span>
    </button>
  );
}

function AppShell({
  tab,
  setTab,
  children,
}: {
  tab: Tab;
  setTab: (t: Tab) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="app-shell">
      <div className="tab-content">{children}</div>
      <nav className="bottom-nav">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button key={id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}>
            <Icon size={22} strokeWidth={tab === id ? 2.5 : 2} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

function LanguagePill({ code, onClick }: { code: LanguageCode; onClick: () => void }) {
  return (
    <button className="language-pill" aria-label={"Change Language: " + languageMeta[code].name} onClick={onClick}>
      <span>{languageMeta[code].code}</span>
      {languageMeta[code].name}
      <ChevronDown size={15} />
    </button>
  );
}

function HomeDashboard({
  state,
  lesson,
  completed,
  onLesson,
  onLanguage,
  onPractice,
  onTab,
}: {
  state: UserState;
  lesson: Lesson;
  completed: number;
  onLesson: () => void;
  onLanguage: () => void;
  onPractice: (mode: PracticeMode) => void;
  onTab: (t: Tab) => void;
}) {
  const unit = curriculum[state.language].find((candidate) => candidate.lessons.includes(lesson));
  const completedIds = new Set(state.completed[state.language]);
  const words = new Set(allLessons(state.language).filter((item) => completedIds.has(item.id))
    .flatMap((item) => item.vocab.map((word) => word.id)));
  const attempts = Object.entries(state.practiceAttempts ?? {}).filter(([id]) => id.startsWith(state.language + "-"))
    .flatMap(([, items]) => items);
  const streak = activeDayStreak([
    ...(state.lessonActivity ?? []).filter((entry) => entry.language === state.language).map((entry) => entry.at),
    ...attempts.map((entry) => entry.at),
  ]);
  const today = new Date().toDateString();
  const todayMinutes = Math.floor((state.lessonActivity ?? []).filter((entry) =>
    entry.language === state.language && new Date(entry.at).toDateString() === today,
  ).reduce((sum, entry) => sum + entry.minutes, 0));
  const accuracy = attempts.length ? Math.round(attempts.filter((item) => item.correct).length / attempts.length * 100) + "%" : "-";
  const progress = Math.min(100, (state.lessonStep[lesson.id] ?? 0) / lessonLength(lesson) * 100);
  const firstName = state.name.split(" ")[0];
  return (
    <main className="dashboard screen">
      <header className="home-header">
        <div>
          <p>Good morning, {firstName}</p>
          <h1>Ready to make progress?</h1>
        </div>
      </header>
      <LanguagePill code={state.language} onClick={onLanguage} />
      <section className="continue-card">
        <div className="continue-copy">
          <span className="card-kicker">CONTINUE LEARNING</span>
          <h2>{lesson.title}</h2>
          <p>
            Unit {unit?.number ?? 1}{" - "}
            {state.lessonStep[lesson.id] ? `Step ${state.lessonStep[lesson.id] + 1}` : lesson.duration + " min"}
          </p>
          <div className="progress-track light">
            <span style={{ width: `${progress}%` }} />
          </div>
          <button onClick={onLesson}>
            Continue lesson <ArrowRight size={18} />
          </button>
        </div>
        <div className="lesson-art">
          <span>{languageMeta[state.language].greeting}</span>
          <Sparkles />
        </div>
      </section>
      <SectionHeader title="Course progress" action="View course" onAction={() => onTab("learn")} />
      <div className="stats-grid">
        <Stat icon={BookOpen} value={completed} label="Lessons" tone="peach" />
        <Stat icon={Languages} value={words.size} label="Words" tone="blue" />
        <Stat icon={Flame} value={state.saved.filter((id) => id.startsWith(state.language + "-")).length} label="Saved" tone="yellow" />
        <Stat icon={Target} value={accuracy} label="Accuracy" tone="green" />
      </div>
      <section className="goal-card">
        <div
          className="goal-ring"
          style={
            {
              "--p": `${Math.min(100, state.goal ? (todayMinutes / state.goal) * 100 : 30)}%`,
            } as React.CSSProperties
          }
        >
          <span>{todayMinutes}</span>
          <small>min</small>
        </div>
        <div>
          <span className="card-kicker">DAILY RHYTHM</span>
          <h3>
            {todayMinutes >= state.goal && state.goal
              ? "Goal reached. Keep going!"
              : `${Math.max(0, state.goal - todayMinutes)} minutes to your goal`}
          </h3>
          <p>{streak > 0 ? streak + "-day learning streak" : "Complete a lesson or practice to start a streak."}</p>
        </div>
      </section>
      <SectionHeader title="Quick practice" action="See all" onAction={() => onTab("practice")} />
      <div className="quick-row">
        {([
          { icon: Brain, label: "Vocabulary" },
          { icon: Headphones, label: "Listening" },
          { icon: Mic, label: "Speaking" },
        ] as const).map(({ icon: Icon, label }) => (
          <button key={label} onClick={() => onPractice(label)}>
            <span>
              <Icon />
            </span>
            {label}
          </button>
        ))}
      </div>
      <section className="tutor-banner">
        <div>
          <span className="card-kicker">AI TUTOR</span>
          <h2>Ready for a conversation?</h2>
          <p>Practise a relaxed, real-life exchange.</p>
          <button onClick={() => onTab("tutor")}>
            Meet your tutor <ArrowRight size={18} />
          </button>
        </div>
        <img src="/assets/lingora-companion.png" alt="" />
      </section>
    </main>
  );
}

function SectionHeader({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="section-header">
      <h2>{title}</h2>
      {action && (
        <button onClick={onAction}>
          {action}
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}
function Stat({
  icon: Icon,
  value,
  label,
  tone,
}: {
  icon: React.ElementType;
  value: string | number;
  label: string;
  tone: string;
}) {
  return (
    <div className="stat-card">
      <span className={`stat-icon ${tone}`}>
        <Icon />
      </span>
      <div>
        <b>{value}</b>
        <small>{label}</small>
      </div>
    </div>
  );
}

function LearnDashboard({
  state,
  onLesson,
}: {
  state: UserState;
  onLesson: (l: Lesson) => void;
}) {
  const units = curriculum[state.language];
  const [open, setOpen] = useState<string | null>(units[0]?.id ?? null);
  const [path, setPath] = useState<CoursePath | "All units">("All units");
  const visibleUnits = path === "All units" ? units : units.filter((unit) => coursePath(unit) === path);
  const knownLessons = units.flatMap((unit) => unit.lessons);
  const completedLessons = knownLessons.filter((lesson) => state.completed[state.language].includes(lesson.id)).length;
  return (
    <main className="screen dashboard">
      <header className="page-header">
        <div>
          <span className="eyebrow">YOUR COURSE</span>
          <h1>Learn {languageMeta[state.language].name}</h1>
        </div>
      </header>
      <div className="course-overview">
        <div>
          <span>{state.level}</span>
          <b>{completedLessons} of {knownLessons.length} lessons complete</b>
        </div>
        <div className="progress-track">
          <span
            style={{ width: `${knownLessons.length ? (completedLessons / knownLessons.length) * 100 : 0}%` }}
          />
        </div>
        <p>{units.length} units available</p>
      </div>
      <label className="display-preference">
        <span>Learning path</span>
        <select value={path} onChange={(event) => {
          setPath(event.target.value as CoursePath | "All units");
          setOpen(null);
        }}>
          <option>All units</option>
          {coursePaths.map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>
      <div className="unit-list">
        {visibleUnits.map((unit) => (
          <section className={`unit-card ${unit.roadmap ? "roadmap" : ""}`} key={unit.id}>
            <button
              className="unit-heading"
              aria-expanded={open === unit.id}
              onClick={() => setOpen(open === unit.id ? null : unit.id)}
            >
              <span className="unit-number">{String(unit.number).padStart(2, "0")}</span>
              <div>
                <small>{unit.roadmap ? "ROADMAP" : `${unit.lessons.length} LESSONS`}</small>
                <h3>{unit.title}</h3>
                <p>{unit.description}</p>
              </div>
              {unit.roadmap ? (
                <LockKeyhole size={18} />
              ) : (
                <ChevronDown className={open === unit.id ? "rotated" : ""} />
              )}
            </button>
            {open === unit.id && !unit.roadmap && (
              <div className="lesson-list">
                {unit.lessons.map((lesson, j) => {
                  const done = state.completed[state.language].includes(lesson.id);
                  return (
                    <button key={lesson.id} onClick={() => onLesson(lesson)}>
                      <span className={`lesson-status ${done ? "done" : ""}`}>
                        {done ? <Check /> : j + 1}
                      </span>
                      <span>
                        <b>{lesson.title}</b>
                        <small>
                          {lesson.duration} min · {lesson.vocab.length} words
                        </small>
                      </span>
                      <Play size={17} />
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}

function PracticeDashboard({
  state,
  due,
  mistakeCount,
  saved,
  onStart,
  onCustom,
  onSaved,
}: {
  state: UserState;
  due: number;
  mistakeCount: number;
  saved: number;
  onStart: (mode?: PracticeMode) => void;
  onCustom: () => void;
  onSaved: () => void;
}) {
  const skills = [
    { icon: Languages, title: "Vocabulary", text: `${due} words due`, onClick: () => onStart() },
    { icon: Bookmark, title: "Saved words", text: `${saved} bookmarked`, onClick: onSaved },
    {
      icon: RotateCcw,
      title: "Review mistakes",
      text: `${mistakeCount} to revisit`,
      onClick: () => onStart("Mistakes"),
    },
    { icon: Headphones, title: "Listening", text: "Recognise spoken phrases", onClick: () => onStart("Listening") },
    { icon: BookOpen, title: "Flashcards", text: "Recall before revealing", onClick: () => onStart("Flashcards") },
    { icon: Brain, title: "Mixed practice", text: "Rotate exercise types", onClick: () => onStart("Mixed practice") },
    { icon: BookOpen, title: "Grammar", text: "Review taught rules", onClick: () => onStart("Grammar") },
    { icon: Mic, title: "Speaking", text: "Repeat and listen back", onClick: () => onStart("Speaking") },
    { icon: BookOpen, title: "Writing", text: "Write in the native script", onClick: () => onStart("Writing") },
    { icon: Languages, title: "Translation", text: "Translate expressions", onClick: () => onStart("Translation") },
    { icon: BookOpen, title: "Sentence builder", text: "Put words in order", onClick: () => onStart("Sentence builder") },
    { icon: Brain, title: "Match the pairs", text: "Match expressions and meanings", onClick: () => onStart("Match the pairs") },
    { icon: BookOpen, title: "Unit practice", text: "Choose a course unit", onClick: onCustom },
  ];
  return (
    <main className="screen dashboard">
      <header className="page-header">
        <div>
          <span className="eyebrow">UNLIMITED PRACTICE</span>
          <h1>Strengthen your skills</h1>
        </div>
        <span className="round-lang">{languageMeta[state.language].code}</span>
      </header>
      <section className="revision-banner">
        <div className="revision-icon">
          <Zap />
        </div>
        <div>
          <span className="card-kicker">TODAY’S REVISION</span>
          <h2>{due} items are ready</h2>
          <p>About 5 min · focused on weak areas</p>
        </div>
        <button onClick={() => onStart()}>
          Start <ArrowRight />
        </button>
      </section>
      <SectionHeader title="Practice by skill" />
      <div className="skill-grid">
        {skills.map(({ icon: Icon, title, text, onClick }) => (
          <button key={title} className="skill-card" onClick={onClick}>
            <span>
              <Icon />
            </span>
            <b>{title}</b>
            <small>{text}</small>
            <ChevronRight />
          </button>
        ))}
      </div>
      <button className="secondary-button custom-button" onClick={onCustom}>
        <Settings /> Build a custom session
      </button>
      <div className="algorithm-note">
        <Sparkles />
        <div>
          <b>Practice adapts with you</b>
          <p>
            Recent mistakes and difficult words appear more often. Strong answers gradually move to
            longer revision intervals.
          </p>
        </div>
      </div>
    </main>
  );
}

function Profile({
  state,
  patch,
  reset,
  account,
  sync,
  signIn,
  signOut,
  deleteAccount,
  reloadSync,
  retrySync,
}: {
  state: UserState;
  patch: (p: Partial<UserState>) => void;
  reset: () => void;
  account: Account | null;
  sync: string;
  signIn: () => void;
  signOut: () => Promise<void>;
  deleteAccount: (password: string) => Promise<void>;
  reloadSync: () => Promise<void>;
  retrySync: () => void;
}) {
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [accountError, setAccountError] = useState("");
  const [accountMessage, setAccountMessage] = useState("");
  const [reloadConfirm, setReloadConfirm] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  async function runAccountAction(action: () => Promise<void>) {
    setBusy(true);
    setAccountError("");
    setAccountMessage("");
    try { await action(); }
    catch (error) { setAccountError(error instanceof Error ? error.message : "Could not complete the account action."); }
    finally { setBusy(false); }
  }
  return (
    <main className="screen dashboard profile">
      <header className="profile-header">
        <div className="avatar">{state.name.slice(0, 1).toUpperCase()}</div>
        <div>
          <h1>{state.name}</h1>
          <p>{state.email}</p>
        </div>
        <button className="icon-button">
          <MoreHorizontal />
        </button>
      </header>
      <div className="profile-stats">
        <div>
          <b>{state.completed.kn.length + state.completed.ja.length}</b>
          <small>Lessons</small>
        </div>
        <div>
          <b>{Math.floor(state.minutes)}</b>
          <small>Minutes</small>
        </div>
        <div>
          <b>{state.saved.length}</b>
          <small>Saved</small>
        </div>
      </div>
      <SectionHeader title="My languages" />
      <div className="language-profile">
        <span className="language-glyph">{languageMeta[state.language].native}</span>
        <span>
          <b>{languageMeta[state.language].name}</b>
          <small>Active · {state.level}</small>
        </span>
      </div>
      <SectionHeader title="Learning preferences" />
      <div className="settings-card">
        <label className="display-preference">
          <span>Teaching language</span>
          <select value={state.teaching} onChange={(event) => patch({ teaching: event.target.value as UserState["teaching"] })}>
            <option>English</option>
            <option>Tamil</option>
          </select>
        </label>
        <SettingRow label="Automatic lesson narration" toggle active={Boolean(state.narrate)}
          onClick={() => patch({ narrate: !state.narrate })} />
        <SettingRow
          label="Daily learning goal"
          value={state.goal ? `${state.goal} min` : "Flexible"}
        />
        <label className="display-preference">
          <span>Language display</span>
          <select
            value={resolveDisplayMode(state.displayMode, state.romanisation)}
            onChange={(event) => patch({ displayMode: event.target.value as DisplayMode })}
          >
            {Object.entries(displayModes).map(([mode, label]) => (
              <option key={mode} value={mode}>{label}</option>
            ))}
          </select>
        </label>
        <SettingRow
          label="Theme"
          value={state.theme === "light" ? "Light" : "Dark"}
          icon={state.theme === "light" ? Moon : Home}
          onClick={() => patch({ theme: state.theme === "light" ? "dark" : "light" })}
        />
      </div>
      <SectionHeader title="Account" />
      <div className="settings-card">
        {account ? <>
          <p role="status" style={{ padding: "0 1rem" }}>{{
            saving: "Saving progress",
            saved: "Progress saved to your account",
            offline: "Progress saved on this device. Sync is unavailable.",
            conflict: "Progress changed on another device. Load account progress to resume syncing.",
            idle: "Signed in",
          }[sync]}</p>
          {sync === "offline" && <SettingRow label="Retry sync" onClick={retrySync} />}
          {sync === "conflict" && <SettingRow label="Resolve sync conflict" onClick={busy ? undefined : () => setReloadConfirm(true)} />}
          {!account.emailVerified && <SettingRow label="Request email verification" onClick={busy ? undefined : () => void runAccountAction(async () => {
            await api("/auth/send-verification", { method: "POST" }, account.id);
            setAccountMessage("Check your inbox for the verification link.");
          })} />}
          <SettingRow label="Export account data" onClick={busy ? undefined : () => void runAccountAction(async () => {
            const data = await api("/account/export", {}, account.id);
            const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
            const link = document.createElement("a");
            link.href = url;
            link.download = "lingora-account.json";
            document.body.append(link);
            link.click();
            link.remove();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          })} />
          <SettingRow label={busy ? "Working" : "Sign out"} onClick={busy ? undefined : () => void runAccountAction(signOut)} />
          <SettingRow label="Delete account" danger onClick={busy ? undefined : () => {
            setAccountError("");
            setShowDelete(true);
          }} />
          {accountMessage && <p role="status" style={{ padding: "0 1rem" }}>{accountMessage}</p>}
          {accountError && <p className="form-error" role="alert">{accountError}</p>}
        </> : <>
          <SettingRow label="Sign in or create an account" onClick={signIn} />
          <SettingRow label="Reset guest progress" danger onClick={() => setConfirm(true)} />
        </>}
      </div>
      <details className="settings-card privacy-details">
        <summary>How Lingora uses your data</summary>
        <ul>
          <li>Guest learning progress stays in this browser. Signed-in progress syncs to your Lingora account and can be cached on this device for offline use.</li>
          <li>Tutor requests send your conversation and selected learning context to the configured AI provider. Tutor history can be cleared in the tutor.</li>
          <li>Recordings stay on this page unless you choose to send one for assessment. The assessment provider receives your recording and the target phrase. Browser speech recognition may also use an online service.</li>
          <li>Online audio sends the selected lesson text to the configured speech provider. Use a device voice for local playback.</li>
          <li>Sign out on shared devices. Use the account controls above to export or delete your account data.</li>
        </ul>
      </details>
      {showDelete && (
        <div className="modal-backdrop">
          <form className="bottom-sheet form-stack" role="dialog" aria-modal="true" aria-labelledby="delete-account-title"
            onSubmit={(event) => { event.preventDefault(); if (!busy) void runAccountAction(() => deleteAccount(deletePassword)); }}>
            <h2 id="delete-account-title">Delete your account?</h2>
            <p>Your account progress and tutor conversations will be permanently deleted.</p>
            {account?.authMethod === "google" ? <p>Google accounts require a recent sign-in before deletion.</p> : <label>
              Confirm with your password
              <input required type="password" autoComplete="current-password" maxLength={128} disabled={busy}
                value={deletePassword} onChange={(event) => setDeletePassword(event.target.value)} />
            </label>}
            {accountError && <p role="alert" className="form-error">{accountError}</p>}
            <button className="primary-button" disabled={busy || (account?.authMethod !== "google" && !deletePassword)}>{busy ? "Working" : "Permanently delete my account"}</button>
            <button type="button" className="secondary-button" disabled={busy} onClick={() => {
              setShowDelete(false);
              setDeletePassword("");
              setAccountError("");
            }}>Keep account</button>
          </form>
        </div>
      )}
      {reloadConfirm && (
        <Dialog title="Load account progress?"
          description="This replaces the unsynced changes on this device with the latest account progress."
          primary="Keep local changes" secondary="Load account progress"
          onClose={() => setReloadConfirm(false)} onPrimary={() => setReloadConfirm(false)}
          onSecondary={() => { setReloadConfirm(false); void runAccountAction(reloadSync); }} />
      )}
      {confirm && (
        <Dialog
          title="Reset all progress?"
          description="Lessons, saved words, and practice history on this device will be permanently removed."
          primary="Keep progress"
          secondary="Reset progress"
          onClose={() => setConfirm(false)}
          onPrimary={() => setConfirm(false)}
          onSecondary={reset}
        />
      )}
    </main>
  );
}

function SettingRow({
  label,
  value,
  toggle,
  active,
  onClick,
  danger,
  icon: Icon,
}: {
  label: string;
  value?: string;
  toggle?: boolean;
  active?: boolean;
  onClick?: () => void;
  danger?: boolean;
  icon?: React.ElementType;
}) {
  return (
    <button className={`setting-row ${danger ? "danger" : ""}`} onClick={onClick}>
      <span>
        {Icon && <Icon size={19} />}
        {label}
      </span>
      {toggle ? (
        <i className={`toggle ${active ? "on" : ""}`}>
          <b />
        </i>
      ) : (
        <span>
          {value}
          <ChevronRight />
        </span>
      )}
    </button>
  );
}

function LessonPlayer({
  accountId,
  lesson,
  step,
  answer,
  checked,
  teaching,
  narrate,
  displayMode,
  saved,
  onAnswer,
  onCheck,
  onNext,
  onExit,
  onBookmark,
}: {
  accountId?: string;
  lesson: Lesson;
  step: number;
  answer: string;
  checked: boolean;
  teaching: string;
  narrate?: boolean;
  displayMode: DisplayMode;
  saved: string[];
  onAnswer: (a: string) => void;
  onCheck: () => void;
  onNext: () => void;
  onExit: () => void;
  onBookmark: (id: string) => void;
}) {
  const introduction = lesson.context ?? "Read and hear the expressions, then practise choosing what to say.";
  const targetLocale = lesson.id.startsWith("kn-") ? "kn-IN" : "ja-JP";
  const [showIntroduction, setShowIntroduction] = useState(step === 0);
  const total = lessonLength(lesson);
  const vocab = step < lesson.vocab.length ? lesson.vocab[step] : null;
  const isTip = step === lesson.vocab.length;
  const exercise =
    step > lesson.vocab.length ? lesson.exercises[step - lesson.vocab.length - 1] : null;
  const activities = lessonActivities(lesson);
  const practiceStep = step - lesson.vocab.length - lesson.exercises.length - 1;
  const listening = practiceStep === 0 && activities.listening.length > 0;
  const building = practiceStep === Number(activities.listening.length > 0) && activities.sentence;
  const revising = step === total - 1;
  const correct = exercise && answer === exercise.answer;
  const wordsByScript = new Map(lesson.vocab.map((item) => [item.word, item]));
  const expression = exercise && lesson.vocab.find((item) => item.word === exercise.answer || item.meaning === exercise.answer);
  return (
    <main className="focus-screen">
      <header className="focus-header">
        <button aria-label="Exit lesson" onClick={onExit}>
          <X />
        </button>
        <div className="progress-track">
          <span style={{ width: `${((showIntroduction ? 0 : step + 1) / total) * 100}%` }} />
        </div>
        <span>
          {showIntroduction ? 0 : step + 1}/{total}
        </span>
      </header>
      <div className="lesson-label">
        <span>{lesson.title}</span>
        {showIntroduction ? "Introduction" : vocab ? "New word" : isTip ? "Conversation" : revising ? "Revision" : "Practice"}
      </div>
      {showIntroduction && (
        <div className="tip-stage">
          <span className="eyebrow">TODAY’S CONVERSATION</span>
          <h1>{lesson.title}</h1>
          <p>{introduction}</p>
          {teaching === "Tamil" && <p lang="ta">முதலில் சொற்களையும் அவற்றின் பொருளையும் கேளுங்கள். பின்னர் எடுத்துக்காட்டைப் படித்து உரக்கச் சொல்லிப் பாருங்கள்.</p>}
          <SpeakText auto={narrate}
            text={teaching === "Tamil" ? "முதலில் சொற்களையும் அவற்றின் பொருளையும் கேளுங்கள். பின்னர் எடுத்துக்காட்டைப் படித்து உரக்கச் சொல்லிப் பாருங்கள்." : introduction}
            locale={teaching === "Tamil" ? "ta-IN" : "en-IN"} label="Listen to the introduction" />
        </div>
      )}
      {!showIntroduction && vocab && (
        <div className="vocab-stage">
          <div className="word-actions">
            <button
              aria-label={saved.includes(vocab.id) ? "Remove saved word" : "Save word"}
              aria-pressed={saved.includes(vocab.id)}
              onClick={() => onBookmark(vocab.id)}
              className={saved.includes(vocab.id) ? "saved" : ""}
            >
              <Bookmark />
            </button>
            <SpeechButton word={vocab} />
            <SpeechButton word={vocab} slow />
          </div>
          <div className="word-card">
            <WordText word={vocab} mode={displayMode} />
            <span className="word-divider" />
            <h2>{teaching === "Tamil" ? vocab.tamil : vocab.meaning}</h2>
            <SpeakText auto={narrate} text={teaching === "Tamil" ? vocab.tamil : vocab.meaning} locale={teaching === "Tamil" ? "ta-IN" : "en-IN"} label="Listen to the meaning" />
          </div>
          <div className="example-card">
            <span>EXAMPLE</span>
            {vocab.exampleRoman ? (
              <WordText word={{ ...vocab, word: vocab.example, roman: vocab.exampleRoman }} mode={displayMode} compact />
            ) : <b>{vocab.example}</b>}
            <SpeakText text={vocab.example} locale={targetLocale} label="Listen to the example" />
            <p>{vocab.exampleMeaning}</p>
          </div>
          <SpeakingPractice key={vocab.id} word={vocab} />
          <Recorder key={"record-" + vocab.id} word={vocab} accountId={accountId} />
        </div>
      )}
      {!showIntroduction && isTip && (
        <div className="tip-stage">
          <div className="tip-icon">
            <Sparkles />
          </div>
          <span className="eyebrow">GOOD TO KNOW</span>
          <h1>{lesson.context ? "Try it in context" : lesson.id.startsWith("ja") ? "Politeness matters" : "Warmth in every greeting"}</h1>
          <p>
            {lesson.context ?? (lesson.id.startsWith("ja")
              ? "Adding ございます (gozaimasu) makes a greeting more polite. Use it with people you have just met or in formal settings."
              : "ನಮಸ್ಕಾರ is respectful and works in most situations. A smile and a slight nod make the greeting feel naturally warm.")}
          </p>
          {lesson.dialogue && <ol className="lesson-dialogue">
            {lesson.dialogue.map((line, index) => (
              <li key={index}>
                <b>{line.speaker}</b>
                <WordText word={{ ...lesson.vocab[0], word: line.native, roman: line.roman }} mode={displayMode} compact />
                <p>{line.meaning}</p>
                <SpeakText text={line.native} locale={targetLocale} label="Listen to this line" />
              </li>
            ))}
          </ol>}
          {lesson.dialogue && <DialoguePractice dialogue={lesson.dialogue} mode={displayMode} locale={targetLocale} />}
          <div className="tip-note">
            <b>Try it</b>
            <span>Say an expression aloud once, slowly and clearly.</span>
          </div>
        </div>
      )}
      {listening && <ListeningActivity words={activities.listening} />}
      {building && <SentenceActivity word={building} mode={displayMode} />}
      {revising && <LessonRevision lesson={lesson} mode={displayMode} />}
      {!showIntroduction && exercise && (
        <div className="exercise-stage">
          <span className="eyebrow">CHOOSE ONE</span>
          <h1>{(displayMode === "roman" || displayMode === "equal") && expression ? exercise.prompt.replace(expression.word, expression.roman) : exercise.prompt}</h1>
          <div className="answer-list">
            {exercise.options.map((option, i) => (
              <button
                key={option}
                disabled={checked}
                className={`${answer === option ? "selected" : ""} ${checked && option === exercise.answer ? "correct" : ""} ${checked && answer === option && option !== exercise.answer ? "incorrect" : ""}`}
                onClick={() => onAnswer(option)}
              >
                <span>{String.fromCharCode(65 + i)}</span>
                {wordsByScript.has(option) ? (
                  <WordText word={wordsByScript.get(option)!} mode={displayMode} compact />
                ) : option}
                {checked && option === exercise.answer && <Check />}
              </button>
            ))}
          </div>
        </div>
      )}
      <div
        className={`lesson-footer ${checked ? (correct ? "feedback-correct" : "feedback-wrong") : ""}`}
      >
        {checked && exercise && (
          <div className="feedback">
            <span>{correct ? <Check /> : <X />}</span>
            <div>
              <b>{correct ? "That’s right!" : "Almost there"}</b>
              <p>{exercise.explanation}</p>
              <SpeakText text={exercise.explanation} locale="en-IN" label="Hear answer explanation" />
              {expression && <SpeechButton word={expression} />}
            </div>
          </div>
        )}
        <button
          className="primary-button"
          disabled={!!exercise && !answer}
          onClick={showIntroduction ? () => setShowIntroduction(false) : exercise && !checked ? onCheck : onNext}
        >
          {exercise && !checked ? "Check answer" : revising ? "Complete lesson" : "Continue"}
          <ArrowRight />
        </button>
      </div>
    </main>
  );
}

function LessonResult({
  lesson,
  correct,
  onHome,
  onNext,
  onReview,
}: {
  lesson: Lesson;
  correct: number;
  onHome: () => void;
  onNext: () => void;
  onReview: () => void;
}) {
  const accuracy = Math.round((correct / lesson.exercises.length) * 100);
  return (
    <main className="result-screen screen">
      <div className="result-burst">
        <Trophy />
      </div>
      <span className="eyebrow">LESSON COMPLETE</span>
      <h1>You made real progress.</h1>
      <p>{lesson.title} is now part of your learning path.</p>
      <div className="result-score">
        <strong>{accuracy}%</strong>
        <span>accuracy</span>
      </div>
      <div className="result-grid">
        <div>
          <Check />
          <b>{correct}</b>
          <small>Correct</small>
        </div>
        <div>
          <RotateCcw />
          <b>{lesson.exercises.length - correct}</b>
          <small>Review</small>
        </div>
        <div>
          <Languages />
          <b>{lesson.vocab.length}</b>
          <small>New words</small>
        </div>
        <div>
          <Clock3 />
          <b>{lesson.duration}</b>
          <small>Minutes</small>
        </div>
      </div>
      <div className="result-actions">
        <button className="primary-button" onClick={onNext}>
          Next lesson <ArrowRight />
        </button>
        {accuracy < 100 && (
          <button className="secondary-button" onClick={onReview}>
            Review mistakes
          </button>
        )}
        <button className="text-button center" onClick={onHome}>
          Back to home
        </button>
      </div>
    </main>
  );
}

function PracticeResult({
  correct,
  attempted,
  mode,
  onAgain,
  onDone,
}: {
  correct: number;
  attempted: number;
  mode: PracticeMode;
  onAgain: () => void;
  onDone: () => void;
}) {
  const accuracy = attempted ? Math.round(correct / attempted * 100) : 0;
  return (
    <main className="result-screen screen">
      <div className="result-burst practice">
        <Brain />
      </div>
      <span className="eyebrow">SESSION COMPLETE</span>
      <h1>Practice pays off.</h1>
      <p>Your next session will adapt to today’s answers.</p>
      <div className="result-score">
        <strong>{accuracy}%</strong>
        <span>accuracy · {attempted} attempted</span>
      </div>
      <div className="skill-performance">
        <span>
          <b>{mode}</b>
          <small>{correct}/{attempted} correct</small>
        </span>
        <div className="progress-track">
          <span style={{ width: `${accuracy}%` }} />
        </div>
      </div>
      <div className="result-actions">
        <button className="primary-button" onClick={onAgain}>
          <RotateCcw /> Practice again
        </button>
        <button className="secondary-button" onClick={onDone}>
          Back to practice
        </button>
      </div>
    </main>
  );
}

function SavedWords({
  words,
  displayMode,
  onBack,
  onRemove,
}: {
  words: Vocab[];
  displayMode: DisplayMode;
  onBack: () => void;
  onRemove: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const filtered = words.filter((w) =>
    `${w.word} ${w.roman} ${w.meaning}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <main className="screen subpage">
      <header className="subpage-header">
        <button onClick={onBack}>
          <ArrowLeft />
        </button>
        <h1>Saved words</h1>
        <span />
      </header>
      <label className="search-field">
        <Search />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search saved words"
        />
      </label>
      {filtered.length ? (
        <div className="saved-list">
          {filtered.map((w) => (
            <article key={w.id}>
              <SpeechButton word={w} />
              <div>
                <WordText word={w} mode={displayMode} compact />
                <p>{w.meaning}</p>
              </div>
              <button onClick={() => onRemove(w.id)}>
                <Bookmark fill="currentColor" />
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Bookmark />
          <h2>No saved words yet</h2>
          <p>Bookmark useful words during lessons and they’ll appear here for quick revision.</p>
          <button className="secondary-button" onClick={onBack}>
            Explore lessons
          </button>
        </div>
      )}
    </main>
  );
}

function LanguageSheet({
  current,
  state,
  onClose,
  onSelect,
}: {
  current: LanguageCode;
  state: UserState;
  onClose: () => void;
  onSelect: (l: LanguageCode) => void;
}) {
  const [selected, setSelected] = useState(current);
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="bottom-sheet" onMouseDown={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <header>
          <div>
            <span className="eyebrow">SWITCH COURSE</span>
            <h2>Choose a language</h2>
          </div>
          <button onClick={onClose}>
            <X />
          </button>
        </header>
        {(Object.keys(languageMeta) as LanguageCode[]).map((code) => (
          <button
            className={`language-sheet-card ${selected === code ? "selected" : ""}`}
            key={code}
            aria-pressed={selected === code}
            onClick={() => setSelected(code)}
          >
            <span className="language-glyph">{languageMeta[code].native}</span>
            <div>
              <b>{languageMeta[code].name}</b>
              <small>
                {state.completed[code].length} lessons complete · {state.level}
              </small>
              <div className="progress-track">
                <span style={{ width: `${Math.min(100, state.completed[code].length / allLessons(code).length * 100)}%` }} />
              </div>
            </div>
            {selected === code && <Check />}
          </button>
        ))}
        <p className="sheet-note">Your progress stays separate for each language.</p>
        <button className="primary-button" onClick={() => onSelect(selected)}>Continue</button>
      </div>
    </div>
  );
}

function Dialog({
  title,
  description,
  primary,
  secondary,
  onClose,
  onPrimary,
  onSecondary,
}: {
  title: string;
  description: string;
  primary: string;
  secondary: string;
  onClose: () => void;
  onPrimary: () => void;
  onSecondary: () => void;
}) {
  return (
    <div className="modal-backdrop center-modal" onMouseDown={onClose}>
      <div className="dialog" onMouseDown={(e) => e.stopPropagation()}>
        <div className="dialog-icon">
          <ArrowLeft />
        </div>
        <h2>{title}</h2>
        <p>{description}</p>
        <button className="primary-button" onClick={onPrimary}>
          {primary}
        </button>
        <button className="secondary-button" onClick={onSecondary}>
          {secondary}
        </button>
      </div>
    </div>
  );
}

function CustomPractice({ units, onClose, onStart }: {
  units: Unit[];
  onClose: () => void;
  onStart: (config: PracticeConfig) => void;
}) {
  const [config, setConfig] = useState<PracticeConfig>({ ...defaultPractice, mode: "Vocabulary" });
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="bottom-sheet custom-sheet" onMouseDown={(event) => event.stopPropagation()}>
        <div className="sheet-handle" />
        <header>
          <div><span className="eyebrow">CUSTOM SESSION</span><h2>Make practice yours</h2></div>
          <button aria-label="Close custom practice" onClick={onClose}><X /></button>
        </header>
        <label>Practice type
          <select className="select-row" value={config.mode}
            onChange={(event) => setConfig({ ...config, mode: event.target.value as PracticeMode })}>
            {practiceModes.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label>Difficulty
          <select className="select-row" value={config.difficulty}
            onChange={(event) => setConfig({ ...config, difficulty: event.target.value as PracticeConfig["difficulty"] })}>
            {["Adaptive", "Easy", "Medium", "Hard"].map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label>Question count
          <select className="select-row" value={config.count ?? "unlimited"} onChange={(event) =>
            setConfig({ ...config, count: event.target.value === "unlimited" ? null : Number(event.target.value) })}>
            {[10, 20, 50].map((length) => <option key={length} value={length}>{length} questions</option>)}
            <option value="unlimited">Unlimited</option>
          </select>
        </label>
        <label>Content source
          <select className="select-row" value={config.source}
            onChange={(event) => setConfig({ ...config, source: event.target.value as PracticeConfig["source"] })}>
            <option value="course">Entire course</option>
            <option value="learned">Completed lessons</option>
            <option value="saved">Saved vocabulary</option>
            <option value="mistakes">Previously incorrect answers</option>
          </select>
        </label>
        <label>Unit
          <select className="select-row" value={config.unitId ?? ""}
            onChange={(event) => setConfig({ ...config, unitId: event.target.value || undefined })}>
            <option value="">All units</option>
            {units.filter((unit) => unit.lessons.length).map((unit) => <option key={unit.id} value={unit.id}>{unit.title}</option>)}
          </select>
        </label>
        <button className="primary-button" disabled={config.mode === "Unit practice" && !config.unitId}
          onClick={() => onStart(config)}>Start practice <ArrowRight /></button>
      </div>
    </div>
  );
}

export default App;
