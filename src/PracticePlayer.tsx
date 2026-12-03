import { useState, type ReactNode } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { SpeakText, SpeechButton, WordText, type DisplayMode } from "./learning";
import { Recorder } from "./Recorder";
import { SpeakingPractice } from "./SpeakingPractice";
import {
  arrange,
  choiceCount,
  contextRecall,
  phraseParts,
  matchAnswer,
  type PracticeAttempt,
  type PracticeConfig,
  type PracticeItem,
  type Rating,
} from "./practice";
import type { Vocab } from "./content";

type Outcome = { attempted: number; correct: number };
type RecordAttempt = (id: string, attempt: PracticeAttempt) => void;
const ratings: Rating[] = ["Again", "Hard", "Good", "Easy"];

export function PracticePlayer({
  accountId,
  deck,
  config,
  distractors,
  displayMode,
  attempts,
  onRecord,
  onFinish,
  onExit,
}: {
  accountId?: string;
  deck: PracticeItem[];
  config: PracticeConfig;
  distractors: Vocab[];
  displayMode: DisplayMode;
  attempts: Record<string, PracticeAttempt[]>;
  onRecord: RecordAttempt;
  onFinish: (result: Outcome) => void;
  onExit: () => void;
}) {
  const [result, setResult] = useState<Outcome>({ attempted: 0, correct: 0 });
  const [index, setIndex] = useState(0);
  const [seed] = useState(() => Math.floor(Math.random() * 2 ** 32));
  const item = deck[index % deck.length];
  function record(correct: boolean, rating?: Rating) {
    const ids = item.kind === "pairs" ? item.words.map((word) => word.id) : [item.id];
    const value = { correct, at: Date.now(), mode: item.mode, rating };
    ids.forEach((id) => onRecord(id, value));
    setResult((previous) => ({
      attempted: previous.attempted + 1,
      correct: previous.correct + Number(correct),
    }));
  }
  function next() {
    if (config.count !== null && index + 1 >= config.count) onFinish(result);
    else setIndex(index + 1);
  }
  return (
    <main className="focus-screen practice-session">
      <header className="focus-header">
        <button aria-label="Exit practice" onClick={onExit}>
          <X />
        </button>
        <div>
          <span>{config.mode}</span>
          <b>
            {index + 1}
            {config.count === null ? "" : ` of ${config.count}`}
          </b>
        </div>
        {result.attempted > 0 && (
          <button aria-label="Finish session" onClick={() => onFinish(result)}>
            <Check />
          </button>
        )}
      </header>
      <Question
        accountId={accountId}
        key={index}
        item={item}
        distractors={distractors}
        mode={displayMode}
        difficulty={config.difficulty}
        history={attempts[item.id]}
        seed={seed + index}
        onRecord={record}
        onNext={next}
      />
    </main>
  );
}

function Question({
  accountId,
  item,
  distractors,
  mode,
  difficulty,
  history,
  seed,
  onRecord,
  onNext,
}: {
  accountId?: string;
  item: PracticeItem;
  distractors: Vocab[];
  mode: DisplayMode;
  difficulty: PracticeConfig["difficulty"];
  history: PracticeAttempt[] | undefined;
  seed: number;
  onRecord: (correct: boolean, rating?: Rating) => void;
  onNext: () => void;
}) {
  const [result, setResult] = useState<boolean | null>(null);
  function submit(correct: boolean, rating?: Rating) {
    if (result !== null) return;
    setResult(correct);
    onRecord(correct, rating);
  }
  let step: ReactNode;
  let explanation: ReactNode;
  if (item.kind === "pairs") {
    step = <Pairs words={item.words} mode={mode} seed={seed} onSubmit={submit} />;
    explanation = (
      <ul>
        {item.words.map((word) => (
          <li key={word.id}>
            {word.roman} · {word.meaning}
          </li>
        ))}
      </ul>
    );
  } else if (item.kind === "dialogue") {
    const locale = item.id.startsWith("kn-") ? "kn-IN" : "ja-JP";
    step = <>
      <h1>Respond as {item.target.speaker}</h1>
      {item.context && <p>{item.context}</p>}
      <div className="example-card">
        <b>{item.before.speaker}</b>
        <p>{mode === "roman" ? item.before.roman : item.before.native}</p>
        <SpeakText text={item.before.native} locale={locale} label="Listen to the other speaker" />
      </div>
      <p>Say: {item.target.meaning}</p>
      <WrittenAnswer expected={[item.target.native, item.target.roman]} onSubmit={submit} />
    </>;
    explanation = <>
      {mode !== "script" && <p>{item.target.roman}</p>}
      <p>{item.target.native}</p>
      <p>This drill checks one model reply. Other natural replies may also fit.</p>
      <SpeakText text={item.target.native} locale={locale} label="Listen to the model reply" />
    </>;
  } else if (item.kind === "question") {
    const { question, words } = item;
    step = (
      <>
        <h1>{question.prompt}</h1>
        <Choices
          values={arrange(question.options, seed)}
          correct={question.answer}
          words={words}
          mode={mode}
          submit={submit}
        />
      </>
    );
    explanation = question.explanation;
  } else {
    const { word } = item;
    const expected = <WordText word={word} mode={mode} compact />;
    const pronunciation = <SpeechButton word={word} />;
    explanation = (
      <>
        {expected}
        <p>{word.meaning}</p>
      </>
    );
    switch (item.mode) {
      case "Flashcards":
        step = (
          <>
            <h1>Recall the meaning</h1>
            <div className="practice-word">
              {pronunciation}
              {expected}
            </div>
            <Flashcard word={word} onRate={(rating) => submit(rating !== "Again", rating)} />
          </>
        );
        break;
      case "Speaking":
        step = (
          <>
            <h1>Say the expression aloud</h1>
            <div className="practice-word">
              {pronunciation}
              {expected}
            </div>
            <p>{word.meaning}</p>
            <SpeakingPractice word={word} />
            <Recorder word={word} accountId={accountId} />
            <p>Rate how well you recalled the phrase.</p>
            <RatingButtons onRate={(rating) => submit(rating !== "Again", rating)} />
          </>
        );
        break;
      case "Context recall": {
        const clue = contextRecall(word)!;
        step = <>
          <h1>Recall the missing expression</h1>
          <p>{word.exampleMeaning}</p>
          <p>{mode === "roman" && clue.roman ? clue.roman : clue.native}</p>
          {mode === "equal" && clue.roman && <p>{clue.roman}</p>}
          <WrittenAnswer expected={mode === "script" ? [word.word] : [word.word, word.roman]} onSubmit={submit} />
        </>;
        break;
      }
      case "Writing":
      case "Translation":
        step = (
          <>
            <h1>
              {item.mode === "Writing"
                ? "Write the expression in its native script"
                : "Translate into the target language"}
            </h1>
            <p>{word.meaning}</p>
            <WrittenAnswer expected={item.mode === "Writing" ? [word.word] : [word.word, word.roman]} onSubmit={submit} />
          </>
        );
        break;
      case "Sentence builder":
        step = (
          <>
            <h1>Build the expression</h1>
            <p>{word.meaning}</p>
            <SentenceBuilder pieces={phraseParts(word, mode === "native" || mode === "script")} seed={seed} onSubmit={submit} />
          </>
        );
        break;
      default: {
        const count = choiceCount(difficulty, history, item.mode);
        const alternatives = [...new Set(distractors.map((candidate) => candidate.meaning))].filter(
          (meaning) => meaning !== word.meaning,
        );
        const values = arrange(
          [word.meaning, ...arrange(alternatives, seed).slice(0, count - 1)],
          seed + 1,
        );
        step = (
          <>
            <h1>
              {item.mode === "Listening"
                ? "Listen and choose the meaning"
                : item.mode === "Reading"
                  ? "Read the expression and choose its meaning"
                  : "What does this mean?"}
            </h1>
            <div className="practice-word">
              {item.mode !== "Reading" && pronunciation}
              {item.mode === "Reading" && <WordText word={word} mode="script" compact />}
              {item.mode !== "Reading" && item.mode !== "Listening" && expected}
            </div>
            <Choices values={values} correct={word.meaning} submit={submit} />
          </>
        );
      }
    }
  }
  return (
    <>
      <div className="practice-content">
        <span className="eyebrow">{item.mode}</span>
        {result === null ? (
          step
        ) : (
          <div role="status">
            <h1>{result ? "Well done" : "Keep this one in rotation"}</h1>
            {explanation}
          </div>
        )}
      </div>
      {result !== null && (
        <div className="lesson-footer">
          <button className="primary-button" onClick={onNext}>
            Continue <ArrowRight />
          </button>
        </div>
      )}
    </>
  );
}

function Choices({
  values,
  correct,
  words,
  mode,
  submit,
}: {
  values: string[];
  correct: string;
  words?: Vocab[];
  mode?: DisplayMode;
  submit: (correct: boolean) => void;
}) {
  return (
    <div className="answer-list">
      {values.map((value) => {
        const word = words?.find((entry) => entry.word === value || entry.roman === value);
        return (
          <button key={value} onClick={() => submit(value === correct)}>
            {word && mode ? <WordText word={word} mode={mode} compact /> : value}
          </button>
        );
      })}
    </div>
  );
}

function WrittenAnswer({
  expected,
  onSubmit,
}: {
  expected: string[];
  onSubmit: (correct: boolean) => void;
}) {
  const [value, setValue] = useState("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (value.trim())
          onSubmit(matchAnswer(value, expected));
      }}
    >
      <label className="search-field">
        Answer{" "}
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          autoComplete="off"
        />
      </label>
      {expected.length > 1 && <p>Use the native script or romanisation.</p>}
      <button type="submit" className="primary-button" disabled={!value.trim()}>
        Check answer
      </button>
    </form>
  );
}

function Flashcard({ word, onRate }: { word: Vocab; onRate: (rating: Rating) => void }) {
  const [revealed, setRevealed] = useState(false);
  return revealed ? (
    <>
      <p>{word.meaning}</p>
      <RatingButtons onRate={onRate} />
    </>
  ) : (
    <button className="secondary-button" onClick={() => setRevealed(true)}>
      Reveal meaning
    </button>
  );
}

function RatingButtons({ onRate }: { onRate: (rating: Rating) => void }) {
  return (
    <div className="chip-row">
      {ratings.map((rating) => (
        <button onClick={() => onRate(rating)} key={rating}>
          {rating}
        </button>
      ))}
    </div>
  );
}

function SentenceBuilder({
  pieces,
  seed,
  onSubmit,
}: {
  pieces: string[];
  seed: number;
  onSubmit: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<number[]>([]);
  const positions = arrange(
    pieces.map((_, index) => index),
    seed,
  );
  return (
    <>
      <div className="chip-row" aria-label="Your sentence">
        {selected.map((index) => (
          <button
            key={index}
            onClick={() => setSelected(selected.filter((piece) => piece !== index))}
          >
            {pieces[index]}
          </button>
        ))}
      </div>
      <div className="chip-row" aria-label="Available words">
        {positions
          .filter((index) => !selected.includes(index))
          .map((index) => (
            <button key={index} onClick={() => setSelected([...selected, index])}>
              {pieces[index]}
            </button>
          ))}
      </div>
      <button
        className="primary-button"
        disabled={selected.length !== pieces.length}
        onClick={() =>
          onSubmit(matchAnswer(selected.map((index) => pieces[index]).join(" "), [pieces.join(" ")]))
        }
      >
        Check sentence
      </button>
    </>
  );
}

function Pairs({
  words,
  mode,
  seed,
  onSubmit,
}: {
  words: Vocab[];
  mode: DisplayMode;
  seed: number;
  onSubmit: (correct: boolean) => void;
}) {
  const [active, setActive] = useState("");
  const [matched, setMatched] = useState<string[]>([]);
  const [mistake, setMistake] = useState(false);
  const [feedback, setFeedback] = useState("");
  return (
    <>
      <h1>Match expressions to meanings</h1>
      <div className="skill-grid">
        <div className="answer-list">
          {words.map((word) => (
            <button
              key={word.id}
              disabled={matched.includes(word.id)}
              aria-pressed={active === word.id}
              onClick={() => {
                setActive(word.id);
                setFeedback("");
              }}
            >
              <WordText word={word} mode={mode} compact />
            </button>
          ))}
        </div>
        <div className="answer-list">
          {arrange(words, seed).map((word) => (
            <button
              key={word.id}
              disabled={!active || matched.includes(word.id)}
              onClick={() => {
                if (active !== word.id) {
                  setMistake(true);
                  setFeedback("Try a different meaning.");
                  return;
                }
                const next = [...matched, word.id];
                setMatched(next);
                setActive("");
                setFeedback("Pair matched.");
                if (next.length === words.length) onSubmit(!mistake);
              }}
            >
              {word.meaning}
            </button>
          ))}
        </div>
      </div>
      <p role="status">{feedback}</p>
    </>
  );
}
