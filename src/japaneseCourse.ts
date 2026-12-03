import type { Exercise, Lesson, Unit, Vocab } from "./content";

type Entry = [
  id: string,
  word: string,
  roman: string,
  meaning: string,
  tamil: string,
  example: string,
  exampleRoman: string,
  exampleMeaning: string,
];
type Turn = [speaker: string, native: string, roman: string, meaning: string];
type Scenario = {
  id: string;
  title: string;
  context: string;
  entries: [Entry, Entry, Entry, Entry];
  turns: [Turn, Turn];
  grammar?: boolean;
  checks: [string, string, string, string];
};

function lesson(scenario: Scenario): Lesson {
  const id = `ja-course-${scenario.id}`;
  const vocab = scenario.entries.map(([key, word, roman, meaning, tamil, example, exampleRoman, exampleMeaning]) => ({
    id: `ja-course-${key}`, word, roman, meaning, tamil, example, exampleRoman, exampleMeaning,
  }) satisfies Vocab & { exampleRoman: string });

  const exercises: Exercise[] = scenario.checks.map((prompt, index) => {
    const target = vocab[index];
    const offset = scenario.id.charCodeAt(0) % vocab.length;
    const optionOrder = [1, 3, 0, 2].map((option) => (option + offset) % vocab.length);
    return {
      id: `${id}-context-${index + 1}`,
      prompt,
      ...(scenario.grammar ? { category: "grammar" as const } : {}),
      options: optionOrder.map((option) => vocab[option].word),
      answer: target.word,
      explanation: `${target.roman} means "${target.meaning}". For example, ${target.exampleRoman} means "${target.exampleMeaning}"`,
    };
  });

  const dialogue = scenario.turns.map(([speaker, native, roman, meaning]) => ({ speaker, native, roman, meaning }));
  const result = {
    id,
    title: scenario.title,
    duration: 7,
    context: scenario.context,
    vocab,
    exercises,
    dialogue,
    reviewStatus: "needs-native-review" as const,
  };
  return result;
}

const transport: Scenario[] = [
  {
    id: "tickets", title: "Choosing a train ticket",
    context: "At a station counter, katamichi means one way, while oufuku means a round trip. Use the counter mai when counting flat items such as tickets.",
    entries: [
      ["ticket", "切符", "Kippu", "Train ticket", "ரயில் பயணச்சீட்டு", "切符を買います。", "Kippu o kaimasu.", "I will buy a ticket."],
      ["one-way", "片道", "Katamichi", "One way", "ஒருவழிப் பயணம்", "片道でお願いします。", "Katamichi de onegai shimasu.", "One way, please."],
      ["round-trip", "往復", "Oufuku", "Round trip", "சென்று திரும்பும் பயணம்", "往復の切符をください。", "Oufuku no kippu o kudasai.", "A round-trip ticket, please."],
      ["one-flat", "一枚", "Ichimai", "One flat item", "ஒரு தாள் அல்லது சீட்டு", "切符を一枚お願いします。", "Kippu o ichimai onegai shimasu.", "One ticket, please."],
    ],
    turns: [
      ["Agent", "片道ですか、往復ですか。", "Katamichi desu ka, oufuku desu ka?", "One way or round trip?"],
      ["Traveller", "片道の切符を一枚お願いします。", "Katamichi no kippu o ichimai onegai shimasu.", "One one-way ticket, please."],
    ],
    checks: [
      "Which word names the ticket itself?",
      "You are moving to another city and will not be coming back. Which ticket type do you need?",
      "You will go in the morning and return that evening. Which ticket type covers both legs?",
      "Which counter form requests one ticket rather than a ticket type?",
    ],
  },
  {
    id: "platform", title: "Reading a departure board",
    context: "A departure board distinguishes departure from arrival. A numbered platform ends in bansen. Use ni with a clock time or a platform where a train arrives, and kara with the platform it departs from.",
    entries: [
      ["departure", "出発", "Shuppatsu", "Departure", "புறப்பாடு", "電車は九時に出発します。", "Densha wa kuji ni shuppatsu shimasu.", "The train departs at nine."],
      ["arrival", "到着", "Touchaku", "Arrival", "வருகை", "電車は十時に到着します。", "Densha wa juuji ni touchaku shimasu.", "The train arrives at ten."],
      ["platform-three", "三番線", "Sanbansen", "Platform three", "மூன்றாவது நடைமேடை", "電車は三番線に来ます。", "Densha wa sanbansen ni kimasu.", "The train comes to platform three."],
      ["delay", "遅れ", "Okure", "Delay", "தாமதம்", "電車に遅れがあります。", "Densha ni okure ga arimasu.", "The train is delayed."],
    ],
    turns: [
      ["Traveller", "何時に出発しますか。", "Nanji ni shuppatsu shimasu ka?", "What time does it depart?"],
      ["Attendant", "九時です。三番線から出ます。", "Kuji desu. Sanbansen kara demasu.", "At nine. It leaves from platform three."],
    ],
    checks: [
      "Which label tells you when the train leaves?",
      "You are meeting a friend coming into town. Which label tells you when they get in?",
      "Where should you stand if your train is listed for platform number three?",
      "The train is running late. Which word should you look for in the announcement?",
    ],
  },
  {
    id: "transfer", title: "Changing trains",
    context: "Use norikae for a transfer between vehicles. A station may have both local and fast services, so check the destination and the kind of train before boarding.",
    entries: [
      ["transfer", "乗り換え", "Norikae", "Transfer", "வண்டி மாறுதல்", "ここで乗り換えです。", "Koko de norikae desu.", "Change trains here."],
      ["local-train", "各駅停車", "Kakueki teisha", "All-stations train", "அனைத்து நிலையங்களிலும் நிற்கும் ரயில்", "各駅停車に乗ります。", "Kakueki teisha ni norimasu.", "I will take the local all-stations train."],
      ["express", "急行", "Kyuukou", "Express train", "விரைவு ரயில்", "急行はここに止まりません。", "Kyuukou wa koko ni tomarimasen.", "The express does not stop here."],
      ["next-station", "次の駅", "Tsugi no eki", "The next station", "அடுத்த ரயில் நிலையம்", "次の駅で降ります。", "Tsugi no eki de orimasu.", "I will get off at the next station."],
    ],
    turns: [
      ["Traveller", "次の駅で乗り換えですか。", "Tsugi no eki de norikae desu ka?", "Do I change trains at the next station?"],
      ["Local", "はい。各駅停車に乗ってください。", "Hai. Kakueki teisha ni notte kudasai.", "Yes. Please take the all-stations train."],
    ],
    checks: [
      "Which word means changing from one train to another?",
      "Which service stops at every station on its route?",
      "Which service is an express and can skip smaller stations?",
      "You want to get off one stop from now. Which expression identifies the stop?",
    ],
  },
];


const dining: Scenario[] = [
  {
    id: "restaurant-seating", title: "Getting seated at a restaurant",
    context: "At the entrance, staff often ask nanmei sama desu ka. Futari means two people, but you can say hitori when dining on your own. Use madogawa for the window side.",
    entries: [
      ["how-many-guests", "何名様ですか", "Nanmei sama desu ka", "How many guests?", "எத்தனை விருந்தினர்கள்?", "いらっしゃいませ。何名様ですか。", "Irasshaimase. Nanmei sama desu ka?", "Welcome. How many guests?"],
      ["two-people", "二人", "Futari", "Two people", "இரண்டு பேர்", "二人です。", "Futari desu.", "There are two of us."],
      ["one-person", "一人", "Hitori", "One person", "ஒருவர்", "一人ですが、入れますか。", "Hitori desu ga, hairemasu ka?", "It is just me. Can I come in?"],
      ["window-side", "窓側", "Madogawa", "Window side", "சன்னல் பக்கம்", "窓側の席はありますか。", "Madogawa no seki wa arimasu ka?", "Is there a seat by the window?"],
    ],
    turns: [
      ["Host", "何名様ですか。", "Nanmei sama desu ka?", "How many guests?"],
      ["Guest", "二人です。窓側の席はありますか。", "Futari desu. Madogawa no seki wa arimasu ka?", "Two of us. Is there a seat by the window?"],
    ],
    checks: [
      "Which polite question might the host use to find out the size of your party?",
      "You and one friend are eating together. What is the number of diners?",
      "You arrived alone. How many people should you say?",
      "Which word identifies the side of the room you ask for if you want a view outside?",
    ],
  },
  {
    id: "ingredients", title: "Asking what is in a dish",
    context: "Asking haitte imasu ka helps find out whether a dish contains an ingredient. When the answer matters for an allergy, use the direct allergy statement and ask for confirmation.",
    entries: [
      ["egg", "卵", "Tamago", "Egg", "முட்டை", "卵は入っていますか。", "Tamago wa haitte imasu ka?", "Does it contain egg?"],
      ["milk", "牛乳", "Gyuunyuu", "Cow's milk", "பசும்பால்", "牛乳を使っていますか。", "Gyuunyuu o tsukatte imasu ka?", "Do you use cow's milk in it?"],
      ["peanut", "落花生", "Rakkasei", "Peanut", "வேர்க்கடலை", "落花生は使っていません。", "Rakkasei wa tsukatte imasen.", "We do not use peanuts."],
      ["allergy", "アレルギー", "Arerugii", "Allergy", "ஒவ்வாமை", "卵アレルギーがあります。", "Tamago arerugii ga arimasu.", "I have an egg allergy."],
    ],
    turns: [
      ["Guest", "卵アレルギーがあります。卵は入っていますか。", "Tamago arerugii ga arimasu. Tamago wa haitte imasu ka?", "I have an egg allergy. Is there egg in this?"],
      ["Server", "確認しますので、少々お待ちください。", "Kakunin shimasu node, shoushou omachi kudasai.", "I will check. Please wait a moment."],
    ],
    checks: [
      "Which ingredient are you asking about if you say tamago?",
      "Which ingredient is explicitly cow's milk?",
      "Which ingredient is a peanut?",
      "Which word lets you tell the server that this is an allergy concern?",
    ],
  },
  {
    id: "settling-bill", title: "Paying for a meal",
    context: "Okaikei is a polite way to refer to the bill. Add betsubetsu de when you want to pay separately, or state your method using de.",
    entries: [
      ["bill", "お会計", "Okaikei", "The bill", "கட்டணக் கணக்கு", "お会計をお願いします。", "Okaikei o onegai shimasu.", "The bill, please."],
      ["separately", "別々", "Betsubetsu", "Separately", "தனித்தனியாக", "別々でお願いします。", "Betsubetsu de onegai shimasu.", "Separately, please."],
      ["cash", "現金", "Genkin", "Cash", "ரொக்கம்", "現金で払います。", "Genkin de haraimasu.", "I will pay in cash."],
      ["credit-card", "クレジットカード", "Kurejitto kaado", "Credit card", "கடன் அட்டை", "クレジットカードは使えますか。", "Kurejitto kaado wa tsukaemasu ka?", "Can I use a credit card?"],
    ],
    turns: [
      ["Guest", "お会計をお願いします。別々で払えますか。", "Okaikei o onegai shimasu. Betsubetsu de haraemasu ka?", "The bill, please. Can we pay separately?"],
      ["Server", "はい、現金でもカードでも払えます。", "Hai, genkin demo kaado demo haraemasu.", "Yes, you can pay with cash or card."],
    ],
    checks: [
      "At the end of a meal, which word asks the server to bring the bill?",
      "Everyone wants to pay for their own food. Which word expresses that?",
      "You want to use notes and coins. Which payment method do you name?",
      "Which payment term means a credit card?",
    ],
  },
];


const schedules: Scenario[] = [
  {
    id: "booking", title: "Booking an appointment",
    context: "Use a time followed by ni for a specific appointment slot. A front desk can ask for your name and tell you whether a slot is free.",
    entries: [
      ["appointment", "予約", "Yoyaku", "Reservation or appointment", "முன்பதிவு", "予約をしたいです。", "Yoyaku o shitai desu.", "I would like to make an appointment."],
      ["availability", "空いています", "Aite imasu", "It is available", "காலியாக இருக்கிறது", "木曜日は空いています。", "Mokuyoubi wa aite imasu.", "Thursday is available."],
      ["name-polite", "お名前", "Onamae", "Name, polite", "பெயர்", "お名前をお願いします。", "Onamae o onegai shimasu.", "Your name, please."],
      ["thursday", "木曜日", "Mokuyoubi", "Thursday", "வியாழக்கிழமை", "木曜日の午後に行きます。", "Mokuyoubi no gogo ni ikimasu.", "I will go on Thursday afternoon."],
    ],
    turns: [
      ["Caller", "木曜日に予約をしたいです。", "Mokuyoubi ni yoyaku o shitai desu.", "I would like to make an appointment on Thursday."],
      ["Receptionist", "午後は空いています。お名前をお願いします。", "Gogo wa aite imasu. Onamae o onegai shimasu.", "There is availability in the afternoon. May I have your name?"],
    ],
    checks: [
      "Which word identifies the appointment you want to make?",
      "The receptionist says a slot is free. Which expression signals that you can book it?",
      "Which polite word tells you the receptionist wants to know who is booking?",
      "You want a slot on Thursday. Which day should you say?",
    ],
  },
  {
    id: "changing-schedule", title: "Changing a meeting time",
    context: "Ten minutes late is juppun okuremasu. State the delay and then ask for the new time. With a time plus ni, kaete mo ii desu ka asks whether changing it to that time is okay.",
    entries: [
      ["ten-minutes", "十分", "Juppun", "Ten minutes", "பத்து நிமிடங்கள்", "十分かかります。", "Juppun kakarimasu.", "It takes ten minutes."],
      ["run-late", "遅れます", "Okuremasu", "I will be late", "தாமதமாக வருவேன்", "十分遅れます。", "Juppun okuremasu.", "I will be ten minutes late."],
      ["change-time", "変えてもいいですか", "Kaete mo ii desu ka", "May I change it?", "மாற்றலாமா?", "四時に変えてもいいですか。", "Yoji ni kaete mo ii desu ka?", "May I change it to four o'clock?"],
      ["understood", "分かりました", "Wakarimashita", "Understood", "புரிந்தது", "分かりました。あとで連絡します。", "Wakarimashita. Ato de renraku shimasu.", "Understood. I will contact you later."],
    ],
    turns: [
      ["Caller", "十分遅れます。四時に変えてもいいですか。", "Juppun okuremasu. Yoji ni kaete mo ii desu ka?", "I will be ten minutes late. Could we change it to four?"],
      ["Colleague", "分かりました。では、四時に。", "Wakarimashita. Dewa, yoji ni.", "Understood. Four o'clock, then."],
    ],
    checks: [
      "Your delay will be ten minutes. Which time period should you say?",
      "Which expression tells someone you will miss the original start time?",
      "You want permission to change the appointment. Which question should you use?",
      "You have received the revised plan and want to acknowledge it. Which expression fits?",
    ],
  },
  {
    id: "availability", title: "Making plans with a friend",
    context: "Tsugou ga ii describes a time that works for you. Start a suggestion with issho ni to invite the other person to do something together.",
    entries: [
      ["weekend", "週末", "Shuumatsu", "Weekend", "வார இறுதி", "週末に会いましょう。", "Shuumatsu ni aimashou.", "Let's meet at the weekend."],
      ["good-time", "都合がいい", "Tsugou ga ii", "Convenient or works for me", "வசதியாக இருக்கிறது", "土曜日は都合がいいです。", "Doyoubi wa tsugou ga ii desu.", "Saturday works for me."],
      ["together", "一緒に", "Issho ni", "Together", "ஒன்றாக", "一緒に昼ご飯を食べませんか。", "Issho ni hirugohan o tabemasen ka?", "Would you like to eat lunch together?"],
      ["noon", "正午", "Shougo", "Noon", "நண்பகல்", "正午に会いましょう。", "Shougo ni aimashou.", "Let's meet at noon."],
    ],
    turns: [
      ["Friend", "週末、一緒に映画を見ませんか。", "Shuumatsu, issho ni eiga o mimasen ka?", "Would you like to see a movie together this weekend?"],
      ["You", "いいですね。土曜日は都合がいいです。", "Ii desu ne. Doyoubi wa tsugou ga ii desu.", "Sounds good. Saturday works for me."],
    ],
    checks: [
      "Which time expression means the weekend?",
      "Which expression tells your friend that their suggested time suits you?",
      "You are inviting your friend to join you. Which expression adds 'together'?",
      "You mean exactly midday. Which expression should you use?",
    ],
  },
];


const help: Scenario[] = [
  {
    id: "lost-property", title: "Reporting a lost bag",
    context: "Nakushimashita means you lost an item, while wasuremashita can describe leaving it somewhere. Use de for the place where the loss happened and ni for where something was left.",
    entries: [
      ["bag", "かばん", "Kaban", "Bag", "பை", "黒いかばんです。", "Kuroi kaban desu.", "It is a black bag."],
      ["lost", "なくしました", "Nakushimashita", "I lost it", "தொலைத்துவிட்டேன்", "駅で財布をなくしました。", "Eki de saifu o nakushimashita.", "I lost my wallet at the station."],
      ["left-behind", "忘れました", "Wasuremashita", "I left it behind", "மறந்து விட்டுவந்தேன்", "電車にかばんを忘れました。", "Densha ni kaban o wasuremashita.", "I left my bag on the train."],
      ["lost-item", "忘れ物", "Wasuremono", "Item left behind", "மறந்து விட்டுச் சென்ற பொருள்", "忘れ物を探しています。", "Wasuremono o sagashite imasu.", "I am looking for something I left behind."],
    ],
    turns: [
      ["Traveller", "電車にかばんを忘れました。", "Densha ni kaban o wasuremashita.", "I left my bag on the train."],
      ["Attendant", "どんなかばんですか。色を教えてください。", "Donna kaban desu ka? Iro o oshiete kudasai.", "What kind of bag is it? Please tell me its colour."],
    ],
    checks: [
      "Which noun tells station staff your missing item is a bag?",
      "You cannot find your wallet and do not know where it went. Which verb form expresses the loss?",
      "You remember leaving the bag on the train. Which verb form fits that situation?",
      "Which word refers to an item somebody left behind?",
    ],
  },
  {
    id: "clinic", title: "Describing a symptom",
    context: "At a clinic, use ga arimasu for a symptom you have and ga itai desu for a body part that hurts. Kara indicates when the symptom began.",
    entries: [
      ["fever", "熱", "Netsu", "Fever", "காய்ச்சல்", "熱があります。", "Netsu ga arimasu.", "I have a fever."],
      ["throat", "喉", "Nodo", "Throat", "தொண்டை", "喉が痛いです。", "Nodo ga itai desu.", "My throat hurts."],
      ["cough", "咳", "Seki", "Cough", "இருமல்", "咳が出ます。", "Seki ga demasu.", "I have a cough."],
      ["since-yesterday", "昨日から", "Kinou kara", "Since yesterday", "நேற்றிலிருந்து", "昨日から熱があります。", "Kinou kara netsu ga arimasu.", "I have had a fever since yesterday."],
    ],
    turns: [
      ["Receptionist", "いつから熱がありますか。", "Itsu kara netsu ga arimasu ka?", "How long have you had a fever?"],
      ["Patient", "昨日からです。喉も痛いです。", "Kinou kara desu. Nodo mo itai desu.", "Since yesterday. My throat hurts as well."],
    ],
    checks: [
      "Which noun names a fever?",
      "Which word identifies your throat as the place that hurts?",
      "Which symptom is pronounced seki?",
      "Which time expression says that the symptom started yesterday?",
    ],
  },
  {
    id: "repair", title: "Asking for a repair",
    context: "When asking about a device, use tsukimasen for something that will not turn on. Shuuri dekimasu ka asks whether it can be repaired, and mitsumori asks for an estimate before the work.",
    entries: [
      ["repair", "修理", "Shuuri", "Repair", "பழுதுபார்ப்பு", "修理できますか。", "Shuuri dekimasu ka?", "Can you repair it?"],
      ["power", "電源", "Dengen", "Power supply or power switch", "மின்சாரம் அல்லது மின் இயக்கி", "電源がつきません。", "Dengen ga tsukimasen.", "It will not turn on."],
      ["estimate", "見積もり", "Mitsumori", "Cost estimate", "செலவு மதிப்பீடு", "見積もりをお願いします。", "Mitsumori o onegai shimasu.", "An estimate, please."],
      ["broken", "壊れました", "Kowaremashita", "It broke", "பழுதடைந்துவிட்டது", "時計が壊れました。", "Tokei ga kowaremashita.", "My watch broke."],
    ],
    turns: [
      ["Customer", "パソコンの電源がつきません。修理できますか。", "Pasokon no dengen ga tsukimasen. Shuuri dekimasu ka?", "My computer will not turn on. Can you repair it?"],
      ["Technician", "確認して、見積もりを出します。", "Kakunin shite, mitsumori o dashimasu.", "I will inspect it and give you an estimate."],
    ],
    checks: [
      "Which noun refers to the work of fixing something?",
      "Which word is used when describing the device's power?",
      "You want to know the expected price before authorising the repair. What do you ask for?",
      "Which expression tells the technician that the object broke?",
    ],
  },
];

const accommodation: Scenario[] = [
  {
    id: "hotel-check-in", title: "Checking in at a hotel",
    context: "Tell reception that you want to check in and give the name on the reservation. Ask heya bangou to confirm the room number and kagi for the key.",
    entries: [
      ["check-in", "チェックイン", "Chekkuin", "Check-in", "அறை பதிவுசெய்தல்", "チェックインをお願いします。", "Chekkuin o onegai shimasu.", "I would like to check in."],
      ["passport", "パスポート", "Pasupooto", "Passport", "கடவுச்சீட்டு", "パスポートを見せてください。", "Pasupooto o misete kudasai.", "Please show me your passport."],
      ["room-number", "部屋番号", "Heya bangou", "Room number", "அறை எண்", "部屋番号を教えてください。", "Heya bangou o oshiete kudasai.", "Please tell me the room number."],
      ["key", "鍵", "Kagi", "Key", "சாவி", "鍵はこちらです。", "Kagi wa kochira desu.", "Here is the key."],
    ],
    turns: [
      ["Guest", "チェックインをお願いします。田中です。", "Chekkuin o onegai shimasu. Tanaka desu.", "I would like to check in. The name is Tanaka."],
      ["Clerk", "パスポートを見せてください。", "Pasupooto o misete kudasai.", "Please show me your passport."],
    ],
    checks: [
      "You have arrived and want to register for your stay. Which word starts that process?",
      "Reception asks for the travel document you used to enter Japan. Which word names it?",
      "Which word means the number printed on your room assignment?",
      "The clerk hands you a physical object to unlock your room. Which word names it?",
    ],
  },
  {
    id: "hotel-room", title: "Asking for something in your room",
    context: "A request can begin with mou hitotsu for one more of something. Use moraemasu ka to ask if you can receive an item and ga kikanai to report an air conditioner that does not work.",
    entries: [
      ["towel", "タオル", "Taoru", "Towel", "துண்டு", "タオルをもう一枚もらえますか。", "Taoru o mou ichimai moraemasu ka?", "Could I have another towel?"],
      ["pillow", "枕", "Makura", "Pillow", "தலையணை", "枕をもう一つお願いします。", "Makura o mou hitotsu onegai shimasu.", "One more pillow, please."],
      ["air-conditioner", "エアコン", "Eakon", "Air conditioner", "காற்றுச் சீரமைப்பி", "エアコンが効きません。", "Eakon ga kikimasen.", "The air conditioner is not working."],
      ["bathroom", "浴室", "Yokushitsu", "Bathroom", "குளியலறை", "浴室にタオルがあります。", "Yokushitsu ni taoru ga arimasu.", "There is a towel in the bathroom."],
    ],
    turns: [
      ["Guest", "エアコンが効きません。それから、枕をもう一つお願いします。", "Eakon ga kikimasen. Sorekara, makura o mou hitotsu onegai shimasu.", "The air conditioner is not working. Also, could I have another pillow?"],
      ["Clerk", "分かりました。すぐに伺います。", "Wakarimashita. Sugu ni ukagaimasu.", "Understood. We will come right away."],
    ],
    checks: [
      "Which item do you ask for if you want something to dry yourself after a shower?",
      "Which item do you ask for if you need another cushion for your head in bed?",
      "Which appliance do you mention if the room is too warm and the cooling is broken?",
      "Which room name refers to the room where you bathe?",
    ],
  },
  {
    id: "hotel-check-out", title: "Checking out and storing luggage",
    context: "After check-out, ask if reception can hold your luggage until a given time. Made marks the endpoint and azukatte moraemasu ka politely asks if someone can keep it for you.",
    entries: [
      ["check-out", "チェックアウト", "Chekkuauto", "Check-out", "தங்குமிடத்திலிருந்து வெளியேறும் பதிவு", "チェックアウトは何時ですか。", "Chekkuauto wa nanji desu ka?", "What time is check-out?"],
      ["luggage", "荷物", "Nimotsu", "Luggage", "பயணப் பொதிகள்", "荷物を預かってもらえますか。", "Nimotsu o azukatte moraemasu ka?", "Could you hold my luggage?"],
      ["until-evening", "夕方まで", "Yuugata made", "Until the evening", "மாலை வரை", "夕方まで預かってもらえますか。", "Yuugata made azukatte moraemasu ka?", "Could you hold it until this evening?"],
      ["receipt", "領収書", "Ryoushuusho", "Receipt", "ரசீது", "領収書をお願いします。", "Ryoushuusho o onegai shimasu.", "A receipt, please."],
    ],
    turns: [
      ["Guest", "チェックアウトをお願いします。荷物を夕方まで預かってもらえますか。", "Chekkuauto o onegai shimasu. Nimotsu o yuugata made azukatte moraemasu ka?", "I would like to check out. Could you hold my luggage until this evening?"],
      ["Clerk", "はい、お預かりします。", "Hai, oazukari shimasu.", "Yes, we can hold it for you."],
    ],
    checks: [
      "Which term refers to formally ending your hotel stay?",
      "Which noun refers to the bags you want the hotel to keep?",
      "Which expression gives the clerk the endpoint for holding your luggage?",
      "Which document should you ask for to show what you paid?",
    ],
  },
];

const communication: Scenario[] = [
  {
    id: "asking-to-repeat", title: "Recovering when you miss an instruction",
    context: "First say whether you want the speaker to repeat or slow down. Mou ichido asks for one more repetition. Yukkuri asks the speaker to change their pace.",
    entries: [
      ["one-more-time", "もう一度", "Mou ichido", "One more time", "இன்னொரு முறை", "もう一度言ってください。", "Mou ichido itte kudasai.", "Please say it one more time."],
      ["slowly", "ゆっくり", "Yukkuri", "Slowly", "மெதுவாக", "ゆっくり話してください。", "Yukkuri hanashite kudasai.", "Please speak slowly."],
      ["did-not-understand", "分かりませんでした", "Wakarimasen deshita", "I did not understand", "எனக்குப் புரியவில்லை", "最後の言葉が分かりませんでした。", "Saigo no kotoba ga wakarimasen deshita.", "I did not understand the last word."],
      ["please-write", "書いてください", "Kaite kudasai", "Please write it", "தயவுசெய்து எழுதுங்கள்", "住所を書いてください。", "Juusho o kaite kudasai.", "Please write down the address."],
    ],
    turns: [
      ["Learner", "すみません、分かりませんでした。もう一度ゆっくり言ってください。", "Sumimasen, wakarimasen deshita. Mou ichido yukkuri itte kudasai.", "Sorry, I didn't understand. Please say it again slowly."],
      ["Speaker", "はい。必要なら、ここに書きます。", "Hai. Hitsuyou nara, koko ni kakimasu.", "Of course. If you need, I can write it here."],
    ],
    checks: [
      "You heard nothing because of a noise. Which phrase asks for a repeat?",
      "You heard every word too quickly. Which word requests a slower pace?",
      "You heard the instruction clearly but did not grasp the meaning. What can you say?",
      "What can you ask the other person to do so you can read the address?",
    ],
  },
  {
    id: "mailing-package", title: "Mailing a parcel",
    context: "At the counter, use made after the destination to ask how much shipping to that place costs. A tracking number is tsuiseki bangou.",
    entries: [
      ["parcel", "小包", "Kozutsumi", "Parcel", "பொதி", "小包を送りたいです。", "Kozutsumi o okuritai desu.", "I would like to send a parcel."],
      ["address", "住所", "Juusho", "Address", "முகவரி", "ここに住所を書いてください。", "Koko ni juusho o kaite kudasai.", "Please write the address here."],
      ["shipping-fee", "送料", "Souryou", "Shipping fee", "அனுப்பும் கட்டணம்", "大阪までの送料はいくらですか。", "Oosaka made no souryou wa ikura desu ka?", "How much is shipping to Osaka?"],
      ["tracking-number", "追跡番号", "Tsuiseki bangou", "Tracking number", "கண்காணிப்பு எண்", "追跡番号はありますか。", "Tsuiseki bangou wa arimasu ka?", "Is there a tracking number?"],
    ],
    turns: [
      ["Customer", "この小包を大阪まで送りたいです。送料はいくらですか。", "Kono kozutsumi o Oosaka made okuritai desu. Souryou wa ikura desu ka?", "I'd like to send this parcel to Osaka. How much is shipping?"],
      ["Clerk", "まず、ここに住所を書いてください。", "Mazu, koko ni juusho o kaite kudasai.", "First, please write the address here."],
    ],
    checks: [
      "Which item are you sending if the clerk says kozutsumi?",
      "Which information should you supply when asked for the juusho?",
      "You want the price of sending the item, not the price of the item itself. Which term applies?",
      "Which thing do you need to follow the parcel's progress online?",
    ],
  },
  {
    id: "meeting-online", title: "Fixing sound on a video call",
    context: "Say kikoemasen when you cannot hear someone, and miemasen when you cannot see something. Mou ichido can be used again to ask someone to retry an action.",
    entries: [
      ["mic", "マイク", "Maiku", "Microphone", "ஒலிவாங்கி", "マイクをオンにしてください。", "Maiku o on ni shite kudasai.", "Please turn on your microphone."],
      ["cannot-hear", "聞こえません", "Kikoemasen", "I cannot hear it", "எனக்குக் கேட்கவில்லை", "音が聞こえません。", "Oto ga kikoemasen.", "I cannot hear the sound."],
      ["screen", "画面", "Gamen", "Screen", "திரை", "画面を共有します。", "Gamen o kyouyuu shimasu.", "I will share my screen."],
      ["cannot-see", "見えません", "Miemasen", "I cannot see it", "எனக்குத் தெரியவில்லை", "画面が見えません。", "Gamen ga miemasen.", "I cannot see the screen."],
    ],
    turns: [
      ["Colleague", "音が聞こえません。マイクを確認してください。", "Oto ga kikoemasen. Maiku o kakunin shite kudasai.", "I cannot hear the sound. Please check your microphone."],
      ["You", "すみません。オンにしました。今は聞こえますか。", "Sumimasen. On ni shimashita. Ima wa kikoemasu ka?", "Sorry. I have turned it on. Can you hear me now?"],
    ],
    checks: [
      "Which device should your colleague check if you cannot hear their voice?",
      "You can see the slide, but there is no sound. Which expression is appropriate?",
      "You want to share a visual view of what is open on your computer. What do you share?",
      "The audio is fine, but the slides are missing. Which expression should you use?",
    ],
  },
];

const habits: Scenario[] = [
  {
    id: "morning-routine", title: "Describing your morning",
    context: "Say the time followed by ni, then the activity. These polite -masu verbs describe regular habits when used with mainichi or itsumo.",
    entries: [
      ["get-up", "起きます", "Okimasu", "Get up", "எழுந்திருப்பேன்", "六時に起きます。", "Rokuji ni okimasu.", "I get up at six."],
      ["breakfast", "朝ご飯", "Asagohan", "Breakfast", "காலை உணவு", "家で朝ご飯を食べます。", "Ie de asagohan o tabemasu.", "I eat breakfast at home."],
      ["leave-home", "家を出ます", "Ie o demasu", "Leave home", "வீட்டிலிருந்து புறப்படுவேன்", "八時に家を出ます。", "Hachiji ni ie o demasu.", "I leave home at eight."],
      ["every-day", "毎日", "Mainichi", "Every day", "தினமும்", "毎日お茶を飲みます。", "Mainichi ocha o nomimasu.", "I drink tea every day."],
    ],
    turns: [
      ["Partner", "毎朝、何時に起きますか。", "Maiasa, nanji ni okimasu ka?", "What time do you get up every morning?"],
      ["You", "六時に起きます。八時に家を出ます。", "Rokuji ni okimasu. Hachiji ni ie o demasu.", "I get up at six and leave home at eight."],
    ],
    checks: [
      "Which verb describes getting out of bed in the morning?",
      "Which noun describes the first meal of the day?",
      "Which expression says what you do when you go out through your front door to start your commute?",
      "Which frequency word describes a habit that happens on all seven days of the week?",
    ],
  },
  {
    id: "weekly-routine", title: "Talking about weekly habits",
    context: "Frequency expressions such as maishuu usually go before the activity. O shows what you are studying or what object you are acting on.",
    entries: [
      ["every-week", "毎週", "Maishuu", "Every week", "ஒவ்வொரு வாரமும்", "毎週土曜日に泳ぎます。", "Maishuu doyoubi ni oyogimasu.", "I swim every Saturday."],
      ["exercise-verb", "運動します", "Undou shimasu", "Exercise", "உடற்பயிற்சி செய்வேன்", "公園で運動します。", "Kouen de undou shimasu.", "I exercise in the park."],
      ["study-verb", "勉強します", "Benkyou shimasu", "Study", "படிப்பேன்", "夜、日本語を勉強します。", "Yoru, nihongo o benkyou shimasu.", "I study Japanese at night."],
      ["sometimes", "時々", "Tokidoki", "Sometimes", "சில சமயம்", "時々、友達と勉強します。", "Tokidoki, tomodachi to benkyou shimasu.", "Sometimes I study with a friend."],
    ],
    turns: [
      ["Partner", "週末は何をしますか。", "Shuumatsu wa nani o shimasu ka?", "What do you do at the weekend?"],
      ["You", "毎週土曜日に公園で運動します。日曜日は時々勉強します。", "Maishuu doyoubi ni kouen de undou shimasu. Nichiyoubi wa tokidoki benkyou shimasu.", "I exercise in the park every Saturday. Sometimes I study on Sundays."],
    ],
    checks: [
      "Which frequency expression describes something you do once or more in each week?",
      "Which activity verb covers physical workouts?",
      "Which verb means setting aside time to learn a subject?",
      "Some weekends you do it and others you skip it. Which frequency word fits?",
    ],
  },
  {
    id: "household-sequence", title: "Putting chores in order",
    context: "Use mazu for the first thing you do and sono ato for the action after that. Distinguish laundry from cleaning by naming the task before shimasu.",
    entries: [
      ["first-step", "まず", "Mazu", "First", "முதலில்", "まず、窓を開けます。", "Mazu, mado o akemasu.", "First, I will open the window."],
      ["after-that", "その後", "Sono ato", "After that", "அதற்குப் பிறகு", "その後、買い物に行きます。", "Sono ato, kaimono ni ikimasu.", "After that, I will go shopping."],
      ["laundry", "洗濯します", "Sentaku shimasu", "Do laundry", "துணி துவைப்பேன்", "午前中に洗濯します。", "Gozenchuu ni sentaku shimasu.", "I will do the laundry in the morning."],
      ["cleaning", "掃除します", "Souji shimasu", "Clean up", "சுத்தம் செய்வேன்", "部屋を掃除します。", "Heya o souji shimasu.", "I will clean the room."],
    ],
    turns: [
      ["Housemate", "今日は何をしますか。", "Kyou wa nani o shimasu ka?", "What will you do today?"],
      ["You", "まず洗濯します。その後、部屋を掃除します。", "Mazu sentaku shimasu. Sono ato, heya o souji shimasu.", "First I will do the laundry. After that I will clean the room."],
    ],
    checks: [
      "Which word is used before the action that starts a sequence?",
      "Which expression moves your listener from the first action to the following action?",
      "Which activity means washing the clothes?",
      "Which activity means cleaning the room instead of washing clothes?",
    ],
  },
];

const work: Scenario[] = [
  {
    id: "task-deadline", title: "Clarifying a work deadline",
    context: "Distinguish made, which marks how long an action continues, from made ni, which sets the deadline for completing an action. Shimekiri is a deadline, while teishutsu names an act of submission.",
    entries: [
      ["deadline", "締め切り", "Shimekiri", "Deadline", "காலக்கெடு", "締め切りはいつですか。", "Shimekiri wa itsu desu ka?", "When is the deadline?"],
      ["by-friday", "金曜日までに", "Kin'youbi made ni", "By Friday", "வெள்ளிக்கிழமைக்குள்", "金曜日までに送ります。", "Kin'youbi made ni okurimasu.", "I will send it by Friday."],
      ["submit", "提出します", "Teishutsu shimasu", "Submit", "சமர்ப்பிப்பேன்", "明日、書類を提出します。", "Ashita, shorui o teishutsu shimasu.", "I will submit the documents tomorrow."],
      ["in-progress", "作業中", "Sagyou chuu", "Work in progress", "பணி நடைபெற்றுக்கொண்டிருக்கிறது", "資料はまだ作業中です。", "Shiryou wa mada sagyou chuu desu.", "I am still working on the materials."],
    ],
    turns: [
      ["You", "締め切りはいつですか。資料はまだ作業中です。", "Shimekiri wa itsu desu ka? Shiryou wa mada sagyou chuu desu.", "When is the deadline? I'm still working on the materials."],
      ["Colleague", "金曜日までに提出してください。", "Kin'youbi made ni teishutsu shite kudasai.", "Please submit them by Friday."],
    ],
    checks: [
      "Which noun refers to the latest allowed submission time?",
      "Which expression means the work must be completed no later than Friday?",
      "Which verb names the action of formally handing in the documents?",
      "Which phrase describes work that is underway and will be finished later?",
    ],
  },
  {
    id: "asking-colleague", title: "Asking a colleague for help",
    context: "Use tetsudatte moraemasu ka when you want help. The te-form plus itadakemasu ka is a more deferential way to ask the listener to do something.",
    entries: [
      ["could-you-help", "手伝ってもらえますか", "Tetsudatte moraemasu ka", "Could you help me?", "எனக்கு உதவ முடியுமா?", "この作業を手伝ってもらえますか。", "Kono sagyou o tetsudatte moraemasu ka?", "Could you help me with this task?"],
      ["confirm", "確認", "Kakunin", "Confirmation or checking", "சரிபார்ப்பு", "確認をお願いします。", "Kakunin o onegai shimasu.", "Please check it."],
      ["copy", "コピー", "Kopii", "Copy", "நகல்", "コピーを一部お願いします。", "Kopii o ichibu onegai shimasu.", "One copy, please."],
      ["in-a-moment", "少し後で", "Sukoshi ato de", "A little later", "சற்றுப் பிறகு", "少し後で見ます。", "Sukoshi ato de mimasu.", "I will look a little later."],
    ],
    turns: [
      ["You", "すみません、この書類の確認をお願いできますか。", "Sumimasen, kono shorui no kakunin o onegai dekimasu ka?", "Excuse me, could I ask you to check this document?"],
      ["Colleague", "はい。少し後で見ます。", "Hai. Sukoshi ato de mimasu.", "Yes. I will look a little later."],
    ],
    checks: [
      "Which question directly asks a colleague to help you?",
      "You want the colleague to verify the details. Which noun names that action?",
      "Which word names a duplicate of the printed document?",
      "Your colleague is busy now but can look shortly. Which expression communicates the delay?",
    ],
  },
  {
    id: "office-absence", title: "Sending an absence message",
    context: "When telling colleagues about an absence, give only the necessary details, say when you expect to be back, and use renraku for contacting someone.",
    entries: [
      ["not-feeling-well", "体調が悪い", "Taichou ga warui", "I am feeling unwell", "உடல்நலம் சரியில்லை", "今日は体調が悪いです。", "Kyou wa taichou ga warui desu.", "I am feeling unwell today."],
      ["take-a-day-off", "休みます", "Yasumimasu", "Take time off", "விடுப்பு எடுப்பேன்", "今日は仕事を休みます。", "Kyou wa shigoto o yasumimasu.", "I will take today off work."],
      ["contact", "連絡", "Renraku", "Contact or message", "தொடர்பு", "午後に連絡します。", "Gogo ni renraku shimasu.", "I will get in touch in the afternoon."],
      ["next-day", "翌日", "Yokujitsu", "The following day", "அடுத்த நாள்", "翌日に返事をします。", "Yokujitsu ni henji o shimasu.", "I will reply the following day."],
    ],
    turns: [
      ["Employee", "体調が悪いので、今日は休みます。午後に連絡します。", "Taichou ga warui node, kyou wa yasumimasu. Gogo ni renraku shimasu.", "I am feeling unwell, so I will take today off. I will get in touch this afternoon."],
      ["Manager", "分かりました。お大事に。", "Wakarimashita. Odaiji ni.", "Understood. Take care."],
    ],
    checks: [
      "Which phrase gives a general description of how you feel without naming a diagnosis?",
      "Which verb tells your manager that you are taking the day off?",
      "Which word refers to getting in touch with someone?",
      "Which word identifies the day after a date or event already mentioned?",
    ],
  },
];

const kana: Scenario[] = [
  {
    id: "hiragana-sounds", title: "Reading the sa row",
    context: "Read さ し す せ そ as sa, shi, su, se, so. Notice the irregular shi sound and practise finding these signs in whole words.",
    entries: [
      ["umbrella", "かさ", "Kasa", "Umbrella", "குடை", "かさを持ちます。", "Kasa o mochimasu.", "I will take an umbrella."],
      ["salt", "しお", "Shio", "Salt", "உப்பு", "しおを少し入れます。", "Shio o sukoshi iremasu.", "I put in a little salt."],
      ["sushi", "すし", "Sushi", "Sushi", "சுஷி", "すしを食べます。", "Sushi o tabemasu.", "I eat sushi."],
      ["sky", "そら", "Sora", "Sky", "வானம்", "そらが青いです。", "Sora ga aoi desu.", "The sky is blue."],
    ],
    turns: [
      ["Friend", "雨が降りそうです。", "Ame ga furisou desu.", "It looks like it will rain."],
      ["You", "そうですね。かさを持ちます。", "Sou desu ne. Kasa o mochimasu.", "It does. I'll take an umbrella."],
    ],
    checks: ["Which word ends in さ and names something to take in the rain?", "Which word begins with し and names a seasoning?", "Which word puts す and し together to name a food?", "Which word starts with そ and names what you see overhead?"],
  },
  {
    id: "kana-small-tsu", title: "Reading small tsu",
    context: "A small っ or ッ marks a brief stop before the following consonant. Romanisation doubles that consonant, as in kitte. A full-sized つ represents the sound tsu.",
    entries: [
      ["stamp", "きって", "Kitte", "Postage stamp", "அஞ்சல் தலை", "きってを買います。", "Kitte o kaimasu.", "I will buy a postage stamp."],
      ["cup", "カップ", "Kappu", "Cup", "கோப்பை", "カップを洗います。", "Kappu o araimasu.", "I wash the cup."],
      ["magazine", "ざっし", "Zasshi", "Magazine", "இதழ்", "ざっしを読みます。", "Zasshi o yomimasu.", "I read a magazine."],
      ["school", "がっこう", "Gakkou", "School", "பள்ளி", "がっこうへ行きます。", "Gakkou e ikimasu.", "I go to school."],
    ],
    turns: [
      ["Customer", "きってはありますか。", "Kitte wa arimasu ka?", "Do you have any postage stamps?"],
      ["Shopkeeper", "はい。ざっしの棚の横にあります。", "Hai. Zasshi no tana no yoko ni arimasu.", "Yes. They are next to the magazine shelf."],
    ],
    checks: ["Which item is pronounced with a hold before t and goes on a letter?", "Which item uses katakana small ッ before a p sound?", "Which item uses small っ before し and is something you read?", "Which word has a doubled k and a long final vowel?"],
  },
  {
    id: "katakana-loanwords", title: "Reading long vowels on a café menu",
    context: "Katakana often writes borrowed words. The mark ー extends the preceding vowel. Read コーヒー with long o and i sounds, and ケーキ with a long e.",
    entries: [
      ["coffee", "コーヒー", "Koohii", "Coffee", "காப்பி", "コーヒーを一杯お願いします。", "Koohii o ippai onegai shimasu.", "A cup of coffee, please."],
      ["cake", "ケーキ", "Keeki", "Cake", "கேக்", "ケーキもお願いします。", "Keeki mo onegai shimasu.", "Cake as well, please."],
      ["juice", "ジュース", "Juusu", "Juice", "பழச்சாறு", "ジュースを飲みます。", "Juusu o nomimasu.", "I will drink juice."],
      ["ice-cream", "アイスクリーム", "Aisukuriimu", "Ice cream", "பனிக்கூழ்", "アイスクリームを二つください。", "Aisukuriimu o futatsu kudasai.", "Two ice creams, please."],
    ],
    turns: [
      ["Server", "お飲み物は何にしますか。", "Onomimono wa nani ni shimasu ka?", "What would you like to drink?"],
      ["Guest", "コーヒーをお願いします。ケーキも一つください。", "Koohii o onegai shimasu. Keeki mo hitotsu kudasai.", "Coffee, please. And one piece of cake."],
    ],
    checks: ["Which menu item has two long-vowel marks?", "Which dessert has a long e sound immediately after k?", "Which drink begins with the compact sound ジュ followed by a long vowel?", "Which frozen dessert ends with a long i in クリーム?"],
  },
];

const counts: Scenario[] = [
  {
    id: "counting-cups", title: "Ordering drinks with hai",
    context: "Use hai to count cupfuls of drinks. The first three forms sound like ippai, nihai, and sanbai. Listen for p, h, and b in these forms.",
    entries: [
      ["one-cup", "一杯", "Ippai", "One cupful", "ஒரு கோப்பை அளவு", "お茶を一杯ください。", "Ocha o ippai kudasai.", "One cup of tea, please."],
      ["two-cups", "二杯", "Nihai", "Two cupfuls", "இரண்டு கோப்பை அளவு", "コーヒーを二杯お願いします。", "Koohii o nihai onegai shimasu.", "Two cups of coffee, please."],
      ["three-cups", "三杯", "Sanbai", "Three cupfuls", "மூன்று கோப்பை அளவு", "水を三杯ください。", "Mizu o sanbai kudasai.", "Three glasses of water, please."],
      ["how-many-cups", "何杯", "Nanbai", "How many cupfuls?", "எத்தனை கோப்பை அளவு?", "何杯いりますか。", "Nanbai irimasu ka?", "How many cups do you need?"],
    ],
    turns: [
      ["Server", "コーヒーは何杯にしますか。", "Koohii wa nanbai ni shimasu ka?", "How many cups of coffee would you like?"],
      ["Customer", "二杯お願いします。", "Nihai onegai shimasu.", "Two cups, please."],
    ],
    checks: ["You are ordering just one drink. Which form of the counter do you use?", "You want one drink for each of two guests. Which form should you say?", "A table requests a glass for each of three guests. Which form fits?", "Which form lets you ask about the number without guessing it?"],
  },
  {
    id: "counting-books-and-bottles", title: "Counting books and bottles",
    context: "Satsu counts bound books. Hon counts long cylindrical things such as bottles and pens. The forms for one sound like issatsu and ippon.",
    entries: [
      ["one-book", "一冊", "Issatsu", "One bound book", "ஒரு புத்தகம்", "本を一冊借ります。", "Hon o issatsu karimasu.", "I will borrow one book."],
      ["two-books", "二冊", "Nisatsu", "Two bound books", "இரண்டு புத்தகங்கள்", "本を二冊読みました。", "Hon o nisatsu yomimashita.", "I read two books."],
      ["one-bottle", "一本", "Ippon", "One long item", "ஒரு நீளமான பொருள்", "水を一本ください。", "Mizu o ippon kudasai.", "One bottle of water, please."],
      ["three-bottles", "三本", "Sanbon", "Three long items", "மூன்று நீளமான பொருட்கள்", "ペンを三本買います。", "Pen o sanbon kaimasu.", "I will buy three pens."],
    ],
    turns: [
      ["Passenger", "水を一本ください。", "Mizu o ippon kudasai.", "One bottle of water, please."],
      ["Friend", "私は雑誌を一冊買います。", "Watashi wa zasshi o issatsu kaimasu.", "I am going to buy a magazine."],
    ],
    checks: ["You borrow one paperback. Which form counts it?", "You bought two hardcovers. Which counter form follows hon?", "You want one sealed bottle, not a pour into a glass. Which form should you say?", "You are buying three long pens. Which counter form fits?"],
  },
  {
    id: "counting-general", title: "Ordering items with the tsu counter",
    context: "The general counter is useful for objects such as apples and pieces of bread when you do not need a specific counter. Here you will practise hitotsu, futatsu, mittsu and ikutsu. Note the small pause in mittsu.",
    entries: [
      ["one-general-item", "一つ", "Hitotsu", "One item", "ஒரு பொருள்", "りんごを一つください。", "Ringo o hitotsu kudasai.", "One apple, please."],
      ["two-general-items", "二つ", "Futatsu", "Two items", "இரண்டு பொருட்கள்", "パンを二つお願いします。", "Pan o futatsu onegai shimasu.", "Two pieces of bread, please."],
      ["three-general-items", "三つ", "Mittsu", "Three items", "மூன்று பொருட்கள்", "これを三つ持っています。", "Kore o mittsu motte imasu.", "I have three of these."],
      ["how-many-general-items", "いくつ", "Ikutsu", "How many items?", "எத்தனை பொருட்கள்?", "いくつ買いますか。", "Ikutsu kaimasu ka?", "How many will you buy?"],
    ],
    turns: [
      ["Shopkeeper", "りんごはいくつにしますか。", "Ringo wa ikutsu ni shimasu ka?", "How many apples would you like?"],
      ["Shopper", "三つお願いします。", "Mittsu onegai shimasu.", "Three, please."],
    ],
    checks: ["You ask for a single apple. Which general counter form fits?", "You want one bun for you and another for your friend. Which form gives the total?", "You already have three pieces of the item. Which count can you use?", "You want to ask for the quantity of a general item. Which form can you say?"],
  },
];

const verbForms: Scenario[] = [
  {
    id: "polite-verb-check", title: "Saying what you do and did",
    context: "The four endings on taberu let you keep the same verb while changing time or polarity. Masu is polite affirmative nonpast, masen is negative nonpast, mashita is affirmative past, and masen deshita is negative past.",
    grammar: true,
    entries: [
      ["eat-polite", "食べます", "Tabemasu", "I eat or will eat", "சாப்பிடுவேன்", "朝はパンを食べます。", "Asa wa pan o tabemasu.", "I eat bread in the morning."],
      ["not-eat-polite", "食べません", "Tabemasen", "I do not or will not eat", "சாப்பிட மாட்டேன்", "肉は食べません。", "Niku wa tabemasen.", "I do not eat meat."],
      ["ate-polite", "食べました", "Tabemashita", "I ate", "சாப்பிட்டேன்", "昼にそばを食べました。", "Hiru ni soba o tabemashita.", "I ate soba for lunch."],
      ["did-not-eat-polite", "食べませんでした", "Tabemasen deshita", "I did not eat", "சாப்பிடவில்லை", "昨日は朝ご飯を食べませんでした。", "Kinou wa asagohan o tabemasen deshita.", "I did not eat breakfast yesterday."],
    ],
    turns: [
      ["Friend", "昨日、何を食べましたか。", "Kinou, nani o tabemashita ka?", "What did you eat yesterday?"],
      ["You", "そばを食べました。肉は食べませんでした。", "Soba o tabemashita. Niku wa tabemasen deshita.", "I ate soba. I did not eat meat."],
    ],
    checks: ["Select the polite form for a habit of eating.", "Select the polite form for generally avoiding this food.", "Select the form for a meal that you finished yesterday.", "Select the polite form for a meal that you skipped yesterday."],
  },
  {
    id: "polite-adjective-forms", title: "Describing how a meal tasted",
    context: "For an i-adjective like oishii, the past form changes its final i to katta. In the negative, replace the final i with kunai. Its past is kunakatta. Adding desu keeps each sentence polite.",
    grammar: true,
    entries: [
      ["tasty-now", "おいしいです", "Oishii desu", "It is delicious", "சுவையாக இருக்கிறது", "スープはおいしいです。", "Suupu wa oishii desu.", "The soup is delicious."],
      ["tasty-past", "おいしかったです", "Oishikatta desu", "It was delicious", "சுவையாக இருந்தது", "昨日のカレーはおいしかったです。", "Kinou no karee wa oishikatta desu.", "Yesterday's curry was delicious."],
      ["not-tasty-now", "おいしくないです", "Oishikunai desu", "It is not delicious", "சுவையாக இல்லை", "これはおいしくないです。", "Kore wa oishikunai desu.", "This does not taste good."],
      ["not-tasty-past", "おいしくなかったです", "Oishikunakatta desu", "It was not delicious", "சுவையாக இருக்கவில்லை", "昨日のスープはおいしくなかったです。", "Kinou no suupu wa oishikunakatta desu.", "Yesterday's soup did not taste good."],
    ],
    turns: [
      ["Friend", "昨日の夕ご飯はどうでしたか。", "Kinou no yuugohan wa dou deshita ka?", "How was yesterday's dinner?"],
      ["You", "カレーはおいしかったです。スープはおいしくなかったです。", "Karee wa oishikatta desu. Suupu wa oishikunakatta desu.", "The curry was delicious. The soup did not taste good."],
    ],
    checks: ["You praise the soup you are eating now. Which form fits?", "You praise the curry you ate last night. Which form fits?", "Which negative form describes food you are tasting now?", "Which form says a dish you had yesterday did not taste good?"],
  },
  {
    id: "informal-verb-forms", title: "Speaking casually about a trip",
    context: "With close friends, dictionary-form iku and negative ikanai are ordinary nonpast forms. In the past, iku has the special form itta, while the negative past is ikanakatta.",
    grammar: true,
    entries: [
      ["go-casual", "行く", "Iku", "Go or will go", "போவேன்", "明日、東京に行く。", "Ashita, Toukyou ni iku.", "I am going to Tokyo tomorrow."],
      ["not-go-casual", "行かない", "Ikanai", "Do not or will not go", "போக மாட்டேன்", "今日は行かない。", "Kyou wa ikanai.", "I will not go today."],
      ["went-casual", "行った", "Itta", "Went", "போனேன்", "昨日、図書館に行った。", "Kinou, toshokan ni itta.", "I went to the library yesterday."],
      ["did-not-go-casual", "行かなかった", "Ikanakatta", "Did not go", "போகவில்லை", "先週は京都に行かなかった。", "Senshuu wa Kyouto ni ikanakatta.", "I did not go to Kyoto last week."],
    ],
    turns: [
      ["Friend", "昨日、公園に行った？", "Kinou, kouen ni itta?", "Did you go to the park yesterday?"],
      ["You", "昨日は行かなかった。明日は行くよ。", "Kinou wa ikanakatta. Ashita wa iku yo.", "I did not go yesterday. I will go tomorrow."],
    ],
    checks: ["Which casual form says you are going tomorrow?", "Which form tells a friend you will skip today's outing?", "Which form confirms you went yesterday?", "Which form tells your friend yesterday's trip did not happen?"],
  },
];

const particles: Scenario[] = [
  {
    id: "place-ni-de", title: "Choosing ni or de for places",
    context: "Ni can mark a destination or where something exists. De marks where an activity takes place. E also marks the direction of movement and is written with the kana he.",
    grammar: true,
    entries: [
      ["station-arrival", "駅に着きます", "Eki ni tsukimasu", "Arrive at the station", "நிலையத்தைச் சென்றடைவேன்", "八時に駅に着きます。", "Hachiji ni eki ni tsukimasu.", "I will arrive at the station at eight."],
      ["station-waiting", "駅で待ちます", "Eki de machimasu", "Wait at the station", "நிலையத்தில் காத்திருப்பேன்", "友達を駅で待ちます。", "Tomodachi o eki de machimasu.", "I will wait for my friend at the station."],
      ["in-bag", "かばんの中にあります", "Kaban no naka ni arimasu", "It is inside the bag", "பையின் உள்ளே இருக்கிறது", "鍵はかばんの中にあります。", "Kagi wa kaban no naka ni arimasu.", "The key is inside the bag."],
      ["towards-north", "北へ進みます", "Kita e susumimasu", "Go north", "வடக்கு நோக்கிச் செல்வேன்", "ここから北へ進みます。", "Koko kara kita e susumimasu.", "From here, go north."],
    ],
    turns: [
      ["Friend", "何時に駅に着きますか。", "Nanji ni eki ni tsukimasu ka?", "When will you arrive at the station?"],
      ["You", "八時です。駅で待ちます。", "Hachiji desu. Eki de machimasu.", "At eight. I will wait at the station."],
    ],
    checks: ["Which phrase uses ni to mark where you arrive?", "Which phrase uses de to mark where an action takes place?", "Which phrase uses ni to mark where a stationary object exists?", "Which phrase uses e to point out your direction of movement?"],
  },
  {
    id: "wa-ga-context", title: "Marking a topic or identifying a subject",
    context: "Wa establishes what you are talking about and can contrast topics. Ga identifies the subject, for example in an answer to 'who came?' Ga also commonly marks the item wanted with an adjective such as hoshii.",
    grammar: true,
    entries: [
      ["topic-morning", "朝は静かです", "Asa wa shizuka desu", "As for mornings, it is quiet", "காலையில் அமைதியாக இருக்கிறது", "この通りは朝は静かです。", "Kono toori wa asa wa shizuka desu.", "This street is quiet in the morning."],
      ["subject-came", "田中さんが来ました", "Tanaka-san ga kimashita", "Tanaka is the one who came", "தனகாதான் வந்தார்", "先に田中さんが来ました。", "Saki ni Tanaka-san ga kimashita.", "Tanaka arrived first."],
      ["wanted-coffee", "コーヒーが欲しいです", "Koohii ga hoshii desu", "I want coffee", "எனக்குக் காப்பி வேண்டும்", "今はコーヒーが欲しいです。", "Ima wa koohii ga hoshii desu.", "Right now I want coffee."],
      ["contrast-weekdays", "平日は忙しいです", "Heijitsu wa isogashii desu", "I am busy on weekdays", "வேலை நாட்களில் வேலை அதிகம்", "平日は忙しいですが、週末は暇です。", "Heijitsu wa isogashii desu ga, shuumatsu wa hima desu.", "I am busy on weekdays, but free on weekends."],
    ],
    turns: [
      ["Colleague", "誰が来ましたか。", "Dare ga kimashita ka?", "Who came?"],
      ["You", "田中さんが来ました。", "Tanaka-san ga kimashita.", "Tanaka is the one who came."],
    ],
    checks: ["Which sentence sets mornings as the topic and describes their quietness?", "Which sentence directly answers who came?", "Which sentence uses ga with hoshii to identify what you want?", "Which sentence sets up a contrast between busy weekdays and free weekends?"],
  },
  {
    id: "particle-to-ya-mo", title: "Linking items in a list",
    context: "To links specific items in a complete list. Ya gives representative examples from a longer list. Mo marks an additional item with 'also'. No links a noun to its possessor or category.",
    grammar: true,
    entries: [
      ["closed-list", "パンと牛乳", "Pan to gyuunyuu", "Bread and milk", "ரொட்டியும் பாலும்", "パンと牛乳を買います。", "Pan to gyuunyuu o kaimasu.", "I will buy bread and milk."],
      ["example-list", "本や雑誌", "Hon ya zasshi", "Books, magazines, and the like", "புத்தகங்கள், இதழ்கள் போன்றவை", "本や雑誌を読みます。", "Hon ya zasshi o yomimasu.", "I read books, magazines and similar things."],
      ["also-fruit", "果物も", "Kudamono mo", "Fruit as well", "பழங்களும்", "果物も買います。", "Kudamono mo kaimasu.", "I will buy fruit as well."],
      ["friends-book", "友達の本", "Tomodachi no hon", "A friend's book", "நண்பரின் புத்தகம்", "これは友達の本です。", "Kore wa tomodachi no hon desu.", "This is my friend's book."],
    ],
    turns: [
      ["Friend", "何を買いますか。", "Nani o kaimasu ka?", "What are you buying?"],
      ["You", "パンと牛乳を買います。果物も買います。", "Pan to gyuunyuu o kaimasu. Kudamono mo kaimasu.", "I will buy bread and milk. I'll buy fruit as well."],
    ],
    checks: ["Which phrase names exactly the two grocery items joined by to?", "Which phrase lists a few typical reading materials without claiming to list them all?", "Which phrase adds fruit to items already mentioned?", "Which phrase uses no to show who owns the book?"],
  },
];

const emergencies: Scenario[] = [
  {
    id: "urgent-help", title: "Getting help in an emergency",
    context: "Say what you need directly. Tasukete kudasai asks for help, and yonde kudasai asks someone to call a named person or service. This lesson practises Japanese wording.",
    entries: [
      ["please-help", "助けてください", "Tasukete kudasai", "Please help me", "தயவுசெய்து உதவுங்கள்", "すみません、助けてください。", "Sumimasen, tasukete kudasai.", "Excuse me, please help me."],
      ["call-ambulance", "救急車を呼んでください", "Kyuukyuusha o yonde kudasai", "Please call an ambulance", "தயவுசெய்து அவசர ஊர்தியை அழையுங்கள்", "すぐに救急車を呼んでください。", "Sugu ni kyuukyuusha o yonde kudasai.", "Please call an ambulance right away."],
      ["call-police", "警察を呼んでください", "Keisatsu o yonde kudasai", "Please call the police", "தயவுசெய்து காவல்துறையை அழையுங்கள்", "警察を呼んでください。", "Keisatsu o yonde kudasai.", "Please call the police."],
      ["fire", "火事です", "Kaji desu", "There is a fire", "தீ விபத்து ஏற்பட்டுள்ளது", "向こうの建物が火事です。", "Mukou no tatemono ga kaji desu.", "The building over there is on fire."],
    ],
    turns: [
      ["You", "助けてください。救急車を呼んでください。", "Tasukete kudasai. Kyuukyuusha o yonde kudasai.", "Please help. Please call an ambulance."],
      ["Bystander", "分かりました。すぐに呼びます。", "Wakarimashita. Sugu ni yobimasu.", "Understood. I will call right away."],
    ],
    checks: ["Which phrase asks the person directly for immediate help?", "Which request names an ambulance?", "Which request names the police?", "Which statement tells the listener that there is a fire?"],
  },
  {
    id: "explaining-injury", title: "Saying where you are hurt",
    context: "With ga itai desu, name the body part that hurts. Use kara with the time the pain started. If you cannot answer a question, ask for a repeat rather than guessing.",
    entries: [
      ["arm-hurts", "腕が痛いです", "Ude ga itai desu", "My arm hurts", "என் கை வலிக்கிறது", "右の腕が痛いです。", "Migi no ude ga itai desu.", "My right arm hurts."],
      ["ankle-hurts", "足首が痛いです", "Ashikubi ga itai desu", "My ankle hurts", "என் கணுக்கால் வலிக்கிறது", "歩くと足首が痛いです。", "Aruku to ashikubi ga itai desu.", "My ankle hurts when I walk."],
      ["fell-over", "転びました", "Korobimashita", "I fell over", "கீழே விழுந்தேன்", "階段で転びました。", "Kaidan de korobimashita.", "I fell on the stairs."],
      ["from-this-morning", "今朝から", "Kesa kara", "Since this morning", "இன்று காலையிலிருந்து", "今朝から足首が痛いです。", "Kesa kara ashikubi ga itai desu.", "My ankle has hurt since this morning."],
    ],
    turns: [
      ["Clinician", "どこが痛いですか。", "Doko ga itai desu ka?", "Where does it hurt?"],
      ["Patient", "今朝、転びました。足首が痛いです。", "Kesa, korobimashita. Ashikubi ga itai desu.", "I fell this morning. My ankle hurts."],
    ],
    checks: ["Which phrase is for pain in the arm?", "Which phrase is for pain where the foot meets the leg?", "Which verb states that you had a fall?", "Which expression identifies this morning as the start time?"],
  },
  {
    id: "pharmacy-clarification", title: "Asking a pharmacist to clarify a label",
    context: "Ask the pharmacist to clarify a label instead of inferring a schedule. Learn how to ask when to take something and to request written instructions.",
    entries: [
      ["medicine", "薬", "Kusuri", "Medicine", "மருந்து", "この薬について教えてください。", "Kono kusuri ni tsuite oshiete kudasai.", "Please tell me about this medicine."],
      ["when-dose", "いつ飲みますか", "Itsu nomimasu ka", "When do I take it?", "எப்போது எடுத்துக்கொள்ள வேண்டும்?", "この薬はいつ飲みますか。", "Kono kusuri wa itsu nomimasu ka?", "When should I take this medicine?"],
      ["after-meals", "食後", "Shokugo", "After a meal", "உணவுக்குப் பிறகு", "食後という意味ですか。", "Shokugo to iu imi desu ka?", "Does it mean after a meal?"],
      ["instructions", "説明書", "Setsumeisho", "Written instructions", "வழிமுறைகள் அடங்கிய தாள்", "説明書はありますか。", "Setsumeisho wa arimasu ka?", "Are there written instructions?"],
    ],
    turns: [
      ["Customer", "この薬はいつ飲みますか。説明書はありますか。", "Kono kusuri wa itsu nomimasu ka? Setsumeisho wa arimasu ka?", "When should I take this medicine? Are there written instructions?"],
      ["Pharmacist", "この説明書に書いてあります。一緒に確認しましょう。", "Kono setsumeisho ni kaite arimasu. Issho ni kakunin shimashou.", "It is written in these instructions. Let's check together."],
    ],
    checks: ["Which word identifies the product you are asking the pharmacist about?", "Which question asks the pharmacist to clarify the time you should take it?", "Which expression identifies the time after a meal?", "Which word asks about the document describing how to use the product?"],
  },
];

const calendar: Scenario[] = [
  {
    id: "clock-time", title: "Reading the time on an invitation",
    context: "Attach ji to the hour. Four is yoji instead of yonji, seven is shichiji, and nine is kuji. Han after the hour means half past.",
    entries: [
      ["four-oclock", "四時", "Yoji", "Four o'clock", "நான்கு மணி", "四時に始まります。", "Yoji ni hajimarimasu.", "It starts at four."],
      ["seven-oclock", "七時", "Shichiji", "Seven o'clock", "ஏழு மணி", "七時に家に帰ります。", "Shichiji ni ie ni kaerimasu.", "I go home at seven."],
      ["nine-oclock", "九時", "Kuji", "Nine o'clock", "ஒன்பது மணி", "開店は九時です。", "Kaiten wa kuji desu.", "The shop opens at nine."],
      ["nine-thirty", "九時半", "Kuji han", "Half past nine", "ஒன்பதரை மணி", "九時半に待ち合わせましょう。", "Kuji han ni machiawasemashou.", "Let's meet at half past nine."],
    ],
    turns: [
      ["Colleague", "明日は九時半に集まりますか。", "Ashita wa kuji han ni atsumarimasu ka?", "Are we meeting at half past nine tomorrow?"],
      ["You", "九時に集まります。九時半に会議が始まります。", "Kuji ni atsumarimasu. Kuji han ni kaigi ga hajimarimasu.", "We meet at nine. The meeting starts at half past nine."],
    ],
    checks: ["Which time sounds like yoji with no n sound?", "Which time reads shichiji, with shichi for seven?", "Which time refers to 9:00 with no added minutes?", "Which expression refers to half an hour after nine?"],
  },
  {
    id: "calendar-day-readings", title: "Reading irregular dates",
    context: "Date readings can differ from plain numbers. Tsuitachi is the first day of a month, futsuka is the second, yokka is the fourth, and hatsuka is the twentieth.",
    entries: [
      ["first-of-month", "一日", "Tsuitachi", "First day of a month", "மாதத்தின் முதல் நாள்", "六月一日に始まります。", "Rokugatsu tsuitachi ni hajimarimasu.", "It begins on June first."],
      ["second-of-month", "二日", "Futsuka", "Second day of a month", "மாதத்தின் இரண்டாம் நாள்", "八月二日に帰ります。", "Hachigatsu futsuka ni kaerimasu.", "I will return on August second."],
      ["fourth-of-month", "四日", "Yokka", "Fourth day of a month", "மாதத்தின் நான்காம் நாள்", "三月四日に会います。", "Sangatsu yokka ni aimasu.", "We will meet on March fourth."],
      ["twentieth-of-month", "二十日", "Hatsuka", "Twentieth day of a month", "மாதத்தின் இருபதாம் நாள்", "五月二十日に届きます。", "Gogatsu hatsuka ni todokimasu.", "It arrives on May twentieth."],
    ],
    turns: [
      ["Clerk", "六月二日の予約ですね。", "Rokugatsu futsuka no yoyaku desu ne.", "Your reservation is for June second, right?"],
      ["Customer", "いいえ、六月一日です。", "Iie, rokugatsu tsuitachi desu.", "No, it is June first."],
    ],
    checks: ["Which of these dates is read tsuitachi when it is the first day on a calendar?", "Which date should the clerk read as futsuka?", "Which date would be March 4 if it followed sangatsu?", "Which irregular date reading is hatsuka?"],
  },
  {
    id: "relative-time", title: "Scheduling across weeks and months",
    context: "Relative time words are anchored to the day of speaking. Senshuu is last week and raishuu is next week. For months, use kongetsu for this month and raigetsu for next month.",
    entries: [
      ["last-week", "先週", "Senshuu", "Last week", "சென்ற வாரம்", "先週、引っ越しました。", "Senshuu, hikkoshimashita.", "I moved house last week."],
      ["next-week", "来週", "Raishuu", "Next week", "அடுத்த வாரம்", "来週また会いましょう。", "Raishuu mata aimashou.", "Let's meet again next week."],
      ["this-month", "今月", "Kongetsu", "This month", "இந்த மாதம்", "今月は忙しいです。", "Kongetsu wa isogashii desu.", "I am busy this month."],
      ["next-month", "来月", "Raigetsu", "Next month", "அடுத்த மாதம்", "来月、旅行します。", "Raigetsu, ryokou shimasu.", "I will travel next month."],
    ],
    turns: [
      ["Friend", "来週、会えますか。", "Raishuu, aemasu ka?", "Can we meet next week?"],
      ["You", "今月は忙しいです。来月なら会えます。", "Kongetsu wa isogashii desu. Raigetsu nara aemasu.", "I am busy this month. I can meet next month."],
    ],
    checks: ["Which word points to the week immediately before this one?", "Which word proposes a meeting during the upcoming week?", "Which word means the month we are in right now?", "Which word moves the plan to the following month?"],
  },
];

const kanaPatterns: Scenario[] = [
  {
    id: "voiced-kana", title: "Reading voiced kana marks",
    context: "Two small strokes mark voicing in common kana pairs, such as か and が, さ and ざ, and た and だ. Use the words below to notice where that change happens.",
    entries: [
      ["mirror", "かがみ", "Kagami", "Mirror", "கண்ணாடி", "かがみを見ます。", "Kagami o mimasu.", "I look in the mirror."],
      ["cushion", "ざぶとん", "Zabuton", "Floor cushion", "தரையில் அமரும் மெத்தை", "ざぶとんに座ります。", "Zabuton ni suwarimasu.", "I sit on a floor cushion."],
      ["letter", "てがみ", "Tegami", "Letter", "கடிதம்", "てがみを書きます。", "Tegami o kakimasu.", "I write a letter."],
      ["exit", "でぐち", "Deguchi", "Exit", "வெளியேறும் வழி", "でぐちはこちらです。", "Deguchi wa kochira desu.", "The exit is this way."],
    ],
    turns: [
      ["Visitor", "すみません、でぐちはどこですか。", "Sumimasen, deguchi wa doko desu ka?", "Excuse me, where is the exit?"],
      ["Host", "こちらです。大きなかがみの右です。", "Kochira desu. Ookina kagami no migi desu.", "This way. It's to the right of the large mirror."],
    ],
    checks: ["Which word lets you compare the unvoiced か and the voiced が side by side?", "Which word begins with voiced ざ before naming something you sit on?", "Which word uses a voiced g sound in a word for something mailed?", "Which place label begins with で and also contains voiced ぐ?"],
  },
  {
    id: "kana-small-y", title: "Reading combined sounds with small ya, yu and yo",
    context: "A small ゃ, ゅ, or ょ joins with the preceding i-row character to form a combined sound. Compare しゃ in shashin, しゅ in shukudai, and きょ in kyoka.",
    entries: [
      ["photo", "しゃしん", "Shashin", "Photo", "புகைப்படம்", "しゃしんを撮ります。", "Shashin o torimasu.", "I will take a photo."],
      ["homework", "しゅくだい", "Shukudai", "Homework", "வீட்டுப்பாடம்", "しゅくだいを出しました。", "Shukudai o dashimashita.", "I handed in my homework."],
      ["permission", "きょか", "Kyoka", "Permission", "அனுமதி", "撮影にはきょかが必要です。", "Satsuei ni wa kyoka ga hitsuyou desu.", "Permission is required for taking photos."],
      ["hospital", "びょういん", "Byouin", "Hospital", "மருத்துவமனை", "びょういんへ行きます。", "Byouin e ikimasu.", "I am going to the hospital."],
    ],
    turns: [
      ["Visitor", "ここでしゃしんを撮ってもいいですか。", "Koko de shashin o totte mo ii desu ka?", "May I take photos here?"],
      ["Staff", "ここではきょかが必要です。", "Koko de wa kyoka ga hitsuyou desu.", "You need permission here."],
    ],
    checks: ["Which word starts with sh plus small ya and means a picture from a camera?", "Which word starts with sh plus small yu and names work assigned for home?", "Which word uses kyo for asking permission?", "Which location begins with byou, including a small yo and a long vowel?"],
  },
  {
    id: "katakana-signs", title: "Recognising katakana signs in town",
    context: "Look for katakana on shop and building signs. A middle dot is sometimes used between borrowed words. These signs show long vowels, loanwords and the voiced character ビ.",
    entries: [
      ["supermarket", "スーパー", "Suupaa", "Supermarket", "பல்பொருள் அங்காடி", "スーパーで野菜を買います。", "Suupaa de yasai o kaimasu.", "I buy vegetables at the supermarket."],
      ["convenience-store", "コンビニ", "Konbini", "Convenience store", "வசதிக் கடை", "コンビニで水を買います。", "Konbini de mizu o kaimasu.", "I buy water at the convenience store."],
      ["elevator", "エレベーター", "Erebeetaa", "Elevator", "மின்தூக்கி", "エレベーターで三階に行きます。", "Erebeetaa de sangai ni ikimasu.", "I take the elevator to the third floor."],
      ["parking-sign", "パーキング", "Paakingu", "Parking", "வாகன நிறுத்தம்", "パーキングは建物の裏です。", "Paakingu wa tatemono no ura desu.", "Parking is behind the building."],
    ],
    turns: [
      ["Visitor", "コンビニはどこにありますか。", "Konbini wa doko ni arimasu ka?", "Where is the convenience store?"],
      ["Local", "パーキングの向かいにあります。", "Paakingu no mukai ni arimasu.", "It is opposite the parking area."],
    ],
    checks: ["Which store name is shortened in Japanese and contains two long-vowel marks?", "Which shop sign ends in ニ and names a convenience store?", "Which sign directs you to a lift for travel between floors?", "Which borrowed sign tells you where you can leave a car?"],
  },
];

const comparisons: Scenario[] = [
  {
    id: "compare-prices", title: "Comparing two prices",
    context: "In A yori B no hou ga, A is the baseline and B is what you describe. Use docchi ga or dochira ga to ask which of two choices has the property.",
    grammar: true,
    entries: [
      ["cheaper-one", "こちらのほうが安いです", "Kochira no hou ga yasui desu", "This one is cheaper", "இது விலை குறைவானது", "こちらのほうが少し安いです。", "Kochira no hou ga sukoshi yasui desu.", "This one is a little cheaper."],
      ["than-that-one", "あれより", "Are yori", "Than that one over there", "அங்குள்ளதைவிட", "これはあれより安いです。", "Kore wa are yori yasui desu.", "This is cheaper than that one."],
      ["same-price", "同じ値段", "Onaji nedan", "Same price", "ஒரே விலை", "二つとも同じ値段です。", "Futatsu tomo onaji nedan desu.", "They both cost the same."],
      ["which-cheaper", "どちらが安いですか", "Dochira ga yasui desu ka", "Which is cheaper?", "எது விலை குறைவானது?", "赤いのと青いのでは、どちらが安いですか。", "Akai no to aoi no de wa, dochira ga yasui desu ka?", "Which costs less, the red one or the blue one?"],
    ],
    turns: [["Shopper", "この二つでは、どちらが安いですか。", "Kono futatsu de wa, dochira ga yasui desu ka?", "Which of these two is cheaper?"], ["Clerk", "こちらのほうが安いです。", "Kochira no hou ga yasui desu.", "This one is cheaper."]],
    checks: ["Which answer identifies this item as the less expensive choice?", "Which expression sets the item over there as the baseline?", "Which expression tells you that there is no price difference?", "Which question asks which of two options costs less?"],
  },
  {
    id: "compare-travel-time", title: "Comparing ways to get somewhere",
    context: "Hayai can mean early or fast, depending on the character and context. When comparing routes, kakarimasu describes the time required and onaji gurai means roughly the same.",
    grammar: true,
    entries: [
      ["train-faster", "電車のほうが速いです", "Densha no hou ga hayai desu", "The train is faster", "ரயில் வேகமானது", "バスより電車のほうが速いです。", "Basu yori densha no hou ga hayai desu.", "The train is faster than the bus."],
      ["takes-longer", "時間がかかります", "Jikan ga kakarimasu", "It takes time", "நேரம் எடுக்கும்", "歩くともっと時間がかかります。", "Aruku to motto jikan ga kakarimasu.", "Walking will take longer."],
      ["roughly-the-same", "同じぐらい", "Onaji gurai", "About the same", "சுமார் ஒரே அளவு", "どちらも同じぐらいです。", "Dochira mo onaji gurai desu.", "They are about the same."],
      ["nearest", "一番近い", "Ichiban chikai", "Nearest", "மிக அருகிலுள்ள", "ここから一番近い停留所はどこですか。", "Koko kara ichiban chikai teiryuujo wa doko desu ka?", "Where is the closest stop from here?"],
    ],
    turns: [["Traveller", "バスと電車では、どちらが速いですか。", "Basu to densha de wa, dochira ga hayai desu ka?", "Which is faster, the bus or train?"], ["Local", "今は電車のほうが速いです。", "Ima wa densha no hou ga hayai desu.", "Right now, the train is faster."]],
    checks: ["Which phrase favours the train for speed?", "Which phrase describes the time cost of getting there?", "Which answer signals that any difference is small?", "Which adjective phrase identifies the closest stop out of several?"],
  },
  {
    id: "preferences-among-many", title: "Saying which option you prefer",
    context: "Use no naka de to introduce a set of choices and ichiban for the top choice within it. Hou ga suki compares two options, while dochira mo suki accepts both.",
    grammar: true,
    entries: [
      ["among-these", "この中で", "Kono naka de", "Among these", "இவற்றில்", "この中で何が一番好きですか。", "Kono naka de nani ga ichiban suki desu ka?", "Which of these do you like best?"],
      ["like-best", "一番好きです", "Ichiban suki desu", "I like it best", "எனக்கு இது மிகவும் பிடிக்கும்", "この中では猫が一番好きです。", "Kono naka de wa neko ga ichiban suki desu.", "Of these, I like cats best."],
      ["prefer-tea", "お茶のほうが好きです", "Ocha no hou ga suki desu", "I prefer tea", "எனக்குத் தேநீர் அதிகம் பிடிக்கும்", "コーヒーよりお茶のほうが好きです。", "Koohii yori ocha no hou ga suki desu.", "I prefer tea to coffee."],
      ["like-both", "どちらも好きです", "Dochira mo suki desu", "I like both", "இரண்டும் எனக்குப் பிடிக்கும்", "紅茶と緑茶はどちらも好きです。", "Koucha to ryokucha wa dochira mo suki desu.", "I like both black and green tea."],
    ],
    turns: [["Host", "お茶とコーヒーでは、どちらが好きですか。", "Ocha to koohii de wa, dochira ga suki desu ka?", "Which do you prefer, tea or coffee?"], ["Guest", "どちらも好きですが、お茶のほうが好きです。", "Dochira mo suki desu ga, ocha no hou ga suki desu.", "I like both, but I prefer tea."]],
    checks: ["Which phrase limits the discussion to the options shown?", "Which phrase ranks one item at the top of a set?", "Which response states tea as your preference?", "Which phrase says that both choices appeal to you?"],
  },
];

const publicRules: Scenario[] = [
  {
    "id": "photo-permission",
    "title": "Ask before taking a photo",
    "context": "Attach mo ii desu ka to the te-form to ask permission. A clear refusal may use te wa ikemasen.",
    "entries": [
      [
        "ask-photo",
        "写真を撮ってもいいですか",
        "Shashin o totte mo ii desu ka",
        "May I take a photo?",
        "படம் எடுக்கலாமா?",
        "ここで写真を撮ってもいいですか。",
        "Koko de shashin o totte mo ii desu ka.",
        "May I take a photo here?"
      ],
      [
        "photo-prohibited",
        "撮影禁止",
        "Satsuei kinshi",
        "No photography",
        "படம் எடுக்கத் தடை",
        "この部屋は撮影禁止です。",
        "Kono heya wa satsuei kinshi desu.",
        "No photography is allowed in this room."
      ],
      [
        "without-flash",
        "フラッシュなしで",
        "Furasshu nashi de",
        "Without flash",
        "ஃபிளாஷ் இல்லாமல்",
        "フラッシュなしでお願いします。",
        "Furasshu nashi de onegai shimasu.",
        "Without flash, please."
      ],
      [
        "permission-given",
        "撮ってもかまいません",
        "Totte mo kamaimasen",
        "You may take a photo",
        "படம் எடுக்கலாம்",
        "外なら撮ってもかまいません。",
        "Soto nara totte mo kamaimasen.",
        "Outside, you may take a photo."
      ]
    ],
    "turns": [
      [
        "Visitor",
        "ここで写真を撮ってもいいですか。",
        "Koko de shashin o totte mo ii desu ka.",
        "May I take a photo here?"
      ],
      [
        "Attendant",
        "フラッシュなしなら、撮ってもかまいません。",
        "Furasshu nashi nara, totte mo kamaimasen.",
        "You may take a photo if you do not use flash."
      ]
    ],
    "checks": [
      "Which question asks for permission before using a camera?",
      "Which notice prohibits photography entirely?",
      "Which instruction allows taking a picture but specifies no flash?",
      "Which expression gives the visitor permission to take the photo?"
    ]
  },
  {
    "id": "public-signs",
    "title": "Read rules at an entrance",
    "context": "Kinshi means prohibited. Senyou means reserved for a particular purpose or group. Check the whole sign before entering.",
    "entries": [
      [
        "no-entry",
        "立入禁止",
        "Tachiiri kinshi",
        "No entry",
        "உள்ளே செல்லத் தடை",
        "工事中のため、立入禁止です。",
        "Koujichuu no tame, tachiiri kinshi desu.",
        "No entry due to construction."
      ],
      [
        "staff-only",
        "関係者専用",
        "Kankeisha senyou",
        "For authorised personnel only",
        "அங்கீகரிக்கப்பட்ட பணியாளர்களுக்கு மட்டும்",
        "この入口は関係者専用です。",
        "Kono iriguchi wa kankeisha senyou desu.",
        "This entrance is for authorised personnel only."
      ],
      [
        "take-shoes-off",
        "靴を脱いでください",
        "Kutsu o nuide kudasai",
        "Please take off your shoes",
        "தயவுசெய்து காலணிகளைக் கழற்றுங்கள்",
        "ここで靴を脱いでください。",
        "Koko de kutsu o nuide kudasai.",
        "Please take off your shoes here."
      ],
      [
        "quiet-please",
        "静かにしてください",
        "Shizuka ni shite kudasai",
        "Please be quiet",
        "தயவுசெய்து அமைதியாக இருங்கள்",
        "図書館では静かにしてください。",
        "Toshokan de wa shizuka ni shite kudasai.",
        "Please be quiet in the library."
      ]
    ],
    "turns": [
      [
        "Visitor",
        "この入口から入れますか。",
        "Kono iriguchi kara hairemasu ka.",
        "Can we enter through this door?"
      ],
      [
        "Guard",
        "そこは関係者専用です。",
        "Soko wa kankeisha senyou desu.",
        "That entrance is for authorised personnel only."
      ]
    ],
    "checks": [
      "Which warning means you should not go beyond the barrier?",
      "Which label describes a door reserved for people who work there?",
      "Which request tells visitors what to do with footwear?",
      "Which instruction asks a noisy group to lower its voice?"
    ]
  },
  {
    "id": "house-rules",
    "title": "Explain recycling rules",
    "context": "Use ni dashimasu for the day you put rubbish out. Wake masu means to separate items. Wasurenaide kudasai asks someone not to forget.",
    "entries": [
      [
        "rubbish-rules",
        "ごみの出し方",
        "Gomi no dashikata",
        "How to put out rubbish",
        "குப்பையை வெளியே வைக்கும் முறை",
        "ごみの出し方を教えてください。",
        "Gomi no dashikata o oshiete kudasai.",
        "Please show me how to put out the rubbish."
      ],
      [
        "separate-bottles-cans",
        "びんと缶を分けます",
        "Bin to kan o wakemasu",
        "Separate bottles and cans",
        "பாட்டில்களையும் டின்களையும் பிரிக்க வேண்டும்",
        "この町ではびんと缶を分けます。",
        "Kono machi de wa bin to kan o wakemasu.",
        "In this town, we separate bottles and cans."
      ],
      [
        "collection-day",
        "収集日",
        "Shuushuubi",
        "Collection day",
        "சேகரிக்கும் நாள்",
        "缶の収集日は金曜日です。",
        "Kan no shuushuubi wa kinyoubi desu.",
        "The can collection day is Friday."
      ],
      [
        "do-not-forget",
        "忘れないでください",
        "Wasurenaide kudasai",
        "Please do not forget",
        "தயவுசெய்து மறக்காதீர்கள்",
        "収集日を忘れないでください。",
        "Shuushuubi o wasurenaide kudasai.",
        "Please do not forget the collection day."
      ]
    ],
    "turns": [
      [
        "Tenant",
        "ごみの出し方を教えてください。",
        "Gomi no dashikata o oshiete kudasai.",
        "Please show me how to put out the rubbish."
      ],
      [
        "Caretaker",
        "びんと缶を分けます。収集日も確認してください。",
        "Bin to kan o wakemasu. Shuushuubi mo kakunin shite kudasai.",
        "Separate bottles and cans. Check the collection day too."
      ]
    ],
    "checks": [
      "Which phrase names the procedure for putting out rubbish?",
      "Which instruction tells neighbours to use separate containers for bottles and cans?",
      "Which word is the date on the calendar when items are taken away?",
      "Which phrase politely asks someone not to forget a collection date?"
    ]
  }
];

const returns: Scenario[] = [
  {
    "id": "exchange-shirt",
    "title": "Exchange a shirt",
    "context": "Use koukan for exchanging an item, and henpin for giving it back. Ga attaches to the desired size or item.",
    "entries": [
      [
        "exchange",
        "交換したいです",
        "Koukan shitai desu",
        "I would like to exchange it",
        "இதை மாற்ற விரும்புகிறேன்",
        "このシャツを交換したいです。",
        "Kono shatsu o koukan shitai desu.",
        "I would like to exchange this shirt."
      ],
      [
        "different-size",
        "別のサイズ",
        "Betsu no saizu",
        "A different size",
        "வேறு அளவு",
        "別のサイズはありますか。",
        "Betsu no saizu wa arimasu ka.",
        "Do you have another size?"
      ],
      [
        "receipt-retail",
        "レシート",
        "Reshiito",
        "Receipt",
        "ரசீது",
        "レシートをお持ちですか。",
        "Reshiito o omochi desu ka.",
        "Do you have the receipt?"
      ],
      [
        "unworn",
        "まだ着ていません",
        "Mada kite imasen",
        "I have not worn it yet",
        "இதை இன்னும் அணியவில்லை",
        "このシャツはまだ着ていません。",
        "Kono shatsu wa mada kite imasen.",
        "I have not worn this shirt yet."
      ]
    ],
    "turns": [
      [
        "Customer",
        "このシャツを交換したいです。",
        "Kono shatsu o koukan shitai desu.",
        "I would like to exchange this shirt."
      ],
      [
        "Clerk",
        "別のサイズですね。レシートをお持ちですか。",
        "Betsu no saizu desu ne. Reshiito o omochi desu ka.",
        "A different size, right? Do you have the receipt?"
      ]
    ],
    "checks": [
      "How do you request a replacement item instead of money back?",
      "What do you ask to see if the shirt fits poorly?",
      "What paper does the clerk want to check the purchase?",
      "What do you say to explain that the garment has never been worn?"
    ]
  },
  {
    "id": "refund-counter",
    "title": "Ask about a refund",
    "context": "Henkin refers to paying the money back. Use itsu made to ask until when a rule applies.",
    "entries": [
      [
        "request-return",
        "返品できますか",
        "Henpin dekimasu ka",
        "Can I return it?",
        "இதைத் திருப்பித் தரலாமா?",
        "こちらは返品できますか。",
        "Kochira wa henpin dekimasu ka.",
        "Can I return this one?"
      ],
      [
        "refund",
        "返金",
        "Henkin",
        "Refund",
        "பணத்தைத் திருப்பித் தருதல்",
        "カードに返金します。",
        "Kaado ni henkin shimasu.",
        "We will refund the card."
      ],
      [
        "return-deadline",
        "いつまで",
        "Itsu made",
        "Until when",
        "எப்போது வரை",
        "返品はいつまでできますか。",
        "Henpin wa itsu made dekimasu ka.",
        "Until when can I return it?"
      ],
      [
        "within-days",
        "一週間以内",
        "Isshuukan inai",
        "Within one week",
        "ஒரு வாரத்திற்குள்",
        "一週間以内にお持ちください。",
        "Isshuukan inai ni omochi kudasai.",
        "Please bring it within one week."
      ]
    ],
    "turns": [
      [
        "Customer",
        "返品はいつまでできますか。",
        "Henpin wa itsu made dekimasu ka.",
        "Until when can I return it?"
      ],
      [
        "Clerk",
        "一週間以内なら返金できます。",
        "Isshuukan inai nara henkin dekimasu.",
        "We can refund it if it is within one week."
      ]
    ],
    "checks": [
      "Which question starts a request to give the purchase back?",
      "Which noun refers to the recovery of the amount paid?",
      "Which expression asks for the last day you may return the purchase?",
      "Which limit specifies that the return must be made within seven days?"
    ]
  },
  {
    "id": "faulty-purchase",
    "title": "Explain a problem with a purchase",
    "context": "Use sai sho kara to explain that a symptom existed from the beginning. If a device does not run at all, ugokimasen is clearer than saying you dislike it.",
    "entries": [
      [
        "does-not-work",
        "動きません",
        "Ugokimasen",
        "It does not work",
        "இது இயங்கவில்லை",
        "買った時計が動きません。",
        "Katta tokei ga ugokimasen.",
        "The clock I bought does not work."
      ],
      [
        "from-the-start",
        "最初から",
        "Saisho kara",
        "From the beginning",
        "ஆரம்பத்திலிருந்தே",
        "最初から音が出ませんでした。",
        "Saisho kara oto ga demasen deshita.",
        "It made no sound from the beginning."
      ],
      [
        "box-included",
        "箱もあります",
        "Hako mo arimasu",
        "I also have the box",
        "பெட்டியும் என்னிடம் உள்ளது",
        "説明書と箱もあります。",
        "Setsumeisho to hako mo arimasu.",
        "I also have the instructions and the box."
      ],
      [
        "check-item",
        "確認します",
        "Kakunin shimasu",
        "I will check it",
        "நான் சரிபார்க்கிறேன்",
        "状態を確認します。",
        "Joutai o kakunin shimasu.",
        "I will check its condition."
      ]
    ],
    "turns": [
      [
        "Customer",
        "最初から動きませんでした。",
        "Saisho kara ugokimasen deshita.",
        "It did not work from the beginning."
      ],
      [
        "Clerk",
        "では、こちらで確認します。",
        "Dewa, kochira de kakunin shimasu.",
        "In that case, I will check it here."
      ]
    ],
    "checks": [
      "Which description tells the shop that the clock is not functioning?",
      "Which phrase clarifies that the fault was present on first use?",
      "Which expression lets the clerk know you have the original packaging?",
      "Which response signals that the clerk will inspect the item?"
    ]
  }
];

const study: Scenario[] = [
  {
    "id": "study-goals",
    "title": "Set a study goal",
    "context": "Use you ni naritai to describe an ability you want to develop. Mezasu names something you are working towards.",
    "entries": [
      [
        "want-to-read",
        "読めるようになりたいです",
        "Yomeru you ni naritai desu",
        "I want to be able to read",
        "படிக்கக் கற்றுக்கொள்ள விரும்புகிறேன்",
        "日本語の本が読めるようになりたいです。",
        "Nihongo no hon ga yomeru you ni naritai desu.",
        "I want to be able to read Japanese books."
      ],
      [
        "study-goal",
        "学習の目標",
        "Gakushuu no mokuhyou",
        "Learning goal",
        "கற்றல் இலக்கு",
        "学習の目標を書きます。",
        "Gakushuu no mokuhyou o kakimasu.",
        "I will write down my learning goal."
      ],
      [
        "practise-daily",
        "毎日練習します",
        "Mainichi renshuu shimasu",
        "I practise every day",
        "தினமும் பயிற்சி செய்கிறேன்",
        "発音を毎日練習します。",
        "Hatsuon o mainichi renshuu shimasu.",
        "I practise pronunciation every day."
      ],
      [
        "continue-for-month",
        "一か月続けます",
        "Ikkagetsu tsuzukemasu",
        "I will keep it up for a month",
        "ஒரு மாதம் தொடர்ந்து செய்வேன்",
        "この勉強を一か月続けます。",
        "Kono benkyou o ikkagetsu tsuzukemasu.",
        "I will keep up this study for a month."
      ]
    ],
    "turns": [
      [
        "Teacher",
        "学習の目標は何ですか。",
        "Gakushuu no mokuhyou wa nan desu ka.",
        "What is your learning goal?"
      ],
      [
        "Student",
        "日本語の本が読めるようになりたいです。",
        "Nihongo no hon ga yomeru you ni naritai desu.",
        "I want to be able to read Japanese books."
      ]
    ],
    "checks": [
      "Which expression describes reading as an ability you want to gain?",
      "What do you call the outcome you set for your learning?",
      "Which expression promises a daily practice habit?",
      "Which statement gives a month-long commitment?"
    ]
  },
  {
    "id": "classroom-instructions",
    "title": "Follow instructions in a lesson",
    "context": "Listen for the action immediately before kudasai. It tells you what to do before the class continues.",
    "entries": [
      [
        "open-page",
        "ページを開いてください",
        "Peeji o hiraite kudasai",
        "Please open the page",
        "தயவுசெய்து பக்கத்தைத் திறக்கவும்",
        "十ページを開いてください。",
        "Juppeeji o hiraite kudasai.",
        "Please open page ten."
      ],
      [
        "read-loud",
        "声に出して読んでください",
        "Koe ni dashite yonde kudasai",
        "Please read aloud",
        "தயவுசெய்து உரக்கப் படிக்கவும்",
        "文を声に出して読んでください。",
        "Bun o koe ni dashite yonde kudasai.",
        "Please read the sentence aloud."
      ],
      [
        "underline",
        "下線を引いてください",
        "Kasen o hiite kudasai",
        "Please underline it",
        "தயவுசெய்து அடிக்கோடிடவும்",
        "新しい単語に下線を引いてください。",
        "Atarashii tango ni kasen o hiite kudasai.",
        "Please underline the new words."
      ],
      [
        "hand-in",
        "提出してください",
        "Teishutsu shite kudasai",
        "Please hand it in",
        "தயவுசெய்து சமர்ப்பிக்கவும்",
        "宿題を提出してください。",
        "Shukudai o teishutsu shite kudasai.",
        "Please hand in your homework."
      ]
    ],
    "turns": [
      [
        "Teacher",
        "十ページを開いてください。それから、文を声に出して読んでください。",
        "Juppeeji o hiraite kudasai. Sore kara, bun o koe ni dashite yonde kudasai.",
        "Open page ten. Then read the sentence aloud."
      ],
      [
        "Student",
        "はい。どの文ですか。",
        "Hai. Dono bun desu ka.",
        "Okay. Which sentence?"
      ]
    ],
    "checks": [
      "Which instruction directs you to turn to a page?",
      "Which instruction asks you to use your voice while reading?",
      "Which instruction asks you to mark a term with a line below it?",
      "Which instruction means the work must now go to the teacher?"
    ]
  },
  {
    "id": "check-understanding",
    "title": "Ask a teacher for clarification",
    "context": "Ask what a word means with dou iu imi desu ka, or request another example to see how a pattern works.",
    "entries": [
      [
        "what-meaning",
        "どういう意味ですか",
        "Dou iu imi desu ka",
        "What does it mean?",
        "இதற்கு என்ன அர்த்தம்?",
        "この言葉はどういう意味ですか。",
        "Kono kotoba wa dou iu imi desu ka.",
        "What does this word mean?"
      ],
      [
        "one-more-example",
        "もう一つ例をお願いします",
        "Mou hitotsu rei o onegai shimasu",
        "One more example, please",
        "இன்னொரு உதாரணம் தாருங்கள்",
        "もう一つ例をお願いします。",
        "Mou hitotsu rei o onegai shimasu.",
        "One more example, please."
      ],
      [
        "write-kanji",
        "漢字でどう書きますか",
        "Kanji de dou kakimasu ka",
        "How do you write it in kanji?",
        "இதை காஞ்சியில் எப்படி எழுதுவது?",
        "名前は漢字でどう書きますか。",
        "Namae wa kanji de dou kakimasu ka.",
        "How do you write your name in kanji?"
      ],
      [
        "have-question",
        "質問があります",
        "Shitsumon ga arimasu",
        "I have a question",
        "எனக்கு ஒரு கேள்வி உள்ளது",
        "すみません、質問があります。",
        "Sumimasen, shitsumon ga arimasu.",
        "Excuse me, I have a question."
      ]
    ],
    "turns": [
      [
        "Student",
        "すみません、質問があります。この言葉はどういう意味ですか。",
        "Sumimasen, shitsumon ga arimasu. Kono kotoba wa dou iu imi desu ka.",
        "Excuse me, I have a question. What does this word mean?"
      ],
      [
        "Teacher",
        "では、例を使って説明します。",
        "Dewa, rei o tsukatte setsumei shimasu.",
        "I will explain using an example."
      ]
    ],
    "checks": [
      "Which question asks what a phrase communicates?",
      "Which request asks the teacher to illustrate the pattern again?",
      "Which question asks for characters different from kana?",
      "Which phrase signals that you want to ask something?"
    ]
  }
];

const invitations: Scenario[] = [
  {
    "id": "friendly-invitations",
    "title": "Invite a friend casually",
    "context": "A negative question like ikanai? can function as a friendly invitation. Use ikou to suggest going together.",
    "entries": [
      [
        "want-to-go-together",
        "一緒に行かない",
        "Issho ni ikanai?",
        "Want to go together?",
        "சேர்ந்து போகலாமா?",
        "明日、映画に一緒に行かない？",
        "Ashita, eiga ni issho ni ikanai?",
        "Want to go to the cinema together tomorrow?"
      ],
      [
        "lets-go-together",
        "一緒に行こう",
        "Issho ni ikou",
        "Let’s go together",
        "சேர்ந்து போவோம்",
        "じゃあ、一緒に行こう。",
        "Jaa, issho ni ikou.",
        "Then let’s go together."
      ],
      [
        "sounds-fun",
        "楽しそう",
        "Tanoshisou",
        "That sounds fun",
        "அது வேடிக்கையாக இருக்கும் போலிருக்கிறது",
        "その映画、楽しそう。",
        "Sono eiga, tanoshisou.",
        "That movie sounds fun."
      ],
      [
        "maybe-next-time",
        "また今度",
        "Mata kondo",
        "Maybe next time",
        "அடுத்த முறை பார்க்கலாம்",
        "ごめん、また今度。",
        "Gomen, mata kondo.",
        "Sorry, maybe next time."
      ]
    ],
    "turns": [
      [
        "Aki",
        "明日、映画に一緒に行かない？",
        "Ashita, eiga ni issho ni ikanai?",
        "Want to go to the cinema together tomorrow?"
      ],
      [
        "Mio",
        "楽しそう。一緒に行こう。",
        "Tanoshisou. Issho ni ikou.",
        "Sounds fun. Let’s go together."
      ]
    ],
    "checks": [
      "Which informal question invites someone to join you?",
      "Which response actively proposes going together?",
      "Which short response says a suggestion seems enjoyable?",
      "Which phrase declines for now while leaving the future open?"
    ],
    "grammar": true
  },
  {
    "id": "polite-invitations",
    "title": "Invite a colleague politely",
    "context": "The polite negative question masen ka invites someone without presuming agreement. A response ending in desu can accept while maintaining the register.",
    "entries": [
      [
        "invite-lunch",
        "昼ご飯に行きませんか",
        "Hirugohan ni ikimasen ka",
        "Would you like to go for lunch?",
        "மதிய உணவுக்குப் போக விரும்புகிறீர்களா?",
        "よかったら、昼ご飯に行きませんか。",
        "Yokattara, hirugohan ni ikimasen ka.",
        "If you’d like, would you come to lunch?"
      ],
      [
        "if-convenient",
        "よかったら",
        "Yokattara",
        "If you would like",
        "விருப்பமிருந்தால்",
        "よかったら、ご一緒しませんか。",
        "Yokattara, goissho shimasen ka.",
        "If you’d like, shall we go together?"
      ],
      [
        "glad-to-join",
        "ぜひ行きたいです",
        "Zehi ikitai desu",
        "I would be glad to go",
        "நிச்சயமாகப் போக விரும்புகிறேன்",
        "はい、ぜひ行きたいです。",
        "Hai, zehi ikitai desu.",
        "Yes, I would be glad to go."
      ],
      [
        "already-have-plans",
        "先約があります",
        "Senyaku ga arimasu",
        "I already have plans",
        "எனக்கு ஏற்கெனவே ஒரு திட்டம் உள்ளது",
        "すみません、先約があります。",
        "Sumimasen, senyaku ga arimasu.",
        "Sorry, I already have plans."
      ]
    ],
    "turns": [
      [
        "Colleague",
        "よかったら、昼ご飯に行きませんか。",
        "Yokattara, hirugohan ni ikimasen ka.",
        "If you’d like, would you come to lunch?"
      ],
      [
        "Colleague 2",
        "はい、ぜひ行きたいです。",
        "Hai, zehi ikitai desu.",
        "Yes, I would be glad to go."
      ]
    ],
    "checks": [
      "Which polite question proposes going out for a midday meal?",
      "Which prefatory expression makes an invitation optional?",
      "Which response enthusiastically accepts an invitation?",
      "Which response explains a prior commitment without giving details?"
    ],
    "grammar": true
  },
  {
    "id": "switching-register",
    "title": "Switch between casual and polite requests",
    "context": "A friend can use a brief te-form request. With someone unfamiliar, add kudasai or use a request such as moraemasu ka.",
    "entries": [
      [
        "wait-a-second",
        "ちょっと待って",
        "Chotto matte",
        "Wait a moment",
        "கொஞ்சம் காத்திரு",
        "ちょっと待って。鍵を探すから。",
        "Chotto matte. Kagi o sagasu kara.",
        "Wait a moment. I’m looking for my key."
      ],
      [
        "polite-wait",
        "少し待ってください",
        "Sukoshi matte kudasai",
        "Please wait a little",
        "தயவுசெய்து சிறிது நேரம் காத்திருங்கள்",
        "玄関で少し待ってください。",
        "Genkan de sukoshi matte kudasai.",
        "Please wait a little at the entrance."
      ],
      [
        "show-me-casual",
        "見せて",
        "Misete",
        "Show me",
        "எனக்குக் காட்டு",
        "その写真、見せて。",
        "Sono shashin, misete.",
        "Show me that photo."
      ],
      [
        "show-me-polite",
        "見せてもらえますか",
        "Misete moraemasu ka",
        "Could you show me?",
        "எனக்குக் காட்ட முடியுமா?",
        "その資料を見せてもらえますか。",
        "Sono shiryou o misete moraemasu ka.",
        "Could you show me that material?"
      ]
    ],
    "turns": [
      [
        "Friend",
        "その写真、見せて。",
        "Sono shashin, misete.",
        "Show me that photo."
      ],
      [
        "Friend 2",
        "ちょっと待って。今、探してる。",
        "Chotto matte. Ima, sagashiteru.",
        "Wait a moment. I’m looking for it now."
      ]
    ],
    "checks": [
      "Which short request asks a friend to pause briefly?",
      "Which version of the waiting request includes an explicit polite marker?",
      "Which casual request asks someone to show you something?",
      "Which request asks indirectly whether the listener can show you the material?"
    ],
    "grammar": true
  }
];

const housing: Scenario[] = [
  {
    "id": "view-room",
    "title": "Arrange to view an apartment",
    "context": "Naiken means looking inside a property before deciding. Ask about the nearest station and the time it takes on foot.",
    "entries": [
      [
        "apartment-viewing",
        "内見",
        "Naiken",
        "Property viewing",
        "வீட்டைப் பார்வையிடுதல்",
        "土曜日に内見できますか。",
        "Doyoubi ni naiken dekimasu ka.",
        "Can I view the property on Saturday?"
      ],
      [
        "nearest-station",
        "最寄り駅",
        "Moyori eki",
        "Nearest station",
        "அருகிலுள்ள ரயில் நிலையம்",
        "最寄り駅はどこですか。",
        "Moyori eki wa doko desu ka.",
        "Where is the nearest station?"
      ],
      [
        "walking-ten-minutes",
        "徒歩十分",
        "Toho juppun",
        "Ten minutes on foot",
        "நடந்து பத்து நிமிடங்கள்",
        "駅から徒歩十分です。",
        "Eki kara toho juppun desu.",
        "It is ten minutes on foot from the station."
      ],
      [
        "sunlight",
        "日当たり",
        "Hiatari",
        "Sunlight exposure",
        "சூரிய ஒளி படும் விதம்",
        "この部屋は日当たりがいいです。",
        "Kono heya wa hiatari ga ii desu.",
        "This room gets good sunlight."
      ]
    ],
    "turns": [
      [
        "Prospective tenant",
        "土曜日に内見できますか。最寄り駅も教えてください。",
        "Doyoubi ni naiken dekimasu ka. Moyori eki mo oshiete kudasai.",
        "Can I view it on Saturday? Please also tell me the nearest station."
      ],
      [
        "Agent",
        "はい。駅から徒歩十分です。",
        "Hai. Eki kara toho juppun desu.",
        "Yes. It is ten minutes on foot from the station."
      ]
    ],
    "checks": [
      "Which word means an appointment to see the inside of a rental property?",
      "Which term identifies the station closest to the apartment?",
      "Which phrase gives the estimated walk, without suggesting a train ride?",
      "What feature describes the amount of sunshine a room receives?"
    ]
  },
  {
    "id": "rental-costs",
    "title": "Understand apartment costs",
    "context": "Yachin is regular rent. Kanrihi is a management fee, and shikikin is a deposit. Ask whether a fee is included rather than assuming.",
    "entries": [
      [
        "monthly-rent",
        "家賃",
        "Yachin",
        "Rent",
        "வீட்டு வாடகை",
        "家賃は月に六万円です。",
        "Yachin wa tsuki ni roku man en desu.",
        "The rent is sixty thousand yen a month."
      ],
      [
        "management-fee",
        "管理費",
        "Kanrihi",
        "Management fee",
        "பராமரிப்பு கட்டணம்",
        "管理費は家賃に含まれていますか。",
        "Kanrihi wa yachin ni fukumarete imasu ka.",
        "Is the management fee included in the rent?"
      ],
      [
        "security-deposit",
        "敷金",
        "Shikikin",
        "Security deposit",
        "பாதுகாப்பு வைப்புத்தொகை",
        "敷金はいくらですか。",
        "Shikikin wa ikura desu ka.",
        "How much is the security deposit?"
      ],
      [
        "charges-included",
        "含まれています",
        "Fukumarete imasu",
        "It is included",
        "அது சேர்க்கப்பட்டுள்ளது",
        "水道代は含まれています。",
        "Suidoudai wa fukumarete imasu.",
        "The water bill is included."
      ]
    ],
    "turns": [
      [
        "Tenant",
        "管理費は家賃に含まれていますか。",
        "Kanrihi wa yachin ni fukumarete imasu ka.",
        "Is the management fee included in the rent?"
      ],
      [
        "Agent",
        "はい。敷金は別です。",
        "Hai. Shikikin wa betsu desu.",
        "Yes. The deposit is separate."
      ]
    ],
    "checks": [
      "Which noun names the recurring payment for occupying the home?",
      "Which line item refers to building management expenses?",
      "Which term refers to the sum held as a rental deposit?",
      "Which wording says there is no separate charge for the named item?"
    ]
  },
  {
    "id": "shared-building",
    "title": "Discuss a shared building",
    "context": "Kyouyou means shared. When checking house rules, you can ask how to use a common space or where to leave something.",
    "entries": [
      [
        "shared-hallway",
        "共用廊下",
        "Kyouyou rouka",
        "Shared hallway",
        "பொதுவான நடைபாதை",
        "共用廊下に荷物を置かないでください。",
        "Kyouyou rouka ni nimotsu o okanaide kudasai.",
        "Please do not leave belongings in the shared hallway."
      ],
      [
        "bicycle-parking",
        "駐輪場",
        "Chuurinjou",
        "Bicycle parking area",
        "மிதிவண்டி நிறுத்துமிடம்",
        "駐輪場は建物の裏です。",
        "Chuurinjou wa tatemono no ura desu.",
        "The bicycle parking area is behind the building."
      ],
      [
        "where-may-park",
        "どこに置いてもいいですか",
        "Doko ni oite mo ii desu ka",
        "Where may I put it?",
        "இதை எங்கே வைக்கலாம்?",
        "自転車はどこに置いてもいいですか。",
        "Jitensha wa doko ni oite mo ii desu ka.",
        "Where may I put my bicycle?"
      ],
      [
        "keep-clear",
        "空けておいてください",
        "Akete oite kudasai",
        "Please keep it clear",
        "தயவுசெய்து இடத்தை காலியாக வைத்திருங்கள்",
        "非常口の前を空けておいてください。",
        "Hijouguchi no mae o akete oite kudasai.",
        "Please keep the area in front of the emergency exit clear."
      ]
    ],
    "turns": [
      [
        "Resident",
        "自転車はどこに置いてもいいですか。",
        "Jitensha wa doko ni oite mo ii desu ka.",
        "Where may I put my bicycle?"
      ],
      [
        "Manager",
        "駐輪場に置いてください。共用廊下は空けておいてください。",
        "Chuurinjou ni oite kudasai. Kyouyou rouka wa akete oite kudasai.",
        "Put it in the bicycle parking area. Please keep the shared hallway clear."
      ]
    ],
    "checks": [
      "Which term refers to the hall used by several households?",
      "Which label identifies the designated area for bicycles?",
      "Which question asks for an approved place to put an object?",
      "Which request asks residents to leave an area unobstructed?"
    ]
  }
];

const practical0: Scenario[] = [
  {
    id: "step-free-route", title: "Find a step-free route", context: "Ask about a route without steps using dansa no nai in front of the route noun.",
    entries: [
      ["step-free","段差のない通路","Dansa no nai tsuuro","Step-free passage","படிகள் இல்லாத பாதை","段差のない通路はありますか。","Dansa no nai tsuuro wa arimasu ka.","Is there a step-free passage?"],
      ["lift-access","エレベーターで行けます","Erebeetaa de ikemasu","You can get there by lift","மின்தூக்கியில் செல்லலாம்","改札までエレベーターで行けます。","Kaisatsu made erebeetaa de ikemasu.","You can get to the ticket gate by lift."],
      ["ramp","スロープ","Suroopu","Ramp","சாய்வுப்பாதை","入口にスロープがあります。","Iriguchi ni suroopu ga arimasu.","There is a ramp at the entrance."],
      ["wide-gate","幅の広い改札","Haba no hiroi kaisatsu","Wide ticket gate","அகலமான பயணச்சீட்டு வாயில்","幅の広い改札を使ってください。","Haba no hiroi kaisatsu o tsukatte kudasai.","Please use the wide ticket gate."],
    ],
    turns: [["Passenger","段差のない通路はありますか。","Dansa no nai tsuuro wa arimasu ka.","Is there a step-free passage?"], ["Staff","はい。幅の広い改札までエレベーターで行けます。","Hai. Haba no hiroi kaisatsu made erebeetaa de ikemasu.","Yes. You can take a lift to the wide ticket gate."]],
    checks: ["What route description asks for a passage with no level changes?","Which answer says you can use the lift to reach your destination?","What word identifies the sloping path that replaces steps?","Which phrase identifies the ticket gate designed with greater width?"],
  },
  {
    id: "visitor-assistance", title: "Ask an attendant for help", context: "Use te itadakemasu ka for a polite request. An attendant may say goannai shimasu to offer to guide you.",
    entries: [
      ["guide-me","案内していただけますか","Annai shite itadakemasu ka","Could you guide me?","எனக்கு வழிகாட்ட முடியுமா?","出口まで案内していただけますか。","Deguchi made annai shite itadakemasu ka.","Could you guide me to the exit?"],
      ["wheelchair-loan","車いすの貸し出し","Kurumaisu no kashidashi","Wheelchair loan","சக்கர நாற்காலி கடன் வசதி","車いすの貸し出しはありますか。","Kurumaisu no kashidashi wa arimasu ka.","Are wheelchairs available to borrow?"],
      ["accessible-toilet","多目的トイレ","Tamokuteki toire","Multipurpose restroom","பல்நோக்குக் கழிப்பறை","多目的トイレは一階にあります。","Tamokuteki toire wa ikkai ni arimasu.","The multipurpose restroom is on the first floor."],
      ["ill-guide","ご案内します","Goannai shimasu","I will guide you","நான் உங்களுக்கு வழிகாட்டுகிறேன்","受付までご案内します。","Uketsuke made goannai shimasu.","I will guide you to reception."],
    ],
    turns: [["Visitor","車いすの貸し出しはありますか。","Kurumaisu no kashidashi wa arimasu ka.","Are wheelchairs available to borrow?"], ["Attendant","はい。受付までご案内します。","Hai. Uketsuke made goannai shimasu.","Yes. I will guide you to reception."]],
    checks: ["Which request asks someone to accompany you and show the way?","Which phrase names a service that lets visitors borrow a wheelchair?","Which sign indicates a multipurpose restroom?","Which response offers to personally lead someone to reception?"],
  },
  {
    id: "hearing-help", title: "Ask for written directions", context: "Fude means a brush and hitsudan means communicating in writing. Use kaite itadakemasu ka to ask someone to write something down.",
    entries: [
      ["write-it","書いていただけますか","Kaite itadakemasu ka","Could you write it down?","எழுதித் தர முடியுமா?","場所を書いていただけますか。","Basho o kaite itadakemasu ka.","Could you write down the location?"],
      ["written-conversation","筆談","Hitsudan","Conversation in writing","எழுத்து மூலம் உரையாடல்","筆談でお願いします。","Hitsudan de onegai shimasu.","I would like to communicate in writing."],
      ["hard-of-hearing","聞こえにくいです","Kikoe nikui desu","I have trouble hearing","எனக்குக் கேட்பதில் சிரமம் உள்ளது","ここでは聞こえにくいです。","Koko de wa kikoe nikui desu.","I have trouble hearing here."],
      ["show-map","地図で示します","Chizu de shimeshimasu","I will point it out on the map","வரைபடத்தில் காட்டுகிறேன்","入口を地図で示します。","Iriguchi o chizu de shimeshimasu.","I will point out the entrance on the map."],
    ],
    turns: [["Visitor","聞こえにくいです。場所を書いていただけますか。","Kikoe nikui desu. Basho o kaite itadakemasu ka.","I have trouble hearing. Could you write down the location?"], ["Attendant","はい。地図でもお示しします。","Hai. Chizu de mo oshimeshi shimasu.","Yes. I will also show you on the map."]],
    checks: ["Which request asks for a written version of spoken directions?","Which word names the method of conversing by writing?","Which phrase explains that you are having difficulty hearing?","Which offer substitutes a visual map for spoken directions?"],
  },
];

const practical1: Scenario[] = [
  {
    id: "opening-hours", title: "Read opening hours", context: "Eigyou jikan is often used for business hours. Kaikan jikan refers to hours when a public facility is open.",
    entries: [
      ["business-hours","営業時間","Eigyou jikan","Business hours","வணிக நேரம்","この店の営業時間を教えてください。","Kono mise no eigyou jikan o oshiete kudasai.","Please tell me this shop’s business hours."],
      ["facility-hours","開館時間","Kaikan jikan","Facility opening hours","வசதி திறந்திருக்கும் நேரம்","図書館の開館時間を確認します。","Toshokan no kaikan jikan o kakunin shimasu.","I will check the library’s opening hours."],
      ["weekday","平日","Heijitsu","Weekdays","வார நாட்கள்","平日は九時から開いています。","Heijitsu wa kuji kara aite imasu.","On weekdays it is open from nine."],
      ["weekends-holidays","土日祝","Donichishuku","Saturdays, Sundays and public holidays","சனி, ஞாயிறு மற்றும் பொது விடுமுறை நாட்கள்","土日祝は十時からです。","Donichishuku wa juuji kara desu.","On weekends and public holidays it opens at ten."],
    ],
    turns: [["Visitor","図書館の開館時間を教えてください。","Toshokan no kaikan jikan o oshiete kudasai.","Please tell me the library’s opening hours."], ["Librarian","平日は九時からです。土日祝は十時からです。","Heijitsu wa kuji kara desu. Donichishuku wa juuji kara desu.","It opens at nine on weekdays, and at ten on weekends and public holidays."]],
    checks: ["Which general label lists the times a business is open?","Which sign heading fits the hours of a public library?","Which word refers to ordinary working days of the week?","Which abbreviated label covers weekends and official holidays?"],
  },
  {
    id: "last-admission", title: "Check when entry ends", context: "The final admission can be earlier than closing time. A departure time refers to transport, while saishuu nyuujou refers to entering a facility.",
    entries: [
      ["last-admission","最終入場","Saishuu nyuujou","Last admission","கடைசி நுழைவு நேரம்","最終入場は四時半です。","Saishuu nyuujou wa yoji han desu.","Last admission is at half past four."],
      ["closing-time","閉館時刻","Heikan jikoku","Closing time of a facility","வசதி மூடும் நேரம்","閉館時刻は五時です。","Heikan jikoku wa goji desu.","Closing time is five o’clock."],
      ["still-enter","まだ入れますか","Mada hairemasu ka","Can I still enter?","இன்னும் உள்ளே செல்ல முடியுமா?","すみません、まだ入れますか。","Sumimasen, mada hairemasu ka.","Excuse me, can I still enter?"],
      ["admissions-ended","受付を終了しました","Uketsuke o shuuryou shimashita","We have closed admissions","பதிவு முடிந்துவிட்டது","本日の受付を終了しました。","Honjitsu no uketsuke o shuuryou shimashita.","We have closed admissions for today."],
    ],
    turns: [["Visitor","閉館時刻まで二十分ありますが、まだ入れますか。","Heikan jikoku made nijuppun arimasu ga, mada hairemasu ka.","There are twenty minutes until closing. Can I still enter?"], ["Attendant","申し訳ありません。最終入場の受付を終了しました。","Moushiwake arimasen. Saishuu nyuujou no uketsuke o shuuryou shimashita.","I’m sorry. We have closed admissions."]],
    checks: ["Which label gives the latest time you can enter?","Which term identifies the time the building itself closes?","Which question asks whether admission remains possible?","Which notice confirms that staff are no longer admitting people?"],
  },
  {
    id: "temporary-closures", title: "Recognise temporary closures", context: "Rinji means temporary or special. New notices may specify open as usual or give a date for reopening.",
    entries: [
      ["temporarily-closed","臨時休館","Rinji kyuukan","Temporary closure of a facility","தற்காலிக மூடல்","設備点検のため臨時休館です。","Setsubi tenken no tame rinji kyuukan desu.","The facility is temporarily closed for maintenance."],
      ["regular-closure","定休日","Teikyuubi","Regular closing day","வழக்கமாக மூடும் நாள்","火曜日は定休日です。","Kayoubi wa teikyuubi desu.","Tuesday is the regular closing day."],
      ["open-as-usual","通常どおり","Tsuujou doori","As usual","வழக்கம் போல","明日は通常どおり開館します。","Ashita wa tsuujou doori kaikan shimasu.","Tomorrow the facility will open as usual."],
      ["reopen-from","再開は月曜日からです","Saikai wa getsuyoubi kara desu","It reopens on Monday","திங்கட்கிழமை மீண்டும் திறக்கும்","営業の再開は月曜日からです。","Eigyou no saikai wa getsuyoubi kara desu.","The business reopens on Monday."],
    ],
    turns: [["Visitor","今日は定休日ですか。","Kyou wa teikyuubi desu ka.","Is today the regular closing day?"], ["Staff","いいえ、今日は臨時休館です。明日は通常どおりです。","Iie, kyou wa rinji kyuukan desu. Ashita wa tsuujou doori desu.","No, today is a temporary closure. Tomorrow is as usual."]],
    checks: ["Which notice describes an exceptional one-off closure?","Which label identifies a day closed every week?","Which label says the routine operating schedule still applies?","Which full expression identifies the reopening day as Monday?"],
  },
];

const batch29: Scenario[] = [
  {
    id: "withdraw-cash", title: "Withdraw cash at an ATM", context: "Hikidashi means taking money out. Ask whether a machine accepts your card before selecting an amount.",
    entries: [
      ["withdraw-bank","お引き出し","Ohikidashi","Cash withdrawal","பணம் எடுத்தல்","画面でお引き出しを選びます。","Gamen de ohikidashi o erabimasu.","Select withdrawal on the screen."],
      ["enter-amount","金額を入力します","Kingaku o nyuuryoku shimasu","I enter the amount","தொகையை உள்ளிடுகிறேன்","ここで金額を入力します。","Koko de kingaku o nyuuryoku shimasu.","Enter the amount here."],
      ["foreign-card-usable","海外のカードは使えますか","Kaigai no kaado wa tsukaemasu ka","Can I use a foreign card?","வெளிநாட்டு அட்டையைப் பயன்படுத்த முடியுமா?","この機械で海外のカードは使えますか。","Kono kikai de kaigai no kaado wa tsukaemasu ka.","Can I use a foreign card in this machine?"],
      ["handling-fee","手数料","Tesuuryou","Transaction fee","பரிவர்த்தனைக் கட்டணம்","手数料がかかります。","Tesuuryou ga kakarimasu.","A transaction fee applies."],
    ],
    turns: [["Customer","この機械で海外のカードは使えますか。","Kono kikai de kaigai no kaado wa tsukaemasu ka.","Can I use a foreign card in this machine?"], ["Attendant","はい。ただし手数料がかかります。","Hai. Tadashi tesuuryou ga kakarimasu.","Yes. However, a fee applies."]],
    checks: ["Which menu item takes cash out of an account?","Which screen instruction tells you to key in a sum?","Which question asks if a card issued abroad works here?","Which term refers to the extra charge for the transaction?"],
  },
  {
    id: "bank-transfer", title: "Ask about a bank transfer", context: "Furikomi sends money to another account. Ask for confirmation of the recipient before submitting.",
    entries: [
      ["bank-remittance","振り込み","Furikomi","Bank transfer","வங்கிப் பணப்பரிமாற்றம்","窓口で振り込みをします。","Madoguchi de furikomi o shimasu.","I make a transfer at the counter."],
      ["recipient","受取人","Uketorinin","Recipient","பெறுநர்","受取人の名前を確認します。","Uketorinin no namae o kakunin shimasu.","I check the recipient’s name."],
      ["account-number","口座番号","Kouza bangou","Bank account number","வங்கிக் கணக்கு எண்","口座番号を確認してください。","Kouza bangou o kakunin shite kudasai.","Please check the account number."],
      ["confirmation-slip","控え","Hikae","Copy or confirmation slip","நகல் அல்லது உறுதிச்சீட்டு","振り込みの控えを保管します。","Furikomi no hikae o hokan shimasu.","I keep the transfer confirmation slip."],
    ],
    turns: [["Customer","振り込みをしたいです。","Furikomi o shitai desu.","I would like to make a bank transfer."], ["Clerk","受取人の名前と口座番号を確認してください。","Uketorinin no namae to kouza bangou o kakunin shite kudasai.","Please check the recipient’s name and account number."]],
    checks: ["What word names sending funds directly to another account?","What label identifies the person receiving the funds?","Which numbered field identifies the destination bank account?","What do you call the copy you keep as a record?"],
  },
  {
    id: "bank-id-counter", title: "Ask what identification to bring", context: "Hon nin kakunin refers to verifying someone’s identity. Ask which document is needed instead of assuming every bank accepts the same one.",
    entries: [
      ["identity-confirmation","本人確認","Honnin kakunin","Identity verification","அடையாளச் சரிபார்ப்பு","窓口で本人確認をします。","Madoguchi de honnin kakunin o shimasu.","Identity is verified at the counter."],
      ["identity-document","身分証明書","Mibun shoumeisho","Identity document","அடையாள ஆவணம்","身分証明書を持ってきてください。","Mibun shoumeisho o motte kite kudasai.","Please bring identification."],
      ["residence-card","在留カード","Zairyuu kaado","Residence card","குடியிருப்பு அட்டை","在留カードで申請できますか。","Zairyuu kaado de shinsei dekimasu ka.","Can I apply with a residence card?"],
      ["which-documents","どの書類が必要ですか","Dono shorui ga hitsuyou desu ka","Which documents are required?","எந்த ஆவணங்கள் தேவை?","手続きにはどの書類が必要ですか。","Tetsuzuki ni wa dono shorui ga hitsuyou desu ka.","Which documents are required for the procedure?"],
    ],
    turns: [["Customer","どの書類が必要ですか。","Dono shorui ga hitsuyou desu ka.","Which documents are required?"], ["Clerk","本人確認のため、身分証明書をお持ちください。","Honnin kakunin no tame, mibun shoumeisho o omochi kudasai.","Please bring identification so we can verify your identity."]],
    checks: ["Which term names the process that checks who the applicant is?","Which term means a document used to prove identity?","Which expression names a resident’s official card?","What do you ask when you need a list of papers to bring?"],
  },
];

const batch30: Scenario[] = [
  {
    id: "buy-sim", title: "Ask about a data SIM", context: "Use senyou for a service limited to a purpose. Compare yuukou kikan, the validity period, with the data allowance.",
    entries: [
      ["data-only","データ通信専用","Deeta tsuushin senyou","For mobile data only","மொபைல் தரவுக்கு மட்டும்","これはデータ通信専用です。","Kore wa deeta tsuushin senyou desu.","This is for mobile data only."],
      ["validity-period","有効期間","Yuukou kikan","Validity period","செல்லுபடியாகும் காலம்","有効期間は七日間です。","Yuukou kikan wa nanokakan desu.","The validity period is seven days."],
      ["data-allowance","データ容量","Deeta youryou","Data allowance","தரவு ஒதுக்கீடு","データ容量を確認します。","Deeta youryou o kakunin shimasu.","I check the data allowance."],
      ["activation","開通手続き","Kait suu tetsuzuki","Service activation procedure","சேவை செயல்படுத்தும் நடைமுறை","開通手続きはオンラインでできます。","Kait suu tetsuzuki wa onrain de dekimasu.","Service activation can be done online."],
    ],
    turns: [["Traveller","このSIMの有効期間は何日ですか。","Kono shimu no yuukou kikan wa nannichi desu ka.","How many days is this SIM valid?"], ["Clerk","七日間です。データ通信専用です。","Nanokakan desu. Deeta tsuushin senyou desu.","Seven days. It is for mobile data only."]],
    checks: ["Which label rules out conventional voice service on the SIM?","Which term means how long the SIM remains usable?","Which term is the maximum amount of downloadable traffic in the plan?","Which phrase describes the steps that make a new service ready to use?"],
  },
  {
    id: "guest-network", title: "Connect to a guest network", context: "Ask for set suzoku houhou if you need connection instructions. A network name and a password are separate pieces of information.",
    entries: [
      ["how-to-connect","接続方法","Setsuzoku houhou","How to connect","இணைக்கும் முறை","接続方法を教えてください。","Setsuzoku houhou o oshiete kudasai.","Please tell me how to connect."],
      ["network-name","ネットワーク名","Nettowaaku mei","Network name","வலையமைப்பின் பெயர்","ネットワーク名を選んでください。","Nettowaaku mei o erande kudasai.","Select the network name."],
      ["public-wifi","無料Wi-Fi","Muryou wai fai","Free Wi-Fi","இலவச வைஃபை","ロビーで無料Wi-Fiが使えます。","Robii de muryou wai fai ga tsukaemasu.","Free Wi-Fi is available in the lobby."],
      ["reconnect","つなぎ直してください","Tsunaginaoshite kudasai","Please reconnect","தயவுசெய்து மீண்டும் இணையுங்கள்","一度切って、つなぎ直してください。","Ichido kitte, tsunaginaoshite kudasai.","Disconnect once, then reconnect."],
    ],
    turns: [["Guest","無料Wi-Fiの接続方法を教えてください。","Muryou wai fai no setsuzoku houhou o oshiete kudasai.","Please tell me how to connect to free Wi-Fi."], ["Host","まず、このネットワーク名を選んでください。","Mazu, kono nettowaaku mei o erande kudasai.","First, select this network name."]],
    checks: ["Which term asks for instructions for joining a network?","Which field in Wi-Fi settings identifies the network itself?","Which sign advertises internet access at no extra charge?","Which troubleshooting instruction tells someone to connect again?"],
  },
  {
    id: "plan-changes", title: "Change a phone plan", context: "Tsuki gaku is the price each month. A plan change differs from kaiyaku, which ends the contract.",
    entries: [
      ["monthly-charge","月額料金","Getsugaku ryoukin","Monthly charge","மாதக் கட்டணம்","月額料金はいくらですか。","Getsugaku ryoukin wa ikura desu ka.","How much is the monthly charge?"],
      ["change-plan","プラン変更","Puran henkou","Plan change","சேவைத் திட்ட மாற்றம்","プラン変更をしたいです。","Puran henkou o shitai desu.","I would like to change plans."],
      ["cancel-contract","解約","Kaiyaku","Contract cancellation","ஒப்பந்த ரத்து","解約の方法を教えてください。","Kaiyaku no houhou o oshiete kudasai.","Please tell me how to cancel the contract."],
      ["effective-next-month","翌月から適用されます","Yokugetsu kara tekiyou saremasu","It takes effect next month","அடுத்த மாதத்திலிருந்து அமலாகும்","新しい料金は翌月から適用されます。","Atarashii ryoukin wa yokugetsu kara tekiyou saremasu.","The new charge takes effect next month."],
    ],
    turns: [["Customer","プラン変更をしたいです。新しい月額料金はいつからですか。","Puran henkou o shitai desu. Atarashii getsugaku ryoukin wa itsu kara desu ka.","I would like to change plans. When does the new monthly charge start?"], ["Clerk","翌月から適用されます。","Yokugetsu kara tekiyou saremasu.","It takes effect next month."]],
    checks: ["Which phrase names the amount billed every month?","Which request changes service terms without ending the contract?","Which word refers to terminating the contract?","Which statement says new terms apply beginning next month?"],
  },
];

const batch31: Scenario[] = [
  {
    id: "produce-label", title: "Understand produce labels", context: "San identifies where food was produced. Shun means food is in its usual peak season.",
    entries: [
      ["domestic-produce","国産","Kokusan","Domestically produced","உள்நாட்டில் தயாரிக்கப்பட்டது","国産のりんごを選びます。","Kokusan no ringo o erabimasu.","I choose domestically grown apples."],
      ["growing-region","産地","Sanchi","Production region","உற்பத்திப் பகுதி","野菜の産地を確認します。","Yasai no sanchi o kakunin shimasu.","I check where the vegetables were grown."],
      ["in-season","旬","Shun","Peak season","சிறந்த பருவம்","今は桃が旬です。","Ima wa momo ga shun desu.","Peaches are in season now."],
      ["sold-by-weight","量り売り","Hakariuri","Sold by weight","எடைப்படி விற்பனை","この店では豆を量り売りしています。","Kono mise de wa mame o hakariuri shite imasu.","This shop sells beans by weight."],
    ],
    turns: [["Shopper","この桃の産地はどこですか。","Kono momo no sanchi wa doko desu ka.","Where were these peaches grown?"], ["Clerk","山梨県です。今が旬ですよ。","Yamanashi-ken desu. Ima ga shun desu yo.","In Yamanashi Prefecture. They are in season now."]],
    checks: ["Which label says the produce comes from within the country?","What term tells you the region where a vegetable was grown?","What word describes the best season to buy something fresh?","Which sign shows that the purchase price depends on weight?"],
  },
  {
    id: "package-reading", title: "Compare grocery packages", context: "Naiyouryou says how much is inside. Mihou and kaifuu can apply to unopened and opened packages, and dates are separate from quantity.",
    entries: [
      ["net-content","内容量","Naiyouryou","Net contents","உள்ளடக்கத்தின் நிகர அளவு","内容量は二百グラムです。","Naiyouryou wa nihyaku guramu desu.","The net contents are two hundred grams."],
      ["unopened","未開封","Mikaifuu","Unopened","திறக்கப்படாதது","未開封のまま保存します。","Mikaifuu no mama hozon shimasu.","Store it unopened."],
      ["best-before","賞味期限","Shoumi kigen","Best-before date","சிறந்த தரத்துக்கான கடைசித் தேதி","賞味期限を確認します。","Shoumi kigen o kakunin shimasu.","I check the best-before date."],
      ["keep-refrigerated","要冷蔵","You reizou","Keep refrigerated","குளிர்சாதனத்தில் வைக்க வேண்டும்","この商品は要冷蔵です。","Kono shouhin wa you reizou desu.","This product should be refrigerated."],
    ],
    turns: [["Shopper","この商品の内容量はどこに書いてありますか。","Kono shouhin no naiyouryou wa doko ni kaite arimasu ka.","Where is the package quantity written?"], ["Clerk","裏にあります。賞味期限も近くにあります。","Ura ni arimasu. Shoumi kigen mo chikaku ni arimasu.","It is on the back. The best-before date is nearby."]],
    checks: ["Which label gives the quantity inside rather than the packaging weight?","Which description means the seal has not been broken?","Which term points to the best-before date printed on a pack?","Which storage label tells a shopper to put the product in the refrigerator?"],
  },
  {
    id: "checkout-options", title: "Respond at the checkout", context: "At many checkouts a cashier may ask about a bag or a points card. Use irimasen when you do not need an offered object.",
    entries: [
      ["shopping-bag","レジ袋","Reji bukuro","Checkout bag","வாங்கிய பொருட்களுக்கான பை","レジ袋は要りますか。","Reji bukuro wa irimasu ka.","Do you need a checkout bag?"],
      ["no-bag-thanks","袋は要りません","Fukuro wa irimasen","I do not need a bag","எனக்குப் பை தேவையில்லை","袋は要りません。自分の袋があります。","Fukuro wa irimasen. Jibun no fukuro ga arimasu.","I do not need a bag. I have my own."],
      ["point-card","ポイントカード","Pointo kaado","Loyalty points card","புள்ளிகள் சேகரிக்கும் அட்டை","ポイントカードをお持ちですか。","Pointo kaado o omochi desu ka.","Do you have a points card?"],
      ["pay-separately","別々に払います","Betsubetsu ni haraimasu","We will pay separately","நாங்கள் தனித்தனியாகச் செலுத்துவோம்","この二つは別々に払います。","Kono futatsu wa betsubetsu ni haraimasu.","We will pay for these two separately."],
    ],
    turns: [["Cashier","レジ袋は要りますか。","Reji bukuro wa irimasu ka.","Do you need a checkout bag?"], ["Shopper","袋は要りません。ポイントカードはあります。","Fukuro wa irimasen. Pointo kaado wa arimasu.","I do not need a bag. I do have a points card."]],
    checks: ["Which item is the cashier offering for carrying purchases?","Which reply declines an extra carry bag?","Which card collects rewards for purchases?","Which phrase asks for independent payments rather than one combined total?"],
  },
];

const batch32: Scenario[] = [
  {
    id: "laundromat-control", title: "Use a coin laundry", context: "Sentaku and kansou are different stages. Check whether the soap is added before starting the machine.",
    entries: [
      ["washing-cycle","洗濯","Sentaku","Washing clothes","துணி துவைத்தல்","洗濯は三十分かかります。","Sentaku wa sanjuppun kakarimasu.","Washing takes thirty minutes."],
      ["drying-cycle","乾燥","Kansou","Drying","உலர்த்துதல்","次は乾燥を選びます。","Tsugi wa kansou o erabimasu.","Next I choose drying."],
      ["detergent-auto","洗剤は自動で入ります","Senzai wa jidou de hairimasu","Detergent is added automatically","சலவைச் சோப்பு தானாக சேர்க்கப்படும்","この機械では洗剤は自動で入ります。","Kono kikai de wa senzai wa jidou de hairimasu.","This machine adds detergent automatically."],
      ["remaining-time","残り時間","Nokori jikan","Time remaining","மீதமுள்ள நேரம்","残り時間は十分です。","Nokori jikan wa juppun desu.","Ten minutes remain."],
    ],
    turns: [["Customer","洗剤は必要ですか。","Senzai wa hitsuyou desu ka.","Do I need detergent?"], ["Attendant","洗剤は自動で入ります。","Senzai wa jidou de hairimasu.","Detergent is added automatically."]],
    checks: ["Which programme removes dirt with water?","Which programme removes moisture after washing?","Which instruction says you need not supply your own soap?","Which number indicates how long it will be before the machine finishes?"],
  },
  {
    id: "care-labels", title: "Read clothing care labels", context: "Te arai means washing by hand. Care instructions may forbid certain methods and recommend drying in the shade.",
    entries: [
      ["hand-wash","手洗い","Tearai","Hand wash","கையால் துவைத்தல்","この服は手洗いです。","Kono fuku wa tearai desu.","This garment should be hand washed."],
      ["no-tumble","タンブル乾燥禁止","Tanburu kansou kinshi","Do not tumble dry","சுழல் உலர்த்தியில் உலர்த்தத் தடை","タグにタンブル乾燥禁止とあります。","Tagu ni tanburu kansou kinshi to arimasu.","The label says not to tumble dry."],
      ["shade-dry","陰干し","Kageboshi","Drying in the shade","நிழலில் உலர்த்துதல்","洗ったら陰干しします。","Arattara kageboshi shimasu.","After washing it, I dry it in the shade."],
      ["low-heat-iron","低温でアイロンをかけます","Teion de airon o kakemasu","I iron it on low heat","குறைந்த வெப்பத்தில் இஸ்திரி செய்கிறேன்","このシャツは低温でアイロンをかけます。","Kono shatsu wa teion de airon o kakemasu.","I iron this shirt on low heat."],
    ],
    turns: [["Housemate","この服は乾燥機に入れてもいいですか。","Kono fuku wa kansouki ni irete mo ii desu ka.","Can I put this garment in the dryer?"], ["Housemate 2","タンブル乾燥禁止です。陰干ししてください。","Tanburu kansou kinshi desu. Kageboshi shite kudasai.","Do not tumble dry it. Please dry it in the shade."]],
    checks: ["Which care instruction recommends cleaning the fabric manually?","Which warning rules out a rotating dryer?","Which expression tells you to avoid direct sunshine while drying?","Which instruction describes the suitable heat setting for pressing a shirt?"],
  },
  {
    id: "stain-service", title: "Explain a stain at a cleaner", context: "Shimi describes a stain. Use no ato to say what left the mark and itsu to ask when the item will be ready.",
    entries: [
      ["stain-cleaner","しみ","Shimi","Stain","கறை","袖にしみがあります。","Sode ni shimi ga arimasu.","There is a stain on the sleeve."],
      ["coffee-mark","コーヒーの跡","Koohii no ato","Coffee stain","காபி கறை","これはコーヒーの跡です。","Kore wa koohii no ato desu.","This is a coffee stain."],
      ["stain-removal","しみ抜き","Shiminuki","Stain removal","கறை நீக்குதல்","しみ抜きもお願いします。","Shiminuki mo onegai shimasu.","Stain removal too, please."],
      ["ready-cleaning","いつ仕上がりますか","Itsu shiagarimasu ka","When will it be ready?","எப்போது தயாராகும்?","この上着はいつ仕上がりますか。","Kono uwagi wa itsu shiagarimasu ka.","When will this jacket be ready?"],
    ],
    turns: [["Customer","袖にコーヒーの跡があります。しみ抜きもお願いします。","Sode ni koohii no ato ga arimasu. Shiminuki mo onegai shimasu.","There is a coffee stain on the sleeve. Stain removal too, please."], ["Clerk","承知しました。金曜日に仕上がります。","Shouchi shimashita. Kinyoubi ni shiagarimasu.","Understood. It will be ready on Friday."]],
    checks: ["Which general noun names a mark left on a garment?","Which expression explains exactly what caused the discolouration?","Which service asks the cleaner to treat a specific mark?","Which question asks when the cleaner will finish the garment?"],
  },
];

const batch33: Scenario[] = [
  {
    id: "choose-exhibit", title: "Choose an exhibition", context: "Tenrankai means an exhibition. Jou setsu means permanent, while tokubetsu means special.",
    entries: [
      ["special-exhibition","特別展","Tokubetsuten","Special exhibition","சிறப்புக் கண்காட்சி","特別展は二階で開かれています。","Tokubetsuten wa nikai de hirakarete imasu.","The special exhibition is on the second floor."],
      ["permanent-gallery","常設展示","Jousetsu tenji","Permanent exhibition","நிரந்தரக் கண்காட்சி","常設展示も見られます。","Jousetsu tenji mo miraremasu.","You can also see the permanent exhibition."],
      ["museum-guide","音声ガイド","Onsei gaido","Audio guide","ஒலி வழிகாட்டி","音声ガイドを借ります。","Onsei gaido o karimasu.","I will borrow an audio guide."],
      ["exhibition-period","会期","Kaiki","Exhibition dates","கண்காட்சி நடைபெறும் காலம்","会期は日曜日までです。","Kaiki wa nichiyoubi made desu.","The exhibition runs until Sunday."],
    ],
    turns: [["Visitor","特別展の会期はいつまでですか。","Tokubetsuten no kaiki wa itsu made desu ka.","How long does the special exhibition run?"], ["Attendant","日曜日までです。音声ガイドもあります。","Nichiyoubi made desu. Onsei gaido mo arimasu.","Until Sunday. An audio guide is also available."]],
    checks: ["Which label marks an exhibit presented as a special event?","Which label identifies the galleries on continuing display?","Which item gives spoken commentary as you look at objects?","Which heading tells you the duration of the exhibition?"],
  },
  {
    id: "theatre-ticket", title: "Read a theatre ticket", context: "Seats may be reserved or unassigned. On listings, kaijou is the time the venue opens and kaien is the start of the show.",
    entries: [
      ["doors-open","開場","Kaijou","Doors open","அரங்கம் திறக்கும் நேரம்","開場は六時です。","Kaijou wa rokuji desu.","Doors open at six."],
      ["performance-start","開演","Kaien","Performance starts","நிகழ்ச்சி தொடங்கும் நேரம்","開演は六時半です。","Kaien wa rokuji han desu.","The performance starts at half past six."],
      ["reserved-seating","指定席","Shiteiseki","Reserved seat","முன்பதிவு இருக்கை","この券は指定席です。","Kono ken wa shiteiseki desu.","This ticket has a reserved seat."],
      ["unassigned-seating","自由席","Jiyuuseki","Unassigned seating","ஒதுக்கப்படாத இருக்கை","午後の回は自由席です。","Gogo no kai wa jiyuuseki desu.","The afternoon performance has unassigned seating."],
    ],
    turns: [["Visitor","開場と開演は同じ時刻ですか。","Kaijou to kaien wa onaji jikoku desu ka.","Do the doors open at the same time the show starts?"], ["Staff","いいえ。開場は六時、開演は六時半です。","Iie. Kaijou wa rokuji, kaien wa rokuji han desu.","No. Doors open at six, and the performance starts at half past six."]],
    checks: ["Which listing time tells you when the audience can enter?","Which listing time tells you when the performance begins?","Which ticket category gives you an allocated chair?","Which ticket category lets you choose among free chairs?"],
  },
  {
    id: "community-event", title: "Join a local event", context: "Moushikomi means signing up. To ask whether an event costs anything, look for sankahi and muryou.",
    entries: [
      ["participation-fee","参加費","Sankahi","Participation fee","பங்கேற்புக் கட்டணம்","参加費は五百円です。","Sankahi wa gohyaku en desu.","The participation fee is five hundred yen."],
      ["advance-registration","事前申し込み","Jizen moushikomi","Advance registration","முன்பதிவு","事前申し込みが必要です。","Jizen moushikomi ga hitsuyou desu.","Advance registration is required."],
      ["same-day-registration","当日受付","Toujitsu uketsuke","Same-day registration","அன்றைய பதிவு","当日受付は九時からです。","Toujitsu uketsuke wa kuji kara desu.","Same-day registration starts at nine."],
      ["place-event","会場","Kaijou","Event venue","நிகழ்விடம்","会場は公民館です。","Kaijou wa kouminkan desu.","The venue is the community centre."],
    ],
    turns: [["Resident","事前申し込みが必要ですか。","Jizen moushikomi ga hitsuyou desu ka.","Do I need to register in advance?"], ["Organiser","いいえ。当日受付は九時からです。","Iie. Toujitsu uketsuke wa kuji kara desu.","No. On-the-day registration begins at nine."]],
    checks: ["Which term is the price charged to take part?","Which registration type asks you to sign up before the event date?","Which registration type is handled on the event day?","Which label tells you the place where an event is held?"],
  },
];

const batch34: Scenario[] = [
  {
    id: "cleanup-meeting", title: "Join a neighbourhood cleanup", context: "Shuugou means gathering. Mochimono lists what you need to bring.",
    entries: [
      ["meeting-point","集合場所","Shuugou basho","Meeting point","சந்திக்கும் இடம்","集合場所は公園の入口です。","Shuugou basho wa kouen no iriguchi desu.","The meeting point is the park entrance."],
      ["things-to-bring","持ち物","Mochimono","Things to bring","கொண்டு வரவேண்டிய பொருட்கள்","持ち物を確認してください。","Mochimono o kakunin shite kudasai.","Please check the list of what to bring."],
      ["work-gloves","軍手","Gunte","Work gloves","வேலைக் கையுறைகள்","軍手を持ってきてください。","Gunte o motte kite kudasai.","Please bring work gloves."],
      ["cancel-if-rain","雨天中止","Uten chuushi","Cancelled if it rains","மழை பெய்தால் ரத்து","清掃活動は雨天中止です。","Seisou katsudou wa uten chuushi desu.","The cleanup is cancelled if it rains."],
    ],
    turns: [["Volunteer","集合場所と持ち物を教えてください。","Shuugou basho to mochimono o oshiete kudasai.","Please tell me where to meet and what to bring."], ["Organiser","公園の入口です。軍手を持ってきてください。","Kouen no iriguchi desu. Gunte o motte kite kudasai.","The park entrance. Bring work gloves."]],
    checks: ["Which label tells volunteers where to gather?","Which heading lists items to bring from home?","Which protective item covers the hands during the cleanup?","Which notice says the cleanup will be called off in wet weather?"],
  },
  {
    id: "offer-volunteer", title: "Offer to volunteer", context: "Tetsudai means assistance. Ask nani o sureba ii before beginning work when you have not been assigned a task.",
    entries: [
      ["can-i-help","何かお手伝いできますか","Nanika otetsudai dekimasu ka","Can I help with anything?","ஏதாவது உதவி செய்யலாமா?","何かお手伝いできますか。","Nanika otetsudai dekimasu ka.","Can I help with anything?"],
      ["what-should-do","何をすればいいですか","Nani o sureba ii desu ka","What should I do?","நான் என்ன செய்ய வேண்டும்?","次は何をすればいいですか。","Tsugi wa nani o sureba ii desu ka.","What should I do next?"],
      ["share-roles","役割を分けます","Yakuwari o wakemasu","Divide up the roles","பொறுப்புகளைப் பிரிக்கிறோம்","まず役割を分けます。","Mazu yakuwari o wakemasu.","First we divide up the roles."],
      ["ill-take-charge","私が担当します","Watashi ga tantou shimasu","I will take charge","நான் பொறுப்பேற்கிறேன்","受付は私が担当します。","Uketsuke wa watashi ga tantou shimasu.","I will take charge of reception."],
    ],
    turns: [["Volunteer","何かお手伝いできますか。","Nanika otetsudai dekimasu ka.","Can I help with anything?"], ["Organiser","ありがとうございます。まず役割を分けます。","Arigatou gozaimasu. Mazu yakuwari o wakemasu.","Thank you. First we’ll divide up the roles."]],
    checks: ["Which phrase offers to assist without assuming a specific job?","Which question asks for your next assignment?","Which phrase describes allocating responsibilities among the group?","Which statement volunteers yourself as the person responsible?"],
  },
  {
    id: "report-neighbourhood-hazard", title: "Describe a local hazard", context: "A clear report combines the location, the hazard, and a request for action. Use the object plus ga before the description.",
    entries: [
      ["street-light-out","街灯が消えています","Gaitou ga kiete imasu","The street light is out","தெருவிளக்கு அணைந்துள்ளது","交差点の街灯が消えています。","Kousaten no gaitou ga kiete imasu.","The street light at the intersection is out."],
      ["fallen-branch","折れた枝","Oreta eda","Broken branch","முறிந்த கிளை","歩道に折れた枝があります。","Hodou ni oreta eda ga arimasu.","There is a broken branch on the sidewalk."],
      ["trip-hazard","つまずきやすいです","Tsumazuki yasui desu","It is easy to trip","தடுக்கி விழும் அபாயம் உள்ளது","この場所はつまずきやすいです。","Kono basho wa tsumazuki yasui desu.","It is easy to trip in this spot."],
      ["have-it-checked","確認をお願いします","Kakunin o onegai shimasu","Please check it","தயவுசெய்து சரிபார்க்கவும்","現場の確認をお願いします。","Genba no kakunin o onegai shimasu.","Please inspect the site."],
    ],
    turns: [["Resident","歩道に折れた枝があります。現場の確認をお願いします。","Hodou ni oreta eda ga arimasu. Genba no kakunin o onegai shimasu.","There is a broken branch on the sidewalk. Please inspect the site."], ["Officer","場所を教えていただけますか。","Basho o oshiete itadakemasu ka.","Could you tell me the location?"]],
    checks: ["Which report says a public lamp is no longer lit?","Which expression identifies a piece of a tree snapped off onto the path?","What description highlights the risk of catching one’s foot?","Which polite closing request asks the office to have a look at the problem?"],
  },
];

export const japaneseCourse: Unit[] = [
  { id: "ja-course-transport", number: 6, title: "Getting around by train", description: "Buy a ticket, find your platform, and change trains.", lessons: transport.map(lesson) },
  { id: "ja-course-dining", number: 7, title: "Eating out", description: "Get seated, ask about ingredients, and pay the bill.", lessons: dining.map(lesson) },
  { id: "ja-course-schedules", number: 8, title: "Making and changing plans", description: "Book appointments, handle delays, and make plans with friends.", lessons: schedules.map(lesson) },
  { id: "ja-course-help", number: 9, title: "Getting help in town", description: "Report a lost item, describe a symptom, or ask about a repair.", lessons: help.map(lesson) },
  { id: "ja-course-accommodation", number: 10, title: "Staying at a hotel", description: "Check in, make room requests, and store luggage after checkout.", lessons: accommodation.map(lesson) },
  { id: "ja-course-communication", number: 11, title: "Getting your message across", description: "Ask someone to repeat, mail a parcel, and fix communication on a call.", lessons: communication.map(lesson) },
  { id: "ja-course-habits", number: 12, title: "Routines and sequences", description: "Describe mornings, weekly habits, and a sequence of chores.", lessons: habits.map(lesson) },
  { id: "ja-course-work", number: 13, title: "Workplace essentials", description: "Discuss deadlines, ask colleagues for help, and communicate an absence.", lessons: work.map(lesson) },
  { id: "ja-course-kana-reading", number: 14, title: "Reading kana in context", description: "Practise the sa row, small tsu, and long vowels in katakana.", lessons: kana.map(lesson) },
  { id: "ja-course-counters", number: 15, title: "Counting what you order", description: "Count drinks, books, bottles, and general items.", lessons: counts.map(lesson) },
  { id: "ja-course-verb-forms", number: 16, title: "Negatives and past forms", description: "Talk about actions and descriptions across time in polite and casual Japanese.", lessons: verbForms.map(lesson) },
  { id: "ja-course-particle-choices", number: 17, title: "Choosing particles in context", description: "Distinguish location, topic, subject, listing and possession markers.", lessons: particles.map(lesson) },
  { id: "ja-course-urgent-needs", number: 18, title: "Urgent needs and health communication", description: "Get help, explain an injury, and ask a pharmacist to clarify instructions.", lessons: emergencies.map(lesson) },
  { id: "ja-course-calendar", number: 19, title: "Time and dates", description: "Read clock times, calendar dates, and relative schedule expressions.", lessons: calendar.map(lesson) },
  { id: "ja-course-kana-patterns", number: 20, title: "Kana sound patterns", description: "Read voiced characters, combined kana, and borrowed words in public signs.", lessons: kanaPatterns.map(lesson) },
  { id: "ja-course-comparisons", number: 21, title: "Comparing choices", description: "Compare prices, routes, and preferences.", lessons: comparisons.map(lesson) },
  { id: "ja-course-public-rules", number: 22, title: "Permission and public rules", description: "Ask permission, interpret signs, and explain a rule.", lessons: publicRules.map(lesson) },
  { id: "ja-course-returns", number: 23, title: "Returning purchases", description: "Exchange a size, ask about refunds, and report a fault.", lessons: returns.map(lesson) },
  { id: "ja-course-study", number: 24, title: "Study and classroom Japanese", description: "Set goals, follow instructions, and ask for explanations.", lessons: study.map(lesson) },
  { id: "ja-course-invitations", number: 25, title: "Making invitations", description: "Invite people, accept, decline, and adjust your level of politeness.", lessons: invitations.map(lesson) },
  { id: "ja-course-housing", number: 26, title: "Finding a place to live", description: "Arrange a viewing, understand costs, and ask about common spaces.", lessons: housing.map(lesson) },
  { id: "ja-course-accessible-travel", number: 27, title: "Getting around accessibly", description: "Find step-free routes and request assistance.", lessons: practical0.map(lesson) },
  { id: "ja-course-public-opening-times", number: 28, title: "Opening times and public schedules", description: "Read facility hours, find the last admission, and interpret closure notices.", lessons: practical1.map(lesson) },
  { id: "ja-course-banking-practical", number: 29, title: "At the bank", description: "Use an ATM and ask about bank procedures.", lessons: batch29.map(lesson) },
  { id: "ja-course-telecom-in-town", number: 30, title: "Phone and internet services", description: "Discuss a data SIM, network access, and plan changes.", lessons: batch30.map(lesson) },
  { id: "ja-course-supermarket-choices", number: 31, title: "At the supermarket", description: "Read produce labels, compare pack sizes, and understand checkout requests.", lessons: batch31.map(lesson) },
  { id: "ja-course-laundry-at-home", number: 32, title: "Laundry and clothing care", description: "Use a laundromat, read care instructions, and explain a clothing problem.", lessons: batch32.map(lesson) },
  { id: "ja-course-culture-outings", number: 33, title: "Museum and theatre visits", description: "Read exhibit and performance details.", lessons: batch33.map(lesson) },
  { id: "ja-course-neighbourhood-activities", number: 34, title: "Helping in the neighbourhood", description: "Find cleanup instructions, sign up to help, and report a hazard.", lessons: batch34.map(lesson) },
];

