import { arrange, contextRecall, phraseParts } from "./practice";
import { normalizeSpeech } from "./SpeakingPractice";
import { useState } from "react";
import type { Lesson, Vocab } from "./content";
import { SpeakText, SpeechButton, WordText, type DisplayMode } from "./learning";

export function lessonActivities(lesson: Lesson) {
  const targets = Array.from(new Map(lesson.vocab.map((word) => [word.meaning, word])).values());
  const sentence = targets.find((word) => word.roman.trim().split(/\s+/).length >= 3);
  return {
    listening: targets.length > 1 ? targets.slice(-3) : [],
    sentence,
    count: Number(targets.length > 1) + Number(Boolean(sentence)) + 1,
  };
}

export function lessonLength(lesson: Lesson) {
  return lesson.vocab.length + lesson.exercises.length + 1 + lessonActivities(lesson).count;
}

export function ListeningActivity({ words }: { words: Vocab[] }) {
  const target = words[words.length - 1];
  const [choice, setChoice] = useState("");
  const [choices] = useState(() => arrange(words, Math.floor(Math.random() * 2 ** 32)));
  return (
    <section className="exercise-stage">
      <span className="eyebrow">LISTENING</span>
      <h1>Listen, then choose the meaning</h1>
      <SpeechButton word={target} />
      <SpeechButton word={target} slow />
      <div className="answer-list">
        {choices.map((word) => (
          <button type="button" aria-pressed={choice === word.id} key={word.id} onClick={() => setChoice(word.id)}>
            {word.meaning}
          </button>
        ))}
      </div>
      {choice && <p role="status">{choice === target.id ? "Correct." : "Listen again and try another meaning."}</p>}
    </section>
  );
}

export function SentenceActivity({ word, mode }: { word: Vocab; mode: DisplayMode }) {
  const parts = phraseParts(word, mode === "script" || mode === "native");
  const [order, setOrder] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const correct = order.map((index) => parts[index]).join(" ") === parts.join(" ");
  return (
    <section className="exercise-stage">
      <span className="eyebrow">BUILD THE PHRASE</span>
      <h1>{word.meaning}</h1>
      <p>Choose the words in the order you would say them.</p>
      <p aria-live="polite">{order.map((index) => parts[index]).join(" ") || "Your phrase appears here."}</p>
      <div className="chip-row">
        {parts.map((part, index) => ({ part, index })).reverse().map(({ part, index }) => (
          <button type="button" key={index} disabled={order.includes(index)} onClick={() => {
            setOrder([...order, index]);
            setChecked(false);
          }}>{part}</button>
        ))}
      </div>
      <div className="chip-row">
        <button type="button" disabled={!order.length} onClick={() => { setOrder([]); setChecked(false); }}>Clear</button>
        <button type="button" disabled={order.length !== parts.length} onClick={() => setChecked(true)}>Check phrase</button>
      </div>
      {checked && <p role="status">{correct ? "Correct." : "Try again. Listen for the order of the words."}</p>}
      <SpeechButton word={word} slow />
    </section>
  );
}

export function LessonRevision({ lesson, mode }: { lesson: Lesson; mode: DisplayMode }) {
  const recall = lesson.vocab.find((entry) => contextRecall(entry));
  return (
    <section className="tip-stage">
      <span className="eyebrow">QUICK REVISION</span>
      <h1>What you can say now</h1>
      {recall && <ContextRecall word={recall} mode={mode} />}
      <ul className="lesson-dialogue">
        {lesson.vocab.map((word) => (
          <li key={word.id}><WordText word={word} mode={mode} compact /><p>{word.meaning}</p><SpeechButton word={word} /></li>
        ))}
      </ul>
    </section>
  );
}


function ContextRecall({ word, mode }: { word: Vocab; mode: DisplayMode }) {
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const { native, roman } = contextRecall(word)!;
  const primary = mode === "roman" && roman ? roman : native;
  const secondary = mode === "script" ? "" : primary === native ? roman : native;
  const normalized = normalizeSpeech(answer);
  const correct = normalized !== "" && [word.word, word.roman].some((target) => normalizeSpeech(target) === normalized);
  return (
    <form className="context-recall" onSubmit={(event) => { event.preventDefault(); setChecked(true); }}>
      <h2>Recall the missing expression</h2>
      <p>{word.exampleMeaning}</p>
      <b>{primary}</b>
      {secondary && <span>{secondary}</span>}
      <label>
        <span>Missing expression</span>
        <input value={answer} onChange={(event) => { setAnswer(event.target.value); setChecked(false); }} autoComplete="off" />
      </label>
      <button className="secondary-button" disabled={!answer.trim()}>Check expression</button>
      {checked && <p role="status">{correct ? "Correct." : "Try again using the meaning and the rest of the sentence."}</p>}
      {checked && correct && <SpeechButton word={word} />}
    </form>
  );
}


type DialogueLine = NonNullable<Lesson["dialogue"]>[number];

export function DialoguePractice({ dialogue, mode, locale }: {
  dialogue: DialogueLine[];
  mode: DisplayMode;
  locale: string;
}) {
  const [round, setRound] = useState(-1);
  const learner = dialogue[1]?.speaker;
  const prompts = dialogue.flatMap((line, index) => line.speaker === learner ? [index] : []);
  return (
    <section className="scene-practice">
      {round < 0 ? (
        <button type="button" className="secondary-button" onClick={() => setRound(0)}>Practise the dialogue</button>
      ) : round >= prompts.length ? (
        <>
          <p role="status">You reached the end of this dialogue.</p>
          <button type="button" className="secondary-button" onClick={() => setRound(0)}>Practise again</button>
        </>
      ) : (
        <DialogueTurn key={round} setup={dialogue[prompts[round] - 1]} target={dialogue[prompts[round]]}
          mode={mode} locale={locale} onNext={() => setRound(round + 1)} />
      )}
    </section>
  );
}

function DialogueTurn({ setup, target, mode, locale, onNext }: {
  setup?: DialogueLine;
  target: DialogueLine;
  mode: DisplayMode;
  locale: string;
  onNext: () => void;
}) {
  const [response, setResponse] = useState("");
  const [checked, setChecked] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [opened, setOpened] = useState(false);
  const value = normalizeSpeech(response);
  const matches = value !== "" && [target.native, target.roman].some((line) => value === normalizeSpeech(line));
  return (
    <div className="context-recall">
      <h2>Respond as {target.speaker}</h2>
      {setup && <div>
        <span>{setup.speaker}</span>
        <p>{mode === "roman" ? setup.roman : setup.native}</p>
        <SpeakText text={setup.native} locale={locale} label="Listen to the other speaker" />
      </div>}
      <p>Say or write: {target.meaning}</p>
      <form onSubmit={(event) => { event.preventDefault(); setChecked(true); }}>
        <label>
          <span>Your reply</span>
          <input value={response} autoComplete="off" onChange={(event) => {
            setResponse(event.target.value);
            setChecked(false);
          }} />
        </label>
        <button type="submit" className="secondary-button" disabled={!response.trim()}>Check reply</button>
      </form>
      {checked && <p role="status">{matches ? "Matches the model reply." : "This exercise checks against one model reply. Compare yours with the example."}</p>}
      <button type="button" className="secondary-button" onClick={() => { setShowExample(!showExample); setOpened(true); }}>
        {showExample ? "Hide model reply" : "Show model reply"}
      </button>
      {showExample && <>
        {mode !== "native" && mode !== "script" && <p>{target.roman}</p>}
        <p>{target.native}</p>
        {mode === "native" && <p>{target.roman}</p>}
        <SpeakText text={target.native} locale={locale} label="Listen to the model reply" />
      </>}
      <button type="button" className="secondary-button" disabled={!opened && !(checked && matches)} onClick={onNext}>Finish reply</button>
    </div>
  );
}
