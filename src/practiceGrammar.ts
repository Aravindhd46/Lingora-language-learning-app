import type { Exercise } from "./content";

const material: Record<string, [string, string[], string, string][]> = {
  "kn-water-request": [
    [
      "Put the needed thing in the gap: Nanage ___ beku. You want water.",
      ["neeru", "ellide", "eshtu"],
      "neeru",
      "Nanage names the person who needs something. Neeru is what is needed, and beku goes at the end.",
    ],
    [
      "Which word ends a basic Kannada statement about something you need?",
      ["beku", "bali", "idu"],
      "beku",
      "Beku means 'want' or 'need' in this pattern. Say nanage, the thing, then beku.",
    ],
  ],
  "kn-directions": [
    [
      "Complete the location question: Bus nildaana ___?",
      ["eshtu", "beku", "ellide"],
      "ellide",
      "Put the place first and ellide at the end to ask where it is.",
    ],
    [
      "Choose the location word in: Bus nildaana shaaleya ___ ide. The stop is near the school.",
      ["bali", "neeru", "idu"],
      "bali",
      "Bali follows the landmark in shaaleya bali, meaning 'near the school'.",
    ],
  ],
  "kn-price": [
    [
      "At a stall, which word turns Idu into a question about price?",
      ["ellide", "eshtu", "bali"],
      "eshtu",
      "Eshtu asks 'how much' in this situation. With an item in view, Idu eshtu? asks its price.",
    ],
  ],
  "ja-water-request": [
    [
      "Which particle fills the gap in Mizu ___ kudasai?",
      ["wa", "ni", "o"],
      "o",
      "The object particle o follows mizu in this polite request pattern.",
    ],
    [
      "Which ending makes this a polite request: Mizu o ___?",
      ["kudasai", "doko desu ka", "ikura desu ka"],
      "kudasai",
      "After the object with o, kudasai asks someone to give you that thing.",
    ],
  ],
  "ja-directions": [
    [
      "Put the topic particle after eki: Eki ___ doko desu ka?",
      ["o", "wa", "ka"],
      "wa",
      "Wa marks eki, 'station', as the topic. Doko desu ka asks where it is.",
    ],
    [
      "Which final particle makes Doko desu ___ into a question?",
      ["ka", "wa", "o"],
      "ka",
      "Ka marks the question at the end of the polite sentence.",
    ],
  ],
  "ja-price": [
    [
      "Choose the price question for something near you.",
      ["Kore wa ikura desu ka?", "Eki wa doko desu ka?", "Mizu o kudasai."],
      "Kore wa ikura desu ka?",
      "Kore is 'this'; wa marks it as the topic; ikura desu ka asks how much it costs.",
    ],
  ],
};

export function grammarFor(lessonId: string): Exercise[] {
  return (material[lessonId] ?? []).map(([prompt, options, answer, explanation], index) => ({
    id: `${lessonId}-grammar-${index + 1}`,
    prompt,
    options,
    answer,
    explanation,
    category: "grammar",
  }));
}
