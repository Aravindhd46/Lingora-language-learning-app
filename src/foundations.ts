type Line = { speaker: string; native: string; roman: string; meaning: string };
type Foundation = { context: string; dialogue: Line[]; checks: [string, string]; targets: [number, number] };
const line = (speaker: string, native: string, roman: string, meaning: string): Line =>
  ({ speaker, native, roman, meaning });

export const foundations: Record<string, Foundation> = {
  "kn-l1": {
    context: "You meet your neighbour at the door. Use Namaskara as a respectful greeting. When someone helps you, Dhanyavada expresses thanks.",
    dialogue: [
      line("Anu", "ನಮಸ್ಕಾರ, ಹೇಗಿದ್ದೀರಿ?", "Namaskara, hegiddiri?", "Hello, how are you?"),
      line("Ravi", "ಚೆನ್ನಾಗಿದ್ದೇನೆ, ಧನ್ಯವಾದ.", "Chennagiddene, dhanyavada.", "I’m well, thank you."),
    ],
    checks: ["You ring a neighbour's doorbell. Which word politely opens the conversation?", "Your neighbour holds the door for you. Which expression thanks them?"],
    targets: [0, 1],
  },
  "kn-l2": {
    context: "A friend asks if you want another cup of tea. Haudu confirms yes. Illa can decline and can also say that something is absent.",
    dialogue: [
      line("Ravi", "ಇನ್ನೊಂದು ಕಪ್ ಚಹಾ ಬೇಕಾ?", "Innondu kap chahaa bekaa?", "Do you want another cup of tea?"),
      line("Anu", "ಇಲ್ಲ, ಧನ್ಯವಾದ.", "Illa, dhanyavada.", "No, thank you."),
    ],
    checks: ["A friend asks if this is your bag, and it is. Which reply confirms that?", "A friend offers more tea, but you have enough. Which word begins your refusal?"],
    targets: [2, 3],
  },
  "kn-l3": {
    context: "After greeting someone, ask Nimma hesaru enu? to find out their name. Nimma is the respectful form of your, and hesaru means name.",
    dialogue: [
      line("Anu", "ನಿಮ್ಮ ಹೆಸರು ಏನು?", "Nimma hesaru enu?", "What is your name?"),
      line("Ravi", "ನನ್ನ ಹೆಸರು ರವಿ.", "Nanna hesaru Ravi.", "My name is Ravi."),
    ],
    checks: ["Before asking a stranger's name, which greeting sounds respectful?", "The other person introduces themselves and you want to thank them. Which word fits?"],
    targets: [0, 1],
  },
  "kn-l4": {
    context: "You are looking at a family photograph. Amma and appa refer to mother and father. Nanna means my when you tell someone whose family member it is.",
    dialogue: [
      line("Anu", "ಇವರು ನಿಮ್ಮ ಅಮ್ಮನಾ?", "Ivaru nimma ammanaa?", "Is this your mother?"),
      line("Ravi", "ಹೌದು, ಇವರು ನನ್ನ ಅಮ್ಮ.", "Haudu, ivaru nanna amma.", "Yes, this is my mother."),
    ],
    checks: ["You introduce your mother in a photograph. Which family word do you need?", "You point to the person you call Dad. Which family term fits?"],
    targets: [0, 1],
  },
  "kn-l5": {
    context: "When talking about the whole family, use kutumba. Use ivaru to refer respectfully to a person you are introducing.",
    dialogue: [
      line("Ravi", "ಇವರು ನನ್ನ ಅಪ್ಪ.", "Ivaru nanna appa.", "This is my father."),
      line("Anu", "ನಿಮ್ಮ ಕುಟುಂಬವನ್ನು ಭೇಟಿಯಾಗಿ ಸಂತೋಷವಾಯಿತು.", "Nimma kutumbavannu bhetiyaagi santoshavaayitu.", "It was nice to meet your family."),
    ],
    checks: ["You are referring to the family as a group. Which noun fits?", "You introduce the man in the photo as your father. Which family word do you use?"],
    targets: [2, 1],
  },
  "ja-l1": {
    context: "In the afternoon, konnichiwa is a useful everyday greeting. Ohayou is used in the morning. The last hiragana in konnichiwa is written は and pronounced wa.",
    dialogue: [
      line("Yui", "こんにちは。", "Konnichiwa.", "Hello."),
      line("Ren", "こんにちは。お元気ですか。", "Konnichiwa. Ogenki desu ka.", "Hello. How are you?"),
    ],
    checks: ["It is mid-afternoon when you enter a small shop. Which greeting fits?", "You meet a friend early in the morning. Which greeting fits?"],
    targets: [0, 2],
  },
  "ja-l2": {
    context: "When meeting someone for the first time, use hajimemashite. Follow it with your name and desu. This exchange lets each person introduce themselves without a long explanation.",
    dialogue: [
      line("Yui", "はじめまして。ゆいです。", "Hajimemashite. Yui desu.", "Nice to meet you. I’m Yui."),
      line("Ren", "はじめまして。れんです。", "Hajimemashite. Ren desu.", "Nice to meet you. I’m Ren."),
    ],
    checks: ["A new classmate arrives early. Which greeting acknowledges the time of day?", "The classmate lends you a pencil. Which expression thanks them?"],
    targets: [2, 1],
  },
  "ja-l3": {
    context: "Arigatou is a familiar way to say thanks. With a stranger, arigatou gozaimasu is more polite. Sayounara is a goodbye that can sound more formal or final than jaa ne with friends.",
    dialogue: [
      line("Ren", "手伝ってくれて、ありがとう。", "Tetsudatte kurete, arigatou.", "Thanks for helping me."),
      line("Yui", "どういたしまして。またね。", "Dou itashimashite. Mata ne.", "You’re welcome. See you."),
    ],
    checks: ["A friend helps you carry a box. Which familiar phrase expresses gratitude?", "A goodbye is called for at the end of an exchange. Which item is a farewell?"],
    targets: [1, 3],
  },
  "ja-l4": {
    context: "The first hiragana row is a, i, u, e, o. Read each character as one sound. In あい, read the sounds in the order a then i.",
    dialogue: [
      line("Tutor", "これは「あ」です。", "Kore wa a desu.", "This is a."),
      line("Learner", "これは「い」ですか。", "Kore wa i desu ka.", "Is this i?"),
    ],
    checks: ["Which character is the first sound in あい?", "Which character is the second sound in あい?"],
    targets: [0, 1],
  },
  "ja-l5": {
    context: "Read unfamiliar kana left to right in horizontal text. Say the sounds separately, then together. For example, いえ sounds like i-e and means house.",
    dialogue: [
      line("Learner", "「いえ」はどう読みますか。", "Ie wa dou yomimasu ka.", "How do you read this?"),
      line("Tutor", "「いえ」と読みます。", "Ie to yomimasu.", "You read it as ie."),
    ],
    checks: ["In いえ, which character represents the first sound of the word for house?", "In うえ, which character represents the first sound of the word for above?"],
    targets: [1, 2],
  },
};

// These scenes pair the vocabulary taught in the water, directions, and price lessons.
export const everydayDialogs: Record<string, Line[]> = {
  "kn-water-request": [
    line("Host", "ನಿಮಗೆ ಏನು ಬೇಕು?", "Nimage enu beku?", "What would you like?"),
    line("Guest", "ನನಗೆ ನೀರು ಬೇಕು.", "Nanage neeru beku.", "I would like water."),
  ],
  "kn-directions": [
    line("Traveller", "ಬಸ್ ನಿಲ್ದಾಣ ಎಲ್ಲಿದೆ?", "Bas nildaana ellide?", "Where is the bus stop?"),
    line("Local resident", "ಬಸ್ ನಿಲ್ದಾಣ ಶಾಲೆಯ ಬಳಿ ಇದೆ.", "Bas nildaana shaaleya bali ide.", "The bus stop is near the school."),
  ],
  "kn-price": [
    line("Customer", "ಇದು ಎಷ್ಟು?", "Idu eshtu?", "How much is this?"),
    line("Seller", "ಇದು ಹತ್ತು ರೂಪಾಯಿ.", "Idu hattu roopaayi.", "This is ten rupees."),
  ],
  "ja-water-request": [
    line("Customer", "すみません、水をください。", "Sumimasen, mizu o kudasai.", "Excuse me, water, please."),
    line("Server", "はい、どうぞ。", "Hai, douzo.", "Yes, here you are."),
  ],
  "ja-directions": [
    line("Traveller", "すみません、駅はどこですか。", "Sumimasen, eki wa doko desu ka.", "Excuse me, where is the station?"),
    line("Local resident", "駅はこの近くです。", "Eki wa kono chikaku desu.", "The station is near here."),
  ],
  "ja-price": [
    line("Customer", "これはいくらですか。", "Kore wa ikura desu ka.", "How much is this?"),
    line("Clerk", "五百円です。", "Gohyaku en desu.", "It is five hundred yen."),
  ],
};
