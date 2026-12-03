import type { LanguageCode, Vocab } from "./content";

type Topic = { id: string; title: string; context: string; vocab: Vocab[] };

export const everydayTopics: Record<LanguageCode, Topic[]> = {
  kn: [
    {
      id: "kn-directions", title: "Finding the bus stop",
      context: "You need a bus in Bengaluru. Say the place first, then add ellide to ask where it is. Use bali to describe something that is near a landmark.",
      vocab: [
        { id: "kn-bus-stop", word: "ಬಸ್ ನಿಲ್ದಾಣ", roman: "Bus nildaana", meaning: "Bus stop", tamil: "பேருந்து நிறுத்தம்", example: "ಇದು ಬಸ್ ನಿಲ್ದಾಣ.", exampleRoman: "Idu bas nildaana.", exampleMeaning: "This is the bus stop." },
        { id: "kn-where-is", word: "ಎಲ್ಲಿದೆ", roman: "Ellide", meaning: "Where is it?", tamil: "அது எங்கே இருக்கிறது?", example: "ಬಸ್ ನಿಲ್ದಾಣ ಎಲ್ಲಿದೆ?", exampleRoman: "Bas nildaana ellide?", exampleMeaning: "Where is the bus stop?" },
        { id: "kn-near", word: "ಬಳಿ", roman: "Bali", meaning: "Near", tamil: "அருகில்", example: "ಬಸ್ ನಿಲ್ದಾಣ ಶಾಲೆಯ ಬಳಿ ಇದೆ.", exampleRoman: "Bas nildaana shaaleya bali ide.", exampleMeaning: "The bus stop is near the school." },
      ],
    },
    {
      id: "kn-price", title: "Asking the price at a market",
      context: "Point to an item at a market stall. Idu means this. Combine it with eshtu to ask how much it costs when the seller can see what you are pointing at.",
      vocab: [
        { id: "kn-this", word: "ಇದು", roman: "Idu", meaning: "This", tamil: "இது", example: "ಇದು ಮಾವಿನ ಹಣ್ಣು.", exampleRoman: "Idu maavina hannu.", exampleMeaning: "This is a mango." },
        { id: "kn-how-much", word: "ಎಷ್ಟು", roman: "Eshtu", meaning: "How much?", tamil: "எவ்வளவு?", example: "ಇದು ಎಷ್ಟು?", exampleRoman: "Idu eshtu?", exampleMeaning: "How much is this?" },
        { id: "kn-ten-rupees", word: "ಹತ್ತು ರೂಪಾಯಿ", roman: "Hattu roopaayi", meaning: "Ten rupees", tamil: "பத்து ரூபாய்", example: "ಇದು ಹತ್ತು ರೂಪಾಯಿ.", exampleRoman: "Idu hattu roopaayi.", exampleMeaning: "This is ten rupees." },
      ],
    },
  ],
  ja: [
    {
      id: "ja-directions", title: "Finding the station",
      context: "When asking someone on the street, start with sumimasen to get their attention. Put wa after the place and use doko desu ka to ask where it is.",
      vocab: [
        { id: "ja-excuse-me", word: "すみません", roman: "Sumimasen", meaning: "Excuse me", tamil: "மன்னிக்கவும்", example: "すみません、駅はどこですか。", exampleRoman: "Sumimasen, eki wa doko desu ka.", exampleMeaning: "Excuse me, where is the station?" },
        { id: "ja-station", word: "駅", roman: "Eki", meaning: "Station", tamil: "நிலையம்", example: "駅は近いです。", exampleRoman: "Eki wa chikai desu.", exampleMeaning: "The station is nearby." },
        { id: "ja-where-is", word: "どこですか", roman: "Doko desu ka", meaning: "Where is it?", tamil: "அது எங்கே இருக்கிறது?", example: "出口はどこですか。", exampleRoman: "Deguchi wa doko desu ka.", exampleMeaning: "Where is the exit?" },
      ],
    },
    {
      id: "ja-price", title: "Asking the price in a shop",
      context: "Use kore for an item near you. Add wa to make that item the topic, then ask ikura desu ka. In a price, read 円 as en.",
      vocab: [
        { id: "ja-this", word: "これ", roman: "Kore", meaning: "This", tamil: "இது", example: "これは本です。", exampleRoman: "Kore wa hon desu.", exampleMeaning: "This is a book." },
        { id: "ja-how-much", word: "いくらですか", roman: "Ikura desu ka", meaning: "How much is it?", tamil: "இதன் விலை எவ்வளவு?", example: "これはいくらですか。", exampleRoman: "Kore wa ikura desu ka.", exampleMeaning: "How much is this?" },
        { id: "ja-five-hundred-yen", word: "五百円", roman: "Gohyaku en", meaning: "Five hundred yen", tamil: "ஐந்நூறு யென்", example: "これは五百円です。", exampleRoman: "Kore wa gohyaku en desu.", exampleMeaning: "This is five hundred yen." },
      ],
    },
  ],
};
