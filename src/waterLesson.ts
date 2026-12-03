import type { LanguageCode, Vocab } from "./content";

export const waterLesson: Record<LanguageCode, { title: string; context: string; vocab: Vocab[] }> = {
  kn: {
    title: "Asking for drinking water",
    context: "Imagine arriving at a friend's home on a hot day. In Kannada, use nanage before the thing you need, then put beku at the end. Listen to the whole request before trying it yourself.",
    vocab: [
      { id: "kn-water", word: "ನೀರು", roman: "Neeru", meaning: "Water", tamil: "தண்ணீர்", example: "ಇದು ನೀರು.", exampleRoman: "Idu neeru.", exampleMeaning: "This is water." },
      { id: "kn-need", word: "ಬೇಕು", roman: "Beku", meaning: "Want / need", tamil: "வேண்டும்", example: "ನನಗೆ ಚಹಾ ಬೇಕು.", exampleRoman: "Nanage chahaa beku.", exampleMeaning: "I want tea." },
      { id: "kn-want-water", word: "ನನಗೆ ನೀರು ಬೇಕು", roman: "Nanage neeru beku", meaning: "I want water", tamil: "எனக்குத் தண்ணீர் வேண்டும்", example: "ನಮಸ್ಕಾರ. ನನಗೆ ನೀರು ಬೇಕು.", exampleRoman: "Namaskara. Nanage neeru beku.", exampleMeaning: "Hello. I want water." },
    ],
  },
  ja: {
    title: "Asking for drinking water",
    context: "Imagine ordering at a café. In Japanese, say what you want, add the particle o, then finish with kudasai to make a polite request.",
    vocab: [
      { id: "ja-water", word: "水", roman: "Mizu", meaning: "Water", tamil: "தண்ணீர்", example: "これは水です。", exampleRoman: "Kore wa mizu desu.", exampleMeaning: "This is water." },
      { id: "ja-please-give", word: "ください", roman: "Kudasai", meaning: "Please give me", tamil: "தயவுசெய்து கொடுங்கள்", example: "お茶をください。", exampleRoman: "Ocha o kudasai.", exampleMeaning: "Tea, please." },
      { id: "ja-water-please", word: "水をください", roman: "Mizu o kudasai", meaning: "Water, please", tamil: "தயவுசெய்து தண்ணீர் கொடுங்கள்", example: "すみません、水をください。", exampleRoman: "Sumimasen, mizu o kudasai.", exampleMeaning: "Excuse me, water, please." },
    ],
  },
};
