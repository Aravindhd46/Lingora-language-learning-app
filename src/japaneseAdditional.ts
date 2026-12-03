import type { Lesson, Unit } from "./content";

type Term = readonly [
  native: string, roman: string, english: string, tamil: string,
  example: string, exampleRoman: string, exampleMeaning: string, prompt: string,
];
type Turn = readonly [speaker: string, native: string, roman: string, meaning: string];
type Scene = readonly [id: string, title: string, context: string, terms: readonly Term[], turns: readonly Turn[]];

const outings: readonly Scene[] = [
  ["ferry-announcement", "Find your ferry and board", "At the pier, separate ticketing from boarding. Noriba names a boarding location, while kippu uriba is where you buy tickets. Listen for - kara hajimarimasu to catch a starting time.", [
    ["フェリー乗り場", "Ferii noriba", "Ferry boarding point", "பயணிகள் படகில் ஏறும் இடம்", "フェリー乗り場は海側です。", "Ferii noriba wa umigawa desu.", "The ferry boarding point is on the seaward side.", "You have a ticket and are looking for the place to get onto the ferry. Which sign helps?"],
    ["切符売り場", "Kippu uriba", "Ticket counter", "பயணச்சீட்டு விற்பனை இடம்", "切符売り場で往復券を買いました。", "Kippu uriba de oufukuken o kaimashita.", "I bought a return ticket at the ticket counter.", "You need to buy a paper ticket before joining the queue. Which sign should you look for?"],
    ["乗船開始", "Jousen kaishi", "Start of boarding a boat", "படகில் ஏறுதல் தொடக்கம்", "乗船開始は九時十分です。", "Jousen kaishi wa kuji juppun desu.", "Boarding begins at 9:10.", "The board gives the time passengers may start getting onto the boat. Which heading labels it?"],
    ["最終便", "Saishuubin", "Last service of the day", "அன்றைய கடைசிச் சேவை", "最終便は六時に出ます。", "Saishuubin wa rokuji ni demasu.", "The last service leaves at six.", "You want to check the final scheduled sailing before the service closes for the day. Which item do you read?"],
  ], [
    ["Traveller", "すみません、乗船は何時からですか。", "Sumimasen, jousen wa nanji kara desu ka.", "Excuse me, what time does boarding start?"],
    ["Pier attendant", "九時十分からです。この乗り場でお待ちください。", "Kuji juppun kara desu. Kono noriba de omachi kudasai.", "From 9:10. Please wait at this boarding point."],
  ]],
  ["pottery-studio", "Join a pottery workshop", "Workshop instructions often name the material before the action. In nendo o koneru, the particle o marks what is kneaded. Sequence the work from shaping to firing before discussing when to collect the piece.", [
    ["粘土をこねる", "Nendo o koneru", "Knead the clay", "களிமண்ணைப் பிசைதல்", "最初に粘土をこねます。", "Saisho ni nendo o konemasu.", "First, knead the clay.", "Which instruction tells you to work the clay with your hands before forming the bowl?"],
    ["ろくろを回す", "Rokuro o mawasu", "Turn the pottery wheel", "குயவர் சக்கரத்தைச் சுழற்றுதல்", "ゆっくりろくろを回してください。", "Yukkuri rokuro o mawashite kudasai.", "Please turn the pottery wheel slowly.", "Your instructor wants you to make the wheel spin slowly. Which instruction names that action?"],
    ["釉薬をかける", "Yuuyaku o kakeru", "Apply glaze", "பீங்கான் மெருகுப் பூச்சைப் பூசுதல்", "乾いた器に釉薬をかけます。", "Kawaita utsuwa ni yuuyaku o kakemasu.", "Apply glaze to the dried vessel.", "The instructor describes adding a coating before firing. Which expression refers to applying the glaze?"],
    ["窯で焼く", "Kama de yaku", "Fire in a kiln", "சூளையில் சுடுதல்", "器は工房の窯で焼きます。", "Utsuwa wa koubou no kama de yakimasu.", "We fire the vessels in the studio kiln.", "Which phrase describes heating the formed pottery in the studio kiln?"],
  ], [
    ["Participant", "この器は今日持って帰れますか。", "Kono utsuwa wa kyou motte kaeremasu ka.", "Can I take this bowl home today?"],
    ["Instructor", "まだ窯で焼いていないので、来週お渡しします。", "Mada kama de yaite inai node, raishuu owatashi shimasu.", "We have not fired it yet, so we will give it to you next week."],
  ]],
  ["gallery-photography", "Understand gallery photography rules", "Restrictions can apply to a method rather than to all photography. Listen for wa when staff contrasts a permitted action with another action that is restricted. -te mo ii desu ka asks permission.", [
    ["撮影可能", "Satsuei kanou", "Photography permitted", "படம் எடுக்க அனுமதி உண்டு", "この部屋は撮影可能です。", "Kono heya wa satsuei kanou desu.", "Photography is allowed in this room.", "Which gallery label explicitly says you may take pictures in the room?"],
    ["フラッシュ禁止", "Furasshu kinshi", "No flash", "ஃபிளாஷ் பயன்படுத்தத் தடை", "作品の近くではフラッシュ禁止です。", "Sakuhin no chikaku de wa furasshu kinshi desu.", "Flash is prohibited near the artwork.", "You can take a photo but must turn off a particular camera function. Which sign indicates that restriction?"],
    ["三脚の使用", "Sankyaku no shiyou", "Use of a tripod", "முக்காலியைப் பயன்படுத்துதல்", "三脚の使用には許可が必要です。", "Sankyaku no shiyou ni wa kyoka ga hitsuyou desu.", "Using a tripod requires permission.", "Which phrase names the use of a three-legged camera stand?"],
    ["個人利用に限る", "Kojin riyou ni kagiru", "Limited to personal use", "தனிப்பட்ட பயன்பாட்டுக்கு மட்டும்", "撮った写真は個人利用に限ります。", "Totta shashin wa kojin riyou ni kagirimasu.", "The photos you take are limited to personal use.", "A notice allows an image in your own album, but limits further uses. Which expression sets that condition?"],
  ], [
    ["Visitor", "ここで写真を撮ってもいいですか。", "Koko de shashin o totte mo ii desu ka.", "May I take a picture here?"],
    ["Gallery attendant", "はい。でもフラッシュは使わないでください。", "Hai. Demo furasshu wa tsukawanaide kudasai.", "Yes. Please do not use flash, though."],
  ]],
  ["urban-garden", "Help at a neighbourhood garden", "The phrases below distinguish planting, moving existing plants, removing weeds, and watering. Use -te kudasai for an instruction and -mashou when suggesting a shared next action.", [
    ["種をまく", "Tane o maku", "Sow seeds", "விதைகளை விதைத்தல்", "春にこの畑で種をまきます。", "Haru ni kono hatake de tane o makimasu.", "We sow seeds in this plot in spring.", "Which phrase describes putting seeds into the soil to start new plants?"],
    ["苗を植え替える", "Nae o uekaeru", "Transplant seedlings", "நாற்றுகளை மாற்றி நடுதல்", "大きな鉢に苗を植え替えます。", "Ookina hachi ni nae o uekaemasu.", "We transplant the seedlings into a large pot.", "The plants have already sprouted and need room in a larger pot. Which action does the volunteer suggest?"],
    ["雑草を抜く", "Zassou o nuku", "Pull out weeds", "களைகளைப் பிடுங்குதல்", "通路の雑草を抜いてください。", "Tsuuro no zassou o nuite kudasai.", "Please pull out the weeds in the path.", "You are asked to remove unwanted plants growing in the walkway. Which phrase matches?"],
    ["水やり当番", "Mizuyari touban", "Person on watering duty", "தண்ணீர் ஊற்றும் பொறுப்பாளர்", "明日の水やり当番は私です。", "Ashita no mizuyari touban wa watashi desu.", "I am on watering duty tomorrow.", "Which item in the shared duty list identifies who waters the plants?"],
  ], [
    ["Volunteer", "今日は種をまきますか。", "Kyou wa tane o makimasu ka.", "Are we sowing seeds today?"],
    ["Coordinator", "いいえ、先に苗を植え替えましょう。", "Iie, saki ni nae o uekaemashou.", "No, let us transplant the seedlings first."],
  ]],
];

const decisions: readonly Scene[] = [
  ["food-prep-heat", "Follow cooking instructions on heat", "Weak, medium, and high heat are distinct settings in recipe instructions. De after a heat setting gives the way to cook. Hi o tomeru tells you to stop heating, for example before serving.", [
    ["弱火で煮る", "Yowabi de niru", "Simmer over low heat", "குறைந்த தீயில் வேகவைத்தல்", "野菜を弱火で10分煮ます。", "Yasai o yowabi de juppun nimasu.", "Simmer the vegetables over low heat for ten minutes.", "The instructions call for gentle heat while vegetables cook in liquid. Which step fits?"],
    ["中火にする", "Chuubi ni suru", "Set to medium heat", "மிதமான தீக்கு மாற்றுதல்", "油を入れたら中火にします。", "Abura o iretara chuubi ni shimasu.", "After adding oil, set the heat to medium.", "Which phrase tells the learner to change the stove to the middle setting?"],
    ["強火で炒める", "Tsuyobi de itameru", "Stir-fry over high heat", "அதிக தீயில் கிளறி வதக்குதல்", "最後に野菜を強火で炒めます。", "Saigo ni yasai o tsuyobi de itamemasu.", "At the end, stir-fry the vegetables over high heat.", "The final action needs a hot pan and quick movement. Which step describes it?"],
    ["火を止める", "Hi o tomeru", "Turn off the heat", "அடுப்புத் தீயை அணைத்தல்", "湯が沸いたら火を止めてください。", "Yu ga waitara hi o tomete kudasai.", "Please turn off the heat when the water boils.", "You are finished heating the pan. Which instruction tells you to stop the heat entirely?"],
  ], [
    ["Home cook", "このまま強火で煮ますか。", "Kono mama tsuyobi de nimasu ka.", "Do I keep cooking it over high heat?"],
    ["Friend", "弱火にして、あと10分煮てください。", "Yowabi ni shite, ato juppun nite kudasai.", "Turn it down and simmer for another ten minutes."],
  ]],
  ["community-survey", "Present a small survey carefully", "Distinguish response count, results as a proportion, and missing responses. Avoid concluding what all residents think when the survey covered only a subset.", [
    ["回答者数", "Kaitoushasuu", "Number of respondents", "பதிலளித்தவர்களின் எண்ணிக்கை", "回答者数は六十人です。", "Kaitoushasuu wa rokujuunin desu.", "There were sixty respondents.", "Which column records how many people sent a response rather than the number invited?"],
    ["有効回答", "Yuukou kaitou", "Valid response", "செல்லுபடியாகும் பதில்", "有効回答だけを集計しました。", "Yuukou kaitou dake o shuukei shimashita.", "We tallied only the valid responses.", "Which term describes submissions eligible to be included in the count?"],
    ["賛成の割合", "Sansei no wariai", "Proportion in favour", "ஆதரிப்பவர்களின் விகிதம்", "賛成の割合は六割でした。", "Sansei no wariai wa rokuwari deshita.", "Sixty percent were in favour.", "You report the share of respondents who support the proposal. Which phrase names that share?"],
    ["未回答", "Mikaitou", "Unanswered", "பதிலளிக்கப்படாதது", "この項目は未回答でした。", "Kono koumoku wa mikaitou deshita.", "This item was left unanswered.", "Which label describes a blank item for which the respondent gave no answer?"],
  ], [
    ["Resident", "町の人の六割が賛成でしたか。", "Machi no hito no rokuwari ga sansei deshita ka.", "Were sixty percent of townspeople in favour?"],
    ["Survey volunteer", "いいえ、回答した人の六割です。", "Iie, kaitou shita hito no rokuwari desu.", "No, sixty percent of the people who answered."],
  ]],
  ["library-catalogue", "Identify a book in a library catalogue", "Search records distinguish who wrote a work, who translated it, what edition you found, and the code for locating a copy. Compare these fields before walking to the shelf.", [
    ["著者名", "Choshamei", "Author's name", "ஆசிரியரின் பெயர்", "著者名で検索できます。", "Choshamei de kensaku dekimasu.", "You can search by the author's name.", "You know the writer's name but not the title. Which search field should you use?"],
    ["翻訳者名", "Honyakushamei", "Translator's name", "மொழிபெயர்ப்பாளரின் பெயர்", "翻訳者名は奥付にあります。", "Honyakushamei wa okuzuke ni arimasu.", "The translator's name is on the colophon page.", "Which field tells you who translated the book rather than who wrote the original?"],
    ["改訂版", "Kaiteiban", "Revised edition", "திருத்திய பதிப்பு", "この本の改訂版を探しています。", "Kono hon no kaiteiban o sagashite imasu.", "I am looking for the revised edition of this book.", "You need the edition revised after the first printing. Which label identifies it?"],
    ["請求記号", "Seikyuu kigou", "Library call number", "நூலக அலமாரிக் குறியீடு", "請求記号を控えて棚へ行きます。", "Seikyuu kigou o hikaete tana e ikimasu.", "I note the call number and go to the shelf.", "Which catalogue identifier helps you locate the physical book on its assigned shelf?"],
  ], [
    ["Reader", "同じ題名の本が二冊あります。", "Onaji daimei no hon ga nisatsu arimasu.", "There are two books with the same title."],
    ["Librarian", "著者名と出版年を確認してください。", "Choshamei to shuppannen o kakunin shite kudasai.", "Please check the author name and the publication year."],
  ]],
  ["website-accessibility", "Write precise website accessibility feedback", "State the obstacle and its impact, then offer a specific change. -dekinai marks what you cannot do. Asking that a feature be enabled is more actionable than calling the whole page difficult.", [
    ["文字を拡大する", "Moji o kakudai suru", "Enlarge the text", "எழுத்துகளைப் பெரிதாக்குதல்", "文字を拡大すると読みやすくなります。", "Moji o kakudai suru to yomiyasuku narimasu.", "Enlarging the text makes it easier to read.", "Which phrase names the action of making on-screen letters larger?"],
    ["代替テキスト", "Daitai tekisuto", "Alternative text", "மாற்று உரை", "画像に代替テキストを付けてください。", "Gazou ni daitai tekisuto o tsukete kudasai.", "Please add alternative text to the image.", "A screen reader needs a description for an informative picture. Which feature should be added?"],
    ["字幕を表示する", "Jimaku o hyouji suru", "Display subtitles", "வசன வரிகளைக் காட்டுதல்", "動画では字幕を表示できます。", "Douga de wa jimaku o hyouji dekimasu.", "The video can display subtitles.", "Which feature displays written dialogue together with a video?"],
    ["キーボードだけで操作する", "Kiiboodo dake de sousa suru", "Operate using only the keyboard", "விசைப்பலகையை மட்டும் பயன்படுத்தி இயக்குதல்", "キーボードだけで操作できるか確認します。", "Kiiboodo dake de sousa dekiru ka kakunin shimasu.", "We will check whether it can be operated with only a keyboard.", "Which action describes navigating the site without a mouse?"],
  ], [
    ["User", "この画像の内容が読み上げられません。", "Kono gazou no naiyou ga yomiageraremasen.", "I cannot have the content of this image read out."],
    ["Designer", "内容が分かる代替テキストを追加します。", "Naiyou ga wakaru daitai tekisuto o tsuika shimasu.", "We will add alternative text that explains the content."],
  ]],
];

function makeLesson([id, title, context, terms, turns]: Scene): Lesson {
  const lessonId = "ja-additional-" + id;
  return {
    id: lessonId,
    title,
    duration: 7,
    context,
    reviewStatus: "needs-native-review",
    vocab: terms.map(([word, roman, meaning, tamil, example, exampleRoman, exampleMeaning], index) => ({
      id: lessonId + "-term-" + (index + 1), word, roman, meaning, tamil, example, exampleRoman, exampleMeaning,
    })),
    dialogue: turns.map(([speaker, native, roman, meaning]) => ({ speaker, native, roman, meaning })),
    exercises: terms.map(([answer, roman, meaning, , , exampleRoman, exampleMeaning, prompt], index) => ({
      id: lessonId + "-check-" + (index + 1),
      answer,
      options: terms.map((term, position) => terms[(position + id.length) % terms.length][0]),
      prompt,
      explanation: roman + " means " + meaning + ". " + exampleRoman + " " + exampleMeaning,
    })),
  };
}

export const japaneseAdditional: Unit[] = [
  { id: "ja-additional-community-outings", number: 1, title: "Community outings and activities", description: "Take a ferry, join a workshop, read gallery rules and help in a shared garden.", lessons: outings.map(makeLesson) },
  { id: "ja-advanced-additional-precise-decisions", number: 2, title: "Instructions, records and practical feedback", description: "Follow a recipe, interpret survey results and communicate precise requests.", lessons: decisions.map(makeLesson) },
];
