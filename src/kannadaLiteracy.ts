import type { Lesson, Unit } from "./content";

type Entry = [native: string, roman: string, meaning: string, tamil: string, example: string, exampleRoman: string, exampleMeaning: string, question: string];
type Turn = [speaker: string, native: string, roman: string, meaning: string];
type Scene = { id: string; title: string; context: string; entries: Entry[]; turns: Turn[] };
type Section = { id: string; title: string; description: string; scenes: Scene[] };

const sections: Section[] = [
  {
    id: "library", title: "Reading in a library", description: "Use shelf and borrowing signs to find books and keep track of return dates.",
    scenes: [
      {
        id: "shelf-labels", title: "Find the right shelf",
        context: "You enter a public library with a child. Match a printed genre label to the kind of book you need, then ask the librarian where it is.",
        entries: [
          ["ಮಕ್ಕಳ ಸಾಹಿತ್ಯ", "Makkala saahitya", "Children's literature", "குழந்தை இலக்கியம்", "ಇದು ಮಕ್ಕಳ ಸಾಹಿತ್ಯದ ವಿಭಾಗ.", "Idu makkala saahityada vibhaaga.", "This is the children's literature section.", "Your nephew wants a story written for his age group. Which shelf label should you look for?"],
          ["ಕಾದಂಬರಿ", "Kaadambari", "Novel", "நாவல்", "ಅವರು ಒಂದು ಕಾದಂಬರಿ ಓದುತ್ತಿದ್ದಾರೆ.", "Avaru ondu kaadambari oduttiddaare.", "They are reading a novel.", "You want a long work of fiction for the journey. Which label identifies that form?"],
          ["ನಿಘಂಟು", "Nighantu", "Dictionary", "அகராதி", "ಪದದ ಅರ್ಥವನ್ನು ನಿಘಂಟಿನಲ್ಲಿ ನೋಡಿ.", "Padada arthavannu nighantinalli nodi.", "Look up the word's meaning in the dictionary.", "You understand a sentence except for one unfamiliar word. Which reference book will explain it?"],
        ],
        turns: [
          ["Reader", "ಮಕ್ಕಳ ಸಾಹಿತ್ಯ ಎಲ್ಲಿದೆ?", "Makkala saahitya ellide?", "Where is the children's literature?"],
          ["Librarian", "ಮಕ್ಕಳ ಸಾಹಿತ್ಯ ಮೊದಲ ಕಪಾಟಿನಲ್ಲಿದೆ.", "Makkala saahitya modala kapaatinallide.", "Children's literature is on the first shelf."],
        ],
      },
      {
        id: "borrower-slip", title: "Check the borrowing slip",
        context: "The librarian gives you a printed slip. Distinguish the member identification from the final day and the return counter so you know what to do.",
        entries: [
          ["ಸದಸ್ಯರ ಸಂಖ್ಯೆ", "Sadasyara sankhye", "Membership number", "உறுப்பினர் எண்", "ಸದಸ್ಯರ ಸಂಖ್ಯೆಯನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ.", "Sadasyara sankhyeyannu illi bareyiri.", "Write the membership number here.", "A form asks for the identifier on your library card. Which field contains it?"],
          ["ಕೊನೆಯ ದಿನಾಂಕ", "Koneya dinaanka", "Last date / deadline", "கடைசித் தேதி", "ಪುಸ್ತಕವನ್ನು ಮರಳಿಸುವ ಕೊನೆಯ ದಿನಾಂಕ ಸೋಮವಾರ.", "Pustakavannu maralisuva koneya dinaanka somavaara.", "Monday is the last date to return the book.", "You want to know the latest day on which you can return the book. What heading should you find?"],
          ["ಪುಸ್ತಕ ಮರಳಿಸುವ ಸ್ಥಳ", "Pustaka maralisuva sthala", "Book return point", "புத்தகத்தைத் திருப்பிக் கொடுக்கும் இடம்", "ಪುಸ್ತಕ ಮರಳಿಸುವ ಸ್ಥಳ ಬಾಗಿಲಿನ ಹತ್ತಿರ ಇದೆ.", "Pustaka maralisuva sthala baagilina hattira ide.", "The book return point is near the door.", "You already borrowed the book and now need to hand it back. Which location label matters?"],
        ],
        turns: [
          ["Borrower", "ಪುಸ್ತಕವನ್ನು ಯಾವಾಗ ಮರಳಿಸಬೇಕು?", "Pustakavannu yaavaaga maralisabeku?", "When should I return the book?"],
          ["Librarian", "ಕೊನೆಯ ದಿನಾಂಕ ಚೀಟಿಯಲ್ಲಿದೆ.", "Koneya dinaanka cheetiyallide.", "The last date is printed on the slip."],
        ],
      },
    ],
  },
  {
    id: "gallery", title: "Visitor signs and captions", description: "Distinguish sign instructions from captions and find a place for belongings.",
    scenes: [
      {
        id: "gallery-rules", title: "Read the gallery rules",
        context: "A small gallery places its rules next to the exhibits. Spot the action in a prohibition, and notice which actions a separate sign allows.",
        entries: [
          ["ಮುಟ್ಟಬೇಡಿ", "Muttabedi", "Do not touch", "தொடாதீர்கள்", "ದಯವಿಟ್ಟು ಚಿತ್ರವನ್ನು ಮುಟ್ಟಬೇಡಿ.", "Dayavittu chitravannu muttabedi.", "Please do not touch the picture.", "You reach toward a framed picture and see an instruction to keep your hands off it. Which wording means this?"],
          ["ಛಾಯಾಚಿತ್ರ ತೆಗೆಯಬೇಡಿ", "Chhaayaachitra tegeyabedi", "Do not take photographs", "புகைப்படம் எடுக்காதீர்கள்", "ಈ ಕೊಠಡಿಯಲ್ಲಿ ಛಾಯಾಚಿತ್ರ ತೆಗೆಯಬೇಡಿ.", "Ee kothadiyalli chhaayaachitra tegeyabedi.", "Do not take photographs in this room.", "You can view the exhibit, but the sign asks you not to use your camera. Which instruction tells you that?"],
          ["ನಿಧಾನವಾಗಿ ನಡೆಯಿರಿ", "Nidhaanavaagi nadeyiri", "Walk slowly", "மெதுவாக நடக்கவும்", "ದಯವಿಟ್ಟು ಇಲ್ಲಿ ನಿಧಾನವಾಗಿ ನಡೆಯಿರಿ.", "Dayavittu illi nidhaanavaagi nadeyiri.", "Please walk slowly here.", "People are looking at paintings in a narrow room. Which instruction asks visitors to slow their pace?"],
        ],
        turns: [
          ["Visitor", "ಇಲ್ಲಿ ಛಾಯಾಚಿತ್ರ ತೆಗೆಯಬಹುದೇ?", "Illi chhaayaachitra tegeyabahude?", "May I take a photograph here?"],
          ["Attendant", "ಈ ಕೊಠಡಿಯಲ್ಲಿ ಛಾಯಾಚಿತ್ರ ತೆಗೆಯಬೇಡಿ.", "Ee kothadiyalli chhaayaachitra tegeyabedi.", "Do not take photographs in this room."],
        ],
      },
      {
        id: "caption-details", title: "Read an exhibit caption",
        context: "An object caption gives a title, describes what the object is made from, and sometimes attributes it. Use these fields to explain it to a companion.",
        entries: [
          ["ಕೃತಿಯ ಶೀರ್ಷಿಕೆ", "Krutiya sheershike", "Title of the work", "படைப்பின் தலைப்பு", "ಕೃತಿಯ ಶೀರ್ಷಿಕೆಯನ್ನು ಕೆಳಗೆ ನೋಡಿ.", "Krutiya sheershikeyannu kelage nodi.", "See the title of the work below.", "You want the name written for a painting. Which field on its caption gives you that name?"],
          ["ಕಲಾವಿದರ ಹೆಸರು", "Kalaavidara hesaru", "Artist's name", "கலைஞரின் பெயர்", "ಕಲಾವಿದರ ಹೆಸರು ಇಲ್ಲಿ ಇದೆ.", "Kalaavidara hesaru illi ide.", "The artist's name is here.", "A friend asks who made the painting. Which caption field will answer the question?"],
          ["ಮಣ್ಣಿನಿಂದ ಮಾಡಲಾಗಿದೆ", "Mannininda maadalaagide", "Made from clay / earth", "களிமண்ணால் செய்யப்பட்டது", "ಈ ಮಡಕೆ ಮಣ್ಣಿನಿಂದ ಮಾಡಲಾಗಿದೆ.", "Ee madake mannininda maadalaagide.", "This pot is made from clay.", "A label explains that a pot is made of clay instead of metal. Which phrase expresses that?"],
        ],
        turns: [
          ["Visitor", "ಈ ಮಡಕೆ ಯಾವುದರಿಂದ ಮಾಡಲಾಗಿದೆ?", "Ee madake yaavudarinda maadalaagide?", "What is this pot made of?"],
          ["Guide", "ಇದು ಮಣ್ಣಿನಿಂದ ಮಾಡಲಾಗಿದೆ.", "Idu mannininda maadalaagide.", "It is made from clay."],
        ],
      },
    ],
  },
  {
    id: "neighbour-notes", title: "Notes for neighbours", description: "Read short practical messages at home and respond with a clear action.",
    scenes: [
      {
        id: "delivery-note", title: "Interpret a delivery note",
        context: "A parcel arrives while you are away. A handwritten note may describe an action or a pickup location with very few words.",
        entries: [
          ["ಬಾಗಿಲ ಬಳಿ ಇಡಿ", "Baagila bali idi", "Leave it by the door", "கதவின் அருகே வைக்கவும்", "ಪೆಟ್ಟಿಗೆಯನ್ನು ಬಾಗಿಲ ಬಳಿ ಇಡಿ.", "Pettigeyannu baagila bali idi.", "Leave the box by the door.", "You want the courier to leave the box at your front door. Which request fits?"],
          ["ಪಕ್ಕದ ಮನೆಯವರು", "Pakkada maneyavaru", "The next-door neighbours", "பக்கத்து வீட்டுக்காரர்கள்", "ಪಕ್ಕದ ಮನೆಯವರು ಪೆಟ್ಟಿಗೆಯನ್ನು ತೆಗೆದುಕೊಂಡರು.", "Pakkada maneyavaru pettigeyannu tegedukondaru.", "The next-door neighbours took the box.", "The note says the people living immediately next door took the delivery. Which expression refers to them?"],
          ["ಮತ್ತೆ ಬರಲಾಗುವುದು", "Matte baralaaguvudu", "A return visit will be made", "மீண்டும் வருவார்கள்", "ನಾಳೆ ಬೆಳಿಗ್ಗೆ ಮತ್ತೆ ಬರಲಾಗುವುದು.", "Naale beligge matte baralaaguvudu.", "There will be another visit tomorrow morning.", "The courier did not complete the delivery today. Which formal wording tells you someone will return?"],
        ],
        turns: [
          ["Resident", "ಪಾರ್ಸಲ್ ಎಲ್ಲಿ ಇದೆ?", "Paarsal elli ide?", "Where is the parcel?"],
          ["Neighbour", "ಬಾಗಿಲ ಬಳಿ ಇಟ್ಟಿದ್ದಾರೆ.", "Baagila bali ittiddare.", "They left it by the door."],
        ],
      },
      {
        id: "maintenance-message", title: "Read a building maintenance message",
        context: "A notice on the staircase names a service, a temporary interruption, and a suggested action. You can explain the message to a neighbour.",
        entries: [
          ["ದುರಸ್ತಿ ನಡೆಯುತ್ತಿದೆ", "Durasti nadeyuttide", "Repairs are in progress", "பழுதுபார்க்கும் பணி நடைபெறுகிறது", "ಮೇಲ್ಮಹಡಿಯಲ್ಲಿ ದುರಸ್ತಿ ನಡೆಯುತ್ತಿದೆ.", "Melmahadeyalli durasti nadeyuttide.", "Repairs are in progress on the upper floor.", "The workers have already started fixing the upper floor. Which notice describes their work?"],
          ["ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ", "Taatkaalikavaagi nillisaalagide", "Temporarily stopped", "தற்காலிகமாக நிறுத்தப்பட்டுள்ளது", "ಲಿಫ್ಟ್ ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ.", "Lift taatkaalikavaagi nillisaalagide.", "The lift has been temporarily stopped.", "You learn that the lift is out of service for a short time. Which wording distinguishes that from a permanent closure?"],
          ["ಮೆಟ್ಟಿಲು ಬಳಸಿ", "Mettilu balasi", "Use the stairs", "படிக்கட்டைப் பயன்படுத்துங்கள்", "ಸದ್ಯಕ್ಕೆ ಮೆಟ್ಟಿಲು ಬಳಸಿ.", "Sadyakke mettilu balasi.", "Use the stairs for now.", "You still need to reach the upper floor. Which instruction gives an alternative to the lift?"],
        ],
        turns: [
          ["Resident", "ಲಿಫ್ಟ್ ಕೆಲಸ ಮಾಡುತ್ತಿದೆಯೇ?", "Lift kelasa maaduttideye?", "Is the lift working?"],
          ["Caretaker", "ಇಲ್ಲ. ಸದ್ಯಕ್ಕೆ ಮೆಟ್ಟಿಲು ಬಳಸಿ.", "Illa. Sadyakke mettilu balasi.", "No. Use the stairs for now."],
        ],
      },
    ],
  },
  {
    id: "print-and-correspondence", title: "Personal correspondence and print", description: "Recognise informal letter conventions and read short practical labels.",
    scenes: [
      {
        id: "personal-letter", title: "Begin and sign a personal letter",
        context: "A letter to a friend can be warmer than a workplace message. Notice which expressions open the letter, ask after the reader, and sign off.",
        entries: [
          ["ಪ್ರೀತಿಯ ಗೆಳೆಯ", "Preetiya geleya", "Dear friend", "அன்புள்ள நண்பனே", "ಪ್ರೀತಿಯ ಗೆಳೆಯ, ನಿನ್ನ ಪತ್ರ ಸಿಕ್ಕಿತು.", "Preetiya geleya, ninna patra sikkitu.", "Dear friend, I received your letter.", "Which expression can address a male friend at the beginning of a personal letter?"],
          ["ಮನೆಯವರೆಲ್ಲ ಹೇಗಿದ್ದಾರೆ", "Maneyavarella hegiddare", "How is everyone at home?", "வீட்டில் எல்லோரும் எப்படி இருக்கிறார்கள்?", "ಮನೆಯವರೆಲ್ಲ ಹೇಗಿದ್ದಾರೆ ಎಂದು ತಿಳಿಸು.", "Maneyavarella hegiddare endu tilisu.", "Let me know how everyone at home is.", "You want to ask after your friend's family as a group. Which wording does that?"],
          ["ಪ್ರೀತಿಯಿಂದ", "Preetiyinda", "With love", "அன்புடன்", "ಕೊನೆಯಲ್ಲಿ ಪ್ರೀತಿಯಿಂದ ಎಂದು ಬರೆದೆ.", "Koneyalli preetiyinda endu barede.", "I wrote 'with love' at the end.", "You want a warm sign-off before your name. Which expression belongs there?"],
        ],
        turns: [
          ["Writer", "ಮನೆಯವರೆಲ್ಲ ಹೇಗಿದ್ದಾರೆ?", "Maneyavarella hegiddare?", "How is everyone at home?"],
          ["Friend", "ಎಲ್ಲರೂ ಚೆನ್ನಾಗಿದ್ದಾರೆ. ನಿನ್ನ ಪತ್ರಕ್ಕೆ ಧನ್ಯವಾದ.", "Ellaroo chennaagiddare. Ninna patrakke dhanyavaada.", "Everyone is well. Thank you for your letter."],
        ],
      },
      {
        id: "packet-label", title: "Read a packet's date labels",
        context: "On a packet, one printed date tells when the product was made. Another wording tells when to use it by. Storage instructions describe where to keep it.",
        entries: [
          ["ತಯಾರಿಸಿದ ದಿನಾಂಕ", "Tayaarisida dinaanka", "Date of manufacture", "தயாரித்த தேதி", "ತಯಾರಿಸಿದ ದಿನಾಂಕ ಪ್ಯಾಕೆಟ್ಟಿನ ಹಿಂದೆ ಇದೆ.", "Tayaarisida dinaanka pyaakettina hinde ide.", "The manufacturing date is on the back of the packet.", "You want to know when a packet was made. Which label gives that information?"],
          ["ಈ ದಿನಾಂಕದೊಳಗೆ ಬಳಸಿ", "Ee dinaankadolage balasi", "Use by this date", "இந்தத் தேதிக்குள் பயன்படுத்தவும்", "ಪ್ಯಾಕೆಟ್ಟಿನ ಮೇಲೆ ಈ ದಿನಾಂಕದೊಳಗೆ ಬಳಸಿ ಎಂದು ಬರೆದಿದೆ.", "Pyaakettina mele ee dinaankadolage balasi endu baredide.", "The packet says 'use by this date'.", "Which phrase introduces a use-by date rather than the date of manufacture?"],
          ["ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ", "Ona sthaladalli idi", "Keep in a dry place", "உலர்ந்த இடத்தில் வைக்கவும்", "ತೆರೆದ ನಂತರ ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.", "Tereda nantara ona sthaladalli idi.", "After opening, keep it in a dry place.", "The label tells you to store the packet away from moisture. Which instruction is it?"],
        ],
        turns: [
          ["Shopper", "ಇದು ತಯಾರಿಸಿದ ದಿನಾಂಕವೇ?", "Idu tayaarisida dinaankave?", "Is this the manufacturing date?"],
          ["Clerk", "ಹೌದು. ಬಳಸುವ ಕೊನೆಯ ದಿನಾಂಕ ಬೇರೆ ಇದೆ.", "Haudu. Balasuva koneya dinaanka bere ide.", "Yes. The last date to use it is different."],
        ],
      },
    ],
  },
];

function makeLesson(scene: Scene): Lesson {
  const id = "kn-lit-" + scene.id;
  const vocab = scene.entries.map(([word, roman, meaning, tamil, example, exampleRoman, exampleMeaning], index) => ({
    id: id + "-term-" + (index + 1),
    word, roman, meaning, tamil, example, exampleRoman, exampleMeaning,
  }));
  return {
    id, title: scene.title, duration: 7, context: scene.context, vocab,
    reviewStatus: "needs-native-review",
    dialogue: scene.turns.map(([speaker, native, roman, meaning]) => ({ speaker, native, roman, meaning })),
    exercises: scene.entries.map((entry, index) => {
      const word = vocab[index];
      return {
        id: word.id + "-context",
        prompt: entry[7],
        options: [vocab[1].word, vocab[2].word, vocab[0].word],
        answer: word.word,
        explanation: word.exampleRoman + " means " + word.exampleMeaning,
      };
    }),
  };
}

export const kannadaLiteracy: Unit[] = sections.map((section, index) => ({
  id: "kn-lit-unit-" + section.id,
  number: index + 1,
  title: section.title,
  description: section.description,
  lessons: section.scenes.map(makeLesson),
}));
