import type { Lesson, Unit, Vocab } from "./content";

type Entry = [
  word: string, roman: string, meaning: string, tamil: string,
  example: string, exampleRoman: string, exampleMeaning: string,
  prompt: string,
];
type Line = [speaker: string, native: string, roman: string, english: string, tamil: string];
type Topic = {
  id: string;
  title: string;
  context: string;
  dialogue: [Line, Line];
  entries: [Entry, Entry, Entry, Entry];
};
type Section = { id: string; title: string; description: string; topics: Topic[] };

const sections: Section[] = [
  {
    id: "first-meetings", title: "First meetings", description: "Introduce yourself and make polite requests for clarification.",
    topics: [
      {
        id: "names", title: "Introduce yourself",
        context: "At an apartment gathering, introduce yourself before asking the other person's name. Nanna means my and nimma is the respectful form of your. Hesaru means name.",
        dialogue: [
          ["Host", "ನಿಮ್ಮ ಹೆಸರೇನು?", "Nimma hesarenu?", "What is your name?", "உங்கள் பெயர் என்ன?"],
          ["Guest", "ನನ್ನ ಹೆಸರು ಮೀರಾ.", "Nanna hesaru Meera.", "My name is Meera.", "என் பெயர் மீரா."],
        ],
        entries: [
          ["ಹೆಸರು", "Hesaru", "Name", "பெயர்", "ಅವಳ ಹೆಸರು ಆಶಾ.", "Avala hesaru Asha.", "Her name is Asha.", "A form asks what people call you. Which Kannada noun belongs in that field?"],
          ["ನನ್ನ ಹೆಸರು", "Nanna hesaru", "My name", "என் பெயர்", "ನನ್ನ ಹೆಸರು ಕಿರಣ್.", "Nanna hesaru Kiran.", "My name is Kiran.", "You would like to say ‘My name is Kiran’. Which opening goes before Kiran?"],
          ["ನಿಮ್ಮ ಹೆಸರೇನು?", "Nimma hesarenu?", "What is your name?", "உங்கள் பெயர் என்ன?", "ಕ್ಷಮಿಸಿ, ನಿಮ್ಮ ಹೆಸರೇನು?", "Kshamisi, nimma hesarenu?", "Excuse me, what is your name?", "You meet an older neighbour. How can you ask for their name respectfully?"],
          ["ನಾನು", "Naanu", "I", "நான்", "ನಾನು ಮೀರಾ.", "Naanu Meera.", "I am Meera.", "You are speaking about yourself as the person doing something. Which pronoun means ‘I’?"],
        ],
      },
      {
        id: "clarification", title: "Ask someone to slow down",
        context: "If a shopkeeper speaks too fast, start with kshamisi to get their attention, then use nidhaanavaagi heli. Heli is a polite way to ask someone to say something.",
        dialogue: [
          ["Learner", "ಕ್ಷಮಿಸಿ, ನಿಧಾನವಾಗಿ ಹೇಳಿ.", "Kshamisi, nidhaanavaagi heli.", "Excuse me, please say it slowly.", "மன்னிக்கவும், மெதுவாகச் சொல்லுங்கள்."],
          ["Shopkeeper", "ಸರಿ, ಮತ್ತೊಮ್ಮೆ ಹೇಳುತ್ತೇನೆ.", "Sari, mattomme heluttene.", "Okay, I’ll say it again.", "சரி, மீண்டும் சொல்கிறேன்."],
        ],
        entries: [
          ["ಕ್ಷಮಿಸಿ", "Kshamisi", "Excuse me / sorry", "மன்னிக்கவும்", "ಕ್ಷಮಿಸಿ, ಇದು ನಿಮ್ಮ ಚೀಲವೇ?", "Kshamisi, idu nimma cheelave?", "Excuse me, is this your bag?", "You need to get a stranger’s attention without sounding abrupt. Which expression can you use first?"],
          ["ನಿಧಾನವಾಗಿ ಹೇಳಿ", "Nidhaanavaagi heli", "Please say it slowly", "மெதுவாகச் சொல்லுங்கள்", "ದಯವಿಟ್ಟು ನಿಧಾನವಾಗಿ ಹೇಳಿ.", "Dayavittu nidhaanavaagi heli.", "Please say it slowly.", "You caught the words but they came too quickly. Which request addresses the speed?"],
          ["ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ", "Mattomme heli", "Please say it again", "மீண்டும் சொல்லுங்கள்", "ಆ ಸಂಖ್ಯೆಯನ್ನು ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ.", "Aa sankhyeyannu mattomme heli.", "Please say that number again.", "Background noise covered one number. Which request asks for another repetition?"],
          ["ಅರ್ಥವಾಗಲಿಲ್ಲ", "Arthavaagalilla", "I did not understand", "புரியவில்லை", "ಆ ಮಾತು ನನಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ.", "Aa maatu nanage arthavaagalilla.", "I did not understand those words.", "You heard the sentence clearly, but its meaning was unclear. What can you say about your understanding?"],
        ],
      },
    ],
  },
  {
    id: "schedules", title: "Days and appointments", description: "Make plans for a day and ask when an event starts.",
    topics: [
      {
        id: "relative-days", title: "Choose a day to meet",
        context: "When arranging a visit, name the day before adding the action. Ivattu means today, naale means tomorrow, and ninne means yesterday.",
        dialogue: [
          ["Anu", "ಇವತ್ತು ಬರ್ತೀರಾ?", "Ivattu barteera?", "Are you coming today?", "இன்று வருகிறீர்களா?"],
          ["Dev", "ಇಲ್ಲ, ನಾಳೆ ಬರ್ತೀನಿ.", "Illa, naale barteeni.", "No, I’ll come tomorrow.", "இல்லை, நாளை வருவேன்."],
        ],
        entries: [
          ["ಇವತ್ತು", "Ivattu", "Today", "இன்று", "ಇವತ್ತು ಮಳೆ ಬರುತ್ತಿದೆ.", "Ivattu male baruttide.", "It is raining today.", "A friend asks if you are free on the current day. Which word do you expect to hear?"],
          ["ನಾಳೆ", "Naale", "Tomorrow", "நாளை", "ನಾಳೆ ಶಾಲೆ ಇದೆ.", "Naale shaale ide.", "There is school tomorrow.", "You want to meet the day after today. Which day word should begin your reply?"],
          ["ನಿನ್ನೆ", "Ninne", "Yesterday", "நேற்று", "ನಿನ್ನೆ ನಾನು ಮನೆಯಲ್ಲಿ ಇದ್ದೆ.", "Ninne naanu maneyalli idde.", "Yesterday I was at home.", "You are explaining what you did one day before today. Which word sets that time?"],
          ["ಸಂಜೆ", "Sanje", "Evening", "மாலை", "ಸಂಜೆ ಮನೆಗೆ ಬರುತ್ತೇನೆ.", "Sanje manege baruttene.", "I will come home in the evening.", "You finish work at six and plan to meet later that day. Which time-of-day word fits?"],
        ],
      },
      {
        id: "time", title: "Find out when it starts",
        context: "Use yaavaaga for a general ‘when’ question. Ask eshtu gantége when you need the clock time. The ending -ge marks the time in the answer.",
        dialogue: [
          ["Student", "ತರಗತಿ ಎಷ್ಟು ಗಂಟೆಗೆ ಶುರುವಾಗುತ್ತದೆ?", "Taragati eshtu gantege shuruvaaguttade?", "What time does the class start?", "வகுப்பு எத்தனை மணிக்குத் தொடங்கும்?"],
          ["Teacher", "ಒಂಬತ್ತು ಗಂಟೆಗೆ.", "Ombattu gantege.", "At nine o’clock.", "ஒன்பது மணிக்கு."],
        ],
        entries: [
          ["ಯಾವಾಗ", "Yaavaaga", "When", "எப்போது", "ನೀವು ಯಾವಾಗ ಬರುತ್ತೀರಿ?", "Neevu yaavaaga barutteeri?", "When are you coming?", "You would accept a day or a time as an answer. Which general question word should you use?"],
          ["ಎಷ್ಟು ಗಂಟೆಗೆ", "Eshtu gantege", "At what time", "எத்தனை மணிக்கு", "ಬಸ್ ಎಷ್ಟು ಗಂಟೆಗೆ ಬರುತ್ತದೆ?", "Bus eshtu gantege baruttade?", "What time does the bus come?", "You specifically need the hour a bus arrives. Which Kannada phrase asks for a clock time?"],
          ["ಒಂಬತ್ತು ಗಂಟೆಗೆ", "Ombattu gantege", "At nine o’clock", "ஒன்பது மணிக்கு", "ಅಂಗಡಿ ಒಂಬತ್ತು ಗಂಟೆಗೆ ತೆರೆಯುತ್ತದೆ.", "Angadi ombattu gantege tereyuttade.", "The shop opens at nine o’clock.", "A shop opens when the clock shows 9:00. Which phrase tells your friend when to arrive?"],
          ["ಬೆಳಿಗ್ಗೆ", "Beligge", "In the morning", "காலையில்", "ಬೆಳಿಗ್ಗೆ ಕಾಫಿ ಕುಡಿಯುತ್ತೇನೆ.", "Beligge kaafi kudiyuttene.", "I drink coffee in the morning.", "Which word distinguishes an appointment before noon from one in the evening?"],
        ],
      },
    ],
  },
  {
    id: "ordering-meals", title: "At a restaurant", description: "Talk about meal preferences and pay before leaving.",
    topics: [
      {
        id: "meal-preferences", title: "Order a mild meal",
        context: "Use beku after a dish to say you want it. Beda declines an item, and kadime is useful when asking for a smaller amount of something.",
        dialogue: [
          ["Server", "ಏನು ಬೇಕು?", "Enu beku?", "What would you like?", "என்ன வேண்டும்?"],
          ["Diner", "ದೋಸೆ ಬೇಕು. ಖಾರ ಕಡಿಮೆ ಇರಲಿ.", "Dose beku. Khaara kadime irali.", "I’d like a dosa. Please make it mild.", "தோசை வேண்டும். காரம் குறைவாக இருக்கட்டும்."],
        ],
        entries: [
          ["ದೋಸೆ", "Dose", "Dosa", "தோசை", "ಒಂದು ದೋಸೆ ಕೊಡಿ.", "Ondu dose kodi.", "Please give me one dosa.", "The server offers a thin savoury pancake. Which menu word names it?"],
          ["ಬೇಕಿಲ್ಲ", "Bekilla", "I don’t need it", "தேவையில்லை", "ನನಗೆ ಸಕ್ಕರೆ ಬೇಕಿಲ್ಲ.", "Nanage sakkare bekilla.", "I don’t need sugar.", "The server is about to add sugar and you do not need any. Which phrase declines it?"],
          ["ಖಾರ ಕಡಿಮೆ", "Khaara kadime", "Less spicy", "காரம் குறைவாக", "ಪಲ್ಯದಲ್ಲಿ ಖಾರ ಕಡಿಮೆ ಇರಲಿ.", "Palyadalli khaara kadime irali.", "Please use less spice in the vegetable dish.", "You want the same dish with a milder level of heat. What should you ask for?"],
          ["ಮೊಸರು", "Mosaru", "Curd / yogurt", "தயிர்", "ಊಟದ ಜೊತೆ ಮೊಸರು ಕೊಡಿ.", "Ootada jote mosaru kodi.", "Please serve curd with the meal.", "You want a bowl of plain yogurt with lunch. Which Kannada word names it?"],
        ],
      },
      {
        id: "restaurant-bill", title: "Get the bill and pay",
        context: "After eating, ask for the bill with bill kodi. Use hana in questions about money, and ulida hana when asking about money owed back to you.",
        dialogue: [
          ["Diner", "ಬಿಲ್ ಕೊಡಿ. ಕಾರ್ಡ್ ಬಳಸಬಹುದಾ?", "Bill kodi. Card balasabahudaa?", "Please bring the bill. Can I use a card?", "பில் கொடுங்கள். அட்டையைப் பயன்படுத்தலாமா?"],
          ["Server", "ಹೌದು, ಕಾರ್ಡ್ ಬಳಸಬಹುದು.", "Haudu, card balasabahudu.", "Yes, you can use a card.", "ஆம், அட்டையைப் பயன்படுத்தலாம்."],
        ],
        entries: [
          ["ಬಿಲ್ ಕೊಡಿ", "Bill kodi", "Please give me the bill", "பில் கொடுங்கள்", "ಊಟ ಆಯಿತು, ಬಿಲ್ ಕೊಡಿ.", "Oota aayitu, bill kodi.", "We have finished eating. Please give us the bill.", "Everyone has finished and you want to see the total. What can you say to the server?"],
          ["ಕಾರ್ಡ್ ಬಳಸಬಹುದಾ?", "Card balasabahudaa?", "Can I use a card?", "அட்டையைப் பயன்படுத்தலாமா?", "ಇಲ್ಲಿ ಕಾರ್ಡ್ ಬಳಸಬಹುದಾ?", "Illi card balasabahudaa?", "Can I use a card here?", "You have no cash and want to know whether card payment is accepted. Which question fits?"],
          ["ನಗದು", "Nagadu", "Cash", "ரொக்கம்", "ನನ್ನ ಬಳಿ ನಗದು ಇದೆ.", "Nanna bali nagadu ide.", "I have cash with me.", "The bill cannot be paid electronically. Which word means physical money?"],
          ["ಉಳಿದ ಹಣ", "Ulida hana", "Remaining money / change", "மீதிப் பணம்", "ಉಳಿದ ಹಣ ಕೊಡಿ.", "Ulida hana kodi.", "Please give me the change.", "The bill was eighty and you handed over a hundred. Which phrase describes the twenty owed back?"],
        ],
      },
    ],
  },
  {
    id: "getting-around", title: "Getting around town", description: "Interpret directions and buy tickets for a trip.",
    topics: [
      {
        id: "turns", title: "Follow a short route",
        context: "When someone points along a road, nera means straight. Edakke and balakke include the direction suffix and tell you where to turn.",
        dialogue: [
          ["Visitor", "ಅಂಚೆ ಕಚೇರಿಗೆ ಹೇಗೆ ಹೋಗುವುದು?", "Anche kacherige hege hoguvudu?", "How do I get to the post office?", "அஞ்சல் அலுவலகத்துக்கு எப்படிப் போவது?"],
          ["Local", "ನೇರ ಹೋಗಿ, ನಂತರ ಎಡಕ್ಕೆ ತಿರುಗಿ.", "Nera hogi, nantara edakke tirugi.", "Go straight, then turn left.", "நேராகச் சென்று, பிறகு இடதுபுறம் திரும்புங்கள்."],
        ],
        entries: [
          ["ನೇರ ಹೋಗಿ", "Nera hogi", "Go straight", "நேராகச் செல்லுங்கள்", "ಸಿಗ್ನಲ್ ತನಕ ನೇರ ಹೋಗಿ.", "Signal tanaka nera hogi.", "Go straight until the traffic light.", "The local says to stay on this road and avoid any turns. Which instruction matches?"],
          ["ಎಡಕ್ಕೆ", "Edakke", "To the left", "இடதுபுறம்", "ಮೊದಲ ರಸ್ತೆಯಲ್ಲಿ ಎಡಕ್ಕೆ ತಿರುಗಿ.", "Modala rasteyalli edakke tirugi.", "Turn left at the first street.", "Your destination is on the left after the first corner. Which directional word identifies the turn?"],
          ["ಬಲಕ್ಕೆ", "Balakke", "To the right", "வலதுபுறம்", "ಸೇತುವೆಯ ನಂತರ ಬಲಕ್ಕೆ ತಿರುಗಿ.", "Setuveya nantara balakke tirugi.", "Turn right after the bridge.", "Which word distinguishes a right turn from a left turn in a route instruction?"],
          ["ನಂತರ", "Nantara", "After / then", "பிறகு", "ಊಟದ ನಂತರ ಹೋಗೋಣ.", "Ootada nantara hogona.", "Let’s go after the meal.", "You hear two instructions in order and the second follows later. Which word signals the sequence?"],
        ],
      },
      {
        id: "bus-ticket", title: "Buy a bus ticket",
        context: "On a bus, name the destination and how many tickets you need. Ondu means one, and eradu means two. Kodi makes your request polite.",
        dialogue: [
          ["Passenger", "ಮೈಸೂರಿಗೆ ಒಂದು ಟಿಕೆಟ್ ಕೊಡಿ.", "Mysurige ondu ticket kodi.", "One ticket to Mysuru, please.", "மைசூருக்கு ஒரு பயணச்சீட்டு கொடுங்கள்."],
          ["Conductor", "ಇಗೋ, ನಿಮ್ಮ ಟಿಕೆಟ್.", "Igo, nimma ticket.", "Here is your ticket.", "இதோ, உங்கள் பயணச்சீட்டு."],
        ],
        entries: [
          ["ಒಂದು ಟಿಕೆಟ್", "Ondu ticket", "One ticket", "ஒரு பயணச்சீட்டு", "ನನಗೆ ಒಂದು ಟಿಕೆಟ್ ಬೇಕು.", "Nanage ondu ticket beku.", "I need one ticket.", "You are travelling alone. Which quantity should you give the conductor?"],
          ["ಎರಡು ಟಿಕೆಟ್", "Eradu ticket", "Two tickets", "இரண்டு பயணச்சீட்டுகள்", "ನಮಗೆ ಎರಡು ಟಿಕೆಟ್ ಕೊಡಿ.", "Namage eradu ticket kodi.", "Please give us two tickets.", "You are paying for yourself and a friend. Which phrase supplies the total number of tickets?"],
          ["ಮುಂದಿನ ನಿಲ್ದಾಣ", "Mundina nildaana", "The next stop", "அடுத்த நிறுத்தம்", "ಮುಂದಿನ ನಿಲ್ದಾಣ ಯಾವುದು?", "Mundina nildaana yaavudu?", "What is the next stop?", "You want to know the very next place where the bus will stop. Which phrase identifies it?"],
          ["ಇಲ್ಲಿ ಇಳಿಯುತ್ತೇನೆ", "Illi iliyuttene", "I will get off here", "இங்கே இறங்குவேன்", "ನಾನು ಇಲ್ಲಿ ಇಳಿಯುತ್ತೇನೆ.", "Naanu illi iliyuttene.", "I will get off here.", "You have reached your destination. How do you tell a fellow passenger that you are getting off at this stop?"],
        ],
      },
    ],
  },
  {
    id: "sizing-and-colors", title: "Buying clothes", description: "Ask for a size, find a colour, and try an item before paying.",
    topics: [
      {
        id: "clothes-size", title: "Ask for a different size",
        context: "Use dodda for large and chikka for small. Both go before the item or size. Swalpa means a little, as in swalpa dodda.",
        dialogue: [
          ["Customer", "ಸ್ವಲ್ಪ ದೊಡ್ಡ ಗಾತ್ರ ಇದೆಯಾ?", "Swalpa dodda gaatra ideyaa?", "Is there a slightly larger size?", "கொஞ்சம் பெரிய அளவு இருக்கிறதா?"],
          ["Clerk", "ಹೌದು, ಈ ಅಂಗಿ ನೋಡಿ.", "Haudu, ee angi nodi.", "Yes, look at this shirt.", "ஆம், இந்தச் சட்டையைப் பாருங்கள்."],
        ],
        entries: [
          ["ಗಾತ್ರ", "Gaatra", "Size", "அளவு", "ಇದು ಯಾವ ಗಾತ್ರ?", "Idu yaava gaatra?", "What size is this?", "A label shows whether a shirt is small or large. Which Kannada noun are you asking about?"],
          ["ದೊಡ್ಡ", "Dodda", "Large", "பெரிய", "ದೊಡ್ಡ ಚೀಲ ಬೇಕು.", "Dodda cheela beku.", "I want a large bag.", "Your existing bag cannot fit your books. Which adjective requests a bigger one?"],
          ["ಚಿಕ್ಕ", "Chikka", "Small", "சிறிய", "ಚಿಕ್ಕ ಅಂಗಿ ಇದೆಯಾ?", "Chikka angi ideyaa?", "Is there a small shirt?", "An adult-sized shirt does not fit the child. Which Kannada adjective requests a smaller shirt?"],
          ["ಅಂಗಿ", "Angi", "Shirt", "சட்டை", "ಈ ಅಂಗಿ ಚೆನ್ನಾಗಿದೆ.", "Ee angi chennaagide.", "This shirt is nice.", "You are looking at a collared top with buttons. Which noun identifies the item?"],
        ],
      },
      {
        id: "colors-and-fit", title: "Pick a colour and try it on",
        context: "Put the colour before the clothing item. Use haaki nodabahudaa to ask if you can try wearing something.",
        dialogue: [
          ["Customer", "ನೀಲಿ ಅಂಗಿ ಹಾಕಿ ನೋಡಬಹುದಾ?", "Neeli angi haaki nodabahudaa?", "Can I try on the blue shirt?", "நீலச் சட்டையை அணிந்து பார்க்கலாமா?"],
          ["Clerk", "ಹೌದು, ಹಾಕಿ ನೋಡಿ.", "Haudu, haaki nodi.", "Yes, try it on.", "ஆம், அணிந்து பாருங்கள்."],
        ],
        entries: [
          ["ನೀಲಿ", "Neeli", "Blue", "நீலம்", "ನೀಲಿ ಚೀಲ ತೋರಿಸಿ.", "Neeli cheela torisi.", "Please show me the blue bag.", "You want the same colour as a clear daytime sky. Which colour word should you use?"],
          ["ಕೆಂಪು", "Kempu", "Red", "சிவப்பு", "ಕೆಂಪು ಹೂವು ಬೇಕು.", "Kempu hoovu beku.", "I want a red flower.", "The customer wants a flower the colour of a ripe tomato. Which adjective fits?"],
          ["ಕಪ್ಪು", "Kappu", "Black", "கருப்பு", "ಕಪ್ಪು ಬಣ್ಣ ಇದೆಯಾ?", "Kappu banna ideyaa?", "Is black available?", "The dress code asks for the darkest neutral colour. Which Kannada word names it?"],
          ["ಹಾಕಿ ನೋಡಬಹುದಾ?", "Haaki nodabahudaa?", "Can I try it on?", "அணிந்து பார்க்கலாமா?", "ಈ ಅಂಗಿ ಹಾಕಿ ನೋಡಬಹುದಾ?", "Ee angi haaki nodabahudaa?", "Can I try on this shirt?", "You have found a shirt but want to check the fit before buying. What should you ask?"],
        ],
      },
    ],
  },
  {
    id: "house-and-weather", title: "Home and weather", description: "Describe where things are and prepare for changing weather.",
    topics: [
      {
        id: "where-objects-are", title: "Find something at home",
        context: "Position words often follow a noun in a possessive form. For example, mejina mele means ‘on the table’, and mejina kelage means ‘under the table’.",
        dialogue: [
          ["Guest", "ಕೀಲಿ ಎಲ್ಲಿದೆ?", "Keeli ellide?", "Where is the key?", "சாவி எங்கே இருக்கிறது?"],
          ["Host", "ಮೇಜಿನ ಮೇಲೆ ಇದೆ.", "Mejina mele ide.", "It is on the table.", "மேசையின் மேல் இருக்கிறது."],
        ],
        entries: [
          ["ಕೀಲಿ", "Keeli", "Key", "சாவி", "ಬಾಗಿಲಿನ ಕೀಲಿ ಎಲ್ಲಿದೆ?", "Baagilina keeli ellide?", "Where is the door key?", "You need to unlock the front door. Which Kannada word names the missing object?"],
          ["ಮೇಲೆ", "Mele", "On top / above", "மேல்", "ಪುಸ್ತಕ ಮೇಜಿನ ಮೇಲೆ ಇದೆ.", "Pustaka mejina mele ide.", "The book is on the table.", "A book is resting on the upper surface of a table. Which position word describes it?"],
          ["ಕೆಳಗೆ", "Kelage", "Under / below", "கீழே", "ಚೆಂಡು ಕುರ್ಚಿಯ ಕೆಳಗೆ ಇದೆ.", "Chendu kurchiya kelage ide.", "The ball is under the chair.", "To retrieve a ball, you have to look underneath a chair. Which position word gives that instruction?"],
          ["ಒಳಗೆ", "Olage", "Inside", "உள்ளே", "ಕೀಲಿ ಚೀಲದ ಒಳಗೆ ಇದೆ.", "Keeli cheelada olage ide.", "The key is inside the bag.", "The key cannot be seen until you open the bag. Which word describes where it is?"],
        ],
      },
      {
        id: "rain-and-heat", title: "Talk about the weather",
        context: "Male means rain. When rain is falling now, say male baruttide. Carrying a chhatri is useful if dark clouds are approaching.",
        dialogue: [
          ["Sibling", "ಹೊರಗೆ ಮಳೆ ಬರುತ್ತಿದೆ.", "Horage male baruttide.", "It is raining outside.", "வெளியே மழை பெய்கிறது."],
          ["Learner", "ಹಾಗಾದರೆ ಛತ್ರಿ ತೆಗೆದುಕೊಂಡು ಹೋಗುತ್ತೇನೆ.", "Haagaadare chhatri tegedukondu hoguttene.", "Then I’ll take an umbrella.", "அப்படியென்றால் குடையை எடுத்துச் செல்கிறேன்."],
        ],
        entries: [
          ["ಮಳೆ", "Male", "Rain", "மழை", "ಇವತ್ತು ಮಳೆ ಬರುತ್ತದೆ.", "Ivattu male baruttade.", "It will rain today.", "The forecast says water will fall from clouds. Which Kannada noun names that weather?"],
          ["ಛತ್ರಿ", "Chhatri", "Umbrella", "குடை", "ಛತ್ರಿ ಮನೆಯಲ್ಲಿ ಇದೆ.", "Chhatri maneyalli ide.", "The umbrella is at home.", "You forgot something that opens above your head to keep you dry. What is its Kannada name?"],
          ["ಬಿಸಿಲು", "Bisilu", "Sunshine / heat from the sun", "வெயில்", "ಇವತ್ತು ಬಿಸಿಲು ಜಾಸ್ತಿ.", "Ivattu bisilu jaasti.", "The sun is very strong today.", "Shade is hard to find and the sunlight is intense. Which word describes the heat from the sun?"],
          ["ಚಳಿ", "Chali", "Cold weather / coldness", "குளிர்", "ರಾತ್ರಿ ಚಳಿ ಇರುತ್ತದೆ.", "Raatri chali iruttade.", "It will be cold at night.", "The night air makes you reach for a sweater. Which Kannada word describes the condition?"],
        ],
      },
    ],
  },
  {
    id: "phone-and-plans", title: "Phone calls and invitations", description: "Arrange a callback and respond to a social invitation.",
    topics: [
      {
        id: "callback", title: "Arrange a callback",
        context: "Say later with aamele. The polite imperative maadi is often attached to a borrowed English word, as in call maadi.",
        dialogue: [
          ["Caller", "ಈಗ ಮಾತಾಡಬಹುದಾ?", "Eega maataadabahudaa?", "Can we talk now?", "இப்போது பேசலாமா?"],
          ["Receiver", "ಈಗ ಆಗುವುದಿಲ್ಲ. ಆಮೇಲೆ ಕರೆ ಮಾಡಿ.", "Eega aaguvudilla. Aamele kare maadi.", "I can’t now. Please call later.", "இப்போது முடியாது. பிறகு அழையுங்கள்."],
        ],
        entries: [
          ["ಈಗ", "Eega", "Now", "இப்போது", "ಈಗ ಮನೆಗೆ ಹೋಗೋಣ.", "Eega manege hogona.", "Let’s go home now.", "A caller wants to talk immediately. Which time word would signal that?"],
          ["ಆಮೇಲೆ", "Aamele", "Later / afterwards", "பிறகு", "ಆಮೇಲೆ ಮಾತಾಡೋಣ.", "Aamele maataadona.", "Let’s talk later.", "You are busy during the call but free later in the day. Which word proposes a later time?"],
          ["ಕರೆ ಮಾಡಿ", "Kare maadi", "Please call", "அழையுங்கள்", "ನಾಳೆ ನನಗೆ ಕರೆ ಮಾಡಿ.", "Naale nanage kare maadi.", "Please call me tomorrow.", "You want someone to phone you tomorrow. Which instruction asks for the call?"],
          ["ಮಾತಾಡಬಹುದಾ?", "Maataadabahudaa?", "Can we talk?", "பேசலாமா?", "ಎರಡು ನಿಮಿಷ ಮಾತಾಡಬಹುದಾ?", "Eradu nimisha maataadabahudaa?", "Can we talk for two minutes?", "You have reached a busy person and want to check if there is time to speak. Which question fits?"],
        ],
      },
      {
        id: "invitations", title: "Accept or decline an invitation",
        context: "Use barteeni in informal spoken Kannada to say you will come. For a polite reply when you are unavailable, state your availability and thank the host.",
        dialogue: [
          ["Host", "ಭಾನುವಾರ ಊಟಕ್ಕೆ ಬರ್ತೀರಾ?", "Bhaanuvaara ootakke barteera?", "Will you come for lunch on Sunday?", "ஞாயிற்றுக்கிழமை உணவுக்கு வருவீர்களா?"],
          ["Guest", "ಹೌದು, ಬರ್ತೀನಿ. ಧನ್ಯವಾದ.", "Haudu, barteeni. Dhanyavaada.", "Yes, I’ll come. Thank you.", "ஆம், வருவேன். நன்றி."],
        ],
        entries: [
          ["ಭಾನುವಾರ", "Bhaanuvaara", "Sunday", "ஞாயிற்றுக்கிழமை", "ಭಾನುವಾರ ರಜೆ ಇದೆ.", "Bhaanuvaara raje ide.", "Sunday is a day off.", "The host proposes the day immediately after Saturday. Which weekday word is that?"],
          ["ಊಟಕ್ಕೆ", "Ootakke", "For a meal", "உணவுக்கு", "ನಮ್ಮ ಮನೆಗೆ ಊಟಕ್ಕೆ ಬನ್ನಿ.", "Namma manege ootakke banni.", "Please come to our home for a meal.", "You are inviting a friend to your home specifically to eat. Which word expresses that purpose?"],
          ["ಬರ್ತೀನಿ", "Barteeni", "I’ll come", "வருவேன்", "ನಾನು ಐದು ಗಂಟೆಗೆ ಬರ್ತೀನಿ.", "Naanu aidu gantege barteeni.", "I’ll come at five o’clock.", "You want to accept and confirm that you personally will come. Which reply works?"],
          ["ಬರಲು ಆಗುವುದಿಲ್ಲ", "Baralu aaguvudilla", "I can’t come", "வர முடியாது", "ನಾಳೆ ಬರಲು ಆಗುವುದಿಲ್ಲ.", "Naale baralu aaguvudilla.", "I can’t come tomorrow.", "You have a prior commitment and need to decline. How can you say that attending is not possible?"],
        ],
      },
    ],
  },
  {
    id: "work-and-study", title: "Work and study", description: "Ask for help with a task and talk about class.",
    topics: [
      {
        id: "help-at-work", title: "Ask for help at work",
        context: "Ask sahaaya maadabahudaa if someone can help. To locate the problem, identify the kelasa, or task, and mention what should be shown.",
        dialogue: [
          ["Colleague", "ಈ ಕೆಲಸಕ್ಕೆ ಸಹಾಯ ಮಾಡಬಹುದಾ?", "Ee kelasakke sahaaya maadabahudaa?", "Can you help with this task?", "இந்த வேலைக்கு உதவ முடியுமா?"],
          ["Teammate", "ಸರಿ, ಸಮಸ್ಯೆ ತೋರಿಸಿ.", "Sari, samasye torisi.", "Okay, show me the problem.", "சரி, பிரச்சினையைக் காட்டுங்கள்."],
        ],
        entries: [
          ["ಸಹಾಯ", "Sahaaya", "Help", "உதவி", "ನನಗೆ ಸಹಾಯ ಬೇಕು.", "Nanage sahaaya beku.", "I need help.", "Someone is stuck and needs assistance. Which noun can complete a sentence meaning ‘I need help’?"],
          ["ಕೆಲಸ", "Kelasa", "Work / task", "வேலை", "ಈ ಕೆಲಸ ಮುಗಿಯಿತು.", "Ee kelasa mugiyitu.", "This task is finished.", "You completed an assignment at work. Which word describes the task you finished?"],
          ["ಸಮಸ್ಯೆ", "Samasye", "Problem", "பிரச்சினை", "ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಸಮಸ್ಯೆ ಇದೆ.", "Computer-nalli samasye ide.", "There is a problem with the computer.", "Your software has an issue. Which Kannada noun refers to the problem?"],
          ["ತೋರಿಸಿ", "Torisi", "Please show me", "காட்டுங்கள்", "ದಾರಿ ತೋರಿಸಿ.", "Daari torisi.", "Please show me the way.", "You need a coworker to point out the error on a screen. Which polite command asks them to show it?"],
        ],
      },
      {
        id: "classroom", title: "Follow classroom instructions",
        context: "Many classroom instructions end in -i for polite address. Odi means read and bareyiri means write. Use keliri if you are asking someone to listen.",
        dialogue: [
          ["Teacher", "ಈ ಸಾಲು ಓದಿ.", "Ee saalu odi.", "Please read this line.", "இந்த வரியைப் படியுங்கள்."],
          ["Student", "ಸರಿ, ನಂತರ ಬರೆಯಬೇಕಾ?", "Sari, nantara bareyabekaa?", "Okay, should I write it afterwards?", "சரி, பிறகு எழுத வேண்டுமா?"],
        ],
        entries: [
          ["ಓದಿ", "Odi", "Please read", "படியுங்கள்", "ಮೊದಲ ಪುಟ ಓದಿ.", "Modala puta odi.", "Please read the first page.", "The teacher wants the student to read a page, with no writing yet. Which verb gives this direction?"],
          ["ಬರೆಯಿರಿ", "Bareyiri", "Please write", "எழுதுங்கள்", "ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ.", "Nimma hesaru bareyiri.", "Please write your name.", "A form requires writing your name by hand. Which polite instruction would appear on it?"],
          ["ಕೇಳಿರಿ", "Keliri", "Please listen", "கேளுங்கள்", "ಈ ಹಾಡು ಕೇಳಿರಿ.", "Ee haadu keliri.", "Please listen to this song.", "Before the audio plays, the teacher asks students to pay attention to the sound. Which word is appropriate?"],
          ["ಪುಟ", "Puta", "Page", "பக்கம்", "ಐದನೇ ಪುಟ ತೆರೆಯಿರಿ.", "Aidane puta tereyiri.", "Please open the fifth page.", "A teacher specifies the fifth part of a book you turn one at a time. Which word is being numbered?"],
        ],
      },
    ],
  },
  {
    id: "local-services", title: "Local services", description: "Handle a parcel and ask how a payment can be made.",
    topics: [
      {
        id: "posting-a-parcel", title: "Send a parcel",
        context: "At the post office, explain where the parcel needs to go. Kaluhisi means send, and vilasa is the address to write clearly on the label.",
        dialogue: [
          ["Customer", "ಈ ಪಾರ್ಸೆಲ್ ಕಳುಹಿಸಬೇಕು.", "Ee parcel kaluhisabeku.", "I need to send this parcel.", "இந்தப் பார்சலை அனுப்ப வேண்டும்."],
          ["Clerk", "ಇಲ್ಲಿ ವಿಳಾಸ ಬರೆಯಿರಿ.", "Illi vilaasa bareyiri.", "Please write the address here.", "முகவரியை இங்கே எழுதுங்கள்."],
        ],
        entries: [
          ["ಪಾರ್ಸೆಲ್", "Parcel", "Parcel", "பார்சல்", "ಈ ಪಾರ್ಸೆಲ್ ಬೆಂಗಳೂರಿಗೆ ಹೋಗಬೇಕು.", "Ee parcel Bengaloorige hogabeku.", "This parcel needs to go to Bengaluru.", "What should you call the wrapped package you want to send to a friend?"],
          ["ಕಳುಹಿಸಬೇಕು", "Kaluhisabeku", "Need to send", "அனுப்ப வேண்டும்", "ನನಗೆ ಪತ್ರ ಕಳುಹಿಸಬೇಕು.", "Nanage patra kaluhisabeku.", "I need to send a letter.", "You explain your purpose at the counter before handing over a letter. Which phrase says what needs to happen to it?"],
          ["ವಿಳಾಸ", "Vilaasa", "Address", "முகவரி", "ನನ್ನ ವಿಳಾಸ ಇಲ್ಲಿದೆ.", "Nanna vilaasa illide.", "My address is here.", "The clerk needs the street, house number, and city where the parcel should be delivered. Which noun groups all those details?"],
          ["ತೂಕ", "Tooka", "Weight", "எடை", "ಪಾರ್ಸೆಲ್‌ನ ತೂಕ ಎಷ್ಟು?", "Parcel-na tooka eshtu?", "How much does the parcel weigh?", "The fee depends on how heavy the parcel is. Which word names the quantity the clerk measures?"],
        ],
      },
      {
        id: "digital-payment", title: "Check whether a payment went through",
        context: "HaNa paavati means payment. Use aagide when you are checking whether a transaction is complete. Rasheedi is the receipt the shop can give you.",
        dialogue: [
          ["Buyer", "ಪಾವತಿ ಆಗಿದೆಯಾ?", "Paavati aagideyaa?", "Has the payment gone through?", "கட்டணம் செலுத்தப்பட்டதா?"],
          ["Seller", "ಹೌದು. ಇಗೋ ರಸೀದಿ.", "Haudu. Igo rasheedi.", "Yes. Here is the receipt.", "ஆம். இதோ ரசீது."],
        ],
        entries: [
          ["ಪಾವತಿ", "Paavati", "Payment", "கட்டணம் செலுத்துதல்", "ಪಾವತಿ ಆಗಿದೆ.", "Paavati aagide.", "The payment is complete.", "Your payment app is processing a transaction. Which Kannada word names the act of paying?"],
          ["ರಸೀದಿ", "Rasheedi", "Receipt", "ரசீது", "ರಸೀದಿ ಬೇಕು.", "Rasheedi beku.", "I need the receipt.", "You want written proof that the shop received your money. Which document do you request?"],
          ["ಸಂಖ್ಯೆ", "Sankhye", "Number", "எண்", "ಈ ಸಂಖ್ಯೆ ಸರಿಯಾಗಿದೆ.", "Ee sankhye sariyaagide.", "This number is correct.", "You are verifying the numerical reference printed by the payment app. What word identifies that kind of value?"],
          ["ಸರಿಯಾಗಿದೆ", "Sariyaagide", "It is correct", "சரியாக இருக்கிறது", "ವಿಳಾಸ ಸರಿಯಾಗಿದೆ.", "Vilaasa sariyaagide.", "The address is correct.", "The seller reads the amount back and it matches your screen. Which phrase confirms its accuracy?"],
        ],
      },
    ],
  },
  {
    id: "train-travel", title: "Train travel", description: "Read your seat details and ask about a delay.",
    topics: [
      {
        id: "train-seat", title: "Find your reserved seat",
        context: "Ask idu nanna seat-aa if you are unsure whether a seat is yours. Kitaki pakkadalli describes a position by the window.",
        dialogue: [
          ["Passenger", "ನನ್ನ ಸೀಟು ಎಲ್ಲಿದೆ?", "Nanna seetu ellide?", "Where is my seat?", "என் இருக்கை எங்கே இருக்கிறது?"],
          ["Attendant", "ಕಿಟಕಿಯ ಪಕ್ಕದಲ್ಲಿದೆ.", "Kitakiya pakkadallide.", "It is by the window.", "ஜன்னலுக்கு அருகில் இருக்கிறது."],
        ],
        entries: [
          ["ರೈಲು", "Railu", "Train", "ரயில்", "ರೈಲು ಬೇಗ ಬರುತ್ತದೆ.", "Railu bega baruttade.", "The train will arrive soon.", "Which word identifies the vehicle that runs on rails?"],
          ["ಸೀಟು", "Seetu", "Seat", "இருக்கை", "ಇದು ನಿಮ್ಮ ಸೀಟು.", "Idu nimma seetu.", "This is your seat.", "The number on your reservation tells you where to sit. Which noun is paired with that number?"],
          ["ಕಿಟಕಿ", "Kitaki", "Window", "ஜன்னல்", "ಕಿಟಕಿ ತೆರೆದಿದೆ.", "Kitaki teredide.", "The window is open.", "You want to see the view without going outside. Which part of the carriage should be next to your seat?"],
          ["ಪಕ್ಕದಲ್ಲಿ", "Pakkadalli", "Beside / next to", "பக்கத்தில்", "ಚೀಲ ಸೀಟಿನ ಪಕ್ಕದಲ್ಲಿ ಇದೆ.", "Cheela seetina pakkadalli ide.", "The bag is beside the seat.", "Your bag is level with the seat and directly to its side. Which position word describes it?"],
        ],
      },
      {
        id: "train-delays", title: "Ask about a delay",
        context: "If the board no longer shows an arrival time, ask tadavaagideyaa to see whether the train is late. Nimisha means minute.",
        dialogue: [
          ["Passenger", "ರೈಲು ತಡವಾಗಿದೆಯಾ?", "Railu tadavaagideyaa?", "Is the train delayed?", "ரயில் தாமதமாகியிருக்கிறதா?"],
          ["Staff", "ಹೌದು, ಹತ್ತು ನಿಮಿಷ ತಡ.", "Haudu, hattu nimisha tada.", "Yes, ten minutes late.", "ஆம், பத்து நிமிடத் தாமதம்."],
        ],
        entries: [
          ["ತಡ", "Tada", "Delay / late", "தாமதம்", "ಇವತ್ತು ರೈಲು ತಡ.", "Ivattu railu tada.", "The train is late today.", "The train has missed its published arrival time. Which noun describes this?"],
          ["ನಿಮಿಷ", "Nimisha", "Minute", "நிமிடம்", "ಐದು ನಿಮಿಷ ಕಾಯಿರಿ.", "Aidu nimisha kaayiri.", "Wait five minutes.", "The station attendant gives a time shorter than an hour. Which unit means sixty seconds?"],
          ["ಕಾಯಿರಿ", "Kaayiri", "Please wait", "காத்திருங்கள்", "ಇಲ್ಲಿ ಸ್ವಲ್ಪ ಸಮಯ ಕಾಯಿರಿ.", "Illi swalpa samaya kaayiri.", "Please wait here for a little while.", "Staff ask you to remain where you are until the train arrives. What instruction should you recognize?"],
          ["ವೇದಿಕೆ", "Vedike", "Platform / raised stage", "மேடை", "ವೇದಿಕೆಯ ಮೇಲೆ ಯಾರೂ ಇಲ್ಲ.", "Vedikeya mele yaaroo illa.", "No one is on the platform.", "You need the Kannada word for a raised platform, such as one used as a stage. Which noun fits?"],
        ],
      },
    ],
  },
  {
    id: "visits-and-hospitality", title: "Visiting someone", description: "Welcome a guest and offer drinks or a seat.",
    topics: [
      {
        id: "welcoming-guests", title: "Welcome a guest inside",
        context: "Use banni to welcome someone respectfully. Inside a home, kuLitukoLLi is a polite invitation to sit. Santosha can express the happiness of meeting.",
        dialogue: [
          ["Host", "ಒಳಗೆ ಬನ್ನಿ, ಕುಳಿತುಕೊಳ್ಳಿ.", "Olage banni, kulithukolli.", "Please come inside and sit down.", "உள்ளே வந்து உட்காருங்கள்."],
          ["Guest", "ನಿಮ್ಮನ್ನು ನೋಡಿ ಸಂತೋಷವಾಯಿತು.", "Nimmannu nodi santoshavaayitu.", "It was nice to see you.", "உங்களைப் பார்த்ததில் மகிழ்ச்சி."],
        ],
        entries: [
          ["ಬನ್ನಿ", "Banni", "Please come", "வாருங்கள்", "ಇಲ್ಲಿ ಬನ್ನಿ.", "Illi banni.", "Please come here.", "You want your guest to walk over to you politely. Which invitation is suitable?"],
          ["ಕುಳಿತುಕೊಳ್ಳಿ", "Kulithukolli", "Please sit down", "உட்காருங்கள்", "ಕುರ್ಚಿಯಲ್ಲಿ ಕುಳಿತುಕೊಳ್ಳಿ.", "Kurchiyalli kulithukolli.", "Please sit down in the chair.", "The guest is standing beside the chair. Which phrase invites them to take a seat?"],
          ["ಕುರ್ಚಿ", "Kurchi", "Chair", "நாற்காலி", "ಇಲ್ಲಿ ಒಂದು ಕುರ್ಚಿ ಇದೆ.", "Illi ondu kurchi ide.", "There is a chair here.", "Which word names the furniture you would offer to a guest who wants to sit?"],
          ["ಸಂತೋಷವಾಯಿತು", "Santoshavaayitu", "It was a pleasure / I was happy", "மகிழ்ச்சியாக இருந்தது", "ನಿಮ್ಮ ಜೊತೆ ಮಾತಾಡಿ ಸಂತೋಷವಾಯಿತು.", "Nimma jote maataadi santoshavaayitu.", "It was a pleasure talking with you.", "Which expression conveys that you were happy to meet someone, rather than telling them what to do?"],
        ],
      },
      {
        id: "offer-a-drink", title: "Offer a guest tea or coffee",
        context: "Name each drink and ask bekaa if the guest wants one. If they ask for less sugar, use sakkare kadime. If they do not want any sugar, use sakkare beda.",
        dialogue: [
          ["Host", "ಚಹಾ ಬೇಕಾ, ಕಾಫಿ ಬೇಕಾ?", "Chahaa bekaa, kaafi bekaa?", "Would you like tea or coffee?", "தேநீர் வேண்டுமா, காபி வேண்டுமா?"],
          ["Guest", "ಚಹಾ ಕೊಡಿ, ಸಕ್ಕರೆ ಬೇಡ.", "Chahaa kodi, sakkare beda.", "Tea, please, without sugar.", "தேநீர் கொடுங்கள், சர்க்கரை வேண்டாம்."],
        ],
        entries: [
          ["ಚಹಾ", "Chahaa", "Tea", "தேநீர்", "ನನಗೆ ಚಹಾ ಬೇಕು.", "Nanage chahaa beku.", "I want tea.", "You choose the drink steeped from tea leaves. Which noun do you say?"],
          ["ಕಾಫಿ", "Kaafi", "Coffee", "காபி", "ಅವರಿಗೆ ಕಾಫಿ ಕೊಡಿ.", "Avarige kaafi kodi.", "Please give them coffee.", "A guest prefers the drink brewed from roasted beans. Which Kannada word names it?"],
          ["ಸಕ್ಕರೆ", "Sakkare", "Sugar", "சர்க்கரை", "ಚಹಾದಲ್ಲಿ ಸಕ್ಕರೆ ಇದೆ.", "Chahaadalli sakkare ide.", "There is sugar in the tea.", "Which ingredient makes the drink sweet?"],
          ["ಬೇಡ", "Beda", "No, I don’t want it", "வேண்டாம்", "ಹಾಲು ಬೇಡ.", "Haalu beda.", "No milk, please.", "You want to decline milk in the drink. Which word placed after milk communicates that?"],
        ],
      },
    ],
  },
  {
    id: "people-and-belongings", title: "People and belongings", description: "Describe who owns an item and tell a friend who is coming.",
    topics: [
      {
        id: "whose-bag", title: "Find the owner of a bag",
        context: "Use yaara to ask whose something is. Kannada distinguishes nanna, my, from namma, our. If the bag belongs to a group including you, use namma.",
        dialogue: [
          ["Staff", "ಇದು ಯಾರ ಚೀಲ?", "Idu yaara cheela?", "Whose bag is this?", "இது யாருடைய பை?"],
          ["Traveller", "ಅದು ನಮ್ಮ ಚೀಲ.", "Adu namma cheela.", "That is our bag.", "அது எங்கள் பை."],
        ],
        entries: [
          ["ಯಾರ", "Yaara", "Whose", "யாருடைய", "ಇದು ಯಾರ ಪುಸ್ತಕ?", "Idu yaara pustaka?", "Whose book is this?", "You know what a forgotten object is but not who possesses it. Which question word asks about ownership?"],
          ["ನಮ್ಮ", "Namma", "Our", "எங்கள்", "ನಮ್ಮ ಮನೆ ಹತ್ತಿರ ಇದೆ.", "Namma mane hattira ide.", "Our home is nearby.", "You speak for your household as a group. Which word means ‘our’?"],
          ["ಚೀಲ", "Cheela", "Bag", "பை", "ಚೀಲದಲ್ಲಿ ಪುಸ್ತಕ ಇದೆ.", "Cheeladalli pustaka ide.", "There is a book in the bag.", "A traveller carries their belongings in a flexible container. What is the Kannada word for it?"],
          ["ಅದು", "Adu", "That / it", "அது", "ಅದು ನನ್ನ ಪುಸ್ತಕ.", "Adu nanna pustaka.", "That is my book.", "The book is across the room rather than in your hand. Which word points to it as ‘that’?"],
        ],
      },
      {
        id: "friends-and-relatives", title: "Say who is coming",
        context: "Use jotege to express togetherness. Snehita is the masculine word for a friend and snehite is its feminine counterpart. With a familiar friend, casual spoken responses are common.",
        dialogue: [
          ["Host", "ನಿಮ್ಮ ಜೊತೆ ಯಾರು ಬರುತ್ತಾರೆ?", "Nimma jote yaaru baruttaare?", "Who is coming with you?", "உங்களுடன் யார் வருகிறார்கள்?"],
          ["Guest", "ನನ್ನ ಸ್ನೇಹಿತೆ ಬರುತ್ತಾಳೆ.", "Nanna snehite baruttaale.", "My friend is coming.", "என் தோழி வருவாள்."],
        ],
        entries: [
          ["ಯಾರು", "Yaaru", "Who", "யார்", "ಅಲ್ಲಿ ಯಾರು ಇದ್ದಾರೆ?", "Alli yaaru iddaare?", "Who is there?", "You heard footsteps and want to identify the person. Which question word should you use?"],
          ["ಜೊತೆಗೆ", "Jotege", "Together with", "கூட", "ಅವಳ ಜೊತೆಗೆ ಹೋಗುತ್ತೇನೆ.", "Avala jotege hoguttene.", "I will go with her.", "You do not plan to go alone, but to accompany another person. Which word expresses that?"],
          ["ಸ್ನೇಹಿತ", "Snehita", "Male friend", "நண்பன்", "ನನ್ನ ಸ್ನೇಹಿತ ಓದುತ್ತಿದ್ದಾನೆ.", "Nanna snehita oduttiddaane.", "My friend is reading.", "Which noun identifies a male friend in the sentence you just learned?"],
          ["ಸ್ನೇಹಿತೆ", "Snehite", "Female friend", "தோழி", "ನನ್ನ ಸ್ನೇಹಿತೆ ಬೆಂಗಳೂರಿನಲ್ಲಿ ಇದ್ದಾಳೆ.", "Nanna snehite Bengaloorinalli iddaale.", "My friend is in Bengaluru.", "You are talking about a female friend. Which noun carries that meaning?"],
        ],
      },
    ],
  },
  {
    id: "polite-requests", title: "Polite requests", description: "Ask someone for an object and find out if an action is allowed.",
    topics: [
      {
        id: "borrow-a-pen", title: "Ask to borrow a pen",
        context: "When borrowing a small item, ask swalpa kodteeraa. Adding nimma can clarify that you mean the other person's item.",
        dialogue: [
          ["Learner", "ನಿಮ್ಮ ಪೆನ್ನು ಸ್ವಲ್ಪ ಕೊಡ್ತೀರಾ?", "Nimma pennu swalpa kodteeraa?", "Could I borrow your pen for a moment?", "உங்கள் பேனாவைக் கொஞ்ச நேரம் தருவீர்களா?"],
          ["Colleague", "ಖಂಡಿತ, ತೆಗೆದುಕೊಳ್ಳಿ.", "Khandita, tegedukolli.", "Of course, take it.", "கண்டிப்பாக, எடுத்துக்கொள்ளுங்கள்."],
        ],
        entries: [
          ["ಪೆನ್ನು", "Pennu", "Pen", "பேனா", "ನನ್ನ ಬಳಿ ಪೆನ್ನು ಇದೆ.", "Nanna bali pennu ide.", "I have a pen.", "You need a small object filled with ink to sign a form. What is its Kannada name?"],
          ["ಕೊಡ್ತೀರಾ?", "Kodteeraa?", "Could you give it?", "கொடுப்பீர்களா?", "ಆ ಪುಸ್ತಕ ಕೊಡ್ತೀರಾ?", "Aa pustaka kodteeraa?", "Could you give me that book?", "You point to a book and politely ask someone to pass it to you. Which question ending asks them to give it?"],
          ["ತೆಗೆದುಕೊಳ್ಳಿ", "Tegedukolli", "Please take it", "எடுத்துக்கொள்ளுங்கள்", "ಇಗೋ, ತೆಗೆದುಕೊಳ್ಳಿ.", "Igo, tegedukolli.", "Here, please take it.", "You hand someone the object they requested. Which instruction politely invites them to take it?"],
          ["ಖಂಡಿತ", "Khandita", "Certainly", "கண்டிப்பாக", "ಖಂಡಿತ, ನಾಳೆ ಬರುತ್ತೇನೆ.", "Khandita, naale baruttene.", "Certainly, I will come tomorrow.", "A plain yes sounds hesitant. Which word expresses confident agreement?"],
        ],
      },
      {
        id: "permission", title: "Ask for permission in a public place",
        context: "The ending -bahudaa can ask whether you may do something. Combine it with the relevant action, then listen for a clear answer before proceeding.",
        dialogue: [
          ["Visitor", "ಇಲ್ಲಿ ಫೋಟೋ ತೆಗೆಯಬಹುದಾ?", "Illi photo tegeyabahudaa?", "May I take a photo here?", "இங்கே புகைப்படம் எடுக்கலாமா?"],
          ["Attendant", "ಇಲ್ಲ, ಇಲ್ಲಿ ಫೋಟೋ ತೆಗೆಯುವಂತಿಲ್ಲ.", "Illa, illi photo tegeyuvantilla.", "No, taking photos here is not allowed.", "இல்லை, இங்கே புகைப்படம் எடுக்கக் கூடாது."],
        ],
        entries: [
          ["ತೆಗೆಯಬಹುದಾ?", "Tegeyabahudaa?", "May I take it?", "எடுக்கலாமா?", "ಫೋಟೋ ತೆಗೆಯಬಹುದಾ?", "Photo tegeyabahudaa?", "May I take a photo?", "You already have the camera and want permission to take a photo. Which Kannada question asks whether you may take it?"],
          ["ಕುಳಿತುಕೊಳ್ಳಬಹುದಾ?", "Kulithukollabahudaa?", "May I sit?", "உட்காரலாமா?", "ಇಲ್ಲಿ ಕುಳಿತುಕೊಳ್ಳಬಹುದಾ?", "Illi kulithukollabahudaa?", "May I sit here?", "There is an empty chair beside someone. What can you ask before taking the seat?"],
          ["ಅನುಮತಿ", "Anumati", "Permission", "அனுமதி", "ಇದಕ್ಕೆ ಅನುಮತಿ ಬೇಕು.", "Idakke anumati beku.", "This requires permission.", "The sign says you need authorization before entering. Which noun refers to the authorization?"],
          ["ತೆಗೆಯುವಂತಿಲ್ಲ", "Tegeyuvantilla", "Taking it is not permitted", "எடுக்கக் கூடாது", "ಇಲ್ಲಿ ಫೋಟೋ ತೆಗೆಯುವಂತಿಲ್ಲ.", "Illi photo tegeyuvantilla.", "Taking photos here is not permitted.", "Which expression tells you photos are forbidden, rather than merely asking you to wait?"],
        ],
      },
    ],
  },
  {
    id: "weekend-activity", title: "Leisure and weekend plans", description: "Talk about hobbies and plan a visit to a public place.",
    topics: [
      {
        id: "hobbies", title: "Talk about hobbies",
        context: "To say you like an activity, put nanage before the activity and ishta at the end. Kannada may use an activity verb form such as odalu, to read.",
        dialogue: [
          ["Friend", "ನಿಮಗೆ ಏನು ಇಷ್ಟ?", "Nimage enu ishta?", "What do you like?", "உங்களுக்கு என்ன பிடிக்கும்?"],
          ["Learner", "ನನಗೆ ಪುಸ್ತಕ ಓದಲು ಇಷ್ಟ.", "Nanage pustaka odalu ishta.", "I like to read books.", "எனக்குப் புத்தகம் படிக்கப் பிடிக்கும்."],
        ],
        entries: [
          ["ಇಷ್ಟ", "Ishta", "Like / liking", "பிடித்திருக்கிறது", "ನನಗೆ ಈ ಹಾಡು ಇಷ್ಟ.", "Nanage ee haadu ishta.", "I like this song.", "Which word tells someone that an activity appeals to you?"],
          ["ಪುಸ್ತಕ", "Pustaka", "Book", "புத்தகம்", "ಆ ಪುಸ್ತಕ ಮೇಜಿನ ಮೇಲೆ ಇದೆ.", "Aa pustaka mejina mele ide.", "That book is on the table.", "You borrow something to read from the library. Which Kannada noun identifies it?"],
          ["ಹಾಡು", "Haadu", "Song", "பாட்டு", "ಒಂದು ಹಾಡು ಕೇಳೋಣ.", "Ondu haadu kelona.", "Let’s listen to a song.", "You want to play a short piece of music with lyrics. Which word names it?"],
          ["ನಡೆಯಲು", "Nadeyalu", "To walk", "நடக்க", "ನನಗೆ ಬೆಳಿಗ್ಗೆ ನಡೆಯಲು ಇಷ್ಟ.", "Nanage beligge nadeyalu ishta.", "I like to walk in the morning.", "Instead of taking the bus, you go on foot for recreation. Which verb form names the activity?"],
        ],
      },
      {
        id: "public-park", title: "Visit a park",
        context: "Use hogona when you want to suggest ‘let’s go’. Before leaving, check whether the entrance is open and whether the park charges a fee.",
        dialogue: [
          ["Asha", "ಉದ್ಯಾನಕ್ಕೆ ಹೋಗೋಣವಾ?", "Udyanakke hogonaavaa?", "Shall we go to the park?", "பூங்காவுக்குப் போகலாமா?"],
          ["Ravi", "ಸರಿ. ಪ್ರವೇಶ ಶುಲ್ಕ ಇದೆಯಾ?", "Sari. Pravesha shulka ideyaa?", "Okay. Is there an entry fee?", "சரி. நுழைவுக் கட்டணம் இருக்கிறதா?"],
        ],
        entries: [
          ["ಉದ್ಯಾನ", "Udyana", "Park / garden", "பூங்கா", "ಉದ್ಯಾನದಲ್ಲಿ ಮರಗಳು ಇವೆ.", "Udyanadalli maragalu ive.", "There are trees in the park.", "A family wants a public green space to walk and relax. Which Kannada noun names that place?"],
          ["ಹೋಗೋಣ", "Hogona", "Let’s go", "போகலாம்", "ಸಂಜೆ ಉದ್ಯಾನಕ್ಕೆ ಹೋಗೋಣ.", "Sanje udyanakke hogona.", "Let’s go to the park in the evening.", "You are making a suggestion that includes yourself and your friend. Which phrase expresses ‘let’s go’?"],
          ["ಪ್ರವೇಶ ಶುಲ್ಕ", "Pravesha shulka", "Entry fee", "நுழைவுக் கட்டணம்", "ಇಲ್ಲಿ ಪ್ರವೇಶ ಶುಲ್ಕ ಇಲ್ಲ.", "Illi pravesha shulka illa.", "There is no entry fee here.", "The cashier tells you whether you must pay just to enter. Which phrase identifies that charge?"],
          ["ತೆರೆದಿದೆ", "Teredide", "It is open", "திறந்திருக்கிறது", "ಉದ್ಯಾನ ಈಗ ತೆರೆದಿದೆ.", "Udyana eega teredide.", "The park is open now.", "You arrive to find that visitors can enter through the gate. Which expression describes the current state?"],
        ],
      },
    ],
  },
  {
    id: "numbers-and-quantities", title: "Numbers and quantities", description: "Recognise numbers from one to eight while shopping and taking a group booking.",
    topics: [
      {
        id: "numbers-one-four", title: "Count from one to four",
        context: "Kannada numbers go before the item counted. Begin with ondu, eradu, mooru, naalku. Listen especially to the long vowels in mooru and naalku.",
        dialogue: [
          ["Seller", "ಎಷ್ಟು ಬಾಳೆಹಣ್ಣು ಬೇಕು?", "Eshtu baalehannu beku?", "How many bananas would you like?", "எத்தனை வாழைப்பழங்கள் வேண்டும்?"],
          ["Buyer", "ನಾಲ್ಕು ಬಾಳೆಹಣ್ಣು ಕೊಡಿ.", "Naalku baalehannu kodi.", "Please give me four bananas.", "நான்கு வாழைப்பழங்கள் கொடுங்கள்."],
        ],
        entries: [
          ["ಒಂದು", "Ondu", "One", "ஒன்று", "ಒಂದು ತಟ್ಟೆ ಕೊಡಿ.", "Ondu tatte kodi.", "Please give me one plate.", "You are setting a place for yourself alone. Which number tells the host how many plates to bring?"],
          ["ಎರಡು", "Eradu", "Two", "இரண்டு", "ಎರಡು ಕಪ್ ಕಾಫಿ ಬೇಕು.", "Eradu cup kaafi beku.", "We want two cups of coffee.", "One cup is for you and one is for your friend. Which Kannada number expresses the total?"],
          ["ಮೂರು", "Mooru", "Three", "மூன்று", "ಮೂರು ಪುಸ್ತಕ ತೆಗೆದುಕೊಂಡೆ.", "Mooru pustaka tegedukonde.", "I took three books.", "You take a grammar book, a dictionary, and a novel. Which number refers to the books together?"],
          ["ನಾಲ್ಕು", "Naalku", "Four", "நான்கு", "ನಾಲ್ಕು ಕುರ್ಚಿ ಸಾಕು.", "Naalku kurchi saaku.", "Four chairs are enough.", "Three guests and their host will all sit down. How many chairs are needed?"],
        ],
      },
      {
        id: "numbers-five-eight", title: "Count from five to eight",
        context: "Continue with aidu, aaru, elu, entu. These words identify quantities by themselves. A noun may follow when the amount needs a unit.",
        dialogue: [
          ["Organiser", "ಎಷ್ಟು ಟಿಕೆಟ್ ಬೇಕು?", "Eshtu ticket beku?", "How many tickets do we need?", "எத்தனை பயணச்சீட்டுகள் வேண்டும்?"],
          ["Volunteer", "ಆರು ಟಿಕೆಟ್ ಸಾಕು.", "Aaru ticket saaku.", "Six tickets are enough.", "ஆறு பயணச்சீட்டுகள் போதும்."],
        ],
        entries: [
          ["ಐದು", "Aidu", "Five", "ஐந்து", "ಐದು ಕಿತ್ತಳೆ ಹಣ್ಣು ಕೊಡಿ.", "Aidu kittale hannu kodi.", "Please give me five oranges.", "You ask for as many oranges as fingers on one hand. Which Kannada numeral should you say?"],
          ["ಆರು", "Aaru", "Six", "ஆறு", "ಆರು ಜನ ಬಂದಿದ್ದಾರೆ.", "Aaru jana bandiddare.", "Six people have arrived.", "A group of four is joined by two people. Which Kannada numeral reports the new headcount?"],
          ["ಏಳು", "Elu", "Seven", "ஏழு", "ಒಂದು ವಾರದಲ್ಲಿ ಏಳು ದಿನ ಇವೆ.", "Ondu vaaradalli elu dina ive.", "There are seven days in a week.", "Which Kannada numeral tells someone how many days there are in a week?"],
          ["ಎಂಟು", "Entu", "Eight", "எட்டு", "ನಮಗೆ ಎಂಟು ತಟ್ಟೆ ಬೇಕು.", "Namage entu tatte beku.", "We need eight plates.", "Two groups of four will eat together. Which word should you use to ask for plates for everyone?"],
        ],
      },
    ],
  },
  {
    id: "script-vowels", title: "Reading Kannada vowels", description: "Identify independent vowels and distinguish vowel length in print.",
    topics: [
      {
        id: "script-a-aa-i-ii", title: "Read ಅ ಆ ಇ ಈ",
        context: "An independent vowel begins a syllable without a preceding consonant. Learn the pairs ಅ and ಆ, then ಇ and ಈ. The second symbol in each pair represents the longer vowel.",
        dialogue: [
          ["Teacher", "ಈ ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?", "Ee padada modala akshara yaavudu?", "What is the first letter of this word?", "இந்தச் சொல்லின் முதல் எழுத்து எது?"],
          ["Learner", "ಇದು ಆ ಅಕ್ಷರ.", "Idu aa akshara.", "This is the letter aa.", "இது ஆ எழுத்து."],
        ],
        entries: [
          ["ಅ", "a", "Short independent a", "குறில் அ", "ಅಕ್ಕ ಎಂಬ ಪದ ಅ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Akka emba pada a aksharadinda aarambhavaaguttade.", "The word akka starts with the letter a.", "Pick the independent vowel at the start of akka."],
          ["ಆ", "aa", "Long independent aa", "நெடில் ஆ", "ಆನೆ ಎಂಬ ಪದ ಆ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Aane emba pada aa aksharadinda aarambhavaaguttade.", "The word aane starts with the letter aa.", "Pick the long aa used at the beginning of aane, elephant."],
          ["ಇ", "i", "Short independent i", "குறில் இ", "ಇಲಿ ಎಂಬ ಪದ ಇ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Ili emba pada i aksharadinda aarambhavaaguttade.", "The word ili starts with the letter i.", "Which independent vowel represents the first sound of ili, mouse?"],
          ["ಈ", "ii", "Long independent ii", "நெடில் ஈ", "ಈಗ ಎಂಬ ಪದ ಈ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Eega emba pada ii aksharadinda aarambhavaaguttade.", "The word eega starts with the long ii letter.", "You hear a long ee sound at the start of eega. Which independent sign matches it?"],
        ],
      },
      {
        id: "script-u-uu-e-ee", title: "Read ಉ ಊ ಎ ಏ",
        context: "Next read the pairs ಉ and ಊ, then ಎ and ಏ. Kannada distinguishes short and long vowel sounds in both pairs. Here uu and ee are teaching labels for the long sounds.",
        dialogue: [
          ["Learner", "ಇದು ಉ ಅಕ್ಷರವೇ?", "Idu u aksharave?", "Is this the letter u?", "இது உ எழுத்தா?"],
          ["Teacher", "ಇಲ್ಲ, ಇದು ಊ ಅಕ್ಷರ.", "Illa, idu uu akshara.", "No, this is the letter uu.", "இல்லை, இது ஊ எழுத்து."],
        ],
        entries: [
          ["ಉ", "u", "Short independent u", "குறில் உ", "ಉಪ್ಪು ಪದದ ಆರಂಭದಲ್ಲಿ ಉ ಇದೆ.", "Uppu padada aarambhadalli u ide.", "The word uppu begins with u.", "Which short vowel appears first in uppu, salt?"],
          ["ಊ", "uu", "Long independent uu", "நெடில் ஊ", "ಊಟ ಪದದ ಆರಂಭದಲ್ಲಿ ಊ ಇದೆ.", "Oota padada aarambhadalli uu ide.", "The word oota begins with long uu.", "Which letter begins oota, a meal, with a long oo sound?"],
          ["ಎ", "e", "Short independent e", "குறில் எ", "ಎಲೆ ಎಂಬ ಪದ ಎ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Ele emba pada e aksharadinda aarambhavaaguttade.", "The word ele starts with e.", "Pick the short independent e in ele, leaf."],
          ["ಏ", "ee", "Long independent ee", "நெடில் ஏ", "ಏಳು ಎಂಬ ಪದ ಏ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Elu emba pada ee aksharadinda aarambhavaaguttade.", "The word elu starts with long ee.", "The first sound of the word for seven is a long e sound. Which independent letter represents it?"],
        ],
      },
    ],
  },
  {
    id: "script-consonants", title: "Reading Kannada consonants", description: "Read selected consonants with their inherent a sound.",
    topics: [
      {
        id: "script-ka-ga-cha-ja", title: "Read ಕ ಗ ಚ ಜ",
        context: "A bare Kannada consonant letter has an inherent a sound. These symbols are read ka, ga, cha and ja unless a different vowel sign is added.",
        dialogue: [
          ["Teacher", "ಕಮಲ ಪದವನ್ನು ಓದಿ.", "Kamala padavannu odi.", "Read the word kamala.", "கமலா என்ற சொல்லைப் படியுங்கள்."],
          ["Learner", "ಮೊದಲ ಅಕ್ಷರ ಕ.", "Modala akshara ka.", "The first letter is ka.", "முதல் எழுத்து க."],
        ],
        entries: [
          ["ಕ", "ka", "Ka consonant with inherent a", "க என்னும் மெய் அ ஒலியுடன்", "ಕಮಲ ಪದ ಕ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Kamala pada ka aksharadinda aarambhavaaguttade.", "Kamala starts with ka.", "Which consonant symbol has the first sound of kamala?"],
          ["ಗ", "ga", "Ga consonant with inherent a", "ga ஒலியுடைய எழுத்து", "ಗಡಿಯಾರ ಪದ ಗ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Gadiyaara pada ga aksharadinda aarambhavaaguttade.", "Gadiyaara begins with ga.", "Identify the first symbol in gadiyaara, clock, whose consonant sounds like g in ‘go’. "],
          ["ಚ", "cha", "Cha consonant with inherent a", "cha ஒலியுடைய எழுத்து", "ಚಮಚ ಪದದಲ್ಲಿ ಚ ಇದೆ.", "Chamacha padadalli cha ide.", "The word chamacha contains cha.", "Choose the consonant as pronounced at the start of chamacha, spoon."],
          ["ಜ", "ja", "Ja consonant with inherent a", "ja ஒலியுடைய எழுத்து", "ಜನ ಪದ ಜ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Jana pada ja aksharadinda aarambhavaaguttade.", "Jana starts with ja.", "The word jana, people, begins with a j sound. Which symbol is its first consonant?"],
        ],
      },
      {
        id: "script-pa-ba-ma-ya", title: "Read ಪ ಬ ಮ ಯ",
        context: "Pa and ba use a similar lip position but differ in voicing. Ma is also made with the lips, but with nasal airflow. Ya begins with the sound in the English word ‘yes’.",
        dialogue: [
          ["Learner", "ಮನೆ ಪದದಲ್ಲಿ ಮೊದಲ ಅಕ್ಷರ ಮ.", "Mane padadalli modala akshara ma.", "In mane, the first letter is ma.", "மனே என்ற சொல்லின் முதல் எழுத்து ம."],
          ["Teacher", "ಹೌದು. ಈಗ ಯ ಓದಿ.", "Haudu. Eega ya odi.", "Yes. Now read ya.", "ஆம். இப்போது ய என்பதைப் படியுங்கள்."],
        ],
        entries: [
          ["ಪ", "pa", "Pa consonant with inherent a", "ப என்னும் மெய் அ ஒலியுடன்", "ಪದ ಎಂಬ ಪದ ಪ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Pada emba pada pa aksharadinda aarambhavaaguttade.", "Pada starts with pa.", "Select the first symbol in pada, word, pronounced like p followed by a."],
          ["ಬ", "ba", "Ba consonant with inherent a", "ba ஒலியுடைய எழுத்து", "ಬಟ್ಟೆ ಪದ ಬ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Batte pada ba aksharadinda aarambhavaaguttade.", "Batte begins with ba.", "Which letter starts batte, cloth, using a voiced lip consonant?"],
          ["ಮ", "ma", "Ma consonant with inherent a", "ம என்னும் மெய் அ ஒலியுடன்", "ಮನೆ ಎಂಬ ಪದ ಮ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Mane emba pada ma aksharadinda aarambhavaaguttade.", "Mane starts with ma.", "Which first letter would you write for mane, house, with a nasal m sound?"],
          ["ಯ", "ya", "Ya consonant with inherent a", "ய என்னும் மெய் அ ஒலியுடன்", "ಯಾರು ಪದ ಯ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Yaaru pada ya aksharadinda aarambhavaaguttade.", "Yaaru begins with the ya consonant.", "Which consonant is used at the start of yaaru, the question word for ‘who’?"],
        ],
      },
    ],
  },
  {
    id: "case-location", title: "Case markers for places", description: "Distinguish destinations, locations, and places of origin.",
    topics: [
      {
        id: "destination-ge", title: "Say where you are going",
        context: "The dative ending -ge can mark motion toward a place. Learn complete examples first. In manege and shaalege, the ending comes after the noun with no separate word for ‘to’.",
        dialogue: [
          ["Friend", "ನೀವು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತೀರಿ?", "Neevu ellige hogutteeri?", "Where are you going?", "எங்கே போகிறீர்கள்?"],
          ["Learner", "ನಾನು ಗ್ರಂಥಾಲಯಕ್ಕೆ ಹೋಗುತ್ತೇನೆ.", "Naanu granthaalayakke hoguttene.", "I’m going to the library.", "நான் நூலகத்துக்குப் போகிறேன்."],
        ],
        entries: [
          ["ಮನೆಗೆ", "Manege", "To home", "வீட்டுக்கு", "ನಾನು ಮನೆಗೆ ಹೋಗುತ್ತೇನೆ.", "Naanu manege hoguttene.", "I will go home.", "You are leaving the office to go home. Which marked destination completes your plan?"],
          ["ಶಾಲೆಗೆ", "Shaalege", "To school", "பள்ளிக்கு", "ಅವಳು ಶಾಲೆಗೆ ಹೋಗುತ್ತಾಳೆ.", "Avalu shaalege hoguttaale.", "She goes to school.", "The child is on the way to school. Which form marks the school as a destination?"],
          ["ಗ್ರಂಥಾಲಯಕ್ಕೆ", "Granthaalayakke", "To the library", "நூலகத்துக்கு", "ನಾವು ಗ್ರಂಥಾಲಯಕ್ಕೆ ಹೋಗೋಣ.", "Naavu granthaalayakke hogona.", "Let’s go to the library.", "You suggest taking a walk to the library. Which version names it as the place where you will arrive?"],
          ["ಎಲ್ಲಿಗೆ", "Ellige", "To where", "எங்கே", "ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?", "Ellige hogabeku?", "Where do we need to go?", "You know someone is leaving but want to ask their destination. Which question word emphasizes movement?"],
        ],
      },
      {
        id: "location-and-origin", title: "Say where you are and where you came from",
        context: "Use -(y)alli to indicate a place where something happens or exists. Use -(y)inda for a starting point or source. Compare maneyalli, at home, with maneyinda, from home.",
        dialogue: [
          ["Colleague", "ನೀವು ಮನೆಯಿಂದ ಬರುತ್ತಿದ್ದೀರಾ?", "Neevu maneyinda baruttiddeeraa?", "Are you coming from home?", "வீட்டிலிருந்து வருகிறீர்களா?"],
          ["Learner", "ಇಲ್ಲ, ನಾನು ಕಚೇರಿಯಿಂದ ಬರುತ್ತಿದ್ದೇನೆ.", "Illa, naanu kacheriyinda baruttiddene.", "No, I’m coming from the office.", "இல்லை, நான் அலுவலகத்திலிருந்து வருகிறேன்."],
        ],
        entries: [
          ["ಮನೆಯಲ್ಲಿ", "Maneyalli", "At home", "வீட்டில்", "ನಾನು ಈಗ ಮನೆಯಲ್ಲಿ ಇದ್ದೇನೆ.", "Naanu eega maneyalli iddene.", "I am at home now.", "Your friend asks where you are right now and you are home. Which form states that location?"],
          ["ಮನೆಯಿಂದ", "Maneyinda", "From home", "வீட்டிலிருந்து", "ಮನೆಯಿಂದ ಇಲ್ಲಿ ಬಂದೆ.", "Maneyinda illi bande.", "I came here from home.", "You reached the market after starting at home. Which form identifies the source of the trip?"],
          ["ಕಚೇರಿಯಲ್ಲಿ", "Kacheriyalli", "At the office", "அலுவலகத்தில்", "ಅವರು ಕಚೇರಿಯಲ್ಲಿ ಇದ್ದಾರೆ.", "Avaru kacheriyalli iddaare.", "They are at the office.", "The person is currently working in the office. Which form describes their present location?"],
          ["ಕಚೇರಿಯಿಂದ", "Kacheriyinda", "From the office", "அலுவலகத்திலிருந்து", "ಅವಳು ಕಚೇರಿಯಿಂದ ಮನೆಗೆ ಹೋದಳು.", "Avalu kacheriyinda manege hodalu.", "She went home from the office.", "She left the office before going home. Which form marks where she set out?"],
        ],
      },
    ],
  },
  {
    id: "case-objects-and-people", title: "Case markers for objects and people", description: "Mark a direct object, the recipient of an action, and possession.",
    topics: [
      {
        id: "recipient-and-object", title: "Say what you give and who receives it",
        context: "The explicit direct-object ending can be -annu, while -ge and related forms mark a recipient. In ‘I gave the book to her’, the book is the item given and she is the recipient.",
        dialogue: [
          ["Teacher", "ಪುಸ್ತಕವನ್ನು ಯಾರಿಗೆ ಕೊಟ್ಟಿರಿ?", "Pustakavannu yaarige kottiri?", "To whom did you give the book?", "புத்தகத்தை யாருக்குக் கொடுத்தீர்கள்?"],
          ["Student", "ಅವಳಿಗೆ ಕೊಟ್ಟೆ.", "Avalige kotte.", "I gave it to her.", "அவளுக்குக் கொடுத்தேன்."],
        ],
        entries: [
          ["ಪುಸ್ತಕವನ್ನು", "Pustakavannu", "The book as an object", "புத்தகத்தை", "ಪುಸ್ತಕವನ್ನು ಓದಿದೆ.", "Pustakavannu odide.", "I read the book.", "Which form marks the book as the thing you read or give?"],
          ["ಅವಳಿಗೆ", "Avalige", "To her", "அவளுக்கு", "ಅವಳಿಗೆ ಪತ್ರ ಕೊಟ್ಟೆ.", "Avalige patra kotte.", "I gave her a letter.", "The book is going to a particular woman. Which form marks her as the recipient?"],
          ["ಅವರಿಗೆ", "Avarige", "To them / to that person respectfully", "அவர்களுக்கு / அவருக்கு", "ಅವರಿಗೆ ಮಾಹಿತಿ ಕೊಡಿ.", "Avarige maahiti kodi.", "Please give them the information.", "You are speaking respectfully about the recipient, without using a familiar singular form. What word fits?"],
          ["ಯಾರಿಗೆ", "Yaarige", "To whom", "யாருக்கு", "ಇದನ್ನು ಯಾರಿಗೆ ಕೊಡಲಿ?", "Idannu yaarige kodali?", "To whom should I give this?", "You ask for the intended recipient of a package. Which question word should you use?"],
        ],
      },
      {
        id: "possession-and-instrument", title: "Say whose object it is and how you use it",
        context: "Use a genitive form such as avan-a, his, for possession. The ending -inda can also mark an instrument, as in ‘with a pen’, alongside its use for places of origin.",
        dialogue: [
          ["Learner", "ಅವನ ಪೆನ್ನಿನಿಂದ ಬರೆಯಬಹುದಾ?", "Avana pennininda bareyabahudaa?", "May I write with his pen?", "அவனுடைய பேனாவால் எழுதலாமா?"],
          ["Friend", "ಹೌದು, ಅವನ ಪೆನ್ನು ಇಲ್ಲಿದೆ.", "Haudu, avana pennu illide.", "Yes, his pen is here.", "ஆம், அவனுடைய பேனா இங்கே இருக்கிறது."],
        ],
        entries: [
          ["ಅವನ", "Avana", "His", "அவனுடைய", "ಅವನ ಪುಸ್ತಕ ಹೊಸದು.", "Avana pustaka hosadu.", "His book is new.", "You are referring to a book that belongs to a particular boy. Which form comes before the noun?"],
          ["ಅವಳ", "Avala", "Her", "அவளுடைய", "ಅವಳ ಕೀಲಿ ಕಾಣುತ್ತಿಲ್ಲ.", "Avala keeli kaanuttilla.", "Her key is not visible.", "The misplaced key belongs to a particular girl. Which form identifies her ownership?"],
          ["ಪೆನ್ನಿನಿಂದ", "Pennininda", "With a pen / using a pen", "பேனாவால்", "ಪೆನ್ನಿನಿಂದ ಬರೆಯಿರಿ.", "Pennininda bareyiri.", "Please write with a pen.", "The teacher specifies the tool you must use to write. Which marked word identifies the tool?"],
          ["ಚಾಕುವಿನಿಂದ", "Chaakuvininda", "With a knife", "கத்தியால்", "ಚಾಕುವಿನಿಂದ ಹಣ್ಣು ಕತ್ತರಿಸಿ.", "Chaakuvininda hannu kattarisi.", "Cut the fruit with a knife.", "You specify how the fruit should be cut, using a knife as the instrument. Which marked noun says that?"],
        ],
      },
    ],
  },
  {
    id: "tense-in-conversation", title: "Time and tense in conversation", description: "Distinguish activities in progress, completed actions, and future plans.",
    topics: [
      {
        id: "present-progressive", title: "Say what you are doing now",
        context: "To describe an action in progress, listen for -uttiddene in first-person forms. Notice the same ending after different roots in oduttiddene and bareyuttiddene.",
        dialogue: [
          ["Caller", "ಈಗ ಏನು ಮಾಡುತ್ತಿದ್ದೀರಿ?", "Eega enu maaduttiddeeri?", "What are you doing now?", "இப்போது என்ன செய்கிறீர்கள்?"],
          ["Learner", "ನಾನು ಓದುತ್ತಿದ್ದೇನೆ.", "Naanu oduttiddene.", "I am reading.", "நான் படித்துக்கொண்டிருக்கிறேன்."],
        ],
        entries: [
          ["ಓದುತ್ತಿದ್ದೇನೆ", "Oduttiddene", "I am reading / studying", "படித்துக்கொண்டிருக்கிறேன்", "ನಾನು ಕಥೆ ಓದುತ್ತಿದ್ದೇನೆ.", "Naanu kathe oduttiddene.", "I am reading a story.", "You are halfway through reading a story and someone asks what you are doing now. Which verb fits?"],
          ["ಬರೆಯುತ್ತಿದ್ದೇನೆ", "Bareyuttiddene", "I am writing", "எழுதிக்கொண்டிருக்கிறேன்", "ನಾನು ಪತ್ರ ಬರೆಯುತ್ತಿದ್ದೇನೆ.", "Naanu patra bareyuttiddene.", "I am writing a letter.", "You are putting words onto a page as you speak. Which present-progressive form describes this?"],
          ["ಕಾಯುತ್ತಿದ್ದೇನೆ", "Kaayuttiddene", "I am waiting", "காத்துக்கொண்டிருக்கிறேன்", "ನಾನು ಬಸ್‌ಗಾಗಿ ಕಾಯುತ್ತಿದ್ದೇನೆ.", "Naanu bus-gaagi kaayuttiddene.", "I am waiting for the bus.", "Your bus has not arrived and you remain at the stop. Which first-person verb describes your activity?"],
          ["ಮಾತಾಡುತ್ತಿದ್ದೇನೆ", "Maataaduttiddene", "I am talking", "பேசிக்கொண்டிருக்கிறேன்", "ನಾನು ಸ್ನೇಹಿತನ ಜೊತೆ ಮಾತಾಡುತ್ತಿದ್ದೇನೆ.", "Naanu snehitana jote maataaduttiddene.", "I am talking to a friend.", "You are already on a call with a friend. Which expression says what you are doing?"],
        ],
      },
      {
        id: "past-and-future", title: "Contrast yesterday’s actions and tomorrow’s plans",
        context: "Hear the contrast between bande, ‘I came’, and baruttene, ‘I will come’ in a planning context. Kannada forms such as baruttene can express a habit or a future plan. Time words clarify which meaning is intended.",
        dialogue: [
          ["Friend", "ನಿನ್ನೆ ಬಂದಿರಾ?", "Ninne bandiraa?", "Did you come yesterday?", "நேற்று வந்தீர்களா?"],
          ["Learner", "ಇಲ್ಲ, ನಾಳೆ ಬರುತ್ತೇನೆ.", "Illa, naale baruttene.", "No, I’ll come tomorrow.", "இல்லை, நாளை வருவேன்."],
        ],
        entries: [
          ["ಬಂದೆ", "Bande", "I came", "வந்தேன்", "ನಿನ್ನೆ ಸಂಜೆ ಬಂದೆ.", "Ninne sanje bande.", "I came yesterday evening.", "The visit happened yesterday. Which first-person past form reports that you arrived?"],
          ["ಬರುತ್ತೇನೆ", "Baruttene", "I will come / I come", "வருவேன்", "ನಾಳೆ ಬೆಳಿಗ್ಗೆ ಬರುತ್ತೇನೆ.", "Naale beligge baruttene.", "I will come tomorrow morning.", "A friend invites you for tomorrow morning and you intend to come. Which verb form can you use after the time phrase?"],
          ["ಹೋದೆ", "Hode", "I went", "போனேன்", "ನಿನ್ನೆ ಮಾರುಕಟ್ಟೆಗೆ ಹೋದೆ.", "Ninne maarukattege hode.", "I went to the market yesterday.", "You describe a completed trip to the market. Which verb marks that you went there?"],
          ["ಹೋಗುತ್ತೇನೆ", "Hoguttene", "I will go / I go", "போவேன்", "ನಾಳೆ ಮಾರುಕಟ್ಟೆಗೆ ಹೋಗುತ್ತೇನೆ.", "Naale maarukattege hoguttene.", "I will go to the market tomorrow.", "This market trip is part of tomorrow’s plan. Which verb distinguishes the plan from a completed past trip?"],
        ],
      },
    ],
  },
  {
    id: "health-visits", title: "Communicating at a clinic", description: "Ask for an appointment and describe where you feel a symptom.",
    topics: [
      {
        id: "clinic-appointment", title: "Ask for an appointment",
        context: "At reception, explain that you want to see the doctor. Vaidyarannu marks the doctor as the person you want to see, and samaya refers to the appointment time.",
        dialogue: [
          ["Visitor", "ವೈದ್ಯರನ್ನು ನೋಡಬೇಕು.", "Vaidyarannu nodabeku.", "I need to see the doctor.", "மருத்துவரைப் பார்க்க வேண்டும்."],
          ["Receptionist", "ನಾಳೆ ಬೆಳಿಗ್ಗೆ ಸಮಯ ಇದೆ.", "Naale beligge samaya ide.", "There is a slot tomorrow morning.", "நாளை காலையில் நேரம் இருக்கிறது."],
        ],
        entries: [
          ["ವೈದ್ಯರು", "Vaidyaru", "Doctor, respectful form", "மருத்துவர்", "ವೈದ್ಯರು ಒಳಗೆ ಇದ್ದಾರೆ.", "Vaidyaru olage iddaare.", "The doctor is inside.", "You need to identify the medical professional you came to see. Which respectful noun means ‘doctor’?"],
          ["ನೋಡಬೇಕು", "Nodabeku", "I need to see", "பார்க்க வேண்டும்", "ನನಗೆ ವೈದ್ಯರನ್ನು ನೋಡಬೇಕು.", "Nanage vaidyarannu nodabeku.", "I need to see the doctor.", "You tell the receptionist you need to see someone, without specifying their availability. Which verb phrase expresses that need?"],
          ["ಸಮಯ", "Samaya", "Time / available time", "நேரம்", "ನಾಳೆ ಸಮಯ ಇದೆಯಾ?", "Naale samaya ideyaa?", "Is there a time available tomorrow?", "The receptionist asks what time would work for you. Which word names the time you are discussing?"],
          ["ರೋಗಿ", "Rogi", "Patient", "நோயாளி", "ರೋಗಿ ಇಲ್ಲಿದ್ದಾರೆ.", "Rogi illiddaare.", "The patient is here.", "A person comes to the clinic to receive care. Which Kannada word names that person?"],
        ],
      },
      {
        id: "symptom-location", title: "Describe symptoms in plain language",
        context: "Put the affected body part before novu to express a type of ache. You can put nanage in front of the description to make clear that you are experiencing it.",
        dialogue: [
          ["Doctor", "ಎಲ್ಲಿ ನೋವು ಇದೆ?", "Elli novu ide?", "Where does it hurt?", "எங்கே வலிக்கிறது?"],
          ["Patient", "ನನಗೆ ಹೊಟ್ಟೆ ನೋವು ಇದೆ.", "Nanage hotte novu ide.", "I have stomach pain.", "எனக்கு வயிறு வலிக்கிறது."],
        ],
        entries: [
          ["ನೋವು", "Novu", "Pain", "வலி", "ಇಲ್ಲಿ ನೋವು ಇದೆ.", "Illi novu ide.", "It hurts here.", "You point to a sore spot and need the general word for pain without naming a body part. What do you say?"],
          ["ಹೊಟ್ಟೆ ನೋವು", "Hotte novu", "Stomach pain", "வயிற்று வலி", "ಅವಳಿಗೆ ಹೊಟ್ಟೆ ನೋವು ಇದೆ.", "Avalige hotte novu ide.", "She has stomach pain.", "You describe discomfort in your stomach rather than your head. Which phrase is specific enough?"],
          ["ತಲೆನೋವು", "Talenovu", "Headache", "தலைவலி", "ನನಗೆ ತಲೆನೋವು ಇದೆ.", "Nanage talenovu ide.", "I have a headache.", "Someone asks whether your stomach or head is affected. Which word says the head hurts?"],
          ["ಕೆಮ್ಮು", "Kemmu", "Cough", "இருமல்", "ನನಗೆ ಕೆಮ್ಮು ಇದೆ.", "Nanage kemmu ide.", "I have a cough.", "You keep coughing and want to name this symptom. Which Kannada noun should you use?"],
        ],
      },
    ],
  },
  {
    id: "city-transit", title: "City transit", description: "Find the right connection and make a clear pickup request.",
    topics: [
      {
        id: "transit-connections", title: "Ask where to change buses",
        context: "Use badalaayisabekaa to ask if you need to change. For travel, nera bus means a direct bus, so no change is needed.",
        dialogue: [
          ["Rider", "ಬಸ್ ಬದಲಾಯಿಸಬೇಕಾ?", "Bus badalaayisabekaa?", "Do I need to change buses?", "பேருந்தை மாற்ற வேண்டுமா?"],
          ["Driver", "ಇಲ್ಲ, ಇದು ನೇರ ಬಸ್.", "Illa, idu nera bus.", "No, this is a direct bus.", "இல்லை, இது நேரடிப் பேருந்து."],
        ],
        entries: [
          ["ನೇರ ಬಸ್", "Nera bus", "Direct bus", "நேரடிப் பேருந்து", "ಅಲ್ಲಿಗೆ ನೇರ ಬಸ್ ಇದೆ.", "Allige nera bus ide.", "There is a direct bus there.", "Your trip takes one bus all the way. Which expression describes this service?"],
          ["ಬದಲಾಯಿಸಬೇಕಾ?", "Badalaayisabekaa?", "Do I need to change?", "மாற்ற வேண்டுமா?", "ಇಲ್ಲಿ ಬಸ್ ಬದಲಾಯಿಸಬೇಕಾ?", "Illi bus badalaayisabekaa?", "Do I need to change buses here?", "You wonder if the route requires using a second vehicle. What question ending asks about a required change?"],
          ["ಕೊನೆಯ ನಿಲ್ದಾಣ", "Koneya nildaana", "Final stop", "கடைசி நிறுத்தம்", "ಇದು ಕೊನೆಯ ನಿಲ್ದಾಣ.", "Idu koneya nildaana.", "This is the final stop.", "The bus will not go anywhere beyond this stop on its route. Which phrase marks it as the terminus?"],
          ["ಮಾರ್ಗ", "Maarga", "Route / way", "வழித்தடம்", "ಈ ಬಸ್ ಯಾವ ಮಾರ್ಗದಲ್ಲಿ ಹೋಗುತ್ತದೆ?", "Ee bus yaava maargadalli hoguttade?", "Which route does this bus take?", "You ask about the path followed by a service, rather than the vehicle itself. Which Kannada noun means route?"],
        ],
      },
      {
        id: "pickup-location", title: "Describe your pickup point",
        context: "A precise landmark helps the driver. Munde can mean in front, hinde means behind, and edurige is useful for something directly opposite.",
        dialogue: [
          ["Driver", "ನೀವು ಎಲ್ಲಿದ್ದೀರಿ?", "Neevu elliddeeri?", "Where are you?", "எங்கே இருக்கிறீர்கள்?"],
          ["Passenger", "ನಾನು ಶಾಲೆಯ ಎದುರಿಗೆ ಇದ್ದೇನೆ.", "Naanu shaaleya edurige iddene.", "I am opposite the school.", "நான் பள்ளிக்கு எதிரில் இருக்கிறேன்."],
        ],
        entries: [
          ["ಎಲ್ಲಿದ್ದೀರಿ?", "Elliddeeri?", "Where are you?", "எங்கே இருக்கிறீர்கள்?", "ಈಗ ಎಲ್ಲಿದ್ದೀರಿ?", "Eega elliddeeri?", "Where are you now?", "The driver needs your current location, rather than your destination. Which question should they ask?"],
          ["ಮುಂದೆ", "Munde", "In front / ahead", "முன்னால்", "ಅಂಗಡಿಯ ಮುಂದೆ ನಿಂತಿದ್ದೇನೆ.", "Angadiya munde nintiddene.", "I am standing in front of the shop.", "You are standing by the front-facing side of the store, not across from it. Which word gives your position?"],
          ["ಹಿಂದೆ", "Hinde", "Behind", "பின்னால்", "ಕಟ್ಟಡದ ಹಿಂದೆ ವಾಹನ ಇದೆ.", "Kattadada hinde vaahana ide.", "The vehicle is behind the building.", "The vehicle is on the back side of the building. Which position word gives that direction?"],
          ["ಎದುರಿಗೆ", "Edurige", "Opposite / facing", "எதிரில்", "ಬ್ಯಾಂಕಿನ ಎದುರಿಗೆ ನಿಲ್ಲಿ.", "Bankina edurige nilli.", "Please stop opposite the bank.", "You stand facing the bank across the road. Which word locates you opposite it?"],
        ],
      },
    ],
  },
  {
    id: "comparing-options", title: "Comparisons and choices", description: "Describe a cost and compare two useful options.",
    topics: [
      {
        id: "cost-and-value", title: "Discuss prices and a discount",
        context: "Bele means price. Kadime bele describes a low price. To ask whether a seller can make the price lower, say bele swalpa kadime maadabahudaa.",
        dialogue: [
          ["Buyer", "ಬೆಲೆ ಸ್ವಲ್ಪ ಕಡಿಮೆ ಮಾಡಬಹುದಾ?", "Bele swalpa kadime maadabahudaa?", "Could you lower the price a little?", "விலையைக் கொஞ்சம் குறைக்க முடியுமா?"],
          ["Seller", "ಈ ಬೆಲೆ ಈಗಾಗಲೇ ಕಡಿಮೆ.", "Ee bele eegaagale kadime.", "This price is already low.", "இந்த விலை ஏற்கெனவே குறைவுதான்."],
        ],
        entries: [
          ["ಬೆಲೆ", "Bele", "Price", "விலை", "ಅದರ ಬೆಲೆ ಎಷ್ಟು?", "Adara bele eshtu?", "What is its price?", "You are asking about the amount of money an item costs. What noun names that amount?"],
          ["ಕಡಿಮೆ ಬೆಲೆ", "Kadime bele", "Low price", "குறைந்த விலை", "ನನಗೆ ಕಡಿಮೆ ಬೆಲೆಯ ಚೀಲ ಬೇಕು.", "Nanage kadime beleya cheela beku.", "I want a bag at a low price.", "You are on a budget and want something that costs less. Which phrase describes the price you want?"],
          ["ದುಬಾರಿ", "Dubaari", "Expensive", "விலை உயர்ந்த", "ಈ ಅಂಗಿ ತುಂಬ ದುಬಾರಿ.", "Ee angi tumba dubaari.", "This shirt is very expensive.", "The shop’s price is more than you can comfortably spend. Which adjective describes the item?"],
          ["ರಿಯಾಯಿತಿ", "Riyaayiti", "Discount", "தள்ளுபடி", "ಇದಕ್ಕೆ ರಿಯಾಯಿತಿ ಇದೆಯಾ?", "Idakke riyaayiti ideyaa?", "Is there a discount on this?", "You ask whether the normal price is reduced by a promotion. Which noun describes that reduction?"],
        ],
      },
      {
        id: "shorter-or-faster", title: "Compare two routes",
        context: "Add -ginta to the thing you compare against. Idakkinta means ‘than this’. Use bega for a fast action and doora for distance.",
        dialogue: [
          ["Friend", "ಈ ದಾರಿ ದೂರ ಇದೆಯಾ?", "Ee daari doora ideyaa?", "Is this route long?", "இந்த வழி தூரமாக இருக்கிறதா?"],
          ["Guide", "ಅದು ಇದಕ್ಕಿಂತ ಹತ್ತಿರ.", "Adu idakkinta hattira.", "That one is closer than this one.", "அது இதைவிட அருகில் இருக்கிறது."],
        ],
        entries: [
          ["ಇದಕ್ಕಿಂತ", "Idakkinta", "Than this", "இதைவிட", "ಅದು ಇದಕ್ಕಿಂತ ದೊಡ್ಡದು.", "Adu idakkinta doddadu.", "That is bigger than this.", "You compare a distant item with the object in your hand. Which expression introduces the comparison ‘than this’?"],
          ["ಹತ್ತಿರ", "Hattira", "Near / nearby", "அருகில்", "ಬ್ಯಾಂಕ್ ಹತ್ತಿರ ಇದೆ.", "Bank hattira ide.", "The bank is nearby.", "The destination is a short walk away. Which word describes its distance as close?"],
          ["ದೂರ", "Doora", "Far", "தூரம்", "ನಿಲ್ದಾಣ ತುಂಬ ದೂರ ಇದೆ.", "Nildaana tumba doora ide.", "The station is very far away.", "The station is too far to walk to easily. Which Kannada word describes it?"],
          ["ಬೇಗ", "Bega", "Quickly / soon", "விரைவாக", "ಬೇಗ ಬನ್ನಿ.", "Bega banni.", "Please come quickly.", "You are concerned about how soon someone will arrive, rather than how far away they are. Which adverb should you use?"],
        ],
      },
    ],
  },
  {
    id: "script-vowel-signs", title: "Vowel signs and doubled consonants", description: "Read vowel signs with a consonant and notice doubled sounds.",
    topics: [
      {
        id: "script-ka-vowel-signs", title: "Read ಕಾ ಕಿ ಕೀ ಕು",
        context: "A vowel sign attached to ಕ replaces its inherent a sound. Pay attention to the pair ಕಿ and ಕೀ. The spelling is different because the second vowel is held longer.",
        dialogue: [
          ["Teacher", "ಕೀಲಿ ಪದದ ಮೊದಲ ಭಾಗ ಕೀ.", "Keeli padada modala bhaaga kee.", "The first part of keeli is kee.", "கீலி என்ற சொல்லின் முதல் பகுதி கீ."],
          ["Learner", "ಸರಿ, ಕೀ ಓದುತ್ತೇನೆ.", "Sari, kee oduttene.", "Okay, I’ll read kee.", "சரி, கீ என்று படிப்பேன்."],
        ],
        entries: [
          ["ಕಾ", "kaa", "Ka with long aa", "கா", "ಕಾಗದ ಪದ ಕಾ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Kaagada pada kaa aksharadinda aarambhavaaguttade.", "Kaagada starts with kaa.", "Which consonant-vowel form starts kaagada, paper, with a long aa sound?"],
          ["ಕಿ", "ki", "Ka with short i", "கி", "ಕಿಟಕಿ ಪದ ಕಿ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Kitaki pada ki aksharadinda aarambhavaaguttade.", "Kitaki starts with ki.", "Select the short ki used at the beginning of kitaki, window."],
          ["ಕೀ", "kii", "Ka with long ii", "கீ", "ಕೀಲಿ ಪದ ಕೀ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Keeli pada kii aksharadinda aarambhavaaguttade.", "Keeli starts with the long kii sound.", "Which consonant-vowel form has the longer vowel you hear at the start of keeli, key?"],
          ["ಕು", "ku", "Ka with short u", "கு", "ಕುರ್ಚಿ ಪದ ಕು ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Kurchi pada ku aksharadinda aarambhavaaguttade.", "Kurchi starts with ku.", "A chair is called kurchi. Which form combines k with short u at the beginning?"],
        ],
      },
      {
        id: "script-doubles", title: "Notice doubled sounds in familiar words",
        context: "A subjoined consonant can represent a consonant cluster, including two copies of one consonant. In these examples, hold the doubled consonant briefly. The romanisation writes it twice.",
        dialogue: [
          ["Teacher", "ಅಕ್ಕ ಪದದಲ್ಲಿ ಕ್ಕ ನೋಡಿ.", "Akka padadalli kka nodi.", "Look at kka in the word akka.", "அக்கா என்ற சொல்லில் க்க என்பதைப் பாருங்கள்."],
          ["Learner", "ಹೌದು, ಎರಡು ಕ ಧ್ವನಿಗಳಿವೆ.", "Haudu, eradu ka dhvanigalive.", "Yes, there are two k consonant sounds.", "ஆம், இரண்டு க மெய்யொலிகள் உள்ளன."],
        ],
        entries: [
          ["ಕ್ಕ", "kka", "Doubled k", "க்க", "ಅಕ್ಕ ಪದದಲ್ಲಿ ಕ್ಕ ಇದೆ.", "Akka padadalli kka ide.", "Akka contains doubled k.", "Which written cluster corresponds to the doubled k in akka?"],
          ["ಪ್ಪ", "ppa", "Doubled p", "ப்ப", "ಉಪ್ಪು ಪದದಲ್ಲಿ ಪ್ಪ ಇದೆ.", "Uppu padadalli ppa ide.", "Uppu contains doubled p.", "Which cluster is heard as pp in uppu, even though a u vowel sign follows it?"],
          ["ಮ್ಮ", "mma", "Doubled m", "ம்ம", "ಅಮ್ಮ ಪದದಲ್ಲಿ ಮ್ಮ ಇದೆ.", "Amma padadalli mma ide.", "Amma contains doubled m.", "Pick the doubled consonant in amma, mother."],
          ["ನ್ನ", "nna", "Doubled n", "ன்ன", "ನನ್ನ ಪದದಲ್ಲಿ ನ್ನ ಇದೆ.", "Nanna padadalli nna ide.", "Nanna contains doubled n.", "Which cluster represents the doubled n in nanna, my?"],
        ],
      },
    ],
  },
  {
    id: "numbers-and-measures", title: "Larger numbers and measurements", description: "Read common values and ask for useful quantities at a shop.",
    topics: [
      {
        id: "numbers-nine-to-hundred", title: "Read common prices and totals",
        context: "Ombattu is nine and hattu is ten. Ippattu means twenty and nooru is one hundred. For prices, put rupaayi after the amount.",
        dialogue: [
          ["Buyer", "ಇದು ಇಪ್ಪತ್ತು ರೂಪಾಯಿಯೇ?", "Idu ippattu roopaayiye?", "Is this twenty rupees?", "இது இருபது ரூபாயா?"],
          ["Seller", "ಇಲ್ಲ, ಇದು ನೂರು ರೂಪಾಯಿ.", "Illa, idu nooru roopaayi.", "No, this is one hundred rupees.", "இல்லை, இது நூறு ரூபாய்."],
        ],
        entries: [
          ["ಒಂಬತ್ತು", "Ombattu", "Nine", "ஒன்பது", "ಒಂಬತ್ತು ಜನ ಇದ್ದಾರೆ.", "Ombattu jana iddaare.", "There are nine people.", "A reservation for ten has one empty place. Which number represents how many people actually came?"],
          ["ಹತ್ತು", "Hattu", "Ten", "பத்து", "ಇಲ್ಲಿ ಹತ್ತು ಪುಸ್ತಕ ಇವೆ.", "Illi hattu pustaka ive.", "There are ten books here.", "You group the books into a full set of ten. Which Kannada number names one complete group?"],
          ["ಇಪ್ಪತ್ತು", "Ippattu", "Twenty", "இருபது", "ಇಪ್ಪತ್ತು ರೂಪಾಯಿ ಕೊಡಿ.", "Ippattu roopaayi kodi.", "Please give me twenty rupees.", "You combine two ten-rupee coins. Which number gives the total amount?"],
          ["ನೂರು", "Nooru", "One hundred", "நூறு", "ಈ ಪುಸ್ತಕ ನೂರು ರೂಪಾಯಿ.", "Ee pustaka nooru roopaayi.", "This book is one hundred rupees.", "The cashier reads a three-digit price of 100. Which number is correct?"],
        ],
      },
      {
        id: "buy-by-quantity", title: "Buy groceries by weight or volume",
        context: "Say the amount and the unit before the grocery item. Half a kilogram is ardha kilo, and one litre is ondu leeter. Use saaku to say you have enough.",
        dialogue: [
          ["Seller", "ಎಷ್ಟು ಅಕ್ಕಿ ಬೇಕು?", "Eshtu akki beku?", "How much rice would you like?", "எவ்வளவு அரிசி வேண்டும்?"],
          ["Buyer", "ಅರ್ಧ ಕಿಲೋ ಸಾಕು.", "Ardha kilo saaku.", "Half a kilo is enough.", "அரைக் கிலோ போதும்."],
        ],
        entries: [
          ["ಅಕ್ಕಿ", "Akki", "Uncooked rice", "அரிசி", "ಒಂದು ಕಿಲೋ ಅಕ್ಕಿ ಕೊಡಿ.", "Ondu kilo akki kodi.", "Please give me a kilo of uncooked rice.", "You want the dry grain to take home and cook. Which noun should you use at the grocer’s?"],
          ["ಅರ್ಧ ಕಿಲೋ", "Ardha kilo", "Half a kilogram", "அரைக் கிலோ", "ಅರ್ಧ ಕಿಲೋ ಸಕ್ಕರೆ ಕೊಡಿ.", "Ardha kilo sakkare kodi.", "Please give me half a kilo of sugar.", "Your recipe requires 500 grams. Which quantity requests that amount?"],
          ["ಒಂದು ಲೀಟರ್", "Ondu leeter", "One litre", "ஒரு லிட்டர்", "ಒಂದು ಲೀಟರ್ ಹಾಲು ಬೇಕು.", "Ondu leeter haalu beku.", "I need one litre of milk.", "There are 1,000 millilitres of milk in the bottle. Which phrase names this volume?"],
          ["ಸಾಕು", "Saaku", "It is enough", "போதும்", "ಇಷ್ಟು ಸಾಕು.", "Ishtu saaku.", "This much is enough.", "The seller offers another scoop but the amount already meets your needs. Which expression tells them to stop adding more?"],
        ],
      },
    ],
  },
  {
    id: "lodging-and-rooms", title: "Finding and using accommodation", description: "Check room availability and communicate with a receptionist.",
    topics: [
      {
        id: "check-in", title: "Check in at a hotel",
        context: "Ask for a room with kone beku, and add eshtu raatri to discuss the length of a stay. Kaaydirisiddene tells the clerk you have reserved it in advance.",
        dialogue: [
          ["Guest", "ನಾನು ಕೋಣೆ ಕಾಯ್ದಿರಿಸಿದ್ದೇನೆ.", "Naanu kone kaaydirisiddene.", "I have reserved a room.", "நான் ஓர் அறையை முன்பதிவு செய்துள்ளேன்."],
          ["Clerk", "ಎಷ್ಟು ರಾತ್ರಿ ಇರುತ್ತೀರಿ?", "Eshtu raatri irutteeri?", "How many nights will you stay?", "எத்தனை இரவுகள் தங்குவீர்கள்?"],
        ],
        entries: [
          ["ಕೋಣೆ", "Kone", "Room", "அறை", "ನಮಗೆ ಒಂದು ಕೋಣೆ ಬೇಕು.", "Namage ondu kone beku.", "We need a room.", "You are asking for a place to sleep inside the hotel. What is the Kannada word for the room itself?"],
          ["ಕಾಯ್ದಿರಿಸಿದ್ದೇನೆ", "Kaaydirisiddene", "I have reserved it", "முன்பதிவு செய்துள்ளேன்", "ನಾನು ಸೀಟು ಕಾಯ್ದಿರಿಸಿದ್ದೇನೆ.", "Naanu seetu kaaydirisiddene.", "I have reserved a seat.", "You made a reservation before coming, and the receptionist wants to know if you booked. Which verb confirms you did?"],
          ["ರಾತ್ರಿ", "Raatri", "Night", "இரவு", "ರಾತ್ರಿ ಇಲ್ಲಿ ಇರುತ್ತೇವೆ.", "Raatri illi irutteve.", "We will stay here tonight.", "The hotel charges according to the number of nights you stay. Which unit is used here?"],
          ["ದಾಖಲೆ", "Daakhale", "Document / record", "ஆவணம்", "ದಾಖಲೆ ತೋರಿಸಿ.", "Daakhale torisi.", "Please show the document.", "The clerk asks for a document. Which word labels the piece of paperwork they want?"],
        ],
      },
      {
        id: "room-request", title: "Ask for something in your room",
        context: "Describe the object you need or the service you want. Use innondu when you are asking for one more item of a known type.",
        dialogue: [
          ["Guest", "ಇನ್ನೊಂದು ಟವೆಲ್ ಕೊಡಿ.", "Innondu towel kodi.", "Please give me another towel.", "இன்னொரு துண்டு கொடுங்கள்."],
          ["Clerk", "ಸರಿ, ಕೋಣೆಗೆ ಕಳುಹಿಸುತ್ತೇನೆ.", "Sari, konege kaluhisuttene.", "Okay, I’ll send one to the room.", "சரி, அறைக்கு அனுப்புகிறேன்."],
        ],
        entries: [
          ["ಇನ್ನೊಂದು", "Innondu", "Another one", "இன்னொன்று", "ಇನ್ನೊಂದು ಕಪ್ ಕೊಡಿ.", "Innondu cup kodi.", "Please give me another cup.", "You already received one cup but would like one more. Which word should modify the second cup?"],
          ["ಟವೆಲ್", "Towel", "Towel", "துண்டு", "ಕೋಣೆಯಲ್ಲಿ ಟವೆಲ್ ಇಲ್ಲ.", "Koneyalli towel illa.", "There is no towel in the room.", "What item would you request to dry yourself after washing?"],
          ["ಬಿಸಿ ನೀರು", "Bisi neeru", "Hot water", "சூடான தண்ணீர்", "ಕೋಣೆಯಲ್ಲಿ ಬಿಸಿ ನೀರು ಇದೆಯಾ?", "Koneyalli bisi neeru ideyaa?", "Is there hot water in the room?", "The tap produces only cold water. Which phrase identifies the warmer option?"],
          ["ಕೋಣೆ ಸಂಖ್ಯೆ", "Kone sankhye", "Room number", "அறை எண்", "ನಿಮ್ಮ ಕೋಣೆ ಸಂಖ್ಯೆ ಯಾವುದು?", "Nimma kone sankhye yaavudu?", "What is your room number?", "The receptionist needs the identifier on your door to send a towel. Which phrase asks for that identifier?"],
        ],
      },
    ],
  },
  {
    id: "grocery-counter", title: "Food shopping", description: "Identify vegetables and give a shopping list.",
    topics: [
      {
        id: "market-vegetables", title: "Name vegetables at a market",
        context: "When a seller has several baskets, name the vegetable before asking the price or say kodi after the quantity you want.",
        dialogue: [
          ["Buyer", "ಟೊಮಾಟೊ ಎಲ್ಲಿ ಇದೆ?", "Tomato elli ide?", "Where are the tomatoes?", "தக்காளி எங்கே இருக்கிறது?"],
          ["Seller", "ಈರುಳ್ಳಿಯ ಪಕ್ಕದಲ್ಲಿ ಇದೆ.", "Eerulliya pakkadalli ide.", "They are next to the onions.", "வெங்காயத்துக்குப் பக்கத்தில் இருக்கிறது."],
        ],
        entries: [
          ["ಟೊಮಾಟೊ", "Tomato", "Tomato", "தக்காளி", "ಅರ್ಧ ಕಿಲೋ ಟೊಮಾಟೊ ಕೊಡಿ.", "Ardha kilo tomato kodi.", "Please give me half a kilo of tomatoes.", "The cook needs the red, juicy base of a tomato sauce. Which word names it at this stall?"],
          ["ಈರುಳ್ಳಿ", "Eerulli", "Onion", "வெங்காயம்", "ಈರುಳ್ಳಿಯ ಬೆಲೆ ಎಷ್ಟು?", "Eerulliya bele eshtu?", "What is the price of onions?", "You want the bulb vegetable that makes your eyes water while chopping it. Which Kannada word will you use?"],
          ["ಆಲೂಗಡ್ಡೆ", "Aaloogadde", "Potato", "உருளைக்கிழங்கு", "ಆಲೂಗಡ್ಡೆ ಒಂದು ಕಿಲೋ ಕೊಡಿ.", "Aaloogadde ondu kilo kodi.", "Please give me one kilo of potatoes.", "The recipe calls for the starchy vegetable used to make fries. Which word identifies it?"],
          ["ಕ್ಯಾರೆಟ್", "Carrot", "Carrot", "கேரட்", "ಕ್ಯಾರೆಟ್ ತಾಜಾ ಇದೆಯಾ?", "Carrot taajaa ideyaa?", "Are the carrots fresh?", "You are looking for an orange root vegetable. Which word names it?"],
        ],
      },
      {
        id: "grocery-list", title: "Read and check a shopping list",
        context: "Words from a list can be joined in speech by naming them one after another. Use innu enu to ask what is still missing, or add jotege to request something alongside an item.",
        dialogue: [
          ["Buyer", "ಹಾಲು ಮತ್ತು ಮೊಟ್ಟೆ ಬೇಕು.", "Haalu mattu motte beku.", "I want milk and eggs.", "பாலும் முட்டையும் வேண்டும்."],
          ["Seller", "ಬ್ರೆಡ್ ಕೂಡ ಬೇಕಾ?", "Bread kooda bekaa?", "Would you like bread too?", "ரொட்டியும் வேண்டுமா?"],
        ],
        entries: [
          ["ಹಾಲು", "Haalu", "Milk", "பால்", "ತಣ್ಣನೆಯ ಹಾಲು ಕೊಡಿ.", "Tannaneya haalu kodi.", "Please give me cold milk.", "You need a dairy liquid to mix with cereal. Which word should appear on your list?"],
          ["ಮೊಟ್ಟೆ", "Motte", "Egg", "முட்டை", "ಆರು ಮೊಟ್ಟೆ ಕೊಡಿ.", "Aaru motte kodi.", "Please give me six eggs.", "You ask for half a dozen of the food sold in a carton, to make an omelette. Which noun names it?"],
          ["ಬ್ರೆಡ್", "Bread", "Bread", "ரொட்டி", "ಬ್ರೆಡ್ ತಾಜಾ ಇದೆ.", "Bread taajaa ide.", "The bread is fresh.", "You have sandwich filling and need slices to put around it. Which word should you look for?"],
          ["ಮತ್ತು", "Mattu", "And", "மற்றும்", "ಹಾಲು ಮತ್ತು ಬ್ರೆಡ್ ತಂದುಕೊಡಿ.", "Haalu mattu bread tandukodi.", "Please bring milk and bread.", "You join two items in a list and need both of them. Which connector fits?"],
        ],
      },
    ],
  },
  {
    id: "script-vowel-endings", title: "More vowel patterns", description: "Finish the main independent vowel pairs and contrast vowel length in syllables.",
    topics: [
      {
        id: "script-ai-o-oo-au", title: "Read ಐ ಒ ಓ ಔ",
        context: "ಐ and ಔ represent vowel glides, ai and au. ಒ is short o and ಓ is long o. These are independent vowels written at the start of a syllable.",
        dialogue: [
          ["Teacher", "ಓದು ಎಂಬ ಪದ ಓ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Odu emba pada oo aksharadinda aarambhavaaguttade.", "The word odu begins with long o.", "ஓது என்ற சொல் ஓ எழுத்தில் தொடங்குகிறது."],
          ["Learner", "ಒಂದು ಪದದಲ್ಲಿ ಒ ಇದೆ.", "Ondu padadalli o ide.", "The word ondu has short o.", "ஒன்று என்ற சொல்லில் ஒ இருக்கிறது."],
        ],
        entries: [
          ["ಐ", "ai", "Independent ai glide", "ஐ", "ಐದು ಪದ ಐ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Aidu pada ai aksharadinda aarambhavaaguttade.", "Aidu starts with ai.", "Which vowel symbol gives the opening ai glide in aidu, five?"],
          ["ಒ", "o", "Short independent o", "குறில் ஒ", "ಒಂದು ಪದ ಒ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Ondu pada o aksharadinda aarambhavaaguttade.", "Ondu begins with short o.", "Pick the short o at the beginning of ondu, one."],
          ["ಓ", "oo", "Long independent o", "நெடில் ஓ", "ಓದು ಪದ ಓ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Odu pada oo aksharadinda aarambhavaaguttade.", "Odu begins with long o.", "Choose the independent symbol with the long o sound in the word for reading."],
          ["ಔ", "au", "Independent au glide", "ஔ", "ಔಷಧ ಪದ ಔ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Aushadha pada au aksharadinda aarambhavaaguttade.", "Aushadha begins with au.", "The word aushadha begins with an a-to-u glide. Which independent vowel represents it?"],
        ],
      },
      {
        id: "script-ke-ko-patterns", title: "Read ಕೆ ಕೇ ಕೊ ಕೋ",
        context: "After ಕ, the vowel signs for short and long e produce ಕೆ and ಕೇ. For the o pair, compare ಕೊ and ಕೋ. Notice the added stroke in the long-vowel forms.",
        dialogue: [
          ["Learner", "ಕೋಣೆ ಪದ ಕೋ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Kone pada koo aksharadinda aarambhavaaguttade.", "Kone starts with the long ko sound.", "கோணே என்ற சொல் கோ ஒலியில் தொடங்குகிறது."],
          ["Teacher", "ಹೌದು. ಕೊ ಕೊಡಿ ಪದದಲ್ಲಿ ಇದೆ.", "Haudu. Ko kodi padadalli ide.", "Yes. The short ko occurs in kodi.", "ஆம். கொடி என்ற சொல்லில் குறில் கொ இருக்கிறது."],
        ],
        entries: [
          ["ಕೆ", "ke", "Ka with short e", "கெ", "ಕೆಂಪು ಪದ ಕೆ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Kempu pada ke aksharadinda aarambhavaaguttade.", "Kempu starts with short ke.", "Pick the first consonant-vowel form in kempu, red, with short e."],
          ["ಕೇ", "kee", "Ka with long e", "கே", "ಕೇಳಿರಿ ಪದ ಕೇ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Keliri pada kee aksharadinda aarambhavaaguttade.", "Keliri starts with long ke.", "Which form starts keliri with a long e sound, as in the word asking someone to listen?"],
          ["ಕೊ", "ko", "Ka with short o", "கொ", "ಕೊಡಿ ಪದ ಕೊ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Kodi pada ko aksharadinda aarambhavaaguttade.", "Kodi starts with short ko.", "Choose the short o syllable that opens the polite word kodi."],
          ["ಕೋ", "koo", "Ka with long o", "கோ", "ಕೋಣೆ ಪದ ಕೋ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", "Kone pada koo aksharadinda aarambhavaaguttade.", "Kone begins with long ko.", "Which syllable has the long o sound at the beginning of the word for a room?"],
        ],
      },
    ],
  },
  {
    id: "daily-routines", title: "Daily routines and household tasks", description: "Explain when you start your day and share household tasks.",
    topics: [
      {
        id: "morning-routine", title: "Talk through a morning routine",
        context: "Use pratidina for every day and modalige for the first step. A first-person ending such as -uttene can describe a habit when paired with these time expressions.",
        dialogue: [
          ["Friend", "ನೀವು ಪ್ರತಿದಿನ ಯಾವಾಗ ಏಳುತ್ತೀರಿ?", "Neevu pratidina yaavaaga elutteeri?", "When do you get up every day?", "தினமும் எப்போது எழுகிறீர்கள்?"],
          ["Learner", "ನಾನು ಆರು ಗಂಟೆಗೆ ಏಳುತ್ತೇನೆ.", "Naanu aaru gantege eluttene.", "I get up at six o’clock.", "நான் ஆறு மணிக்கு எழுகிறேன்."],
        ],
        entries: [
          ["ಪ್ರತಿದಿನ", "Pratidina", "Every day", "தினமும்", "ನಾನು ಪ್ರತಿದಿನ ನಡೆಯುತ್ತೇನೆ.", "Naanu pratidina nadeyuttene.", "I walk every day.", "You want to emphasize that a routine happens daily, rather than only today. Which time expression fits?"],
          ["ಏಳುತ್ತೇನೆ", "Eluttene", "I get up", "எழுகிறேன்", "ನಾನು ಬೆಳಿಗ್ಗೆ ಬೇಗ ಏಳುತ್ತೇನೆ.", "Naanu beligge bega eluttene.", "I get up early in the morning.", "An alarm is your signal to get out of bed. Which first-person verb describes that action?"],
          ["ಮೊದಲಿಗೆ", "Modalige", "First / to begin with", "முதலில்", "ಮೊದಲಿಗೆ ನೀರು ಕುಡಿಯುತ್ತೇನೆ.", "Modalige neeru kudiyuttene.", "First, I drink water.", "You want to identify the very first action of the routine. Which sequence word goes before it?"],
          ["ಉಪಾಹಾರ", "Upaahaara", "Breakfast / light meal", "காலை உணவு / சிற்றுண்டி", "ಉಪಾಹಾರ ಸಿದ್ಧವಾಗಿದೆ.", "Upaahaara siddhavaagide.", "Breakfast is ready.", "You are referring to a light meal before leaving for work in the morning. Which word can name that meal?"],
        ],
      },
      {
        id: "dividing-chores", title: "Share household chores",
        context: "The infinitive plus beku expresses something that needs doing. When dividing jobs, use naanu to offer your part and neevu to respectfully address the other person.",
        dialogue: [
          ["Housemate", "ಪಾತ್ರೆ ತೊಳೆಯಬೇಕು.", "Paatre toleyabeku.", "The dishes need to be washed.", "பாத்திரங்களைக் கழுவ வேண்டும்."],
          ["Learner", "ನಾನು ತೊಳೆಯುತ್ತೇನೆ. ನೀವು ಅಡುಗೆ ಮಾಡಿ.", "Naanu toleyuttene. Neevu aduge maadi.", "I’ll wash them. You do the cooking.", "நான் கழுவுகிறேன். நீங்கள் சமைக்கவும்."],
        ],
        entries: [
          ["ಪಾತ್ರೆ", "Paatre", "Vessel / dish", "பாத்திரம்", "ಪಾತ್ರೆಗಳು ಅಡುಗೆಮನೆಯಲ್ಲಿ ಇವೆ.", "Paatregalu adugemaneyalli ive.", "The dishes are in the kitchen.", "At the sink, the dirty things to wash are pots and dishes. Which noun can describe them?"],
          ["ತೊಳೆಯಬೇಕು", "Toleyabeku", "Need to wash", "கழுவ வேண்டும்", "ಬಟ್ಟೆ ತೊಳೆಯಬೇಕು.", "Batte toleyabeku.", "The clothes need to be washed.", "Your clothes are dirty and must be cleaned with water. Which phrase describes that job as necessary?"],
          ["ಅಡುಗೆ", "Aduge", "Cooking", "சமையல்", "ನಾನು ಅಡುಗೆ ಮಾಡುತ್ತೇನೆ.", "Naanu aduge maaduttene.", "I will cook.", "The household task is preparing food, not tidying afterwards. Which Kannada noun names the task?"],
          ["ಒರೆಸಿ", "Oresi", "Please wipe", "துடையுங்கள்", "ಮೇಜನ್ನು ಒರೆಸಿ.", "Mejannu oresi.", "Please wipe the table.", "The table has crumbs and you want someone to wipe them off with a cloth. Which instruction fits?"],
        ],
      },
    ],
  },
  {
    id: "clarifying-written-information", title: "Reading signs and forms", description: "Understand common signs and identify what belongs in different fields.",
    topics: [
      {
        id: "entry-exit-signs", title: "Read signs at a public building",
        context: "Signs often use short nouns. Distinguish pravesha, entry, from nirgamana, exit. Muchchide indicates a place is closed.",
        dialogue: [
          ["Visitor", "ನಿರ್ಗಮನ ಎಲ್ಲಿದೆ?", "Nirgamana ellide?", "Where is the exit?", "வெளியேறும் வழி எங்கே?"],
          ["Staff", "ಆ ಬಾಗಿಲಿನ ಹತ್ತಿರ ಇದೆ.", "Aa baagilina hattira ide.", "It is near that door.", "அந்தக் கதவின் அருகில் இருக்கிறது."],
        ],
        entries: [
          ["ಪ್ರವೇಶ", "Pravesha", "Entry / entrance", "நுழைவு", "ಪ್ರವೇಶ ಈ ಕಡೆ ಇದೆ.", "Pravesha ee kade ide.", "The entrance is on this side.", "You want the sign that tells people where to go in. Which word should be on it?"],
          ["ನಿರ್ಗಮನ", "Nirgamana", "Exit", "வெளியேறும் வழி", "ನಿರ್ಗಮನ ಆ ಕಡೆ ಇದೆ.", "Nirgamana aa kade ide.", "The exit is on that side.", "You are already inside and want to find the route out. Which sign do you follow?"],
          ["ಮುಚ್ಚಿದೆ", "Muchchide", "It is closed", "மூடியிருக்கிறது", "ಅಂಗಡಿ ಈಗ ಮುಚ್ಚಿದೆ.", "Angadi eega muchchide.", "The shop is closed now.", "A locked shop has a sign on the door. Which expression says visitors cannot enter now?"],
          ["ಶೌಚಾಲಯ", "Shauchaalaya", "Restroom / toilet", "கழிப்பறை", "ಶೌಚಾಲಯ ಎಲ್ಲಿದೆ?", "Shauchaalaya ellide?", "Where is the restroom?", "What sign identifies the public toilets inside the building?"],
        ],
      },
      {
        id: "basic-form-fields", title: "Fill in a short form",
        context: "Look for the kind of information each label requests. Dinaanka asks for a date. Sahi asks for a signature rather than another written copy of your name.",
        dialogue: [
          ["Clerk", "ದಿನಾಂಕ ಮತ್ತು ಸಹಿ ಹಾಕಿ.", "Dinaanka mattu sahi haaki.", "Add the date and your signature.", "தேதியையும் கையொப்பத்தையும் இடுங்கள்."],
          ["Visitor", "ಇಲ್ಲಿ ಸಹಿ ಹಾಕಬೇಕಾ?", "Illi sahi haakabekaa?", "Should I sign here?", "இங்கே கையொப்பமிட வேண்டுமா?"],
        ],
        entries: [
          ["ದಿನಾಂಕ", "Dinaanka", "Date", "தேதி", "ಇವತ್ತಿನ ದಿನಾಂಕ ಬರೆಯಿರಿ.", "Ivattina dinaanka bareyiri.", "Please write today’s date.", "A box asks for the day, month, and year. Which label identifies that field?"],
          ["ಸಹಿ", "Sahi", "Signature", "கையொப்பம்", "ಕೆಳಗೆ ಸಹಿ ಹಾಕಿ.", "Kelage sahi haaki.", "Please sign below.", "The clerk wants your handwritten mark to authorize the form. Which noun should you recognize?"],
          ["ದೂರವಾಣಿ ಸಂಖ್ಯೆ", "Dooravaani sankhye", "Telephone number", "தொலைபேசி எண்", "ನಿಮ್ಮ ದೂರವಾಣಿ ಸಂಖ್ಯೆ ಬರೆಯಿರಿ.", "Nimma dooravaani sankhye bareyiri.", "Please write your telephone number.", "The office needs digits it can dial to contact you. Which field should you fill?"],
          ["ಜನ್ಮ ದಿನಾಂಕ", "Janma dinaanka", "Date of birth", "பிறந்த தேதி", "ಜನ್ಮ ದಿನಾಂಕ ಇಲ್ಲಿ ಬರೆಯಿರಿ.", "Janma dinaanka illi bareyiri.", "Write your date of birth here.", "A second date field asks when you were born, rather than today’s date. Which label distinguishes it?"],
        ],
      },
    ],
  },
  {
    "id": "library-and-printing",
    "title": "Library and print shop",
    "description": "Join a library, take out a book, and prepare printed documents.",
    "topics": [
      {
        "id": "library-loans",
        "title": "Borrow a book from a library",
        "context": "At a library, taking a book is different from borrowing it. Use eravalu for a loan and hintirugisi when asking someone to return an item.",
        "dialogue": [
          [
            "Reader",
            "ಈ ಪುಸ್ತಕವನ್ನು ಎರವಲು ತೆಗೆದುಕೊಳ್ಳಬಹುದಾ?",
            "Ee pustakavannu eravalu tegedukollabahudaa?",
            "Can I borrow this book?",
            "இந்தப் புத்தகத்தை இரவல் வாங்கலாமா?"
          ],
          [
            "Librarian",
            "ಹೌದು, ಮುಂದಿನ ವಾರ ಹಿಂದಿರುಗಿಸಿ.",
            "Haudu, mundina vaara hintirugisi.",
            "Yes, please return it next week.",
            "ஆம், அடுத்த வாரம் திருப்பிக் கொடுங்கள்."
          ]
        ],
        "entries": [
          [
            "ಗ್ರಂಥಾಲಯ",
            "Granthalaya",
            "Library",
            "நூலகம்",
            "ಗ್ರಂಥಾಲಯ ಬೆಳಿಗ್ಗೆ ತೆರೆಯುತ್ತದೆ.",
            "Granthalaya beligge tereyuttade.",
            "The library opens in the morning.",
            "You are looking for a place where you can borrow books. Which noun should you find on a sign?"
          ],
          [
            "ಎರವಲು",
            "Eravalu",
            "Loan / borrowing",
            "இரவல்",
            "ನಾನು ಪುಸ್ತಕವನ್ನು ಎರವಲು ತೆಗೆದುಕೊಂಡೆ.",
            "Naanu pustakavannu eravalu tegedukonde.",
            "I borrowed a book.",
            "The book will stay with you temporarily and then go back. What word describes that arrangement?"
          ],
          [
            "ಹಿಂದಿರುಗಿಸಿ",
            "Hintirugisi",
            "Please return it",
            "திருப்பிக் கொடுங்கள்",
            "ಪುಸ್ತಕವನ್ನು ಸೋಮವಾರ ಹಿಂದಿರುಗಿಸಿ.",
            "Pustakavannu somavaara hintirugisi.",
            "Please return the book on Monday.",
            "The librarian is asking you to bring the book back. Which polite command conveys that?"
          ],
          [
            "ಸದಸ್ಯತ್ವ",
            "Sadasyatva",
            "Membership",
            "உறுப்பினர் தகுதி",
            "ಗ್ರಂಥಾಲಯದ ಸದಸ್ಯತ್ವ ಬೇಕು.",
            "Granthalayada sadasyatva beku.",
            "I want a library membership.",
            "Which term describes joining the library so you can use its lending services?"
          ]
        ]
      },
      {
        "id": "printing-documents",
        "title": "Explain a print job",
        "context": "At a print shop, specify the document, number of copies, and whether you want printing on both sides. Say badi when referring to one side of the paper.",
        "dialogue": [
          [
            "Customer",
            "ಈ ದಾಖಲೆಯ ಎರಡು ಪ್ರತಿಗಳು ಬೇಕು.",
            "Ee daakhaleya eradu pratigalu beku.",
            "I need two copies of this document.",
            "இந்த ஆவணத்தின் இரண்டு பிரதிகள் வேண்டும்."
          ],
          [
            "Clerk",
            "ಎರಡೂ ಬದಿಯಲ್ಲಿ ಮುದ್ರಿಸಬೇಕಾ?",
            "Eradoo badiyalli mudrisabekaa?",
            "Should I print on both sides?",
            "இரு பக்கங்களிலும் அச்சிட வேண்டுமா?"
          ]
        ],
        "entries": [
          [
            "ಪುಟ ಸಂಖ್ಯೆ",
            "Puta sankhye",
            "Page number",
            "பக்க எண்",
            "ಪುಟ ಸಂಖ್ಯೆ ಐದು ನೋಡಿ.",
            "Puta sankhye aidu nodi.",
            "Look at page number five.",
            "Which phrase tells the clerk which numbered page of a longer document to print?"
          ],
          [
            "ಪ್ರತಿ",
            "Prati",
            "Copy of a document",
            "பிரதி",
            "ಒಂದು ಪ್ರತಿ ನನಗೆ ಕೊಡಿ.",
            "Ondu prati nanage kodi.",
            "Please give me one copy.",
            "Which word names a printed duplicate you can keep?"
          ],
          [
            "ಮುದ್ರಿಸಿ",
            "Mudrisi",
            "Please print",
            "அச்சிடுங்கள்",
            "ಈ ಪುಟವನ್ನು ಮುದ್ರಿಸಿ.",
            "Ee putavannu mudrisi.",
            "Please print this page.",
            "Which command asks the attendant to put a digital page on paper?"
          ],
          [
            "ಎರಡೂ ಬದಿಯಲ್ಲಿ",
            "Eradoo badiyalli",
            "On both sides",
            "இரு பக்கங்களிலும்",
            "ಎರಡೂ ಬದಿಯಲ್ಲಿ ಮುದ್ರಿಸಿ.",
            "Eradoo badiyalli mudrisi.",
            "Please print on both sides.",
            "To use the front and back of each sheet, what instruction do you add?"
          ]
        ]
      }
    ]
  },
  {
    "id": "renting-and-maintenance",
    "title": "Renting and maintenance",
    "description": "Discuss the terms of a rental and tell someone what stopped working.",
    "topics": [
      {
        "id": "rent-and-deposit",
        "title": "Ask about renting a home",
        "context": "When viewing a rental, baadige is the regular rental payment; the landlord may separately ask for a thevani, a deposit.",
        "dialogue": [
          [
            "Tenant",
            "ತಿಂಗಳಿಗೆ ಬಾಡಿಗೆ ಎಷ್ಟು?",
            "Tingalige baadige eshtu?",
            "How much is the monthly rent?",
            "மாத வாடகை எவ்வளவு?"
          ],
          [
            "Owner",
            "ಬಾಡಿಗೆ ಬೇರೆ, ಠೇವಣಿ ಬೇರೆ.",
            "Baadige bere, thevani bere.",
            "The rent and the deposit are separate.",
            "வாடகை வேறு, வைப்புத் தொகை வேறு."
          ]
        ],
        "entries": [
          [
            "ಬಾಡಿಗೆ",
            "Baadige",
            "Rent",
            "வாடகை",
            "ಬಾಡಿಗೆ ತಿಂಗಳಿಗೆ ಒಮ್ಮೆ ಕೊಡಬೇಕು.",
            "Baadige tingalige omme kodabeku.",
            "Rent must be paid once a month.",
            "Which noun names regular payment for occupying a home?"
          ],
          [
            "ಠೇವಣಿ",
            "Thevani",
            "Deposit",
            "வைப்புத் தொகை",
            "ಠೇವಣಿ ಯಾವಾಗ ಕೊಡಬೇಕು?",
            "Thevani yaavaaga kodabeku?",
            "When should I pay the deposit?",
            "The owner asks for a separate amount at the start of the rental. Which term names it?"
          ],
          [
            "ಒಪ್ಪಂದ",
            "Oppanda",
            "Agreement",
            "ஒப்பந்தம்",
            "ಒಪ್ಪಂದವನ್ನು ಓದಿ.",
            "Oppandavannu odi.",
            "Please read the agreement.",
            "Which term names the agreement that records both parties' terms?"
          ],
          [
            "ಖಾಲಿ ಮನೆ",
            "Khaali mane",
            "Vacant house",
            "காலியான வீடு",
            "ಇಲ್ಲಿ ಖಾಲಿ ಮನೆ ಇದೆಯಾ?",
            "Illi khaali mane ideyaa?",
            "Is there a vacant house here?",
            "You want housing that no one currently occupies. Which phrase describes it?"
          ]
        ]
      },
      {
        "id": "reporting-a-fault",
        "title": "Report a household fault",
        "context": "Use kelasa maaduttilla to say something is not working. Identify the object first and ask for durasti when it needs repair.",
        "dialogue": [
          [
            "Tenant",
            "ಈ ಸ್ವಿಚ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ.",
            "Ee svich kelasa maaduttilla.",
            "This switch is not working.",
            "இந்தச் சுவிட்ச் வேலை செய்யவில்லை."
          ],
          [
            "Caretaker",
            "ನಾಳೆ ದುರಸ್ತಿ ಮಾಡಿಸುತ್ತೇನೆ.",
            "Naale durasti maadisuttene.",
            "I will have it repaired tomorrow.",
            "நாளை அதைச் சரிசெய்ய ஏற்பாடு செய்கிறேன்."
          ]
        ],
        "entries": [
          [
            "ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ",
            "Kelasa maaduttilla",
            "Is not working",
            "வேலை செய்யவில்லை",
            "ದೀಪ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ.",
            "Deepa kelasa maaduttilla.",
            "The light is not working.",
            "Which phrase reports that a device fails to work?"
          ],
          [
            "ಸ್ವಿಚ್",
            "Svich",
            "Electrical switch",
            "மின்சார சுவிட்ச்",
            "ಸ್ವಿಚ್ ಎಲ್ಲಿದೆ?",
            "Svich ellide?",
            "Where is the switch?",
            "Which noun names the button or lever that switches the light on?"
          ],
          [
            "ದುರಸ್ತಿ",
            "Durasti",
            "Repair",
            "பழுதுபார்ப்பு",
            "ಇದಕ್ಕೆ ದುರಸ್ತಿ ಬೇಕು.",
            "Idakke durasti beku.",
            "This needs repair.",
            "Which term describes fixing an item so it works again?"
          ],
          [
            "ಸೋರುತ್ತಿದೆ",
            "Soruttide",
            "Is leaking",
            "கசிகிறது",
            "ನಲ್ಲಿಯಿಂದ ನೀರು ಸೋರುತ್ತಿದೆ.",
            "Nalliyinda neeru soruttide.",
            "Water is leaking from the tap.",
            "Which verb describes water escaping a tap in an ongoing leak?"
          ]
        ]
      }
    ]
  },
  {
    "id": "online-and-returns",
    "title": "Online services and returns",
    "description": "Report a delivery issue and explain whether you want a replacement or a refund.",
    "topics": [
      {
        "id": "delivery-status",
        "title": "Track a delivery",
        "context": "Talupide reports arrival. With talupilla, the item has not reached you. Say viLaasa when you need to confirm the address.",
        "dialogue": [
          [
            "Support",
            "ಪಾರ್ಸೆಲ್ ನಿಮಗೆ ತಲುಪಿದೆಯಾ?",
            "Paarsel nimage talupideyaa?",
            "Has the parcel reached you?",
            "பார்சல் உங்களை வந்தடைந்ததா?"
          ],
          [
            "Customer",
            "ಇನ್ನೂ ತಲುಪಿಲ್ಲ. ವಿಳಾಸ ಸರಿಯಾಗಿದೆ.",
            "Innoo talupilla. Vilaasa sariyaagide.",
            "It hasn't arrived yet. The address is correct.",
            "இன்னும் வந்தடையவில்லை. முகவரி சரியாக உள்ளது."
          ]
        ],
        "entries": [
          [
            "ತಲುಪಿದೆ",
            "Talupide",
            "Has arrived",
            "வந்தடைந்துள்ளது",
            "ಪತ್ರ ಇಂದು ತಲುಪಿದೆ.",
            "Patra indu talupide.",
            "The letter arrived today.",
            "Which form confirms that a shipment has already reached its destination?"
          ],
          [
            "ತಲುಪಿಲ್ಲ",
            "Talupilla",
            "Has not arrived",
            "வந்தடையவில்லை",
            "ನನ್ನ ಪಾರ್ಸೆಲ್ ಇನ್ನೂ ತಲುಪಿಲ್ಲ.",
            "Nanna paarsel innoo talupilla.",
            "My parcel has not arrived yet.",
            "Which form reports that you are still waiting because nothing has reached you?"
          ],
          [
            "ಪಿನ್ ಕೋಡ್",
            "Pin kod",
            "Postal PIN code",
            "அஞ்சல் குறியீட்டு எண்",
            "ಪಿನ್ ಕೋಡ್ ಸರಿಯಾಗಿದೆಯಾ?",
            "Pin kod sariyaagideyaa?",
            "Is the postal PIN code correct?",
            "The delivery worker asks for the numeric code for your postal area. Which phrase names it?"
          ],
          [
            "ಆರ್ಡರ್ ಸಂಖ್ಯೆ",
            "Aardar sankhye",
            "Order number",
            "ஆர்டர் எண்",
            "ನನ್ನ ಆರ್ಡರ್ ಸಂಖ್ಯೆ ಇಲ್ಲಿದೆ.",
            "Nanna aardar sankhye illide.",
            "Here is my order number.",
            "The store needs the identifier for this purchase, not your contact number. Which phrase names it?"
          ]
        ]
      },
      {
        "id": "shop-return",
        "title": "Return the wrong item",
        "context": "At a returns counter, explain what was wrong before naming your preferred solution. Badalaayisi asks for an exchange; hanavannu vaapas kodi asks for your money back.",
        "dialogue": [
          [
            "Customer",
            "ಇದು ನಾನು ಕೇಳಿದ ವಸ್ತುವಲ್ಲ.",
            "Idu naanu kelida vastuvalla.",
            "This is not the item I asked for.",
            "இது நான் கேட்ட பொருள் அல்ல."
          ],
          [
            "Clerk",
            "ಬದಲಾಯಿಸಬೇಕಾ, ಹಣ ವಾಪಸ್ ಬೇಕಾ?",
            "Badalaayisabekaa, hana vaapas bekaa?",
            "Would you like an exchange or your money back?",
            "மாற்றித் தர வேண்டுமா, பணத்தைத் திருப்பித் தர வேண்டுமா?"
          ]
        ],
        "entries": [
          [
            "ತಪ್ಪಾದ ವಸ್ತು",
            "Tappaada vastu",
            "Wrong item",
            "தவறான பொருள்",
            "ನನಗೆ ತಪ್ಪಾದ ವಸ್ತು ಬಂದಿದೆ.",
            "Nanage tappaada vastu bandide.",
            "I received the wrong item.",
            "Which phrase identifies merchandise that does not match what you ordered?"
          ],
          [
            "ಬದಲಾಯಿಸಿ",
            "Badalaayisi",
            "Please exchange it",
            "மாற்றித் தாருங்கள்",
            "ದಯವಿಟ್ಟು ಇದನ್ನು ಬದಲಾಯಿಸಿ.",
            "Dayavittu idannu badalaayisi.",
            "Please exchange this.",
            "Which request asks for a different item in place of this one?"
          ],
          [
            "ಹಣವನ್ನು ವಾಪಸ್ ಕೊಡಿ",
            "Hanavannu vaapas kodi",
            "Please refund the money",
            "பணத்தைத் திருப்பிக் கொடுங்கள்",
            "ದಯವಿಟ್ಟು ಹಣವನ್ನು ವಾಪಸ್ ಕೊಡಿ.",
            "Dayavittu hanavannu vaapas kodi.",
            "Please give me my money back.",
            "You prefer the payment back rather than another product. Which request fits?"
          ],
          [
            "ಖರೀದಿ ಪುರಾವೆ",
            "Khareedi puraave",
            "Proof of purchase",
            "வாங்கியதற்கான சான்று",
            "ಖರೀದಿ ಪುರಾವೆ ಇದೆಯಾ?",
            "Khareedi puraave ideyaa?",
            "Do you have proof of purchase?",
            "The clerk asks for something showing that you bought the item. What term names that evidence?"
          ]
        ]
      }
    ]
  },
  {
    id: "kitchen-instructions", title: "Following a recipe", description: "Name utensils and follow short preparation instructions.",
    topics: [
      {
        id: "kitchen-utensils", title: "Find the right utensil",
        context: "When someone asks for a vessel, listen for the noun first. Habits differ, but the examples here distinguish common kitchen objects by what you do with them.",
        dialogue: [
          ["Cook","ಬಾಣಲೆ ಎಲ್ಲಿದೆ?","Baanale ellide?","Where is the frying pan?","வாணலி எங்கே இருக்கிறது?"],
          ["Friend","ಬಾಣಲೆ ಅಡುಗೆಮನೆಯಲ್ಲಿದೆ.","Baanale adugemaneyallide.","The frying pan is in the kitchen.","வாணலி சமையலறையில் இருக்கிறது."],
        ],
        entries: [
          ["ಬಾಣಲೆ","Baanale","Frying pan","வாணலி","ಬಾಣಲೆಗೆ ಎಣ್ಣೆ ಹಾಕಿ.","Baanalege enne haaki.","Add oil to the frying pan.","Which object does the cook heat before frying the onions?"],
          ["ಚಮಚ","Chamacha","Spoon","கரண்டி","ಒಂದು ಚಮಚ ಕೊಡಿ.","Ondu chamacha kodi.","Please give me a spoon.","Which utensil do you pick up to stir tea?"],
          ["ತಟ್ಟೆ","Tatte","Plate","தட்டு","ತಟ್ಟೆಯಲ್ಲಿ ಊಟ ಬಡಿಸಿ.","Tatteyalli oota badisi.","Serve the meal on the plate.","Which flat object will each person eat their meal from?"],
          ["ಮುಚ್ಚಳ","Muchchala","Lid","மூடி","ಪಾತ್ರೆಗೆ ಮುಚ್ಚಳ ಹಾಕಿ.","Paatrege muchchala haaki.","Put a lid on the vessel.","Which object covers the pot while the food cooks?"],
        ],
      },
      {
        id: "recipe-verbs", title: "Follow basic cooking steps",
        context: "Action words often appear at the end of Kannada instructions. Notice what you should cut, boil, mix, and finally serve.",
        dialogue: [
          ["Friend","ಮೊದಲು ತರಕಾರಿ ಕತ್ತರಿಸಿ.","Modalu tarakaari kattarisi.","First, cut the vegetables.","முதலில் காய்கறிகளை நறுக்குங்கள்."],
          ["Cook","ನಂತರ ಎಲ್ಲವನ್ನೂ ಕಲಸಿ.","Nantara ellavannoo kalasi.","Then mix everything.","பிறகு அனைத்தையும் கலக்குங்கள்."],
        ],
        entries: [
          ["ಕತ್ತರಿಸಿ","Kattarisi","Please cut","நறுக்குங்கள்","ಈ ಹಣ್ಣನ್ನು ಕತ್ತರಿಸಿ.","Ee hannannu kattarisi.","Please cut this fruit.","The fruit needs to be divided into smaller pieces. Which instruction does that?"],
          ["ಕುದಿಸಿ","Kudisi","Please boil","கொதிக்க வையுங்கள்","ನೀರನ್ನು ಕುದಿಸಿ.","Neerannu kudisi.","Please boil the water.","The water needs to bubble from heat. Which verb tells you to do that?"],
          ["ಕಲಸಿ","Kalasi","Please mix","கலக்குங்கள்","ಹಿಟ್ಟು ಮತ್ತು ನೀರನ್ನು ಕಲಸಿ.","Hittu mattu neerannu kalasi.","Mix the flour and water.","Which instruction tells you to combine two ingredients evenly?"],
          ["ಬಡಿಸಿ","Badisi","Please serve","பரிமாறுங்கள்","ಊಟವನ್ನು ಬಿಸಿಯಾಗಿರುವಾಗ ಬಡಿಸಿ.","Ootavannu bisiyaagiruvaaga badisi.","Serve the food while it is hot.","The dish is ready and guests are seated. Which instruction tells you to give them the food?"],
        ],
      },
    ],
  },
  {
    id: "events-and-performances", title: "Events and performances", description: "Ask about tickets, entry, and the start or end of an event.",
    topics: [
      {
        id: "finding-event-seats", title: "Find your seat at a show",
        context: "Your ticket can have a row number and a seat number. Use saalu for the row and aasanakke to talk about going to the seat.",
        dialogue: [
          ["Visitor","ನನ್ನ ಸಾಲು ಯಾವುದು?","Nanna saalu yaavudu?","Which is my row?","என்னுடைய வரிசை எது?"],
          ["Usher","ನಿಮ್ಮ ಆಸನ ಸಂಖ್ಯೆ ಟಿಕೆಟ್‌ನಲ್ಲಿದೆ.","Nimma aasana sankhye tiketnallide.","Your seat number is on the ticket.","உங்கள் இருக்கை எண் நுழைவுச்சீட்டில் உள்ளது."],
        ],
        entries: [
          ["ಪ್ರದರ್ಶನ","Pradarshana","Show or performance","நிகழ்ச்சி","ಪ್ರದರ್ಶನ ಸಂಜೆ ಇದೆ.","Pradarshana sanje ide.","The performance is in the evening.","Which noun names the show you came to see?"],
          ["ಸಾಲು","Saalu","Row or queue","வரிசை","ನಾವು ಮೂರನೇ ಸಾಲಿನಲ್ಲಿ ಕುಳಿತಿದ್ದೇವೆ.","Naavu moorane saalinalli kulitiddeve.","We are sitting in the third row.","Which noun names a horizontal line of seats?"],
          ["ಆಸನ ಸಂಖ್ಯೆ","Aasana sankhye","Seat number","இருக்கை எண்","ನಿಮ್ಮ ಆಸನ ಸಂಖ್ಯೆ ನೋಡಿ.","Nimma aasana sankhye nodi.","Look at your seat number.","Which detail identifies your exact chair once you find your row?"],
          ["ಸಭಾಂಗಣ","Sabhaangana","Auditorium or assembly hall","அரங்கம்","ಸಭಾಂಗಣದ ಬಾಗಿಲು ಇಲ್ಲಿದೆ.","Sabhaanganada baagilu illide.","The auditorium door is here.","Which word names the large hall used for this performance?"],
        ],
      },
      {
        id: "event-break", title: "Ask about a break and ending time",
        context: "At a performance, viraama means a break. Mugiyuttade speaks of an ending; use mugidide when the event is already over.",
        dialogue: [
          ["Visitor","ವಿರಾಮ ಯಾವಾಗ?","Viraama yaavaaga?","When is the break?","இடைவேளை எப்போது?"],
          ["Usher","ವಿರಾಮ ಹತ್ತು ನಿಮಿಷ ಇರುತ್ತದೆ.","Viraama hattu nimisha iruttade.","The break lasts ten minutes.","இடைவேளை பத்து நிமிடங்கள் நீடிக்கும்."],
        ],
        entries: [
          ["ವಿರಾಮ","Viraama","Intermission or break","இடைவேளை","ವಿರಾಮದ ನಂತರ ಬನ್ನಿ.","Viraamada nantara banni.","Please come after the break.","Which noun names the short pause between parts of the performance?"],
          ["ಮುಗಿಯುತ್ತದೆ","Mugiyuttade","Ends or will end","முடியும்","ಕಾರ್ಯಕ್ರಮ ಯಾವಾಗ ಮುಗಿಯುತ್ತದೆ?","Kaaryakrama yaavaaga mugiyuttade?","When will the programme end?","Which verb is used when asking when a still-running programme will finish?"],
          ["ಮುಗಿದಿದೆ","Mugidide","Has ended","முடிந்துவிட்டது","ಪ್ರದರ್ಶನ ಆಗಲೇ ಮುಗಿದಿದೆ.","Pradarshana aagale mugidide.","The show has already ended.","You arrive after the show is over. Which form describes that completed state?"],
          ["ಅರ್ಧ ಗಂಟೆ","Ardha gante","Half an hour","அரை மணி நேரம்","ಇನ್ನೂ ಅರ್ಧ ಗಂಟೆ ಇದೆ.","Innoo ardha gante ide.","There is still half an hour left.","Which expression describes thirty minutes remaining before the event ends?"],
        ],
      },
    ],
  },
  {
    id: "community-participation", title: "Community participation", description: "Ask about a public meeting and help at a neighbourhood event.",
    topics: [
      {
        id: "community-meeting", title: "Follow a public meeting",
        context: "A sabhe is a meeting. Charche identifies a discussion, during which listeners can ask prashne when invited.",
        dialogue: [
          ["Resident","ಸಭೆ ಎಲ್ಲಿದೆ?","Sabhe ellide?","Where is the meeting?","கூட்டம் எங்கே நடக்கிறது?"],
          ["Organiser","ಸಭೆ ಸಮುದಾಯ ಭವನದಲ್ಲಿದೆ.","Sabhe samudaaya bhavanadallide.","The meeting is at the community hall.","கூட்டம் சமூகக் கூடத்தில் நடக்கிறது."],
        ],
        entries: [
          ["ಸಭೆ","Sabhe","Meeting","கூட்டம்","ಸಭೆ ಸಂಜೆ ಶುರುವಾಗುತ್ತದೆ.","Sabhe sanje shuruvaaguttade.","The meeting starts in the evening.","Which word names the scheduled gathering where residents will meet?"],
          ["ಸಮುದಾಯ ಭವನ","Samudaaya bhavana","Community hall","சமூகக் கூடம்","ಬನ್ನಿ, ಸಮುದಾಯ ಭವನಕ್ಕೆ ಹೋಗೋಣ.","Banni, samudaaya bhavanakke hogona.","Come, let's go to the community hall.","Which phrase identifies the building where neighbourhood events are held?"],
          ["ಚರ್ಚೆ","Charche","Discussion","கலந்துரையாடல்","ಮುಂದೆ ಚರ್ಚೆ ಇದೆ.","Munde charche ide.","A discussion follows.","What is the term for the part where attendees talk through an issue together?"],
          ["ಪ್ರಶ್ನೆ","Prashne","Question","கேள்வி","ನನಗೆ ಒಂದು ಪ್ರಶ್ನೆ ಇದೆ.","Nanage ondu prashne ide.","I have a question.","Which word do you use to say you have something to ask?"],
        ],
      },
      {
        id: "volunteering-at-an-event", title: "Offer help at a local event",
        context: "Say naanu sahaaya maaduttene to offer to help. Ask what tasks are needed and confirm where to put supplies.",
        dialogue: [
          ["Volunteer","ನಾನು ಏನು ಮಾಡಲಿ?","Naanu enu maadali?","What should I do?","நான் என்ன செய்ய வேண்டும்?"],
          ["Organiser","ಕುರ್ಚಿಗಳನ್ನು ಇಲ್ಲಿ ಇಡಿ.","Kurchigalannu illi idi.","Put the chairs here.","நாற்காலிகளை இங்கே வையுங்கள்."],
        ],
        entries: [
          ["ಸ್ವಯಂಸೇವಕ","Svayamsevaka","Volunteer","தன்னார்வலர்","ಅವರು ಸ್ವಯಂಸೇವಕ.","Avaru svayamsevaka.","He is a volunteer.","Which noun names someone who helps without being hired for the job?"],
          ["ಸಹಾಯ ಮಾಡುತ್ತೇನೆ","Sahaaya maaduttene","I will help","நான் உதவுவேன்","ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.","Naanu sahaaya maaduttene.","I will help.","Which phrase is your offer to help, with you as the person doing it?"],
          ["ಇಲ್ಲಿ ಇಡಿ","Illi idi","Please put it here","இங்கே வையுங்கள்","ಕುರ್ಚಿಯನ್ನು ಇಲ್ಲಿ ಇಡಿ.","Kurchiyannu illi idi.","Please put the chair here.","Which instruction asks someone politely to place an item at the spot you are indicating?"],
          ["ಸಿದ್ಧವಾಗಿದೆ","Siddhavaagide","It is ready","தயாராக உள்ளது","ಊಟ ಸಿದ್ಧವಾಗಿದೆ.","Oota siddhavaagide.","The meal is ready.","The preparation is finished and guests can start. Which expression announces readiness?"],
        ],
      },
    ],
  },
  {
    id: "office-of-enquiry", title: "Information and appointments", description: "Find an enquiry counter and handle appointment changes politely.",
    topics: [
      {
        id: "information-desk", title: "Ask at an enquiry counter",
        context: "When facing many counters, look for maahiti kendra. Use krama sankhye for the serial number on a queue slip.",
        dialogue: [
          ["Visitor","ಮಾಹಿತಿ ಕೇಂದ್ರ ಎಲ್ಲಿದೆ?","Maahiti kendra ellide?","Where is the information desk?","தகவல் மையம் எங்கே இருக்கிறது?"],
          ["Staff","ಮೊದಲ ಮಹಡಿಯಲ್ಲಿ ಇದೆ.","Modala mahadiyalli ide.","It is on the first floor.","அது முதல் மாடியில் உள்ளது."],
        ],
        entries: [
          ["ಮಾಹಿತಿ ಕೇಂದ್ರ","Maahiti kendra","Information desk","தகவல் மையம்","ಮಾಹಿತಿ ಕೇಂದ್ರದಲ್ಲಿ ಕೇಳಿ.","Maahiti kendradalli keli.","Ask at the information desk.","What do you look for if you need help finding the right counter?"],
          ["ಮಹಡಿ","Mahadi","Floor or storey","மாடி","ಇದು ಎರಡನೇ ಮಹಡಿ.","Idu eradane mahadi.","This is the second floor.","Which noun identifies a level of a building?"],
          ["ಕ್ರಮ ಸಂಖ್ಯೆ","Krama sankhye","Serial or queue number","வரிசை எண்","ನಿಮ್ಮ ಕ್ರಮ ಸಂಖ್ಯೆ ಎಷ್ಟು?","Nimma krama sankhye eshtu?","What is your queue number?","Which phrase names the number that marks your place in the queue?"],
          ["ಸರದಿ","Saradi","Turn in a queue","முறை","ಮುಂದಿನ ಸರದಿ ಯಾರದು?","Mundina saradi yaaradu?","Whose turn is next?","You want to ask who is next to be served. Which noun identifies their turn?"],
        ],
      },
      {
        id: "changing-an-appointment", title: "Postpone or cancel an appointment",
        context: "Mundoodona suggests moving an event to a later time. Raddu maadi means the event should be cancelled rather than moved.",
        dialogue: [
          ["Caller","ಸಭೆಯನ್ನು ಮುಂದೂಡೋಣವೇ?","Sabheyannu mundoodonave?","Shall we postpone the meeting?","கூட்டத்தை ஒத்திவைக்கலாமா?"],
          ["Colleague","ಸರಿ. ಹೊಸ ಸಮಯ ತಿಳಿಸಿ.","Sari. Hosa samaya tilisi.","Okay. Let me know the new time.","சரி. புதிய நேரத்தைத் தெரிவியுங்கள்."],
        ],
        entries: [
          ["ಮುಂದೂಡೋಣ","Mundoodona","Let us postpone it","ஒத்திவைப்போம்","ಸಭೆಯನ್ನು ಶುಕ್ರವಾರಕ್ಕೆ ಮುಂದೂಡೋಣ.","Sabheyannu shukravaarakke mundoodona.","Let us put the meeting off until Friday.","Which phrase proposes keeping the meeting but holding it later?"],
          ["ರದ್ದು ಮಾಡಿ","Raddu maadi","Please cancel it","ரத்து செய்யுங்கள்","ದಯವಿಟ್ಟು ನನ್ನ ಕಾಯ್ದಿರಿಸುವಿಕೆಯನ್ನು ರದ್ದು ಮಾಡಿ.","Dayavittu nanna kaaydirisuvikeyannu raddu maadi.","Please cancel my reservation.","You can no longer attend at all. Which instruction asks the office to remove your booking?"],
          ["ಹೊಸ ಸಮಯ","Hosa samaya","New time","புதிய நேரம்","ಹೊಸ ಸಮಯ ಯಾವುದು?","Hosa samaya yaavudu?","What is the new time?","Which phrase identifies the time replacing the old slot?"],
          ["ತಿಳಿಸಿ","Tilisi","Please let me know","தெரிவியுங்கள்","ದಯವಿಟ್ಟು ಹೊಸ ದಿನಾಂಕ ತಿಳಿಸಿ.","Dayavittu hosa dinaanka tilisi.","Please let me know the new date.","Which polite verb asks the other person to inform you of a change?"],
        ],
      },
    ],
  },
  {
    id: "bank-counter", title: "At the bank", description: "Handle withdrawals, deposits, and basic account enquiries.",
    topics: [
      {
        id: "cash-withdrawal", title: "Request a cash withdrawal",
        context: "Use tegayabeku when asking to take money out. At the counter, nagadu is cash and motta is the amount.",
        dialogue: [
          ["Customer", "ನನಗೆ ಹಣ ತೆಗೆಯಬೇಕು.", "Nanage hana tegeyabeku.", "I need to withdraw money.", "நான் பணம் எடுக்க வேண்டும்."],
          ["Clerk", "ಎಷ್ಟು ಮೊತ್ತ ಬೇಕು?", "Eshtu motta beku?", "What amount do you need?", "எவ்வளவு தொகை வேண்டும்?"],
        ],
        entries: [
          ["ನಗದು", "Nagadu", "Cash", "ரொக்கம்", "ನಗದು ಬೇಕು.", "Nagadu beku.", "I need cash.", "Which word asks for physical notes rather than a bank transfer?"],
          ["ಮೊತ್ತ", "Motta", "Amount", "தொகை", "ಮೊತ್ತವನ್ನು ಬರೆಯಿರಿ.", "Mottavannu bareyiri.", "Write down the amount.", "Which noun is the total you must enter on a withdrawal form?"],
          ["ಹಣ ತೆಗೆಯಬೇಕು", "Hana tegeyabeku", "Need to withdraw money", "பணம் எடுக்க வேண்டும்", "ಇಂದು ಹಣ ತೆಗೆಯಬೇಕು.", "Indu hana tegeyabeku.", "I need to withdraw money today.", "Which phrase states that you need to take money out of your account?"],
          ["ಗುರುತಿನ ಚೀಟಿ", "Gurutina cheeti", "Identity card", "அடையாள அட்டை", "ಗುರುತಿನ ಚೀಟಿಯನ್ನು ತೋರಿಸಿ.", "Gurutina cheetiyannu torisi.", "Show your identity card.", "The clerk asks for a card proving who you are. Which phrase names it?"],
        ],
      },
      {
        id: "account-balance", title: "Check an account balance",
        context: "The cash in your wallet is separate from the balance in your account. Use ulida hana when asking what money remains.",
        dialogue: [
          ["Customer", "ನನ್ನ ಖಾತೆಯಲ್ಲಿ ಎಷ್ಟು ಹಣ ಉಳಿದಿದೆ?", "Nanna khaateyalli eshtu hana ulidide?", "How much money is left in my account?", "எனது கணக்கில் எவ்வளவு பணம் மீதமுள்ளது?"],
          ["Clerk", "ಇಲ್ಲಿ ಖಾತೆ ಸಂಖ್ಯೆಯನ್ನು ಬರೆಯಿರಿ.", "Illi khaate sankhyeyannu bareyiri.", "Write the account number here.", "கணக்கு எண்ணை இங்கே எழுதுங்கள்."],
        ],
        entries: [
          ["ಖಾತೆ ಸಂಖ್ಯೆ", "Khaate sankhye", "Account number", "கணக்கு எண்", "ಖಾತೆ ಸಂಖ್ಯೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.", "Khaate sankhyeyannu parisheelisi.", "Check the account number.", "Which identifier selects your bank account rather than your phone or application?"],
          ["ಉಳಿದ ಹಣ", "Ulida hana", "Remaining money", "மீதமுள்ள பணம்", "ಉಳಿದ ಹಣ ಎಷ್ಟು?", "Ulida hana eshtu?", "How much money remains?", "Which expression refers to the money still available after spending?"],
          ["ಹಣ ಜಮಾ ಮಾಡಿ", "Hana jamaa maadi", "Please deposit the money", "பணத்தைச் செலுத்துங்கள்", "ಖಾತೆಗೆ ಹಣ ಜಮಾ ಮಾಡಿ.", "Khaatege hana jamaa maadi.", "Deposit the money into the account.", "Which request asks the clerk to put cash into an account?"],
          ["ಬ್ಯಾಂಕ್ ಶಾಖೆ", "Byaank shaakhe", "Bank branch", "வங்கிக் கிளை", "ಬ್ಯಾಂಕ್ ಶಾಖೆ ಎಲ್ಲಿದೆ?", "Byaank shaakhe ellide?", "Where is the bank branch?", "Which phrase names the local office you can visit in person?"],
        ],
      },
    ],
  },
  {
    id: "mobile-service", title: "Mobile phone service", description: "Buy a plan and explain why a connection is not working.",
    topics: [
      {
        id: "choosing-mobile-plan", title: "Choose a mobile plan",
        context: "Kare means a phone call in this context. Ask how long a plan works and what it includes before you top up.",
        dialogue: [
          ["Customer", "ಈ ಯೋಜನೆ ಎಷ್ಟು ದಿನ ಇರುತ್ತದೆ?", "Ee yojane eshtu dina iruttade?", "How many days does this plan last?", "இந்தத் திட்டம் எத்தனை நாட்கள் நீடிக்கும்?"],
          ["Seller", "ಮೂವತ್ತು ದಿನ ಇರುತ್ತದೆ.", "Moovattu dina iruttade.", "It lasts thirty days.", "அது முப்பது நாட்கள் நீடிக்கும்."],
        ],
        entries: [
          ["ಯೋಜನೆ", "Yojane", "Plan or package", "திட்டம்", "ಈ ಯೋಜನೆ ಚೆನ್ನಾಗಿದೆ.", "Ee yojane chennaagide.", "This plan is good.", "Which noun names the service package rather than the physical device?"],
          ["ಮೂವತ್ತು ದಿನ", "Moovattu dina", "Thirty days", "முப்பது நாட்கள்", "ಇದು ಮೂವತ್ತು ದಿನ ಇರುತ್ತದೆ.", "Idu moovattu dina iruttade.", "It lasts for thirty days.", "Which duration should you recognise if the clerk means roughly one month?"],
          ["ಕರೆ", "Kare", "Call", "அழைப்பு", "ಈ ಕರೆ ಉಚಿತವೇ?", "Ee kare uchitave?", "Is this call free?", "Which noun names a telephone conversation started by dialling?"],
          ["ಮರುಪೂರಣ", "Marupoorana", "Recharge or refill", "மீள் நிரப்பு", "ಫೋನಿಗೆ ಮರುಪೂರಣ ಬೇಕು.", "Phonige marupoorana beku.", "The phone needs a recharge.", "What term refers to adding credit again to a prepaid service?"],
        ],
      },
      {
        id: "bad-mobile-signal", title: "Report a bad mobile signal",
        context: "Say samparka kaditaguttide when calls keep dropping. If the problem affects data, mention the internet connection explicitly.",
        dialogue: [
          ["Customer", "ಕರೆ ಮಧ್ಯದಲ್ಲಿ ಸಂಪರ್ಕ ಕಡಿತವಾಗುತ್ತಿದೆ.", "Kare madhyadalli samparka kaditavaaguttide.", "The connection cuts out in the middle of the call.", "அழைப்பின் நடுவில் இணைப்பு துண்டிக்கப்படுகிறது."],
          ["Support", "ಈ ಸಮಸ್ಯೆ ಎಲ್ಲೆಡೆ ಇದೆಯಾ?", "Ee samasye ellede ideyaa?", "Does this problem happen everywhere?", "இந்தப் பிரச்சினை எல்லா இடங்களிலும் உள்ளதா?"],
        ],
        entries: [
          ["ಸಂಪರ್ಕ ಕಡಿತ", "Samparka kadita", "Connection interruption", "இணைப்புத் துண்டிப்பு", "ಪದೇ ಪದೇ ಸಂಪರ್ಕ ಕಡಿತವಾಗುತ್ತಿದೆ.", "Pade pade samparka kaditavaaguttide.", "The connection keeps getting cut off.", "Which phrase describes an interruption that breaks off your call?"],
          ["ಸಂಕೇತ ದುರ್ಬಲವಾಗಿದೆ", "Sanketa durbalavaagide", "The signal is weak", "சிக்னல் பலவீனமாக உள்ளது", "ಇಲ್ಲಿ ಸಂಕೇತ ದುರ್ಬಲವಾಗಿದೆ.", "Illi sanketa durbalavaagide.", "The signal is weak here.", "Which statement describes poor reception in this location?"],
          ["ಅಂತರ್ಜಾಲ ಸಂಪರ್ಕ", "Antarjaala samparka", "Internet connection", "இணைய இணைப்பு", "ಅಂತರ್ಜಾಲ ಸಂಪರ್ಕ ಇದೆಯಾ?", "Antarjaala samparka ideyaa?", "Is there an internet connection?", "Which expression identifies data access, distinct from an ordinary phone call?"],
          ["ಎಲ್ಲೆಡೆ", "Ellede", "Everywhere", "எல்லா இடங்களிலும்", "ಎಲ್ಲೆಡೆ ಅದೇ ತೊಂದರೆ ಇದೆ.", "Ellede ade tondare ide.", "There is the same trouble everywhere.", "Which word says the problem occurs in all places instead of only at home?"],
        ],
      },
    ],
  },
  {
    id: "school-events", title: "School events and activities", description: "Understand notices about school events and practice sessions.",
    topics: [
      {
        id: "school-notice", title: "Read a school event notice",
        context: "School notices often distinguish dinaanka, the date, from samaya, the time. Look for the venue separately so you know where to go.",
        dialogue: [
          ["Parent", "ಕಾರ್ಯಕ್ರಮ ಎಲ್ಲಿ ನಡೆಯುತ್ತದೆ?", "Kaaryakrama elli nadeyuttade?", "Where will the event take place?", "நிகழ்ச்சி எங்கே நடைபெறும்?"],
          ["Teacher", "ಇದು ಶಾಲೆಯ ಮೈದಾನದಲ್ಲಿ ನಡೆಯುತ್ತದೆ.", "Idu shaaleya maidaanadalli nadeyuttade.", "It will take place on the school grounds.", "அது பள்ளி மைதானத்தில் நடைபெறும்."],
        ],
        entries: [
          ["ಶಾಲೆಯ ಮೈದಾನ", "Shaaleya maidaana", "School grounds", "பள்ளி மைதானம்", "ನಾವು ಶಾಲೆಯ ಮೈದಾನದಲ್ಲಿ ಸೇರುತ್ತೇವೆ.", "Naavu shaaleya maidaanadalli serutteve.", "We will assemble on the school grounds.", "Which phrase refers to the school's open ground rather than a classroom?"],
          ["ಪೋಷಕರ ಸಭೆ", "Poshakara sabhe", "Parents' meeting", "பெற்றோர் கூட்டம்", "ನಾಳೆ ಪೋಷಕರ ಸಭೆ ಇದೆ.", "Naale poshakara sabhe ide.", "There is a parents' meeting tomorrow.", "Which event is for parents to meet school staff?"],
          ["ನೋಟಿಸ್ ಫಲಕ", "Notis phalaka", "Noticeboard", "அறிவிப்புப் பலகை", "ನೋಟಿಸ್ ಫಲಕವನ್ನು ನೋಡಿ.", "Notis phalakavannu nodi.", "Look at the noticeboard.", "Where would you look for posted announcements at school?"],
          ["ನಡೆಯುತ್ತದೆ", "Nadeyuttade", "Takes place", "நடைபெறும்", "ಸಮಾರಂಭ ಸೋಮವಾರ ನಡೆಯುತ್ತದೆ.", "Samaarambha somavaara nadeyuttade.", "The ceremony takes place on Monday.", "Which verb indicates that an event happens as scheduled?"],
        ],
      },
      {
        id: "sports-practice", title: "Ask about sports practice",
        context: "Use abhyaasa for practice and tandakke for to the team. Check whether equipment is provided or you need to bring your own.",
        dialogue: [
          ["Student", "ಅಭ್ಯಾಸ ಯಾವಾಗ ಶುರುವಾಗುತ್ತದೆ?", "Abhyaasa yaavaaga shuruvaaguttade?", "When does practice begin?", "பயிற்சி எப்போது தொடங்கும்?"],
          ["Coach", "ನಿಮ್ಮ ಬೂಟುಗಳನ್ನು ತನ್ನಿ.", "Nimma bootugalannu tanni.", "Bring your shoes.", "உங்கள் காலணிகளைக் கொண்டு வாருங்கள்."],
        ],
        entries: [
          ["ಅಭ್ಯಾಸ", "Abhyaasa", "Practice or rehearsal", "பயிற்சி", "ಇಂದು ಆಟದ ಅಭ್ಯಾಸ ಇದೆ.", "Indu aatada abhyaasa ide.", "There is sports practice today.", "Which noun names the regular session in which players train?"],
          ["ತಂಡ", "Tanda", "Team", "அணி", "ನಮ್ಮ ತಂಡ ಸಿದ್ಧವಾಗಿದೆ.", "Namma tanda siddhavaagide.", "Our team is ready.", "Which word names the group of players competing together?"],
          ["ಬೂಟುಗಳು", "Bootugalu", "Shoes", "காலணிகள்", "ಈ ಬೂಟುಗಳು ಆರಾಮವಾಗಿವೆ.", "Ee bootugalu aaraamavaagive.", "These shoes are comfortable.", "Which plural noun names the footwear you should bring?"],
          ["ತನ್ನಿ", "Tanni", "Please bring", "கொண்டு வாருங்கள்", "ನೀರಿನ ಬಾಟಲಿ ತನ್ನಿ.", "Neerina baatali tanni.", "Please bring a water bottle.", "Which command asks someone to come with a particular item?"],
        ],
      },
    ],
  },
  {
    id: "travel-disruptions", title: "Travel disruptions", description: "Check whether transport has been cancelled and find an alternative.",
    topics: [
      {
        id: "cancelled-service", title: "Understand a cancellation",
        context: "Raddu has to do with cancellation. Parse badali as an alternative to the service that is no longer running.",
        dialogue: [
          ["Passenger", "ಇವತ್ತಿನ ಬಸ್ ರದ್ದಾಗಿದೆಯಾ?", "Ivattina bas raddaagideyaa?", "Has today's bus been cancelled?", "இன்றைய பேருந்து ரத்து செய்யப்பட்டதா?"],
          ["Staff", "ಹೌದು, ಬದಲಿ ಬಸ್ ಬರುತ್ತದೆ.", "Haudu, badali bas baruttade.", "Yes, a replacement bus will come.", "ஆம், மாற்றுப் பேருந்து வரும்."],
        ],
        entries: [
          ["ರದ್ದಾಗಿದೆ", "Raddaagide", "Has been cancelled", "ரத்து செய்யப்பட்டுள்ளது", "ಈ ರೈಲು ರದ್ದಾಗಿದೆ.", "Ee railu raddaagide.", "This train has been cancelled.", "Which expression confirms this particular scheduled service will not operate?"],
          ["ಬದಲಿ ಬಸ್", "Badali bas", "Replacement bus", "மாற்றுப் பேருந்து", "ಬದಲಿ ಬಸ್ ಎಲ್ಲಿಂದ ಹೊರಡುತ್ತದೆ?", "Badali bas ellinda horaduttade?", "Where does the replacement bus leave from?", "Which phrase names the replacement vehicle provided by the operator?"],
          ["ವೇಳಾಪಟ್ಟಿ", "Velaapatti", "Timetable", "நேர அட்டவணை", "ಹೊಸ ವೇಳಾಪಟ್ಟಿ ನೋಡಿ.", "Hosa velaapatti nodi.", "Check the new timetable.", "What do you consult for the revised list of departures?"],
          ["ಮುಂದಿನ ಸೇವೆ", "Mundina seve", "Next service", "அடுத்த சேவை", "ಮುಂದಿನ ಸೇವೆ ಯಾವಾಗ?", "Mundina seve yaavaaga?", "When is the next service?", "Which phrase asks about the service after the one you missed?"],
        ],
      },
      {
        id: "road-detour", title: "Follow a road detour",
        context: "If maraamattu is under way, the driver may have to take a bere daari. Check whether the road is closed to everyone or just to vehicles.",
        dialogue: [
          ["Driver", "ಈ ರಸ್ತೆ ಏಕೆ ಮುಚ್ಚಿದೆ?", "Ee raste eke muchchide?", "Why is this road closed?", "இந்தச் சாலை ஏன் மூடப்பட்டுள்ளது?"],
          ["Worker", "ಮರಾಮತ್ತು ನಡೆಯುತ್ತಿದೆ, ಬೇರೆ ದಾರಿ ಹಿಡಿಯಿರಿ.", "Maraamattu nadeyuttide, bere daari hidiyiri.", "Repairs are in progress. Take another route.", "பழுதுபார்ப்பு நடைபெறுகிறது. வேறு வழியில் செல்லுங்கள்."],
        ],
        entries: [
          ["ರಸ್ತೆ ಮುಚ್ಚಿದೆ", "Raste muchchide", "The road is closed", "சாலை மூடப்பட்டுள்ளது", "ಮುಂದೆ ರಸ್ತೆ ಮುಚ್ಚಿದೆ.", "Munde raste muchchide.", "The road is closed ahead.", "Which statement tells you that you cannot continue on the current road?"],
          ["ಮರಾಮತ್ತು", "Maraamattu", "Repair work", "பழுதுபார்ப்பு வேலை", "ಸೇತುವೆಯ ಮರಾಮತ್ತು ನಡೆಯುತ್ತಿದೆ.", "Setuveya maraamattu nadeyuttide.", "Bridge repair is under way.", "Which noun could explain the closure when crews are fixing the road?"],
          ["ಬೇರೆ ದಾರಿ", "Bere daari", "Another route", "வேறு வழி", "ಬೇರೆ ದಾರಿ ಇದೆಯಾ?", "Bere daari ideyaa?", "Is there another route?", "What phrase do you use when asking for a different path to the same destination?"],
          ["ದಾರಿ ಹಿಡಿಯಿರಿ", "Daari hidiyiri", "Please take the route", "வழியில் செல்லுங்கள்", "ಎಡದ ದಾರಿ ಹಿಡಿಯಿರಿ.", "Edada daari hidiyiri.", "Take the route on the left.", "Which polite command directs someone to follow a route?"],
        ],
      },
    ],
  },
  {
    id: "household-care", title: "Taking care of the home", description: "Sort laundry and plan housecleaning.",
    topics: [
      {
        id: "washing-machine", title: "Wash a load of clothes",
        context: "Batte ogeyuvudu means washing clothes. Before starting the machine, sort by colour and check if the fabric needs cold water.",
        dialogue: [
          ["Roommate", "ಬಿಳಿ ಬಟ್ಟೆಗಳನ್ನು ಬೇರೆ ಇಡೋಣವೇ?", "Bili battegalannu bere idonave?", "Shall we set the white clothes apart?", "வெள்ளைத் துணிகளைத் தனியாக வைக்கலாமா?"],
          ["Housemate", "ಹೌದು. ತಣ್ಣೀರಿನಲ್ಲಿ ಒಗೆಯೋಣ.", "Haudu. Tanneerinalli ogeyona.", "Yes. Let's wash them in cold water.", "ஆம். குளிர்ந்த நீரில் துவைப்போம்."],
        ],
        entries: [
          ["ಒಗೆಯುವ ಯಂತ್ರ", "Ogeyuva yantra", "Washing machine", "சலவை இயந்திரம்", "ಒಗೆಯುವ ಯಂತ್ರ ಖಾಲಿಯಾಗಿದೆ.", "Ogeyuva yantra khaaliyaagide.", "The washing machine is empty.", "Which appliance washes a load of clothes automatically?"],
          ["ಬಿಳಿ ಬಟ್ಟೆಗಳು", "Bili battegalu", "White clothes", "வெள்ளைத் துணிகள்", "ಬಿಳಿ ಬಟ್ಟೆಗಳನ್ನು ಬೇರೆ ಇಡಿ.", "Bili battegalannu bere idi.", "Keep white clothes separate.", "Which expression identifies the laundry you separate from bright colours?"],
          ["ತಣ್ಣೀರಿನಲ್ಲಿ", "Tanneerinalli", "In cold water", "குளிர்ந்த நீரில்", "ಇದನ್ನು ತಣ್ಣೀರಿನಲ್ಲಿ ಒಗೆಯಿರಿ.", "Idannu tanneerinalli ogeyiri.", "Wash this in cold water.", "Which word tells you to use water that has not been heated?"],
          ["ಒಣಗಿಸಿ", "Onagisi", "Please dry it", "உலர்த்துங்கள்", "ಬಟ್ಟೆಗಳನ್ನು ನೆರಳಿನಲ್ಲಿ ಒಣಗಿಸಿ.", "Battegalannu neralinalli onagisi.", "Dry the clothes in the shade.", "Which command describes what to do to remove moisture after washing?"],
        ],
      },
      {
        id: "cleaning-the-floor", title: "Clean the floor",
        context: "When sharing a cleaning task, distinguish dry dust from a wet floor. Use gudisi for sweeping, and oresiri for wiping.",
        dialogue: [
          ["Resident", "ಮೊದಲು ನೆಲ ಗುಡಿಸಿ.", "Modalu nela gudisi.", "Sweep the floor first.", "முதலில் தரையைப் பெருக்குங்கள்."],
          ["Helper", "ನಂತರ ನೆಲ ಒರೆಸುತ್ತೇನೆ.", "Nantara nela oresuttene.", "Then I will mop the floor.", "பிறகு தரையைத் துடைப்பேன்."],
        ],
        entries: [
          ["ನೆಲ", "Nela", "Floor or ground", "தரை", "ನೆಲ ಒದ್ದೆಯಾಗಿದೆ.", "Nela oddeyaagide.", "The floor is wet.", "Which word names the surface on which you are standing?"],
          ["ಧೂಳು", "Dhoolu", "Dust", "தூசி", "ಮೇಜಿನ ಮೇಲೆ ಧೂಳು ಇದೆ.", "Mejina mele dhoolu ide.", "There is dust on the table.", "Which noun names the thin layer of particles that settles on furniture?"],
          ["ಗುಡಿಸಿ", "Gudisi", "Please sweep", "பெருக்குங்கள்", "ಅಡುಗೆಮನೆಯ ನೆಲ ಗುಡಿಸಿ.", "Adugemaneya nela gudisi.", "Sweep the kitchen floor.", "Which instruction is appropriate when dry crumbs need a broom?"],
          ["ಒರೆಸಿ", "Oresi", "Please wipe or mop", "துடையுங்கள்", "ಈ ಜಾಗವನ್ನು ಒರೆಸಿ.", "Ee jaagavannu oresi.", "Wipe this spot.", "Which command asks someone to clean a spot using a cloth or mop?"],
        ],
      },
    ],
  },
  {
    id: "choosing-shops", title: "Making shopping choices", description: "Compare products and ask for details before deciding.",
    topics: [
      {
        id: "compare-product-material", title: "Check the material",
        context: "A description on a tag can name the fabric without explaining how it feels. You can ask whether it is cotton and whether it is light enough.",
        dialogue: [
          ["Customer", "ಇದು ಹತ್ತಿ ಬಟ್ಟೆಯಾ?", "Idu hatti batteyaa?", "Is this cotton fabric?", "இது பருத்தித் துணியா?"],
          ["Seller", "ಹೌದು, ಇದು ಹಗುರವಾಗಿದೆ.", "Haudu, idu haguravaagide.", "Yes, it is lightweight.", "ஆம், இது எடை குறைவாக உள்ளது."],
        ],
        entries: [
          ["ಹತ್ತಿ ಬಟ್ಟೆ", "Hatti batte", "Cotton fabric", "பருத்தித் துணி", "ನನಗೆ ಹತ್ತಿ ಬಟ್ಟೆ ಬೇಕು.", "Nanage hatti batte beku.", "I want cotton fabric.", "Which expression asks for fabric made of cotton?"],
          ["ಹಗುರವಾಗಿದೆ", "Haguravaagide", "Is light in weight", "எடை குறைவாக உள்ளது", "ಈ ಚೀಲ ಹಗುರವಾಗಿದೆ.", "Ee cheela haguravaagide.", "This bag is lightweight.", "Which phrase describes an item that is easy to carry because it weighs little?"],
          ["ಭಾರವಾಗಿದೆ", "Bhaaravaagide", "Is heavy", "கனமாக உள்ளது", "ಈ ಪೆಟ್ಟಿಗೆ ಭಾರವಾಗಿದೆ.", "Ee pettige bhaaravaagide.", "This box is heavy.", "Which phrase would you use if the box takes considerable effort to lift?"],
          ["ದಪ್ಪ ಬಟ್ಟೆ", "Dappa batte", "Thick fabric", "தடிமனான துணி", "ಚಳಿಗೆ ದಪ್ಪ ಬಟ್ಟೆ ಬೇಕು.", "Chalige dappa batte beku.", "I need thick clothing for the cold.", "Which phrase describes fabric with a thick layer rather than a thin one?"],
        ],
      },
      {
        id: "product-warranty", title: "Ask about warranty coverage",
        context: "A seller may distinguish a guarantee from service repairs. Ask how long the guarantee lasts before assuming that an issue is covered.",
        dialogue: [
          ["Customer", "ಇದಕ್ಕೆ ಗ್ಯಾರಂಟಿ ಇದೆಯಾ?", "Idakke gyaaranti ideyaa?", "Does this have a guarantee?", "இதற்கு உத்தரவாதம் உள்ளதா?"],
          ["Seller", "ಒಂದು ವರ್ಷದ ಗ್ಯಾರಂಟಿ ಇದೆ.", "Ondu varshada gyaaranti ide.", "There is a one-year guarantee.", "ஒரு வருட உத்தரவாதம் உள்ளது."],
        ],
        entries: [
          ["ಗ್ಯಾರಂಟಿ", "Gyaaranti", "Guarantee", "உத்தரவாதம்", "ಗ್ಯಾರಂಟಿ ಎಷ್ಟು ಕಾಲ ಇರುತ್ತದೆ?", "Gyaaranti eshtu kaala iruttade?", "How long does the guarantee last?", "Which word describes the seller's promise about a product beyond the day of sale?"],
          ["ಒಂದು ವರ್ಷ", "Ondu varsha", "One year", "ஒரு வருடம்", "ಈ ಅವಧಿ ಒಂದು ವರ್ಷ.", "Ee avadhi ondu varsha.", "This period is one year.", "Which expression identifies a twelve-month period?"],
          ["ಸೇವಾ ಕೇಂದ್ರ", "Sevaa kendra", "Service centre", "சேவை மையம்", "ಸೇವಾ ಕೇಂದ್ರಕ್ಕೆ ಹೋಗಿ.", "Sevaa kendrakke hogi.", "Go to the service centre.", "Which location deals with a product that needs technical service?"],
          ["ನಿಯಮಗಳು", "Niyamagalu", "Terms or rules", "விதிமுறைகள்", "ಮೊದಲು ನಿಯಮಗಳನ್ನು ಓದಿ.", "Modalu niyamagalannu odi.", "Read the terms first.", "What do you read to learn the conditions attached to the guarantee?"],
        ],
      },
    ],
  },
  {
    id: "local-recreation", title: "Local recreation", description: "Join a sports session and plan a cinema visit.",
    topics: [
      {
        id: "joining-badminton", title: "Join a badminton session",
        context: "Say serabahudaa to ask whether you may join. If a group is already playing, ask about the next round rather than interrupting.",
        dialogue: [
          ["Visitor", "ನಾನೂ ಆಟಕ್ಕೆ ಸೇರಬಹುದಾ?", "Naanoo aatakke serabahudaa?", "Can I join the game too?", "நானும் விளையாட்டில் சேரலாமா?"],
          ["Player", "ಮುಂದಿನ ಸುತ್ತಿನಲ್ಲಿ ಸೇರಿ.", "Mundina suttinalli seri.", "Join in the next round.", "அடுத்த சுற்றில் சேருங்கள்."],
        ],
        entries: [
          ["ಸೇರಬಹುದಾ", "Serabahudaa", "May I join?", "சேரலாமா?", "ನಾನು ಈ ಗುಂಪಿಗೆ ಸೇರಬಹುದಾ?", "Naanu ee gumpige serabahudaa?", "May I join this group?", "Which question asks permission to take part in the group?"],
          ["ಮುಂದಿನ ಸುತ್ತು", "Mundina suttu", "Next round", "அடுத்த சுற்று", "ಮುಂದಿನ ಸುತ್ತು ಬೇಗ ಶುರುವಾಗುತ್ತದೆ.", "Mundina suttu bega shuruvaaguttade.", "The next round starts soon.", "The current round is full. Which expression points to the one after it?"],
          ["ರಾಕೆಟ್", "Raaket", "Racket", "விளையாட்டு மட்டை", "ರಾಕೆಟ್ ನನ್ನ ಬಳಿ ಇದೆ.", "Raaket nanna bali ide.", "I have a racket with me.", "Which item is held in one hand to strike the shuttlecock?"],
          ["ಆಟದ ನಿಯಮ", "Aatada niyama", "Rule of the game", "விளையாட்டு விதி", "ಈ ಆಟದ ನಿಯಮ ಏನು?", "Ee aatada niyama enu?", "What is this game's rule?", "Which phrase asks about the rule governing play rather than the equipment?"],
        ],
      },
      {
        id: "going-to-the-cinema", title: "Arrange a cinema visit",
        context: "Chitra is a film in this setting. Ask the language and screening time separately, then decide whether you need to book in advance.",
        dialogue: [
          ["Friend", "ಈ ಚಿತ್ರ ಯಾವ ಭಾಷೆಯದು?", "Ee chitra yaava bhaasheyadu?", "What language is this film in?", "இந்தப் படம் எந்த மொழியில் உள்ளது?"],
          ["Companion", "ಕನ್ನಡ ಚಿತ್ರ. ಸಂಜೆ ಪ್ರದರ್ಶನ ಇದೆ.", "Kannada chitra. Sanje pradarshana ide.", "A Kannada film. There is an evening screening.", "கன்னடப் படம். மாலையில் காட்சி இருக்கிறது."],
        ],
        entries: [
          ["ಚಲನಚಿತ್ರ", "Chalanachitra", "Motion picture or film", "திரைப்படம்", "ನಾವು ಚಲನಚಿತ್ರ ನೋಡೋಣ.", "Naavu chalanachitra nodona.", "Let us watch a film.", "Which noun names the movie itself?"],
          ["ಯಾವ ಭಾಷೆಯದು", "Yaava bhaasheyadu", "What language is it in?", "எந்த மொழியில் உள்ளது?", "ಈ ಹಾಡು ಯಾವ ಭಾಷೆಯದು?", "Ee haadu yaava bhaasheyadu?", "What language is this song in?", "Which question identifies the language used rather than the showtime?"],
          ["ಸಂಜೆ ಪ್ರದರ್ಶನ", "Sanje pradarshana", "Evening screening", "மாலைக் காட்சி", "ಸಂಜೆ ಪ್ರದರ್ಶನಕ್ಕೆ ಹೋಗೋಣ.", "Sanje pradarshanakke hogona.", "Let's go to the evening screening.", "Which expression identifies the showing later in the day?"],
          ["ಮುಂಗಡ ಕಾಯ್ದಿರಿಸಿ", "Mungada kaaydirisi", "Please book in advance", "முன்கூட்டியே முன்பதிவு செய்யுங்கள்", "ಎರಡು ಟಿಕೆಟ್ ಮುಂಗಡ ಕಾಯ್ದಿರಿಸಿ.", "Eradu tiket mungada kaaydirisi.", "Book two tickets in advance.", "Which polite instruction asks you to reserve before you arrive?"],
        ],
      },
    ],
  },
  {
    id: "social-celebrations", title: "Social celebrations", description: "Bring a gift and express good wishes at an event.",
    topics: [
      {
        id: "birthday-gift", title: "Give a birthday gift",
        context: "Huttuhabbada shubhaashayagalu is a birthday wish. When handing over a gift, idu nimage makes clear that it is for the person in front of you.",
        dialogue: [
          ["Guest", "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು. ಇದು ನಿಮಗೆ.", "Huttuhabbada shubhaashayagalu. Idu nimage.", "Happy birthday. This is for you.", "பிறந்தநாள் வாழ்த்துகள். இது உங்களுக்காக."],
          ["Host", "ತುಂಬಾ ಸಂತೋಷವಾಯಿತು.", "Tumba santoshavaayitu.", "I am very happy.", "மிகவும் மகிழ்ச்சி அடைந்தேன்."],
        ],
        entries: [
          ["ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು", "Huttuhabbada shubhaashayagalu", "Happy birthday", "பிறந்தநாள் வாழ்த்துகள்", "ಗೆಳತಿಗೆ ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು ಹೇಳಿದೆ.", "Gelatige huttuhabbada shubhaashayagalu helide.", "I wished my friend a happy birthday.", "Which greeting is appropriate on someone's birthday?"],
          ["ಉಡುಗೊರೆ", "Udugore", "Gift", "பரிசு", "ಈ ಉಡುಗೊರೆ ನಿಮಗೆ.", "Ee udugore nimage.", "This gift is for you.", "Which word names the present you are giving?"],
          ["ಇದು ನಿಮಗೆ", "Idu nimage", "This is for you", "இது உங்களுக்காக", "ಇದು ನಿಮಗೆ, ದಯವಿಟ್ಟು ತೆಗೆದುಕೊಳ್ಳಿ.", "Idu nimage, dayavittu tegedukolli.", "This is for you. Please take it.", "Which sentence points to the object in your hand and tells the recipient it is theirs?"],
          ["ಸಂತೋಷವಾಯಿತು", "Santoshavaayitu", "I was pleased", "மகிழ்ச்சி அடைந்தேன்", "ನಿಮ್ಮನ್ನು ನೋಡಿ ಸಂತೋಷವಾಯಿತು.", "Nimmannu nodi santoshavaayitu.", "I was pleased to see you.", "Which form says that meeting someone made you happy?"],
        ],
      },
      {
        id: "arriving-at-a-wedding", title: "Greet people at a wedding",
        context: "Give your wishes to the pair. Use vadhu for the bride and vara for the groom if you need to ask where they are.",
        dialogue: [
          ["Guest", "ವಧು ಮತ್ತು ವರ ಎಲ್ಲಿದ್ದಾರೆ?", "Vadhu mattu vara elliddaare?", "Where are the bride and groom?", "மணமகளும் மணமகனும் எங்கே உள்ளனர்?"],
          ["Host", "ಅವರು ವೇದಿಕೆಯ ಮೇಲಿದ್ದಾರೆ.", "Avaru vedikeya meliddaare.", "They are on the stage.", "அவர்கள் மேடையின் மேல் உள்ளனர்."],
        ],
        entries: [
          ["ವಧು", "Vadhu", "Bride", "மணமகள்", "ವಧು ವೇದಿಕೆಯ ಬಳಿ ಇದ್ದಾರೆ.", "Vadhu vedikeya bali iddaare.", "The bride is near the stage.", "Which word refers to the woman getting married?"],
          ["ವರ", "Vara", "Groom", "மணமகன்", "ವರ ಈಗ ಬಂದಿದ್ದಾರೆ.", "Vara eega bandiddare.", "The groom has just arrived.", "Which word refers to the man getting married?"],
          ["ವೇದಿಕೆ", "Vedike", "Stage or platform", "மேடை", "ಅವರು ವೇದಿಕೆಗೆ ಹೋದರು.", "Avaru vedikege hodaru.", "They went onto the stage.", "Which noun names the raised area where the couple stands during greetings?"],
          ["ಮದುವೆಯ ಶುಭಾಶಯಗಳು", "Maduveya shubhaashayagalu", "Wedding congratulations", "திருமண வாழ்த்துகள்", "ಮದುಮಕ್ಕಳಿಗೆ ಮದುವೆಯ ಶುಭಾಶಯಗಳು.", "Madumakkalige maduveya shubhaashayagalu.", "Wedding congratulations to the couple.", "Which expression offers good wishes for a wedding?"],
        ],
      },
    ],
  },
  {
    id: "garden-care", title: "Growing plants", description: "Prepare a pot and explain how to care for a plant.",
    topics: [
      {
        id: "planting-seeds", title: "Plant seeds in a pot",
        context: "Beeya is a seed and mannu is soil. Use the verbs in order: prepare the pot, put in soil, sow the seeds, and add water.",
        dialogue: [
          ["Gardener", "ಬೀಜವನ್ನು ಮಣ್ಣಿನಲ್ಲಿ ಬಿತ್ತಿ.", "Beejavannu manninalli bitti.", "Sow the seed in the soil.", "விதையை மண்ணில் விதையுங்கள்."],
          ["Learner", "ಎಷ್ಟು ನೀರು ಹಾಕಲಿ?", "Eshtu neeru haakali?", "How much water shall I add?", "எவ்வளவு தண்ணீர் ஊற்ற வேண்டும்?"],
        ],
        entries: [
          ["ಬೀಜ", "Beeja", "Seed", "விதை", "ಒಂದು ಬೀಜವನ್ನು ಬಿತ್ತಿ.", "Ondu beejavannu bitti.", "Sow one seed.", "Which small thing will you plant in order to grow a new plant?"],
          ["ಮಣ್ಣು", "Mannu", "Soil", "மண்", "ಕುಂಡದಲ್ಲಿ ಮಣ್ಣು ಇದೆ.", "Kundadalli mannu ide.", "There is soil in the pot.", "Which noun names the earth around the plant's roots?"],
          ["ಕುಂಡ", "Kunda", "Plant pot", "செடித் தொட்டி", "ಈ ಗಿಡಕ್ಕೆ ದೊಡ್ಡ ಕುಂಡ ಬೇಕು.", "Ee gidakke dodda kunda beku.", "This plant needs a big pot.", "Which container holds the soil on a balcony?"],
          ["ಬಿತ್ತಿ", "Bitti", "Please sow", "விதையுங்கள்", "ಬೀಜಗಳನ್ನು ಸಾಲಾಗಿ ಬಿತ್ತಿ.", "Beejagalannu saalaagi bitti.", "Sow the seeds in a row.", "Which command asks you to place seeds in the soil to grow?"],
        ],
      },
      {
        id: "balcony-plant-care", title: "Care for balcony plants",
        context: "When talking about placement, beLaku is light and neralu is shade. Explain whether the plant gets enough light at its current spot.",
        dialogue: [
          ["Neighbour", "ಈ ಗಿಡಕ್ಕೆ ಬೆಳಕು ಸಿಗುತ್ತದೆಯಾ?", "Ee gidakke belaku siguttadeyaa?", "Does this plant get light?", "இந்தச் செடிக்கு வெளிச்சம் கிடைக்கிறதா?"],
          ["Gardener", "ಹೌದು, ಬೆಳಿಗ್ಗೆ ಬೆಳಕು ಸಿಗುತ್ತದೆ.", "Haudu, beligge belaku siguttade.", "Yes, it gets light in the morning.", "ஆம், காலையில் வெளிச்சம் கிடைக்கிறது."],
        ],
        entries: [
          ["ಗಿಡ", "Gida", "Plant", "செடி", "ಈ ಗಿಡ ಚೆನ್ನಾಗಿ ಬೆಳೆಯುತ್ತಿದೆ.", "Ee gida chennaagi beleyuttide.", "This plant is growing well.", "Which noun refers to the living thing in the balcony pot?"],
          ["ಬೆಳಕು", "Belaku", "Light", "வெளிச்சம்", "ಇಲ್ಲಿ ಸಾಕಷ್ಟು ಬೆಳಕು ಇದೆ.", "Illi saakashtu belaku ide.", "There is enough light here.", "Which noun describes the illumination a plant receives?"],
          ["ನೆರಳು", "Neralu", "Shade", "நிழல்", "ಗಿಡವನ್ನು ನೆರಳಿನಲ್ಲಿ ಇಡಿ.", "Gidavannu neralinalli idi.", "Keep the plant in the shade.", "Which place has shelter from direct sunlight?"],
          ["ನೀರು ಹಾಕಿ", "Neeru haaki", "Please water it", "தண்ணீர் ஊற்றுங்கள்", "ಗಿಡಕ್ಕೆ ಸ್ವಲ್ಪ ನೀರು ಹಾಕಿ.", "Gidakke svalpa neeru haaki.", "Pour a little water on the plant.", "Which instruction tells you to water the plant?"],
        ],
      },
    ],
  },
  {
    id: "recycling-and-reuse", title: "Waste and reuse", description: "Sort household rubbish and decide what can be used again.",
    topics: [
      {
        id: "sorting-waste", title: "Sort waste into two containers",
        context: "Wet waste can include food scraps, while dry packaging goes in its own container under locally posted rules. Listen for the full phrase that names the waste category.",
        dialogue: [
          ["Neighbour", "ಈ ಸಿಪ್ಪೆ ಯಾವ ಬುಟ್ಟಿಗೆ?", "Ee sippe yaava buttige?", "Which bin is this peel for?", "இந்தத் தோலை எந்தத் தொட்டியில் போட வேண்டும்?"],
          ["Resident", "ಹಸಿ ಕಸದ ಬುಟ್ಟಿಗೆ ಹಾಕಿ.", "Hasi kasada buttige haaki.", "Put it in the wet-waste bin.", "ஈரக் கழிவுத் தொட்டியில் போடுங்கள்."],
        ],
        entries: [
          ["ಹಸಿ ಕಸ", "Hasi kasa", "Wet or organic waste", "ஈரக் கழிவு", "ಹಸಿ ಕಸವನ್ನು ಬೇರೆ ಹಾಕಿ.", "Hasi kasavannu bere haaki.", "Put wet waste separately.", "Which term names the category for a fruit peel in this sorting example?"],
          ["ಒಣ ಕಸ", "Ona kasa", "Dry waste", "உலர் கழிவு", "ಒಣ ಕಸಕ್ಕೆ ಬೇರೆ ಬುಟ್ಟಿ ಇದೆ.", "Ona kasakke bere butti ide.", "There is a separate bin for dry waste.", "Which phrase identifies the dry waste category?"],
          ["ಕಸದ ಬುಟ್ಟಿ", "Kasada butti", "Rubbish bin", "குப்பைத் தொட்டி", "ಕಸದ ಬುಟ್ಟಿ ಬಾಗಿಲಿನ ಬಳಿ ಇದೆ.", "Kasada butti baagilina bali ide.", "The rubbish bin is by the door.", "Which object receives unwanted household items for collection?"],
          ["ಸಿಪ್ಪೆ", "Sippe", "Peel or outer skin", "தோல்", "ಬಾಳೆಹಣ್ಣಿನ ಸಿಪ್ಪೆ ತೆಗೆದುಹಾಕಿ.", "Baalehannina sippe tegeduhaaki.", "Remove the banana peel.", "Which word names the outer covering of the banana you discard?"],
        ],
      },
      {
        id: "reusing-containers", title: "Find an item you can use again",
        context: "Marubalake means reuse or recycling according to context. Say matte balasabahudu to state that something can be used again as it is.",
        dialogue: [
          ["Friend", "ಈ ಡಬ್ಬಿಯನ್ನು ಎಸೆಯೋಣವಾ?", "Ee dabbiyannu eseyonavaa?", "Shall we throw this container away?", "இந்த டப்பாவை எறிந்துவிடலாமா?"],
          ["Resident", "ಬೇಡ, ಇದನ್ನು ಮತ್ತೆ ಬಳಸಬಹುದು.", "Beda, idannu matte balasabahudu.", "No, we can use it again.", "வேண்டாம், இதை மீண்டும் பயன்படுத்தலாம்."],
        ],
        entries: [
          ["ಮರುಬಳಕೆ", "Marubalake", "Reuse or recycling", "மறுபயன்பாடு அல்லது மறுசுழற்சி", "ಮರುಬಳಕೆಗೆ ಇದು ಒಳ್ಳೆಯದು.", "Marubalakege idu olleyadu.", "This is good for reuse.", "Which noun names making further use of a material or item?"],
          ["ಮತ್ತೆ ಬಳಸಬಹುದು", "Matte balasabahudu", "Can be used again", "மீண்டும் பயன்படுத்தலாம்", "ಈ ಚೀಲವನ್ನು ಮತ್ತೆ ಬಳಸಬಹುದು.", "Ee cheelavannu matte balasabahudu.", "This bag can be used again.", "Which expression says the item remains usable for another purpose?"],
          ["ಡಬ್ಬಿ", "Dabbi", "Small box or container", "டப்பா", "ಡಬ್ಬಿಯಲ್ಲಿ ಅಕ್ಕಿ ಇದೆ.", "Dabbiyalli akki ide.", "There is rice in the container.", "Which noun describes a small box used for storage?"],
          ["ಎಸೆಯಬೇಡಿ", "Eseyabedi", "Please do not throw it away", "எறியாதீர்கள்", "ಈ ಡಬ್ಬಿಯನ್ನು ಎಸೆಯಬೇಡಿ.", "Ee dabbiyannu eseyabedi.", "Please do not throw this container away.", "Which polite instruction tells someone to keep the item out of the rubbish?"],
        ],
      },
    ],
  },
  {
    id: "home-utilities", title: "Household utilities", description: "Talk about a power outage and check a utility bill.",
    topics: [
      {
        id: "power-outage", title: "Report a power outage",
        context: "When the lights stop throughout a building, say vidyut illa. Distinguish an outage from a local fault in a single appliance.",
        dialogue: [
          ["Resident", "ನಮ್ಮ ಕಟ್ಟಡದಲ್ಲಿ ವಿದ್ಯುತ್ ಇಲ್ಲ.", "Namma kattadadalli vidyut illa.", "There is no electricity in our building.", "எங்கள் கட்டடத்தில் மின்சாரம் இல்லை."],
          ["Operator", "ವಿದ್ಯುತ್ ಯಾವಾಗ ಹೋಯಿತು?", "Vidyut yaavaaga hoyitu?", "When did the power go out?", "மின்சாரம் எப்போது போனது?"],
        ],
        entries: [
          ["ವಿದ್ಯುತ್ ಇಲ್ಲ", "Vidyut illa", "There is no electricity", "மின்சாரம் இல்லை", "ನಮ್ಮ ಬೀದಿಯಲ್ಲಿ ವಿದ್ಯುತ್ ಇಲ್ಲ.", "Namma beediyalli vidyut illa.", "There is no power on our street.", "Which phrase reports an outage rather than merely a broken lamp?"],
          ["ಕಟ್ಟಡ", "Kattada", "Building", "கட்டடம்", "ಈ ಕಟ್ಟಡದಲ್ಲಿ ಆರು ಮನೆಗಳಿವೆ.", "Ee kattadadalli aaru manegalive.", "There are six homes in this building.", "Which word names the whole structure that contains your flat?"],
          ["ಬೀದಿ", "Beedi", "Street", "தெரு", "ಈ ಬೀದಿಯಲ್ಲಿ ಅಂಗಡಿ ಇದೆ.", "Ee beediyalli angadi ide.", "There is a shop on this street.", "Which noun describes the public way outside the building?"],
          ["ವಿದ್ಯುತ್ ಬಂದಿದೆ", "Vidyut bandide", "The power is back", "மின்சாரம் வந்துவிட்டது", "ಈಗ ವಿದ್ಯುತ್ ಬಂದಿದೆ.", "Eega vidyut bandide.", "The power is back now.", "The outage is over. Which announcement confirms that electricity has returned?"],
        ],
      },
      {
        id: "reading-a-utility-bill", title: "Understand a utility bill",
        context: "Look for the amount and the final payment day. If you think the total has changed, compare it with last month's statement before paying.",
        dialogue: [
          ["Resident", "ಈ ವಿದ್ಯುತ್ ಬಿಲ್ ಕೊನೆಯ ದಿನ ಯಾವುದು?", "Ee vidyut bil koneya dina yaavudu?", "What is the last day to pay this electricity bill?", "இந்த மின் கட்டணத்தைச் செலுத்த கடைசி நாள் எது?"],
          ["Clerk", "ಈ ತಿಂಗಳ ಇಪ್ಪತ್ತನೇ ತಾರೀಕು.", "Ee tingala ippattane taareeku.", "The twentieth of this month.", "இந்த மாதம் இருபதாம் தேதி."],
        ],
        entries: [
          ["ವಿದ್ಯುತ್ ಬಿಲ್", "Vidyut bil", "Electricity bill", "மின் கட்டணச் சீட்டு", "ವಿದ್ಯುತ್ ಬಿಲ್ ಬಂದಿದೆ.", "Vidyut bil bandide.", "The electricity bill has arrived.", "Which document requests payment for the household's power use?"],
          ["ಕೊನೆಯ ದಿನ", "Koneya dina", "Last day", "கடைசி நாள்", "ಪಾವತಿಗೆ ಇಂದು ಕೊನೆಯ ದಿನ.", "Paavatige indu koneya dina.", "Today is the last day to pay.", "Which phrase marks the deadline on a payment notice?"],
          ["ಇಪ್ಪತ್ತನೇ ತಾರೀಕು", "Ippattane taareeku", "Twentieth day of the month", "இருபதாம் தேதி", "ಇಪ್ಪತ್ತನೇ ತಾರೀಕು ಪಾವತಿ ಮಾಡಿ.", "Ippattane taareeku paavati maadi.", "Pay on the twentieth.", "Which date expression should you select if the clerk says day number twenty?"],
          ["ಕಳೆದ ತಿಂಗಳು", "Kaleda tingalu", "Last month", "கடந்த மாதம்", "ಕಳೆದ ತಿಂಗಳು ಕಡಿಮೆ ಖರ್ಚಾಯಿತು.", "Kaleda tingalu kadime kharchaayitu.", "It cost less last month.", "Which time expression points to the month before the current one?"],
        ],
      },
    ],
  },
  {
    id: "learning-together", title: "Learning with others", description: "Plan study with a partner and ask for help when a topic is difficult.",
    topics: [
      {
        id: "study-planning", title: "Plan a study session",
        context: "Ottige is useful when suggesting an activity together. Use paatha for a particular lesson and punaraavartane for revision.",
        dialogue: [
          ["Student", "ಇಂದು ಒಟ್ಟಿಗೆ ಓದೋಣವೇ?", "Indu ottige odonave?", "Shall we study together today?", "இன்று ஒன்றாகப் படிக்கலாமா?"],
          ["Friend", "ಸರಿ, ಮೊದಲು ಈ ಪಾಠ ಓದೋಣ.", "Sari, modalu ee paatha odona.", "Okay, let's study this lesson first.", "சரி, முதலில் இந்தப் பாடத்தைப் படிப்போம்."],
        ],
        entries: [
          ["ಒಟ್ಟಿಗೆ", "Ottige", "Together", "ஒன்றாக", "ನಾವು ಒಟ್ಟಿಗೆ ಓದುತ್ತೇವೆ.", "Naavu ottige odutteve.", "We study together.", "Which adverb says that both learners will study as a group?"],
          ["ಪಾಠ", "Paatha", "Lesson", "பாடம்", "ಈ ಪಾಠ ಸುಲಭವಾಗಿದೆ.", "Ee paatha sulabhavaagide.", "This lesson is easy.", "Which word names the particular lesson you have chosen to work on?"],
          ["ಓದೋಣ", "Odona", "Let us read or study", "படிப்போம்", "ಈ ಪುಟವನ್ನು ಓದೋಣ.", "Ee putavannu odona.", "Let's read this page.", "Which verb invites both learners to study or read now?"],
          ["ಪುನರಾವರ್ತನೆ", "Punaraavartane", "Revision or repetition", "மீள்பார்வை", "ನಾಳೆ ಪುನರಾವರ್ತನೆ ಮಾಡೋಣ.", "Naale punaraavartane maadona.", "Let's revise tomorrow.", "Which noun names going over material you have already learned?"],
        ],
      },
      {
        id: "request-study-help", title: "Ask for a clearer explanation",
        context: "Artha aagalilla is honest and direct. For a specific request, ask for an udaaharane or ask the other person to explain it in a simpler way.",
        dialogue: [
          ["Learner", "ಈ ಭಾಗ ನನಗೆ ಅರ್ಥ ಆಗಲಿಲ್ಲ.", "Ee bhaaga nanage artha aagalilla.", "I did not understand this part.", "இந்தப் பகுதி எனக்குப் புரியவில்லை."],
          ["Tutor", "ಒಂದು ಉದಾಹರಣೆ ಕೊಡುತ್ತೇನೆ.", "Ondu udaaharane koduttene.", "I will give an example.", "நான் ஓர் உதாரணம் தருகிறேன்."],
        ],
        entries: [
          ["ಅರ್ಥ ಆಗಲಿಲ್ಲ", "Artha aagalilla", "Did not understand", "புரியவில்லை", "ಕೊನೆಯ ವಾಕ್ಯ ಅರ್ಥ ಆಗಲಿಲ್ಲ.", "Koneya vaakya artha aagalilla.", "I did not understand the last sentence.", "Which expression reports that a sentence did not make sense to you?"],
          ["ಉದಾಹರಣೆ", "Udaaharane", "Example", "உதாரணம்", "ಇನ್ನೊಂದು ಉದಾಹರಣೆ ಬೇಕು.", "Innondu udaaharane beku.", "I need another example.", "Which noun asks for an instance that illustrates the idea?"],
          ["ಸರಳವಾಗಿ ಹೇಳಿ", "Saralavaagi heli", "Please explain simply", "எளிமையாகச் சொல்லுங்கள்", "ದಯವಿಟ್ಟು ಸರಳವಾಗಿ ಹೇಳಿ.", "Dayavittu saralavaagi heli.", "Please explain it in simple terms.", "Which request asks someone to make an explanation easier to follow?"],
          ["ಭಾಗ", "Bhaaga", "Part or section", "பகுதி", "ಈ ಭಾಗವನ್ನು ಮತ್ತೆ ಓದಿ.", "Ee bhaagavannu matte odi.", "Read this section again.", "Which word refers to just one section rather than the entire lesson?"],
        ],
      },
    ],
  },
];

export type KannadaDialogueLine = {
  speaker: string; native: string; roman: string; meaning: string; tamil: string;
};
type KannadaLesson = Lesson & { dialogue: KannadaDialogueLine[]; reviewStatus: "needs-native-review" };

function makeLesson(topic: Topic): KannadaLesson {
  const id = "kn-course-" + topic.id;
  const vocab = topic.entries.map(([word, roman, meaning, tamil, example, exampleRoman, exampleMeaning], index) => ({
    id: id + "-term-" + (index + 1), word, roman, meaning, tamil, example, exampleRoman, exampleMeaning,
  })) satisfies (Vocab & { exampleRoman: string })[];
  return {
    id: id,
    title: topic.title,
    duration: 6,
    context: topic.context,
    vocab: vocab,
    exercises: topic.entries.map((entry, index) => {
      const item = vocab[index];
      const offset = (index * 2 + 1) % vocab.length;
      const order = [...vocab.slice(offset), ...vocab.slice(0, offset)];
      return {
        id: item.id + "-context",
        prompt: entry[7],
        options: order.map((option) => option.word),
        answer: item.word,
        explanation: item.roman + " means " + item.meaning.toLowerCase() + ". In context: " + item.exampleMeaning,
      };
    }),
    dialogue: topic.dialogue.map(([speaker, native, roman, meaning, tamil]) => ({ speaker, native, roman, meaning, tamil })),
    reviewStatus: "needs-native-review",
  };
}

export const kannadaCourse = sections.map((section, index) => ({
  id: "kn-course-unit-" + section.id,
  number: index + 1,
  title: section.title,
  description: section.description,
  lessons: section.topics.map(makeLesson),
})) satisfies Unit[];

