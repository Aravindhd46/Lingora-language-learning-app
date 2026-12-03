import { japaneseAdditional } from "./japaneseAdditional";
import { kannadaLiteracy } from "./kannadaLiteracy";
import { kannadaAdvanced } from "./kannadaAdvanced";
import { japaneseAdvanced } from "./japaneseAdvanced";
import { japaneseReading } from "./japaneseReading";
import { everydayDialogs, foundations } from "./foundations";
import { japaneseCourse } from "./japaneseCourse";
import { kannadaCourse } from "./kannadaCourse";
import { everydayTopics } from "./everydayTopics";
import { waterLesson } from "./waterLesson";

export type LanguageCode = "kn" | "ja";

export type Vocab = {
  id: string;
  word: string;
  roman: string;
  meaning: string;
  tamil: string;
  example: string;
  exampleRoman?: string;
  exampleMeaning: string;
};

export type Exercise = {
  id: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
  category?: "grammar";
};

export type Lesson = {
  id: string;
  title: string;
  duration: number;
  context?: string;
  dialogue?: { speaker: string; native: string; roman: string; meaning: string }[];
  reviewStatus?: "needs-native-review";
  vocab: Vocab[];
  exercises: Exercise[];
};

export type Unit = {
  id: string;
  number: number;
  title: string;
  description: string;
  lessons: Lesson[];
  roadmap?: boolean;
};

export const languageMeta = {
  kn: { name: "Kannada", native: "ಕನ್ನಡ", greeting: "ನಮಸ್ಕಾರ", code: "KN", progress: 18 },
  ja: { name: "Japanese", native: "日本語", greeting: "こんにちは", code: "JA", progress: 7 },
} satisfies Record<LanguageCode, Record<string, string | number>>;

const knGreetings: Vocab[] = [
  {
    id: "kn-hello",
    word: "ನಮಸ್ಕಾರ",
    roman: "Namaskāra",
    meaning: "Hello",
    tamil: "வணக்கம்",
    example: "ನಮಸ್ಕಾರ, ಹೇಗಿದ್ದೀರಾ?",
    exampleRoman: "Namaskara, hegiddiri?", exampleMeaning: "Hello, how are you?",
  },
  {
    id: "kn-thanks",
    word: "ಧನ್ಯವಾದ",
    roman: "Dhanyavāda",
    meaning: "Thank you",
    tamil: "நன்றி",
    example: "ತುಂಬಾ ಧನ್ಯವಾದ.",
    exampleRoman: "Tumba dhanyavada.", exampleMeaning: "Thank you very much.",
  },
  {
    id: "kn-yes",
    word: "ಹೌದು",
    roman: "Haudu",
    meaning: "Yes",
    tamil: "ஆம்",
    example: "ಹೌದು, ನನಗೆ ಗೊತ್ತು.",
    exampleRoman: "Haudu, nanage gottu.", exampleMeaning: "Yes, I know.",
  },
  {
    id: "kn-no",
    word: "ಇಲ್ಲ",
    roman: "Illa",
    meaning: "No / not there",
    tamil: "இல்லை",
    example: "ಇಲ್ಲ, ಧನ್ಯವಾದ.",
    exampleRoman: "Illa, dhanyavada.", exampleMeaning: "No, thank you.",
  },
];

const knFamily: Vocab[] = [
  {
    id: "kn-mother",
    word: "ಅಮ್ಮ",
    roman: "Amma",
    meaning: "Mother",
    tamil: "அம்மா",
    example: "ಇವರು ನನ್ನ ಅಮ್ಮ.",
    exampleRoman: "Ivaru nanna amma.", exampleMeaning: "This is my mother.",
  },
  {
    id: "kn-father",
    word: "ಅಪ್ಪ",
    roman: "Appa",
    meaning: "Father",
    tamil: "அப்பா",
    example: "ನನ್ನ ಅಪ್ಪ ಬೆಂಗಳೂರಿನಲ್ಲಿ ಇದ್ದಾರೆ.",
    exampleRoman: "Nanna appa Bengaloorinalli iddaare.", exampleMeaning: "My father is in Bengaluru.",
  },
  {
    id: "kn-family",
    word: "ಕುಟುಂಬ",
    roman: "Kuṭumba",
    meaning: "Family",
    tamil: "குடும்பம்",
    example: "ನನ್ನ ಕುಟುಂಬ ಚಿಕ್ಕದು.",
    exampleRoman: "Nanna kutumba chikkadu.", exampleMeaning: "My family is small.",
  },
];

const jaGreetings: Vocab[] = [
  {
    id: "ja-hello",
    word: "こんにちは",
    roman: "Konnichiwa",
    meaning: "Hello",
    tamil: "வணக்கம்",
    example: "こんにちは、はじめまして。",
    exampleRoman: "Konnichiwa, hajimemashite.", exampleMeaning: "Hello, nice to meet you.",
  },
  {
    id: "ja-thanks",
    word: "ありがとう",
    roman: "Arigatō",
    meaning: "Thank you",
    tamil: "நன்றி",
    example: "どうもありがとう。",
    exampleRoman: "Arigatou gozaimasu.", exampleMeaning: "Thank you very much.",
  },
  {
    id: "ja-morning",
    word: "おはよう",
    roman: "Ohayō",
    meaning: "Good morning",
    tamil: "காலை வணக்கம்",
    example: "おはようございます。",
    exampleRoman: "Ohayou gozaimasu.", exampleMeaning: "Good morning (polite).",
  },
  {
    id: "ja-bye",
    word: "さようなら",
    roman: "Sayōnara",
    meaning: "Goodbye",
    tamil: "பிரியாவிடை",
    example: "またね。さようなら。",
    exampleRoman: "Mata ne. Sayounara.", exampleMeaning: "See you. Goodbye.",
  },
];

const jaHiragana: Vocab[] = [
  {
    id: "ja-a",
    word: "あ",
    roman: "a",
    meaning: "Hiragana “a”",
    tamil: "ஹிரகானா “அ”",
    example: "あさ (asa)",
    exampleRoman: "Asa", exampleMeaning: "Morning",
  },
  {
    id: "ja-i",
    word: "い",
    roman: "i",
    meaning: "Hiragana “i”",
    tamil: "ஹிரகானா “இ”",
    example: "いえ (ie)",
    exampleRoman: "Ie", exampleMeaning: "House",
  },
  {
    id: "ja-u",
    word: "う",
    roman: "u",
    meaning: "Hiragana “u”",
    tamil: "ஹிரகானா “உ”",
    example: "うみ (umi)",
    exampleRoman: "Umi", exampleMeaning: "Sea",
  },
];

const lesson = (id: string, title: string, vocab: Vocab[], second = false): Lesson => ({
  id,
  title,
  duration: 6,
  vocab,
  exercises: [
    {
      id: `${id}-q1`,
      prompt: `What does “${vocab[second ? 1 : 0].word}” mean?`,
      options: second
        ? [vocab[1].meaning, vocab[0].meaning, "Good evening"]
        : [vocab[0].meaning, "Please", "Good night"],
      answer: vocab[second ? 1 : 0].meaning,
      explanation: `${vocab[second ? 1 : 0].word} (${vocab[second ? 1 : 0].roman}) means “${vocab[second ? 1 : 0].meaning}”.`,
    },
    {
      id: `${id}-q2`,
      prompt: `Choose the correct expression for “${vocab[vocab.length - 1].meaning}”.`,
      options: [
        vocab[0].word,
        vocab[vocab.length - 1].word,
        vocab[Math.min(1, vocab.length - 1)].word,
      ],
      answer: vocab[vocab.length - 1].word,
      explanation: `${vocab[vocab.length - 1].word} is the natural match here.`,
    },
  ],
});

function foundationLesson(id: string, title: string, vocab: Vocab[]): Lesson {
  const scene = foundations[id];
  return {
    id,
    title,
    duration: 6,
    context: scene.context,
    dialogue: scene.dialogue,
    reviewStatus: "needs-native-review",
    vocab,
    exercises: scene.checks.map((prompt, index) => {
      const word = vocab[scene.targets[index]];
      return {
        id: id + "-q" + (index + 1),
        prompt,
        options: vocab.map((item) => item.word),
        answer: word.word,
        explanation: word.roman + " means " + word.meaning + ".",
      };
    }),
  };
}

const courseUnits: Record<LanguageCode, Unit[]> = {
  kn: [
    {
      id: "kn-u1",
      number: 1,
      title: "Greetings & conversations",
      description: "Greet people and start a friendly conversation.",
      lessons: [
        foundationLesson("kn-l1", "Greetings & introductions", knGreetings),
        foundationLesson("kn-l2", "Basic expressions", knGreetings),
        foundationLesson("kn-l3", "Asking someone’s name", knGreetings),
      ],
    },
    {
      id: "kn-u2",
      number: 2,
      title: "You & your family",
      description: "Talk about yourself and the people close to you.",
      lessons: [
        foundationLesson("kn-l4", "Meet the family", knFamily),
        foundationLesson("kn-l5", "Introducing people", knFamily),
      ],
    },
    {
      id: "kn-drinks",
      number: 3,
      title: "Drinks & requests",
      description: "Ask for drinking water in an everyday setting.",
      lessons: [{
        ...lesson("kn-water-request", waterLesson.kn.title, waterLesson.kn.vocab),
        context: waterLesson.kn.context,
        dialogue: everydayDialogs["kn-water-request"],
        reviewStatus: "needs-native-review",
      }],
    },
    ...everydayTopics.kn.map((topic, index) => ({
      id: topic.id + "-unit",
      number: index + 4,
      title: topic.title,
      description: topic.context,
      lessons: [{ ...lesson(topic.id, topic.title, topic.vocab), context: topic.context, dialogue: everydayDialogs[topic.id], reviewStatus: "needs-native-review" as const }],
    })),
    ...kannadaCourse,
    ...kannadaAdvanced,
    ...kannadaLiteracy,
  ],
  ja: [
    {
      id: "ja-u1",
      number: 1,
      title: "Greetings & introductions",
      description: "Meet people with confidence and use polite greetings.",
      lessons: [
        foundationLesson("ja-l1", "Everyday greetings", jaGreetings),
        foundationLesson("ja-l2", "Introducing yourself", jaGreetings),
        foundationLesson("ja-l3", "Polite expressions", jaGreetings),
      ],
    },
    {
      id: "ja-u2",
      number: 2,
      title: "Hiragana essentials",
      description: "Recognise and read your first hiragana characters.",
      lessons: [
        foundationLesson("ja-l4", "The first hiragana row", jaHiragana),
        foundationLesson("ja-l5", "Reading simple words", jaHiragana),
      ],
    },
    {
      id: "ja-drinks",
      number: 3,
      title: "Drinks & requests",
      description: "Ask for drinking water in an everyday setting.",
      lessons: [{
        ...lesson("ja-water-request", waterLesson.ja.title, waterLesson.ja.vocab),
        context: waterLesson.ja.context,
        dialogue: everydayDialogs["ja-water-request"],
        reviewStatus: "needs-native-review",
      }],
    },
    ...everydayTopics.ja.map((topic, index) => ({
      id: topic.id + "-unit",
      number: index + 4,
      title: topic.title,
      description: topic.context,
      lessons: [{ ...lesson(topic.id, topic.title, topic.vocab), context: topic.context, dialogue: everydayDialogs[topic.id], reviewStatus: "needs-native-review" as const }],
    })),
    ...japaneseCourse,
    ...japaneseReading,
    ...japaneseAdvanced,
    ...japaneseAdditional,
  ],
};

export const curriculum: Record<LanguageCode, Unit[]> = {
  kn: courseUnits.kn.map((unit, index) => ({ ...unit, number: index + 1 })),
  ja: courseUnits.ja.map((unit, index) => ({ ...unit, number: index + 1 })),
};

export const allLessons = (language: LanguageCode) =>
  curriculum[language].flatMap((unit) => unit.lessons);
