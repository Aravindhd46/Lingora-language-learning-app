import type { Unit } from "./content";

type Term = [native: string, roman: string, meaning: string, tamil: string, line: string, lineRoman: string, translation: string, exercise: string];
type Scene = {
  id: string;
  title: string;
  context: string;
  terms: [Term, Term, Term];
  dialogue: [speaker: string, native: string, roman: string, english: string][];
};
type Chapter = { id: string; title: string; description: string; scenes: Scene[] };

const chapters: Chapter[] = [
  {
    id: "noticeboards", title: "Read Japanese noticeboards", description: "Find entrances, restrictions, and counter information in real writing.",
    scenes: [
      {
        id: "building-signs", title: "Find your way inside a building",
        context: "In a building, 口 appears in words for openings. The character 入 points to entering, while 出 points to going out. Look for the full sign, because the same characters occur in other words.",
        terms: [
          ["入口", "Iriguchi", "Entrance", "நுழைவாயில்", "入口は左です。", "Iriguchi wa hidari desu.", "The entrance is on the left.", "The arrow shows the door visitors use to come into the building. Read the matching sign."],
          ["非常口", "Hijouguchi", "Emergency exit", "அவசர வெளியேறும் வழி", "非常口はあちらです。", "Hijouguchi wa achira desu.", "The emergency exit is over there.", "Which label identifies the designated exit in an emergency?"],
          ["通用口", "Tsuuyouguchi", "Service entrance", "சேவை நுழைவாயில்", "通用口から入ってください。", "Tsuuyouguchi kara haitte kudasai.", "Please enter through the service entrance.", "A staff member asks you to use the regular staff or service doorway. Which sign do you look for?"],
        ],
        dialogue: [
          ["Visitor", "入口はどこですか。", "Iriguchi wa doko desu ka.", "Where is the entrance?"],
          ["Guide", "入口は左です。", "Iriguchi wa hidari desu.", "The entrance is on the left."],
        ],
      },
      {
        id: "municipal-counter", title: "Read signs around a public counter",
        context: "At many counters you collect a numbered ticket before seeing an employee. Look for 受付 first. A desk label and the instruction on the numbered ticket serve different purposes.",
        terms: [
          ["受付", "Uketsuke", "Reception desk", "வரவேற்பு மேசை", "受付は一階です。", "Uketsuke wa ikkai desu.", "Reception is on the first floor.", "You arrive at a facility and need to check in with an employee. Which label marks the desk?"],
          ["番号札", "Bangoufuda", "Numbered ticket", "எண் சீட்டு", "番号札を取ってください。", "Bangoufuda o totte kudasai.", "Please take a numbered ticket.", "People take tickets and wait for their numbers to be called. Which word names the ticket?"],
          ["窓口", "Madoguchi", "Service counter", "சேவை முகப்பு", "三番の窓口へどうぞ。", "Sanban no madoguchi e douzo.", "Please go to service counter three.", "The staff member directs a visitor to a numbered service window. Which label names the window?"],
        ],
        dialogue: [
          ["Visitor", "受付はこちらですか。", "Uketsuke wa kochira desu ka.", "Is reception here?"],
          ["Clerk", "はい。番号札を取ってください。", "Hai. Bangoufuda o totte kudasai.", "Yes. Please take a numbered ticket."],
        ],
      },
    ],
  },
  {
    id: "messages-and-parcels", title: "Written pickup and delivery notices", description: "Read pickup instructions and distinguish common written deadlines.",
    scenes: [
      {
        id: "collection-notice", title: "Read a parcel collection notice",
        context: "A notice can tell you when a delivery was missed, how to request another delivery, or what to bring to collect it. Separate the event from the action the notice requests.",
        terms: [
          ["不在票", "Fuzaihyou", "Missed-delivery notice", "தவறிய விநியோக அறிவிப்பு", "不在票が入っていました。", "Fuzaihyou ga haitte imashita.", "A missed-delivery notice was left.", "What is the slip in the mailbox that says no one was home when the parcel arrived?"],
          ["再配達", "Saihaitatsu", "Redelivery", "மறு விநியோகம்", "再配達をお願いします。", "Saihaitatsu o onegai shimasu.", "Please redeliver it.", "You need the carrier to deliver the same parcel again. Which printed option requests that?"],
          ["本人確認書類", "Honnin kakunin shorui", "Identity document", "அடையாள ஆவணம்", "本人確認書類をお持ちください。", "Honnin kakunin shorui o omochi kudasai.", "Please bring proof of identity.", "A pickup instruction asks for proof that you are the named recipient. Which expression refers to the document?"],
        ],
        dialogue: [
          ["Recipient", "不在票が入っていました。", "Fuzaihyou ga haitte imashita.", "A missed-delivery notice was left."],
          ["Clerk", "再配達もできます。", "Saihaitatsu mo dekimasu.", "Redelivery is also possible."],
        ],
      },
      {
        id: "due-date-notice", title: "Distinguish dates on a notice",
        context: "期限 is a deadline or limit. Pair it with the preceding noun to identify what needs to happen by that date. A proposed date with 予定 is a plan, and it may change.",
        terms: [
          ["返却期限", "Henkyaku kigen", "Return deadline", "திருப்பித் தர வேண்டிய கடைசி நாள்", "返却期限は来週です。", "Henkyaku kigen wa raishuu desu.", "The return deadline is next week.", "The library slip gives the last date for bringing a book back. Which label is this?"],
          ["支払期限", "Shiharai kigen", "Payment due date", "பணம் செலுத்த வேண்டிய கடைசி நாள்", "支払期限をご確認ください。", "Shiharai kigen o gokakunin kudasai.", "Please check the payment due date.", "Which label tells you the latest acceptable date to pay the invoice?"],
          ["到着予定日", "Touchaku yoteibi", "Expected date of arrival", "எதிர்பார்க்கப்படும் வருகை நாள்", "到着予定日は明日です。", "Touchaku yoteibi wa ashita desu.", "It is expected to arrive tomorrow.", "Which date tells you when the carrier currently expects the order to arrive?"],
        ],
        dialogue: [
          ["Borrower", "返却期限はいつですか。", "Henkyaku kigen wa itsu desu ka.", "When is it due back?"],
          ["Librarian", "返却期限は来週です。", "Henkyaku kigen wa raishuu desu.", "The return deadline is next week."],
        ],
      },
    ],
  },
  {
    id: "local-news-reading", title: "Read local news and notices", description: "Recognise interruption notices and tell expected changes from current ones.",
    scenes: [
      {
        id: "service-announcement", title: "Read a service announcement",
        context: "再開 is used when a paused service begins again. In public notices, 中 often follows a short noun to indicate a state that is currently in effect.",
        terms: [
          ["運転見合わせ", "Unten miawase", "Train service temporarily suspended", "ரயில் சேவை தற்காலிகமாக நிறுத்தம்", "この区間は運転見合わせです。", "Kono kukan wa unten miawase desu.", "Train service is suspended on this section.", "Trains are temporarily stopped on part of a line. Which notice describes the suspension?"],
          ["再開", "Saikai", "Resumption", "மீண்டும் தொடங்குதல்", "運転の再開を待っています。", "Unten no saikai o matte imasu.", "We are waiting for service to resume.", "The sign refers to service starting again after a pause. Which term names that event?"],
          ["点検中", "Tenkenchuu", "Inspection in progress", "ஆய்வு நடைபெறுகிறது", "エレベーターは点検中です。", "Erebeetaa wa tenkenchuu desu.", "The elevator is being inspected.", "The elevator cannot be used while technicians are checking it. Read the phrase that names the current activity."],
        ],
        dialogue: [
          ["Commuter", "まだ運転見合わせですか。", "Mada unten miawase desu ka.", "Is service still suspended?"],
          ["Attendant", "はい。再開をお待ちください。", "Hai. Saikai o omachi kudasai.", "Yes. Please wait for service to resume."],
        ],
      },
      {
        id: "venue-update", title: "Read a venue update",
        context: "中止 cancels an event. 延期 moves it later. 変更 is the more general word for a change, such as a new room. The difference matters when deciding whether to travel.",
        terms: [
          ["中止", "Chuushi", "Cancellation", "ரத்து செய்தல்", "今日の試合は中止です。", "Kyou no shiai wa chuushi desu.", "Today's match is cancelled.", "No match will take place today because the organiser called it off. Which notice says cancelled?"],
          ["延期", "Enki", "Postponement", "ஒத்திவைப்பு", "公演は延期になりました。", "Kouen wa enki ni narimashita.", "The performance was postponed.", "The event will be held later, but not on the announced day. Which term names this decision?"],
          ["会場変更", "Kaijou henkou", "Venue change", "நிகழ்விட மாற்றம்", "会場変更のお知らせです。", "Kaijou henkou no oshirase desu.", "This is a notice of a venue change.", "The time is the same but the hall is different. Which announcement heading should you read?"],
        ],
        dialogue: [
          ["Guest", "公演は中止ですか。", "Kouen wa chuushi desu ka.", "Is the performance cancelled?"],
          ["Staff member", "中止ではなく、延期です。", "Chuushi de wa naku, enki desu.", "It is postponed, not cancelled."],
        ],
      },
    ],
  },
];

function sceneLesson(scene: Scene) {
  const vocab = scene.terms.map(([word, roman, meaning, tamil, example, exampleRoman, exampleMeaning], index) => ({
    id: `ja-reading-${scene.id}-${index + 1}`, word, roman, meaning, tamil, example, exampleRoman, exampleMeaning,
  }));
  return {
    id: `ja-reading-${scene.id}`, title: scene.title, duration: 8, context: scene.context, vocab,
    reviewStatus: "needs-native-review" as const,
    exercises: scene.terms.map((term, index) => ({
      id: `ja-reading-${scene.id}-q${index + 1}`, prompt: term[7],
      options: [vocab[1].word, vocab[2].word, vocab[0].word],
      answer: term[0], explanation: term[4] + " " + term[6],
    })),
    dialogue: scene.dialogue.map(([speaker, native, roman, meaning]) => ({ speaker, native, roman, meaning })),
  };
}

export const japaneseReading: Unit[] = chapters.map((chapter, index) => ({
  id: `ja-reading-unit-${chapter.id}`, number: index + 1, title: chapter.title,
  description: chapter.description, lessons: chapter.scenes.map(sceneLesson),
}));
