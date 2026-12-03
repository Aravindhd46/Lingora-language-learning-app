import type { Lesson, Unit, Vocab } from "./content";

type Entry = [native: string, roman: string, meaning: string, tamil: string, example: string, exampleRoman: string, exampleMeaning: string, prompt: string];
type Turn = [speaker: string, native: string, roman: string, meaning: string];
type Scene = { id: string; title: string; context: string; entries: Entry[]; turns: Turn[]; grammar?: true };

function makeLesson(scene: Scene): Lesson {
  const id = "ja-advanced-" + scene.id;
  const vocab: Vocab[] = scene.entries.map(([word, roman, meaning, tamil, example, exampleRoman, exampleMeaning], i) => ({
    id: id + "-term-" + (i + 1), word, roman, meaning, tamil, example, exampleRoman, exampleMeaning,
  }));
  return {
    id,
    title: scene.title,
    duration: 8,
    context: scene.context,
    reviewStatus: "needs-native-review",
    vocab,
    dialogue: scene.turns.map(([speaker, native, roman, meaning]) => ({ speaker, native, roman, meaning })),
    exercises: scene.entries.map((entry, i) => {
      const target = vocab[i];
      const offset = (scene.id.length + 1) % vocab.length;
      return {
        id: target.id + "-check",
        prompt: entry[7],
        options: [...vocab.slice(offset), ...vocab.slice(0, offset)].map((word) => word.word),
        answer: target.word,
        explanation: target.roman + " means " + target.meaning + ". " + target.exampleRoman + " means " + target.exampleMeaning,
        ...(scene.grammar ? { category: "grammar" as const } : {}),
      };
    }),
  };
}

const explanations: Scene[] = [
  {
    id: "explaining-reasons", title: "Give a reason without sounding abrupt", grammar: true,
    context: "A colleague notices that you are leaving early. A plain verb or adjective plus n desu presents background that explains the situation; a noun before n desu needs na. Node connects a reason to what follows, and tame is common in more formal notices.",
    entries: [
      ["用事があるんです", "Youji ga aru n desu", "I have something to take care of", "எனக்கு ஒரு வேலை இருக்கிறது", "今日は用事があるんです。", "Kyou wa youji ga aru n desu.", "I have something to take care of today.", "Someone asks why you are leaving early. Which standalone response gives a personal reason without stating what the errand is?"],
      ["休みなんです", "Yasumi nan desu", "It is their day off", "அவருக்கு இன்று விடுமுறை", "担当者は今日休みなんです。", "Tantousha wa kyou yasumi nan desu.", "The person in charge is off today.", "The explanation ends with the noun yasumi. Which form correctly puts na before n desu?"],
      ["遅れるので", "Okureru node", "Because I will be late", "நான் தாமதமாக வருவதால்", "遅れるので、先に始めてください。", "Okureru node, saki ni hajimete kudasai.", "I will be late, so please start without me.", "Which clause politely gives lateness as the reason before asking a group to start without you?"],
      ["点検のため", "Tenken no tame", "Due to an inspection", "பரிசோதனை காரணமாக", "点検のため、午後は利用できません。", "Tenken no tame, gogo wa riyou dekimasen.", "Due to an inspection, it is unavailable this afternoon.", "A facility notice attributes its closure to an inspection. Which written cause clause suits that notice?"],
    ],
    turns: [
      ["Colleague", "今日はもう帰るんですか。", "Kyou wa mou kaeru n desu ka.", "Are you leaving already today?"],
      ["Employee", "はい、用事があるんです。", "Hai, youji ga aru n desu.", "Yes, I have something to take care of."],
    ],
  },
  {
    id: "certainty-and-evidence", title: "Separate what you saw from what you heard", grammar: true,
    context: "On the way home, explain which conclusions come from observation and which are second-hand. Furisou uses the verb stem and describes how the sky looks. Furu sou desu keeps the plain verb and reports information you heard. The difference is in what goes before sou.",
    entries: [
      ["降りそうです", "Furisou desu", "It looks like it will rain", "மழை பெய்யும் போல இருக்கிறது", "空が暗いですね。雨が降りそうです。", "Sora ga kurai desu ne. Ame ga furisou desu.", "The sky is dark. It looks like it will rain.", "You look up at dark clouds and predict rain from their appearance. Which expression uses the visual clue?"],
      ["降るそうです", "Furu sou desu", "I heard it will rain", "மழை பெய்யும் என்று கேள்விப்பட்டேன்", "予報では、今夜雨が降るそうです。", "Yohou de wa, kon'ya ame ga furu sou desu.", "According to the forecast, it will rain tonight.", "A colleague says the forecast predicts rain. Which phrase reports that information as hearsay?"],
      ["間に合うはずです", "Maniau hazu desu", "We should make it in time", "நாம் நேரத்திற்குள் சென்றுவிட வேண்டும்", "今出れば、開演に間に合うはずです。", "Ima dereba, kaien ni maniau hazu desu.", "If we leave now, we should make it before the show starts.", "The timetable gives you a reason to expect a punctual arrival. Which phrase expresses that reasoned expectation?"],
      ["混むかもしれません", "Komu kamo shiremasen", "It might get crowded", "கூட்டம் அதிகமாக இருக்கலாம்", "連休なので、道路が混むかもしれません。", "Renkyuu na node, douro ga komu kamo shiremasen.", "Because it is a long weekend, the roads might get crowded.", "You want to mention possible congestion without treating it as certain. Which phrase fits?"],
    ],
    turns: [
      ["Mio", "空が暗いね。降りそうだね。", "Sora ga kurai ne. Furisou da ne.", "The sky is dark. It looks like it will rain."],
      ["Nori", "予報では夜に降るそうだよ。", "Yohou de wa yoru ni furu sou da yo.", "The forecast says it will rain at night."],
    ],
  },
  {
    id: "alternatives", title: "Discuss a plan and its conditions", grammar: true,
    context: "Use tara for a particular condition or for an action you will take after something happens. Nara picks up an assumption or option already mentioned. Temo expresses what happens even if the condition is true.",
    entries: [
      ["着いたら連絡します", "Tsuitara renraku shimasu", "I will contact you when I arrive", "வந்ததும் தொடர்புகொள்கிறேன்", "駅に着いたら連絡します。", "Eki ni tsuitara renraku shimasu.", "I will contact you when I reach the station.", "Your friend wants a message after your train arrives. Which promise fixes the message to the time of arrival?"],
      ["行くなら予約しましょう", "Iku nara yoyaku shimashou", "If we are going, let us make a reservation", "போவதாக இருந்தால் முன்பதிவு செய்வோம்", "土曜に行くなら予約しましょう。", "Doyou ni iku nara yoyaku shimashou.", "If we are going on Saturday, let us make a reservation.", "Your friend proposes going on Saturday. Which reply takes up that proposal and suggests booking?"],
      ["雨が降っても行きます", "Ame ga futte mo ikimasu", "I will go even if it rains", "மழை பெய்தாலும் போவேன்", "傘があるので、雨が降っても行きます。", "Kasa ga aru node, ame ga futte mo ikimasu.", "I have an umbrella, so I will go even if it rains.", "A friend assumes rain will cancel your plans. Which phrase says the rain will not change your decision?"],
      ["中止になった場合", "Chuushi ni natta baai", "In the event that it is cancelled", "ரத்தானால்", "中止になった場合、受付にお知らせください。", "Chuushi ni natta baai, uketsuke ni oshirase kudasai.", "In the event of cancellation, please inform reception.", "A written procedure needs to state what to do in the event of cancellation. Which conditional opening fits?"],
    ],
    turns: [
      ["Organizer", "雨が降ったらどうしますか。", "Ame ga futtara dou shimasu ka.", "What will we do if it rains?"],
      ["Volunteer", "雨が降っても行きます。着いたら連絡します。", "Ame ga futte mo ikimasu. Tsuitara renraku shimasu.", "I will go even if it rains. I will contact you when I arrive."],
    ],
  },
];

const register: Scene[] = [
  {
    id: "visitors", title: "Welcome a visitor at reception", grammar: true,
    context: "Respectful verbs raise the person doing the action. Use irassharu for a visitor coming or being present. When you ask or visit someone yourself, ukagau describes your own action humbly. Avoid applying the respectful visitor verb to yourself.",
    entries: [
      ["いらっしゃいました", "Irasshaimashita", "The visitor arrived", "விருந்தினர் வந்துவிட்டார்", "お客様がいらっしゃいました。", "Okyakusama ga irasshaimashita.", "The visitor has arrived.", "Which respectful verb announces that an invited guest has arrived?"],
      ["お名前を伺ってもよろしいですか", "Onamae o ukagatte mo yoroshii desu ka", "May I ask your name?", "உங்கள் பெயரைக் கேட்கலாமா?", "恐れ入りますが、お名前を伺ってもよろしいですか。", "Osoreirimasu ga, onamae o ukagatte mo yoroshii desu ka.", "Excuse me, may I ask your name?", "You are the person asking a visitor for their name. Which request uses a humble verb for your action?"],
      ["少々お待ちください", "Shoushou omachi kudasai", "Please wait a moment", "சிறிது நேரம் காத்திருங்கள்", "確認いたしますので、少々お待ちください。", "Kakunin itashimasu node, shoushou omachi kudasai.", "I will check. Please wait a moment.", "Reception must check an appointment and asks the visitor to pause briefly. Which formula fits?"],
      ["お掛けになってください", "Okake ni natte kudasai", "Please take a seat", "தயவுசெய்து அமருங்கள்", "こちらにお掛けになってください。", "Kochira ni okake ni natte kudasai.", "Please take a seat here.", "Which respectful invitation gives the visitor a place to sit?"],
    ],
    turns: [
      ["Receptionist", "お名前を伺ってもよろしいですか。", "Onamae o ukagatte mo yoroshii desu ka.", "May I ask your name?"],
      ["Visitor", "西村と申します。", "Nishimura to moushimasu.", "My name is Nishimura."],
    ],
  },
  {
    id: "handling-inquiries", title: "Handle a phone inquiry for a coworker", grammar: true,
    context: "On the phone with a customer, use humble forms for yourself and describe members of your own company without raising them above the customer. In this exchange, orimasu describes where your colleague is, and uketamawarimasu accepts a message or request.",
    entries: [
      ["席を外しております", "Seki o hazushite orimasu", "They are away from their desk", "அவர் தனது இருக்கையில் இல்லை", "森はただいま席を外しております。", "Mori wa tadaima seki o hazushite orimasu.", "Mori is currently away from their desk.", "A customer calls for your colleague, who has stepped away temporarily. Which status suits an external call?"],
      ["ご用件を承ります", "Goyouken o uketamawarimasu", "I can take your message", "உங்கள் செய்தியைப் பெற்றுக்கொள்கிறேன்", "よろしければ、ご用件を承ります。", "Yoroshikereba, goyouken o uketamawarimasu.", "If you like, I can take your message.", "The caller wants to explain why they called. Which humble phrase offers to receive that message?"],
      ["折り返しご連絡いたします", "Orikaeshi gorenraku itashimasu", "We will get back to you", "உங்களை மீண்டும் தொடர்புகொள்கிறோம்", "確認のうえ、折り返しご連絡いたします。", "Kakunin no ue, orikaeshi gorenraku itashimasu.", "We will check and get back to you.", "You promise a later reply after checking something internally. Which expression makes that commitment?"],
      ["かしこまりました", "Kashikomarimashita", "Certainly; understood", "நிச்சயமாக, புரிந்தது", "午後のお電話ですね。かしこまりました。", "Gogo no odenwa desu ne. Kashikomarimashita.", "A call in the afternoon, understood.", "A customer asks for an afternoon callback. Which formal acknowledgement tells them you understood?"],
    ],
    turns: [
      ["Caller", "森さんはいらっしゃいますか。", "Mori-san wa irasshaimasu ka.", "Is Mori available?"],
      ["Employee", "森は席を外しております。よろしければ、ご用件を承ります。", "Mori wa seki o hazushite orimasu. Yoroshikereba, goyouken o uketamawarimasu.", "Mori is away from their desk. If you like, I can take a message."],
    ],
  },
  {
    id: "polite-disagreement", title: "Disagree gently in a meeting",
    context: "Acknowledge the other person before raising a concern. Tashika ni can signal that a point is valid. Ki ni naru frames an objection as a concern. A suggested alternative gives the group a way forward.",
    entries: [
      ["確かにそうですね", "Tashika ni sou desu ne", "That is certainly true", "அது நிச்சயமாக உண்மை", "早いほうが便利なのは、確かにそうですね。", "Hayai hou ga benri na no wa, tashika ni sou desu ne.", "It is certainly true that earlier would be more convenient.", "Before giving your concern, which phrase acknowledges the valid point your colleague just made?"],
      ["一点気になるのですが", "Itten ki ni naru no desu ga", "There is one point I am concerned about", "ஒரு விஷயம் குறித்து எனக்குக் கவலை உள்ளது", "一点気になるのですが、準備は間に合いますか。", "Itten ki ni naru no desu ga, junbi wa maniaimasu ka.", "I have one concern: will the preparations be ready in time?", "Which opening frames a possible problem as a concern rather than a direct rejection?"],
      ["別の案も検討しませんか", "Betsu no an mo kentou shimasen ka", "Shall we consider another proposal too?", "வேறொரு திட்டத்தையும் பரிசீலிப்போமா?", "時間があるので、別の案も検討しませんか。", "Jikan ga aru node, betsu no an mo kentou shimasen ka.", "Since we have time, shall we consider another proposal too?", "Which collaborative question invites the group to look at an alternative?"],
      ["いったん保留にしましょう", "Ittan horyuu ni shimashou", "Let us put it on hold for now", "இப்போதைக்கு அதை ஒத்திவைப்போம்", "情報がそろうまで、いったん保留にしましょう。", "Jouhou ga sorou made, ittan horyuu ni shimashou.", "Let us put it on hold until we have all the information.", "Which suggestion postpones a decision while you wait for missing information?"],
    ],
    turns: [
      ["Team lead", "金曜日に公開するのはどうですか。", "Kinyoubi ni koukai suru no wa dou desu ka.", "How about releasing it on Friday?"],
      ["Member", "一点気になるのですが、金曜までに確認できますか。", "Itten ki ni naru no desu ga, kinyou made ni kakunin dekimasu ka.", "I have one concern: can we check it by Friday?"],
    ],
  },
];

const written: Scene[] = [
  {
    id: "email-attachments", title: "Send and acknowledge an attachment",
    context: "A short business email can identify the file first, then say what you need the reader to do. Use tenpu shimasu to say you are attaching a file. Use uketorimashita when reporting that you received something.",
    entries: [
      ["資料を添付します", "Shiryou o tenpu shimasu", "I am attaching the materials", "ஆவணங்களை இணைக்கிறேன்", "ご依頼の資料を添付します。", "Goirai no shiryou o tenpu shimasu.", "I am attaching the materials you requested.", "A colleague requested reference documents. Which sentence tells them the files accompany this email?"],
      ["ご確認いただけますか", "Gokakunin itadakemasu ka", "Could you check it?", "அதைச் சரிபார்க்க முடியுமா?", "日付をご確認いただけますか。", "Hizuke o gokakunin itadakemasu ka.", "Could you check the date?", "You need a colleague to verify the date, not merely acknowledge receipt. Which request fits?"],
      ["受け取りました", "Uketorimashita", "I received it", "பெற்றுக்கொண்டேன்", "送っていただいたファイルを受け取りました。", "Okutte itadaita fairu o uketorimashita.", "I received the file you sent.", "You are replying to confirm that the attachment came through. Which expression reports receipt?"],
      ["添付漏れがありました", "Tenpu more ga arimashita", "An attachment was missing", "இணைக்க வேண்டிய கோப்பு விடுபட்டது", "添付漏れがありましたので、再送します。", "Tenpu more ga arimashita node, saisou shimasu.", "An attachment was missing, so I am resending the message.", "You sent the first email without its intended file. Which phrase acknowledges what went wrong?"],
    ],
    turns: [
      ["Mina", "資料を添付します。日付をご確認いただけますか。", "Shiryou o tenpu shimasu. Hizuke o gokakunin itadakemasu ka.", "I am attaching the materials. Could you check the date?"],
      ["Sato", "受け取りました。今日中に確認します。", "Uketorimashita. Kyoujuu ni kakunin shimasu.", "I received them. I will check today."],
    ],
  },
  {
    id: "public-notices", title: "Read a revised public notice",
    context: "A notice may describe a change without naming the writer. Honjitsu is a formal expression for today, while tōmen no aida indicates an open-ended period. Kimari shidai means as soon as something is decided.",
    entries: [
      ["本日に限り", "Honjitsu ni kagiri", "Today only", "இன்று மட்டும்", "本日に限り、入口が変わります。", "Honjitsu ni kagiri, iriguchi ga kawarimasu.", "The entrance changes today only.", "Which phrase tells readers the entrance change applies only on the current day?"],
      ["当面の間", "Toumen no aida", "For the time being", "இப்போதைக்கு", "当面の間、別館をご利用ください。", "Toumen no aida, bekkan o goriyou kudasai.", "For the time being, please use the annex.", "Which phrase states that the alternative arrangement will continue without giving an end date?"],
      ["決まり次第", "Kimari shidai", "As soon as it is decided", "முடிவு செய்தவுடன்", "再開日が決まり次第、お知らせします。", "Saikaibi ga kimari shidai, oshirase shimasu.", "We will announce the reopening date as soon as it is decided.", "Which wording ties publication of the reopening date to the moment a decision is made?"],
      ["訂正いたします", "Teisei itashimasu", "We are issuing a correction", "திருத்தம் செய்கிறோம்", "昨日のお知らせの時刻を訂正いたします。", "Kinou no oshirase no jikoku o teisei itashimasu.", "We are correcting the time in yesterday's announcement.", "Yesterday's notice listed the wrong time. Which formal wording explicitly corrects the earlier information?"],
    ],
    turns: [
      ["Resident", "別館を使うのは今日だけですか。", "Bekkan o tsukau no wa kyou dake desu ka.", "Do we use the annex only today?"],
      ["Staff member", "当面の間です。再開日が決まり次第、お知らせします。", "Toumen no aida desu. Saikaibi ga kimari shidai, oshirase shimasu.", "For the time being. We will announce the reopening date as soon as it is decided."],
    ],
  },
  {
    id: "report-sourcing", title: "Identify the source of a news claim", grammar: true,
    context: "A report can name its information source with ni yoru to, quote exact words with to nobemashita, or explicitly say that details have yet to be checked. Note the difference between an attributed claim and confirmation by the reporter.",
    entries: [
      ["発表によると", "Happyou ni yoru to", "According to the announcement", "அறிவிப்பின்படி", "市の発表によると、工事は来月始まります。", "Shi no happyou ni yoru to, kouji wa raigetsu hajimarimasu.", "According to the city's announcement, construction starts next month.", "Which opening attributes the schedule to a public announcement?"],
      ["と述べました", "To nobemashita", "Stated that", "என்று தெரிவித்தார்", "担当者は「安全が最優先です」と述べました。", "Tantousha wa anzen ga saiyuusen desu to nobemashita.", "The person in charge stated that safety comes first.", "Which construction ends a sentence reporting what the spokesperson said?"],
      ["確認されていません", "Kakunin sarete imasen", "It has not been confirmed", "உறுதிப்படுத்தப்படவில்லை", "詳しい原因は確認されていません。", "Kuwashii gen'in wa kakunin sarete imasen.", "The exact cause has not been confirmed.", "The cause remains unverified. Which phrase describes its confirmation status?"],
      ["見通しです", "Mitooshi desu", "It is expected", "எதிர்பார்க்கப்படுகிறது", "新しい施設は秋に開く見通しです。", "Atarashii shisetsu wa aki ni hiraku mitooshi desu.", "The new facility is expected to open in the autumn.", "Which wording marks the opening date as an outlook rather than a completed event?"],
    ],
    turns: [
      ["Reader", "新しい施設はいつ開く予定ですか。", "Atarashii shisetsu wa itsu hiraku yotei desu ka.", "When is the new facility due to open?"],
      ["Editor", "市の発表によると、秋に開く見通しです。", "Shi no happyou ni yoru to, aki ni hiraku mitooshi desu.", "According to the city's announcement, it is expected to open in the autumn."],
    ],
  },
];

const coordination: Scene[] = [
  {
    id: "community-briefing", title: "Divide tasks at a community event",
    context: "A team agrees who will lead each task. Tantou shimasu claims responsibility, bun tan shimasu shares the work, and hikitsugimasu means taking over from someone. Use these expressions to make the handover explicit.",
    entries: [
      ["受付を担当します", "Uketsuke o tantou shimasu", "I will be responsible for registration", "பதிவுப் பொறுப்பை ஏற்கிறேன்", "午前中は受付を担当します。", "Gozenchuu wa uketsuke o tantou shimasu.", "I will handle registration during the morning.", "You volunteer to be responsible for checking people in. Which statement makes your assigned duty clear?"],
      ["作業を分担します", "Sagyou o buntan shimasu", "We will divide the work", "பணிகளைப் பகிர்ந்துகொள்வோம்", "三人で作業を分担します。", "Sannin de sagyou o buntan shimasu.", "The three of us will divide the work.", "Three volunteers agree to split the tasks. Which phrase describes how they will organise the work?"],
      ["午後から引き継ぎます", "Gogo kara hikitsugimasu", "I will take over from the afternoon", "பிற்பகல் முதல் பொறுப்பேற்கிறேன்", "受付は午後から引き継ぎます。", "Uketsuke wa gogo kara hikitsugimasu.", "I will take over registration in the afternoon.", "You will relieve the morning volunteer after lunch. Which phrase announces your handover time?"],
      ["進み具合を共有します", "Susumiguai o kyouyuu shimasu", "We will share how things are progressing", "வேலை எவ்வாறு முன்னேறுகிறது என்பதைப் பகிர்வோம்", "昼に進み具合を共有します。", "Hiru ni susumiguai o kyouyuu shimasu.", "We will share a progress update at noon.", "The team needs everyone to hear the current status before continuing. Which phrase describes that update?"],
    ],
    turns: [
      ["Organizer", "午前中は私が受付を担当します。", "Gozenchuu wa watashi ga uketsuke o tantou shimasu.", "I will handle registration during the morning."],
      ["Volunteer", "では、午後から引き継ぎます。", "Dewa, gogo kara hikitsugimasu.", "Then I will take over in the afternoon."],
    ],
  },
  {
    id: "clarify-a-decision", title: "Check what a meeting decided", grammar: true,
    context: "To iu koto desu ka checks what something means. To iu wake de wa arimasen rejects an inference. To iu koto ni narimashita reports an agreed outcome. The little change after to iu signals whether you are asking, correcting, or reporting.",
    entries: [
      ["延期するということですか", "Enki suru to iu koto desu ka", "Does that mean we are postponing it?", "அதை ஒத்திவைக்கிறோம் என்று பொருளா?", "来月まで延期するということですか。", "Raigetsu made enki suru to iu koto desu ka.", "Does that mean we are postponing it until next month?", "You think your colleague implied a delay. Which question explicitly checks that inference?"],
      ["中止するというわけではありません", "Chuushi suru to iu wake de wa arimasen", "That does not mean we are cancelling it", "அதை ரத்து செய்கிறோம் என்று பொருளல்ல", "場所を変えますが、中止するというわけではありません。", "Basho o kaemasu ga, chuushi suru to iu wake de wa arimasen.", "We are moving it, but that does not mean we are cancelling it.", "Someone has incorrectly inferred that a venue change is a cancellation. Which form corrects that inference?"],
      ["来月行うことになりました", "Raigetsu okonau koto ni narimashita", "It has been decided that it will take place next month", "அடுத்த மாதம் நடத்த முடிவு செய்யப்பட்டுள்ளது", "説明会は来月行うことになりました。", "Setsumeikai wa raigetsu okonau koto ni narimashita.", "It has been decided that the briefing will take place next month.", "Which line reports a decision already made about when the briefing will occur?"],
      ["まだ検討中です", "Mada kentouchuu desu", "It is still under consideration", "இன்னும் பரிசீலனையில் உள்ளது", "会場についてはまだ検討中です。", "Kaijou ni tsuite wa mada kentouchuu desu.", "The venue is still under consideration.", "No venue has been approved yet. Which phrase states that discussion is ongoing?"],
    ],
    turns: [
      ["Staff member", "場所が変わるなら、中止ということですか。", "Basho ga kawaru nara, chuushi to iu koto desu ka.", "If the venue changes, does that mean it is cancelled?"],
      ["Organizer", "中止するというわけではありません。来月行うことになりました。", "Chuushi suru to iu wake de wa arimasen. Raigetsu okonau koto ni narimashita.", "It is not cancelled. It has been decided that it will take place next month."],
    ],
  },
  {
    id: "review-a-draft", title: "Explain changes to a shared draft",
    context: "When giving editing feedback, distinguish comments added to a draft from actual rewriting. Tsuke kuwaemashita adds something, ijisuru keeps it, and kakinaosu rewrites it. Mention what changed so the next reader knows where to look.",
    entries: [
      ["注釈を付け加えました", "Chuushaku o tsukekuwaemashita", "I added an annotation", "ஒரு விளக்கக் குறிப்பைச் சேர்த்தேன்", "表の下に注釈を付け加えました。", "Hyou no shita ni chuushaku o tsukekuwaemashita.", "I added an annotation below the table.", "You inserted an explanatory note below a table without replacing the table. Which phrase describes your edit?"],
      ["元の表現を維持します", "Moto no hyougen o iji shimasu", "We will keep the original wording", "அசல் சொல்லாக்கத்தைத் தக்கவைத்துக்கொள்வோம்", "この箇所は元の表現を維持します。", "Kono kasho wa moto no hyougen o iji shimasu.", "We will retain the original wording in this passage.", "A colleague suggests a change, but the group decides to retain the original wording. Which phrase records that decision?"],
      ["冒頭を書き直しました", "Boutou o kakinaoshimashita", "I rewrote the opening", "தொடக்கத்தை மீண்டும் எழுதினேன்", "読みやすいように冒頭を書き直しました。", "Yomiyasui you ni boutou o kakinaoshimashita.", "I rewrote the opening so it would be easier to read.", "You replaced the opening section with new wording. Which phrase tells a reviewer exactly what changed?"],
      ["修正箇所を示しました", "Shuusei kasho o shimeshimashita", "I marked the sections that were revised", "திருத்தப்பட்ட பகுதிகளைக் குறித்தேன்", "赤い線で修正箇所を示しました。", "Akai sen de shuusei kasho o shimeshimashita.", "I used red lines to mark the areas I revised.", "A reader asks where to see the revisions. Which phrase tells them you marked those sections?"],
    ],
    turns: [
      ["Reviewer", "最初の段落は変えましたか。", "Saisho no danraku wa kaemashita ka.", "Did you change the first paragraph?"],
      ["Writer", "はい、冒頭を書き直しました。赤い線で修正箇所を示しました。", "Hai, boutou o kakinaoshimashita. Akai sen de shuusei kasho o shimeshimashita.", "Yes, I rewrote the opening and marked the revisions with a red line."],
    ],
  },
];

const interpretation: Scene[] = [
  {
    id: "concession-and-evaluation", title: "Explain a mixed opinion about a review", grammar: true,
    context: "Kedo sounds conversational; mono no is often used in written contrast. Ippou de can introduce another side of the same topic. Use mattaku to strengthen a following negative when you really mean absolutely none.",
    entries: [
      ["便利なものの", "Benri na mono no", "Although it is convenient", "வசதியாக இருந்தாலும்", "この機能は便利なものの、設定に時間がかかります。", "Kono kinou wa benri na mono no, settei ni jikan ga kakarimasu.", "Although this feature is convenient, it takes time to set up.", "Which written clause concedes that a feature is useful before describing a drawback?"],
      ["価格が手頃な一方で", "Kakaku ga tegoro na ippou de", "While its price is affordable", "விலை மலிவாக இருந்தாலும் மறுபுறம்", "価格が手頃な一方で、色の選択肢が少ないです。", "Kakaku ga tegoro na ippou de, iro no sentakushi ga sukunai desu.", "The price is affordable, but there are few colours to choose from.", "Which clause introduces the affordability side of a balanced comparison?"],
      ["まったく気になりません", "Mattaku ki ni narimasen", "It does not bother me at all", "அது எனக்குச் சிறிதும் தொந்தரவில்லை", "音はまったく気になりません。", "Oto wa mattaku ki ni narimasen.", "The noise does not bother me at all.", "Which response says a perceived drawback is no concern whatsoever for you?"],
      ["改善の余地があります", "Kaizen no yochi ga arimasu", "There is room for improvement", "மேம்படுத்த இடமுள்ளது", "説明には改善の余地があります。", "Setsumei ni wa kaizen no yochi ga arimasu.", "There is room to improve the explanation.", "Which phrase offers moderate criticism and suggests the issue can be improved?"],
    ],
    turns: [
      ["Reader", "このアプリの使い方は分かりやすいですか。", "Kono apuri no tsukaikata wa wakariyasui desu ka.", "Is it easy to understand how to use this app?"],
      ["Reviewer", "機能は便利なものの、説明には改善の余地があります。", "Kinou wa benri na mono no, setsumei ni wa kaizen no yochi ga arimasu.", "The features are useful, although the instructions could improve."],
    ],
  },
  {
    id: "causatives", title: "Explain who lets or asks someone to act", grammar: true,
    context: "The causative ending marks that someone makes or lets another person do something. Context and expressions such as -te moraimashita show permission. For arriving late when someone was expecting you, matasete sumimasen apologizes for making them wait.",
    entries: [
      ["先に帰らせてもらいました", "Saki ni kaerasete moraimashita", "I was allowed to leave early", "முன்னதாகச் செல்ல அனுமதி கிடைத்தது", "昨日は先に帰らせてもらいました。", "Kinou wa saki ni kaerasete moraimashita.", "Yesterday I was allowed to leave early.", "Your supervisor gave you permission to leave ahead of the others. Which form states that you were allowed?"],
      ["学生に発表させました", "Gakusei ni happyou sasemashita", "I had the students present", "மாணவர்களை விளக்கமளிக்கச் செய்தேன்", "授業で学生に発表させました。", "Jugyou de gakusei ni happyou sasemashita.", "I had the students give presentations in class.", "A teacher assigned the students to give presentations. Which sentence marks the teacher as the one directing the action?"],
      ["ご説明させてください", "Gosetsumei sasete kudasai", "Please let me explain", "தயவுசெய்து என்னை விளக்க அனுமதியுங்கள்", "変更した理由をご説明させてください。", "Henkou shita riyuu o gosetsumei sasete kudasai.", "Please let me explain why I changed it.", "You want permission to clarify a decision before discussing it further. Which phrase makes that request?"],
      ["お待たせしてすみません", "Omatase shite sumimasen", "I am sorry I kept you waiting", "உங்களைக் காக்க வைத்ததற்கு மன்னிக்கவும்", "お待たせしてすみません。こちらへどうぞ。", "Omatase shite sumimasen. Kochira e douzo.", "Sorry to keep you waiting. Please come this way.", "You arrive after the other person and caused them to wait. Which apology fits?"],
    ],
    turns: [
      ["Staff member", "お待たせしてすみません。", "Omatase shite sumimasen.", "I am sorry I kept you waiting."],
      ["Visitor", "大丈夫です。変更の理由を教えてください。", "Daijoubu desu. Henkou no riyuu o oshiete kudasai.", "That is all right. Please tell me why it changed."],
    ],
  },
];

const specialist: { key: string; title: string; description: string; scenes: Scene[] }[] = [
  {
    key: "civic-life", title: "Community services and civic notices", description: "Ask about recycling, confirm a service counter, and report a fault in public facilities.",
    scenes: [
      {
        id: "sorting-recycling", title: "Sort recyclables for collection day",
        context: "Collection schedules and separation rules are local. Learn the words bunbetsu, shuushuu, and shiteibi so you can read your own neighbourhood instructions and ask a resident for the correct day.",
        entries: [
          ["分別して出します", "Bunbetsu shite dashimasu", "Put it out after sorting", "வகைப்படுத்தி வெளியே வைப்போம்", "資源ごみは分別して出します。", "Shigen gomi wa bunbetsu shite dashimasu.", "We put recyclable waste out after sorting it.", "Which phrase says residents separate the recycling before putting it out?"],
          ["収集場所を確認します", "Shuushuu basho o kakunin shimasu", "I will check the collection point", "சேகரிப்பு இடத்தைச் சரிபார்க்கிறேன்", "引っ越したので、収集場所を確認します。", "Hikkoshita node, shuushuu basho o kakunin shimasu.", "I have moved, so I will check the collection point.", "After moving, you need to verify where household items are collected. Which phrase states that action?"],
          ["指定日に出してください", "Shiteibi ni dashite kudasai", "Please put it out on the designated day", "குறிப்பிட்ட நாளில் வெளியே வையுங்கள்", "びんは指定日に出してください。", "Bin wa shiteibi ni dashite kudasai.", "Please put bottles out on the designated day.", "Which instruction tells residents to follow the assigned day rather than choose their own?"],
        ],
        turns: [
          ["New resident", "びんはいつ出せばいいですか。", "Bin wa itsu daseba ii desu ka.", "When should I put bottles out?"],
          ["Neighbour", "指定日に出してください。予定表は掲示板にあります。", "Shiteibi ni dashite kudasai. Yoteihyou wa keijiban ni arimasu.", "Please put them out on the designated day. The timetable is on the bulletin board."],
        ],
      },
      {
        id: "service-counter", title: "Find the correct municipal counter",
        context: "Distinguish what you submit, where you submit it, and whether you need to fill anything in. Madoguchi names the service window, kinyuu means filling in information, and teishutsu is submitting it.",
        entries: [
          ["手続きの窓口", "Tetsuzuki no madoguchi", "The service counter handling the procedure", "நடைமுறைக்கான சேவை முகப்பு", "手続きの窓口は二階です。", "Tetsuzuki no madoguchi wa nikai desu.", "The counter for this procedure is on the second floor.", "Which expression tells you where to go for the administrative procedure?"],
          ["必要事項を記入します", "Hitsuyou jikou o kinyuu shimasu", "I will fill in the required information", "தேவையான விவரங்களை நிரப்புகிறேன்", "先に必要事項を記入します。", "Saki ni hitsuyou jikou o kinyuu shimasu.", "I will fill in the required information first.", "Which action do you take after identifying the mandatory fields and before handing over the form?"],
          ["申請書を提出します", "Shinseisho o teishutsu shimasu", "I will submit the application form", "விண்ணப்பப் படிவத்தைச் சமர்ப்பிக்கிறேன்", "記入後、申請書を提出します。", "Kinyuu go, shinseisho o teishutsu shimasu.", "After filling it in, I will submit the application form.", "Your form is complete and ready to hand over. Which phrase describes the next action?"],
        ],
        turns: [
          ["Visitor", "申請書はどこに出せばいいですか。", "Shinseisho wa doko ni daseba ii desu ka.", "Where should I submit the application?"],
          ["Clerk", "必要事項を記入して、二階の窓口に提出してください。", "Hitsuyou jikou o kinyuu shite, nikai no madoguchi ni teishutsu shite kudasai.", "Fill in the required fields and submit it at the second-floor counter."],
        ],
      },
      {
        id: "facility-report", title: "Report a public facility fault",
        context: "State what you observed and where. Fujou names a fault or malfunction, shiyou chuushi says an item has been taken out of service, and taio asks what action an organisation will take.",
        entries: [
          ["照明に不具合があります", "Shoumei ni fuguai ga arimasu", "There is a problem with the lighting", "விளக்குகளில் கோளாறு உள்ளது", "東側の照明に不具合があります。", "Higashigawa no shoumei ni fuguai ga arimasu.", "There is a problem with the lighting on the east side.", "Which report identifies a problem with the lights rather than with something else in the building?"],
          ["使用を中止しています", "Shiyou o chuushi shite imasu", "It is out of use", "பயன்பாடு நிறுத்தப்பட்டுள்ளது", "故障のため、使用を中止しています。", "Koshou no tame, shiyou o chuushi shite imasu.", "It has been taken out of use because of a fault.", "Which posted notice tells people a faulty facility has been taken out of service?"],
          ["対応をお願いします", "Taiou o onegai shimasu", "Please address the issue", "தயவுசெய்து நடவடிக்கை எடுக்கவும்", "状況をご確認のうえ、対応をお願いします。", "Joukyou o gokakunin no ue, taiou o onegai shimasu.", "Please review the situation and address the issue.", "Which phrase asks the responsible team to take action after reviewing the problem?"],
        ],
        turns: [
          ["Resident", "公園の東側の照明に不具合があります。", "Kouen no higashigawa no shoumei ni fuguai ga arimasu.", "There is a problem with the lights on the east side of the park."],
          ["Staff member", "場所を確認し、担当に連絡します。", "Basho o kakunin shi, tantou ni renraku shimasu.", "I will confirm the location and notify the responsible team."],
        ],
      },
    ],
  },
  {
    key: "study-and-argument", title: "Study discussions and argument structure", description: "Ask for evidence, organise a presentation, and make a distinction politely.",
    scenes: [
      {
        id: "seeking-evidence", title: "Ask what supports a claim",
        context: "In a seminar, use konkyo for the grounds that justify a claim, shiryou for source materials or handouts, and hikaku for comparison. Asking what supports a conclusion invites an explanation.",
        entries: [
          ["根拠を教えてください", "Konkyo o oshiete kudasai", "Please explain the grounds for that claim", "அந்தக் கூற்றின் ஆதாரத்தை விளக்குங்கள்", "その結論の根拠を教えてください。", "Sono ketsuron no konkyo o oshiete kudasai.", "Please explain the grounds for that conclusion.", "Which question asks what justifies the conclusion rather than how it was written?"],
          ["資料を参照しました", "Shiryou o sanshou shimashita", "I consulted the source material", "மூலப் பொருளைப் பார்த்தேன்", "前回の調査資料を参照しました。", "Zenkai no chousa shiryou o sanshou shimashita.", "I consulted the materials from the previous survey.", "You relied on an earlier survey as a source. Which phrase says you consulted it?"],
          ["二つの結果を比較します", "Futatsu no kekka o hikaku shimasu", "We will compare the two results", "இரண்டு முடிவுகளையும் ஒப்பிடுவோம்", "次に二つの結果を比較します。", "Tsugi ni futatsu no kekka o hikaku shimasu.", "Next we will compare the two results.", "Which phrase tells the class that you will examine how the two results differ or agree?"],
        ],
        turns: [
          ["Student", "その結論の根拠を教えてください。", "Sono ketsuron no konkyo o oshiete kudasai.", "Please explain the grounds for that conclusion."],
          ["Presenter", "前回の調査資料を参照し、二つの結果を比較しました。", "Zenkai no chousa shiryou o sanshou shi, futatsu no kekka o hikaku shimashita.", "I consulted the previous survey and compared the two results."],
        ],
      },
      {
        id: "presentation-signposts", title: "Guide an audience through a presentation",
        context: "A presentation should tell listeners when you move from background to an example and then to a summary. Mazu opens a sequence, gutai-teki ni wa signals a concrete case, and saigo ni signals the end.",
        entries: [
          ["まず背景を説明します", "Mazu haikei o setsumei shimasu", "First, I will explain the background", "முதலில் பின்னணியை விளக்குகிறேன்", "まず背景を説明します。次に結果を紹介します。", "Mazu haikei o setsumei shimasu. Tsugi ni kekka o shoukai shimasu.", "First, I will explain the background. Next, I will present the results.", "Which signpost starts the talk by introducing the background?"],
          ["具体的な例を挙げます", "Gutaiteki na rei o agemasu", "I will give a concrete example", "ஒரு திட்டவட்டமான உதாரணம் தருகிறேன்", "ここで具体的な例を挙げます。", "Koko de gutaiteki na rei o agemasu.", "I will give a concrete example here.", "Which signpost tells listeners you will illustrate a general statement with a specific case?"],
          ["最後に要点をまとめます", "Saigo ni youten o matomemasu", "Finally, I will summarise the main points", "இறுதியாக முக்கிய அம்சங்களைச் சுருக்குகிறேன்", "最後に要点をまとめます。その後、質問を受けます。", "Saigo ni youten o matomemasu. Sono ato, shitsumon o ukemasu.", "Finally, I will summarise the main points. Then I will take questions.", "Which signpost announces a recap near the end of the talk?"],
        ],
        turns: [
          ["Presenter", "まず背景を説明します。", "Mazu haikei o setsumei shimasu.", "First I will explain the background."],
          ["Facilitator", "その後で具体的な例もお願いします。", "Sono ato de gutaiteki na rei mo onegai shimasu.", "After that, please include a concrete example too."],
        ],
      },
      {
        id: "careful-distinctions", title: "Clarify exceptions to a general statement", grammar: true,
        context: "Kanarazushimo pairs with a negative predicate to say that something is not invariably true. Ni kagitte describes a surprising pattern on a specific occasion. Nozoku excludes an item from a set.",
        entries: [
          ["必ずしも正しくありません", "Kanarazushimo tadashiku arimasen", "It is not necessarily correct", "அது எப்போதும் சரியாக இருக்க வேண்டியதில்லை", "古い資料が必ずしも正しいとは限りません。", "Furui shiryou ga kanarazushimo tadashii to wa kagirimasen.", "Old source material is not necessarily correct.", "Which wording limits the claim of correctness without saying every source is wrong?"],
          ["急ぐ日に限って", "Isogu hi ni kagitte", "Precisely on days when I am in a hurry", "அவசரமான நாளில்தான்", "急ぐ日に限って、電車が遅れます。", "Isogu hi ni kagitte, densha ga okuremasu.", "The train is delayed precisely on days when I am in a hurry.", "Which clause conveys the speaker's frustration that a delay happens on exactly the inconvenient days?"],
          ["一部を除きます", "Ichibu o nozokimasu", "We exclude part of it", "ஒரு பகுதியை விலக்குகிறோம்", "確認できない一部を除きます。", "Kakunin dekinai ichibu o nozokimasu.", "We exclude the part we cannot verify.", "Which phrase says you remove some items from the material being considered?"],
        ],
        turns: [
          ["Student", "古い資料は全部信用できませんか。", "Furui shiryou wa zenbu shinyou dekimasen ka.", "Are all old sources unreliable?"],
          ["Teacher", "いいえ。必ずしも正しくないというだけです。", "Iie. Kanarazushimo tadashikunai to iu dake desu.", "No. It just means they are not necessarily correct."],
        ],
      },
    ],
  },
  {
    key: "daily-media", title: "Interpreting cultural and digital media", description: "Read a programme description, discuss a review, and interpret a website update.",
    scenes: [
      {
        id: "screenings", title: "Choose between cinema screenings",
        context: "A listing distinguishes a subtitle screening, a dubbed screening, and the last scheduled showing. Read which of these each listing describes before comparing the start times.",
        entries: [
          ["日本語字幕付き", "Nihongo jimaku tsuki", "With Japanese subtitles", "ஜப்பானிய வசன வரிகளுடன்", "この作品は日本語字幕付きです。", "Kono sakuhin wa Nihongo jimaku tsuki desu.", "This film has Japanese subtitles.", "Which listing says written Japanese appears on screen without asserting that the audio is Japanese?"],
          ["吹き替え版", "Fukikaeban", "Dubbed version", "மாற்றுக் குரல் பதிப்பு", "午後の回は吹き替え版です。", "Gogo no kai wa fukikaeban desu.", "The afternoon screening is the dubbed version.", "You want the version with replacement dialogue recorded in another language. Which label fits?"],
          ["最終上映", "Saishuu jouei", "The final screening", "கடைசிக் காட்சி", "最終上映は午後九時です。", "Saishuu jouei wa gogo kuji desu.", "The final screening is at nine in the evening.", "Which label identifies the last chance to see the film that day?"],
        ],
        turns: [
          ["Viewer", "字幕付きの回を探しています。", "Jimaku tsuki no kai o sagashite imasu.", "I am looking for a subtitled screening."],
          ["Clerk", "最終上映は日本語字幕付きです。", "Saishuu jouei wa Nihongo jimaku tsuki desu.", "The final screening has Japanese subtitles."],
        ],
      },
      {
        id: "recommend-a-book", title: "Recommend a novel without spoiling it",
        context: "Introduce what draws you to a story without revealing what happens at the end. A setting is butai, a development is tenkai, and a spoiler is netabare.",
        entries: [
          ["地方の町が舞台です", "Chihou no machi ga butai desu", "It is set in a regional town", "கதை ஒரு பிராந்திய நகரத்தில் நடைபெறுகிறது", "この小説は地方の町が舞台です。", "Kono shousetsu wa chihou no machi ga butai desu.", "This novel is set in a regional town.", "Which phrase describes the story's location without disclosing any events?"],
          ["意外な展開があります", "Igai na tenkai ga arimasu", "There is an unexpected development", "எதிர்பாராத திருப்பம் ஒன்று உள்ளது", "後半に意外な展開があります。", "Kouhan ni igai na tenkai ga arimasu.", "There is an unexpected development in the second half.", "Which phrase says the plot goes in a surprising direction while keeping the details secret?"],
          ["ネタバレはしません", "Netabare wa shimasen", "I will not give spoilers", "கதையின் திருப்பங்களை வெளிப்படுத்த மாட்டேன்", "まだ読んでいないなら、ネタバレはしません。", "Mada yonde inai nara, netabare wa shimasen.", "If you have not read it yet, I will not give spoilers.", "Which assurance lets a friend know you will not reveal what happens?"],
        ],
        turns: [
          ["Reader", "どんな小説ですか。ネタバレは困ります。", "Donna shousetsu desu ka. Netabare wa komarimasu.", "What sort of novel is it? I do not want spoilers."],
          ["Friend", "地方の町が舞台です。詳しいことは言いません。", "Chihou no machi ga butai desu. Kuwashii koto wa iimasen.", "It is set in a regional town. I will not tell you the details."],
        ],
      },
      {
        id: "website-maintenance", title: "Read an online service status update",
        context: "A status page can distinguish a planned maintenance window, an incomplete recovery, and inconvenience for individual functions. Check whether the notice refers to the whole service or just a part of it.",
        entries: [
          ["定期メンテナンスを実施します", "Teiki mentenansu o jisshi shimasu", "We will carry out scheduled maintenance", "திட்டமிட்ட பராமரிப்பை மேற்கொள்வோம்", "深夜に定期メンテナンスを実施します。", "Shinya ni teiki mentenansu o jisshi shimasu.", "We will carry out scheduled maintenance late at night.", "Which status notice says work was planned ahead of time rather than triggered by a fault?"],
          ["一部の機能が使えません", "Ichibu no kinou ga tsukaemasen", "Some features are unavailable", "சில அம்சங்களைப் பயன்படுத்த முடியாது", "作業中は一部の機能が使えません。", "Sagyou chuu wa ichibu no kinou ga tsukaemasen.", "During the work, some features are unavailable.", "Which notice warns that a limited set of functions is unavailable?"],
          ["復旧作業を続けています", "Fukkyuu sagyou o tsuzukete imasu", "Restoration work is continuing", "மீட்டமைப்புப் பணி தொடர்கிறது", "現在も復旧作業を続けています。", "Genzai mo fukkyuu sagyou o tsuzukete imasu.", "Restoration work is still underway.", "Which message tells you that engineers are working on recovery and have not finished?"],
        ],
        turns: [
          ["User", "もう全部の機能が使えますか。", "Mou zenbu no kinou ga tsukaemasu ka.", "Can we use every feature now?"],
          ["Support", "まだ一部の機能が使えません。復旧作業を続けています。", "Mada ichibu no kinou ga tsukaemasen. Fukkyuu sagyou o tsuzukete imasu.", "Some features are still unavailable. Restoration work is continuing."],
        ],
      },
    ],
  },
];

const nuance: Scene[] = [
  {
    id: "restrictive-particles", title: "Only, merely, and nothing but", grammar: true,
    context: "Dake marks a neutral limit. Shika requires a negative predicate even when translated as only. Bakari can describe a pattern that the speaker sees as excessive.",
    entries: [
      ["一つだけ残っています", "Hitotsu dake nokotte imasu", "Exactly one is left", "ஒன்று மட்டும் மீதமுள்ளது", "席は一つだけ残っています。", "Seki wa hitotsu dake nokotte imasu.", "Only one seat is left.", "Which phrase neutrally reports that exactly one seat remains?"],
      ["一つしか残っていません", "Hitotsu shika nokotte imasen", "There is only one left", "ஒன்றைத் தவிர வேறொன்றும் மீதமில்லை", "在庫は一つしか残っていません。", "Zaiko wa hitotsu shika nokotte imasen.", "There is only one item left in stock.", "You expected more stock and want to emphasise the shortage. Which negative construction fits?"],
      ["同じ話ばかりしています", "Onaji hanashi bakari shite imasu", "They keep talking about the same thing", "ஒரே விஷயத்தைப் பற்றியே பேசிக்கொண்டிருக்கிறார்கள்", "休憩中も同じ話ばかりしています。", "Kyuukeichuu mo onaji hanashi bakari shite imasu.", "Even during breaks, they keep talking about the same thing.", "Which phrase conveys that one topic repeatedly dominates the conversation?"],
    ],
    turns: [["Customer", "二人分の席はありますか。", "Futaribun no seki wa arimasu ka.", "Are there seats for two?"], ["Clerk", "申し訳ありませんが、一つしか残っていません。", "Moushiwake arimasen ga, hitotsu shika nokotte imasen.", "I am sorry, there is only one left."]],
  },
  {
    id: "unexpected-particles", title: "Emphasise an unexpected case", grammar: true,
    context: "Sae and sura highlight an extreme case. Sae can also mean as long as in a conditional. Made can add a surprising item to something already mentioned.",
    entries: [
      ["名前さえ覚えていません", "Namae sae oboete imasen", "I do not even remember the name", "பெயர்கூட நினைவில் இல்லை", "昔の店は名前さえ覚えていません。", "Mukashi no mise wa namae sae oboete imasen.", "I do not even remember the old shop's name.", "Which statement emphasises that you lack even the most basic detail about the shop?"],
      ["時間さえあれば", "Jikan sae areba", "As long as there is time", "நேரம் மட்டும் இருந்தால்", "時間さえあれば、最後まで読めます。", "Jikan sae areba, saigo made yomemasu.", "As long as I have time, I can read it to the end.", "Which clause presents time as the sole prerequisite for finishing the book?"],
      ["隣の店まで閉まっています", "Tonari no mise made shimatte imasu", "Even the shop next door is closed", "பக்கத்துக் கடைகூட மூடியிருக்கிறது", "今日は隣の店まで閉まっています。", "Kyou wa tonari no mise made shimatte imasu.", "Even the shop next door is closed today.", "Which statement adds the neighbouring shop to a surprising list of closures?"],
    ],
    turns: [["Rika", "あの店、どこにありましたか。", "Ano mise, doko ni arimashita ka.", "Where was that shop?"], ["Sora", "場所どころか、名前さえ覚えていません。", "Basho dokoro ka, namae sae oboete imasen.", "I do not even remember its name, let alone its location."]],
  },
  {
    id: "sentence-endings", title: "Check expectations with sentence endings", grammar: true,
    context: "Yo presents something the other person may not know. Ne commonly invites agreement or recognises shared information. Yone can ask someone to confirm what you already expect.",
    entries: [
      ["明日は休館ですよ", "Ashita wa kyuukan desu yo", "The building is closed tomorrow, you know", "நாளை அந்தக் கட்டிடம் மூடப்பட்டிருக்கும்", "図書館は明日は休館ですよ。", "Toshokan wa ashita wa kyuukan desu yo.", "The library is closed tomorrow, you know.", "Your friend is unaware the library is closed tomorrow. Which ending presents that information to them?"],
      ["静かな場所ですね", "Shizuka na basho desu ne", "It is a quiet place, isn't it?", "அமைதியான இடம், இல்லையா?", "ここは静かな場所ですね。", "Koko wa shizuka na basho desu ne.", "This is a quiet place, isn't it?", "You and a friend are standing in a quiet place, and you invite agreement with your observation. Which expression fits?"],
      ["集合は九時ですよね", "Shuugou wa kuji desu yo ne", "We meet at nine, right?", "ஒன்பது மணிக்குச் சந்திக்கிறோம், சரிதானே?", "明日の集合は九時ですよね。", "Ashita no shuugou wa kuji desu yo ne.", "We meet at nine tomorrow, right?", "You think the group meets at nine and want your colleague to confirm it. Which question fits?"],
    ],
    turns: [["Tomo", "明日の集合は九時ですよね。", "Ashita no shuugou wa kuji desu yo ne.", "We meet at nine tomorrow, right?"], ["Emi", "はい。ただ、入口が変わりましたよ。", "Hai. Tada, iriguchi ga kawarimashita yo.", "Yes. The entrance has changed, though."]],
  },
];

const diplomacy: Scene[] = [
  {
    id: "indirect-request", title: "Make a request without prescribing the answer", grammar: true,
    context: "The construction -te itadakenai deshou ka softens a request for another person's action. Kento shite itadaku asks them to consider something, while -te mo kamawanai asks about permission.",
    entries: [
      ["時間を延ばしていただけないでしょうか", "Jikan o nobashite itadakenai deshou ka", "Would it be possible to extend the time?", "நேரத்தை நீட்டிக்க முடியுமா?", "発表の時間を延ばしていただけないでしょうか。", "Happyou no jikan o nobashite itadakenai deshou ka.", "Would it be possible to extend the presentation time?", "You need the organiser to extend the allotted time. Which expression makes a deliberately soft request?"],
      ["再検討していただけますか", "Saikentou shite itadakemasu ka", "Would you reconsider it?", "மீண்டும் பரிசீலிக்க முடியுமா?", "この案を再検討していただけますか。", "Kono an o saikentou shite itadakemasu ka.", "Would you reconsider this proposal?", "A decision has been made but you want someone to review the proposal again. Which request fits?"],
      ["後日お返事しても構いませんか", "Gojitsu ohenji shite mo kamaimasen ka", "Would it be all right to reply on another day?", "பிறகு பதிலளித்தால் பரவாயில்லையா?", "後日お返事しても構いませんか。", "Gojitsu ohenji shite mo kamaimasen ka.", "Would it be all right if I replied another day?", "Which expression asks permission for you yourself to respond later rather than requesting that the listener do something?"],
    ],
    turns: [["Presenter", "発表の時間を延ばしていただけないでしょうか。", "Happyou no jikan o nobashite itadakenai deshou ka.", "Would it be possible to extend the presentation time?"], ["Organizer", "次の発表者に確認してから、お返事します。", "Tsugi no happyousha ni kakunin shite kara, ohenji shimasu.", "I will check with the next presenter before getting back to you."]],
  },
  {
    id: "reservation-without-commitment", title: "Hold a provisional reservation",
    context: "Kariyoyaku holds an option provisionally. Hon yoyaku makes it firm. Kakutei refers to confirmation. Check when a hold expires before treating it as a confirmed booking.",
    entries: [
      ["仮予約をお願いします", "Kariyoyaku o onegai shimasu", "I would like a provisional reservation", "தற்காலிக முன்பதிவு செய்யுங்கள்", "会場の仮予約をお願いします。", "Kaijou no kariyoyaku o onegai shimasu.", "I would like a provisional reservation for the venue.", "You want the venue held while your team decides. Which request avoids making a firm booking?"],
      ["本予約に切り替えます", "Hon'yoyaku ni kirikaemasu", "I will switch it to a firm reservation", "உறுதியான முன்பதிவாக மாற்றுகிறேன்", "承認が出たので、本予約に切り替えます。", "Shounin ga deta node, hon'yoyaku ni kirikaemasu.", "Approval came through, so I will switch it to a firm reservation.", "You already have a hold and now want to make it definitive. Which line describes that change?"],
      ["確定前に変更できますか", "Kakutei mae ni henkou dekimasu ka", "Can it be changed before confirmation?", "உறுதிப்படுத்துவதற்கு முன் மாற்றலாமா?", "人数は確定前に変更できますか。", "Ninzuu wa kakutei mae ni henkou dekimasu ka.", "Can we change the number of people before confirmation?", "Which question asks whether an adjustment is possible before the final commitment?"],
    ],
    turns: [["Coordinator", "会場の仮予約をお願いします。", "Kaijou no kariyoyaku o onegai shimasu.", "I would like a provisional reservation for the venue."], ["Venue staff", "承知しました。金曜日までに本予約に切り替えてください。", "Shouchi shimashita. Kinyoubi made ni hon'yoyaku ni kirikaete kudasai.", "Understood. Please make it a firm reservation by Friday."]],
  },
  {
    id: "commitment-with-caveats", title: "State conditions before you commit", grammar: true,
    context: "Shidai de means depending on something, whereas shidai alone after a verb stem can mean as soon as. Kagiri can set the limits within which a commitment holds. Tsuide describes doing a second action on the occasion of the first.",
    entries: [
      ["天候次第で決めます", "Tenkou shidai de kimemasu", "We will decide depending on the weather", "வானிலையைப் பொறுத்து முடிவு செய்வோம்", "会場は天候次第で決めます。", "Kaijou wa tenkou shidai de kimemasu.", "We will decide on the venue depending on the weather.", "Which line defers the venue decision to an uncertain weather condition?"],
      ["時間が許す限り参加します", "Jikan ga yurusu kagiri sanka shimasu", "I will participate as much as time permits", "நேரம் அனுமதிக்கும் வரை கலந்துகொள்வேன்", "時間が許す限り参加します。", "Jikan ga yurusu kagiri sanka shimasu.", "I will participate as much as time permits.", "Which commitment explicitly limits participation to what your schedule allows?"],
      ["寄るついでに渡します", "Yoru tsuide ni watashimasu", "I will hand it over while stopping by", "அங்கு செல்லும் வழியில் கொடுக்கிறேன்", "事務所に寄るついでに渡します。", "Jimusho ni yoru tsuide ni watashimasu.", "I will hand it over while stopping by the office.", "You already plan to visit the office and will deliver something on the same occasion. Which expression describes that arrangement?"],
    ],
    turns: [["Friend", "会場は外にしますか。", "Kaijou wa soto ni shimasu ka.", "Will the event be outside?"], ["Coordinator", "天候次第で決めます。今はまだ決められません。", "Tenkou shidai de kimemasu. Ima wa mada kimeraremasen.", "We will decide depending on the weather. We cannot decide yet."]],
  },
];

const editorial: Scene[] = [
  {
    id: "summary-versus-inference", title: "Summarise before interpreting",
    context: "Yousuru ni introduces a summary. Use to kangaeraremasu when marking an inference. Betsu no mondai identifies an issue outside the point currently being discussed.",
    entries: [
      ["要するに費用の問題です", "Yousuru ni hiyou no mondai desu", "In short, it is a question of cost", "சுருக்கமாகச் சொன்னால் செலவுதான் பிரச்சினை", "要するに費用の問題です。", "Yousuru ni hiyou no mondai desu.", "In short, it is a question of cost.", "Which wording condenses a long discussion into its central point about cost?"],
      ["影響が出ると考えられます", "Eikyou ga deru to kangaeraremasu", "It is thought that there will be an impact", "தாக்கம் ஏற்படும் எனக் கருதப்படுகிறது", "変更により影響が出ると考えられます。", "Henkou ni yori eikyou ga deru to kangaeraremasu.", "It is thought that the change will have an impact.", "Which phrase presents an anticipated impact as an inference?"],
      ["それは別の問題です", "Sore wa betsu no mondai desu", "That is a separate issue", "அது வேறு பிரச்சினை", "利用時間については、それは別の問題です。", "Riyou jikan ni tsuite wa, sore wa betsu no mondai desu.", "As for the hours of use, that is a separate issue.", "A meeting is discussing cost, and someone introduces opening hours. Which line separates the new issue from the one at hand?"],
    ],
    turns: [["Chair", "長い議論でしたが、結論は何ですか。", "Nagai giron deshita ga, ketsuron wa nan desu ka.", "It was a long discussion. What is the conclusion?"], ["Secretary", "要するに費用の問題です。利用時間は別の問題です。", "Yousuru ni hiyou no mondai desu. Riyou jikan wa betsu no mondai desu.", "In short, it is a question of cost. The hours of use are a separate issue."]],
  },
  {
    id: "contrast-in-reports", title: "Contrast two voices in a report", grammar: true,
    context: "Use to shite imasu to attribute an organisation's stated position. Ni taishi contrasts two positions. To iu iken mo arimasu adds a view without claiming that everyone shares it.",
    entries: [
      ["安全だとしています", "Anzen da to shite imasu", "They maintain that it is safe", "அது பாதுகாப்பானது என்று அவர்கள் தெரிவிக்கிறார்கள்", "運営側は安全だとしています。", "Uneigawa wa anzen da to shite imasu.", "The operators maintain that it is safe.", "Which phrase attributes the position that the facility is safe to the operators?"],
      ["賛成する人に対し", "Sansei suru hito ni taishi", "In contrast to those in favour", "ஆதரிப்பவர்களுக்கு மாறாக", "賛成する人に対し、反対する人は延期を求めています。", "Sansei suru hito ni taishi, hantai suru hito wa enki o motomete imasu.", "In contrast to supporters, opponents are calling for postponement.", "Which clause opens a direct comparison with the people who support the proposal?"],
      ["説明が足りないという意見もあります", "Setsumei ga tarinai to iu iken mo arimasu", "Some also say the explanation is insufficient", "விளக்கம் போதவில்லை என்ற கருத்தும் உள்ளது", "説明が足りないという意見もあります。", "Setsumei ga tarinai to iu iken mo arimasu.", "Some also say the explanation is insufficient.", "Which wording reports critics' view about the explanation without presenting it as everyone's opinion?"],
    ],
    turns: [["Reporter", "運営側は安全だとしています。", "Uneigawa wa anzen da to shite imasu.", "The operators maintain that it is safe."], ["Editor", "説明が足りないという意見もあります。両方を載せましょう。", "Setsumei ga tarinai to iu iken mo arimasu. Ryouhou o nosemashou.", "Some say the explanation is insufficient. Let us publish both views."]],
  },
  {
    id: "paraphrasing-at-work", title: "Paraphrase without changing a statement",
    context: "Iikaeru to introduces a rephrasing. Seikaku ni iu to signals a correction of precision. Gensoku to shite identifies a general rule while allowing exceptions if they exist.",
    entries: [
      ["言い換えると予算が足りません", "Iikaeru to yosan ga tarimasen", "In other words, the budget is insufficient", "வேறு வார்த்தைகளில் சொன்னால் பட்ஜெட் போதவில்லை", "言い換えると、今の予算では足りません。", "Iikaeru to, ima no yosan de wa tarimasen.", "In other words, the current budget is insufficient.", "Which phrase introduces the same conclusion about money in simpler wording?"],
      ["正確に言うと二週間です", "Seikaku ni iu to nishuukan desu", "To be precise, it is two weeks", "துல்லியமாகச் சொன்னால் இரண்டு வாரங்கள்", "来月までではなく、正確に言うと二週間です。", "Raigetsu made de wa naku, seikaku ni iu to nishuukan desu.", "It is not until next month; to be precise, it is two weeks.", "Which phrase corrects a vague estimate by giving the exact duration?"],
      ["原則として申請が必要です", "Gensoku to shite shinsei ga hitsuyou desu", "As a rule, an application is needed", "பொதுவாக விண்ணப்பம் தேவை", "原則として事前の申請が必要です。", "Gensoku to shite jizen no shinsei ga hitsuyou desu.", "As a rule, an application is needed in advance.", "Which phrase gives the normal requirement and leaves open the possibility of an exception?"],
    ],
    turns: [["Coordinator", "来月までに出せばいいですか。", "Raigetsu made ni daseba ii desu ka.", "Is it all right to submit it by next month?"], ["Administrator", "正確に言うと、期限は二週間後です。", "Seikaku ni iu to, kigen wa nishuukan go desu.", "To be precise, the deadline is two weeks from now."]],
  },
];

const feedback: Scene[] = [
  {
    id: "specific-feedback", title: "Give feedback on a concrete change",
    context: "Use what you observed, then say what a better outcome would look like. Mei kaku ni suru means make clear. Shinai hou ga ii suggests avoiding an action rather than forbidding it.",
    entries: [
      ["結論が明確になりました", "Ketsuron ga meikaku ni narimashita", "The conclusion is clearer now", "முடிவு இப்போது தெளிவாகியுள்ளது", "短くしたので、結論が明確になりました。", "Mijikaku shita node, ketsuron ga meikaku ni narimashita.", "After shortening it, the conclusion became clearer.", "Which comment praises a specific improvement in clarity?"],
      ["図の説明を加えるとよいです", "Zu no setsumei o kuwaeru to yoi desu", "It would be good to add an explanation of the diagram", "வரைபடத்திற்கான விளக்கத்தைச் சேர்த்தால் நல்லது", "図の説明を加えるとよいです。", "Zu no setsumei o kuwaeru to yoi desu.", "It would be good to add an explanation of the diagram.", "Which suggestion tells the writer what to add so the diagram makes more sense?"],
      ["断定しないほうがよいです", "Dantei shinai hou ga yoi desu", "It would be better to avoid making a categorical statement", "உறுதியாகக் கூறாமல் இருப்பது நல்லது", "十分な資料がないなら、断定しないほうがよいです。", "Juubun na shiryou ga nai nara, dantei shinai hou ga yoi desu.", "If there is insufficient evidence, it is better to avoid making a categorical statement.", "Which feedback asks the author to leave room for uncertainty because the evidence is limited?"],
    ],
    turns: [["Writer", "どこを直せばいいですか。", "Doko o naoseba ii desu ka.", "Which part should I fix?"], ["Reviewer", "結論は明確です。図の説明を加えるとよいです。", "Ketsuron wa meikaku desu. Zu no setsumei o kuwaeru to yoi desu.", "The conclusion is clear. It would be good to add an explanation of the diagram."]],
  },
  {
    id: "receiving-feedback", title: "Clarify feedback before revising",
    context: "Use betsu no when asking whether the reviewer meant another version. Use kono rikai de atte imasu ka when checking your understanding. Kakunin shimasu promises to check.",
    entries: [
      ["別の版のことですか", "Betsu no han no koto desu ka", "Do you mean a different version?", "வேறொரு பதிப்பைக் குறிப்பிடுகிறீர்களா?", "指摘された箇所は別の版のことですか。", "Shiteki sareta kasho wa betsu no han no koto desu ka.", "Is the passage you pointed out from a different version?", "Which question checks whether the reviewer looked at a different revision of the file?"],
      ["この理解で合っていますか", "Kono rikai de atte imasu ka", "Is this understanding correct?", "நான் புரிந்துகொண்டது சரியா?", "三段落目を削るという理解で合っていますか。", "Sandanrakume o kezuru to iu rikai de atte imasu ka.", "Am I right in understanding that I should cut the third paragraph?", "You paraphrase a suggested edit and want to confirm that you understood it. Which question fits?"],
      ["指摘のあった点を確認します", "Shiteki no atta ten o kakunin shimasu", "I will check the points raised", "சுட்டிக்காட்டப்பட்ட அம்சங்களைச் சரிபார்க்கிறேன்", "共有前に、指摘のあった点を確認します。", "Kyouyuu mae ni, shiteki no atta ten o kakunin shimasu.", "I will check the points raised before sharing it.", "Which statement commits to inspecting the reviewer's concerns before sharing the document?"],
    ],
    turns: [["Reviewer", "三段落目は少し長いですね。", "Sandanrakume wa sukoshi nagai desu ne.", "The third paragraph is a little long."], ["Writer", "削るのではなく、短くするという理解で合っていますか。", "Kezuru no de wa naku, mijikaku suru to iu rikai de atte imasu ka.", "Am I right that you want it shortened rather than removed?"]],
  },
  {
    id: "follow-up-and-ownership", title: "Confirm ownership after a review",
    context: "Separate an action you own from something you ask someone else to own. Seiri shimasu means organise, han'ei shimasu means incorporate changes, and kakunin o onegai shimasu asks for a check.",
    entries: [
      ["私が指摘を整理します", "Watashi ga shiteki o seiri shimasu", "I will organise the feedback", "கருத்துகளை நான் ஒழுங்குபடுத்துகிறேன்", "先に私が指摘を整理します。", "Saki ni watashi ga shiteki o seiri shimasu.", "I will organise the feedback first.", "Which statement identifies you as responsible for collating the comments?"],
      ["修正を次の版に反映します", "Shuusei o tsugi no han ni han'ei shimasu", "I will incorporate the changes into the next version", "மாற்றங்களை அடுத்த பதிப்பில் சேர்க்கிறேன்", "今日の修正を次の版に反映します。", "Kyou no shuusei o tsugi no han ni han'ei shimasu.", "I will incorporate today's changes into the next version.", "Which commitment confirms when the changes will show up in the shared draft?"],
      ["最終確認をお願いします", "Saishuu kakunin o onegai shimasu", "Please do the final check", "இறுதிச் சரிபார்ப்பைச் செய்யுங்கள்", "反映後、最終確認をお願いします。", "Han'ei go, saishuu kakunin o onegai shimasu.", "After incorporating the changes, please do the final check.", "Which request asks the recipient to do the last review before release?"],
    ],
    turns: [["Editor", "今日の修正を次の版に反映します。", "Kyou no shuusei o tsugi no han ni han'ei shimasu.", "I will incorporate today's changes into the next version."], ["Lead", "反映したら連絡してください。私が最終確認をします。", "Han'ei shitara renraku shite kudasai. Watashi ga saishuu kakunin o shimasu.", "Contact me afterwards. I will do the final check."]],
  },
];

const advancedGrammar: Scene[] = [
  {
    id: "regret-and-preparation", title: "Describe an oversight and avoid a repeat", grammar: true,
    context: "Shimau after a te-form can suggest a regrettable completion. Oku after a te-form describes doing something ahead of need. You ni suru describes a deliberate habit.",
    entries: [
      ["連絡を忘れてしまいました", "Renraku o wasurete shimaimashita", "I ended up forgetting to get in touch", "தொடர்புகொள்ள மறந்துவிட்டேன்", "出発前の連絡を忘れてしまいました。", "Shuppatsu mae no renraku o wasurete shimaimashita.", "I ended up forgetting to get in touch before leaving.", "Which phrase admits that you regrettably forgot a promised message?"],
      ["先に記録しておきます", "Saki ni kiroku shite okimasu", "I will record it in advance", "அதை முன்கூட்டியே பதிவு செய்கிறேன்", "忘れないように、先に記録しておきます。", "Wasurenai you ni, saki ni kiroku shite okimasu.", "I will record it in advance so I do not forget.", "Which phrase describes making a note now so you can use it later?"],
      ["毎回見直すようにします", "Maikai minaosu you ni shimasu", "I will make a habit of reviewing it each time", "ஒவ்வொரு முறையும் மறுபரிசீலனை செய்வதை வழக்கமாக்குகிறேன்", "送る前に毎回見直すようにします。", "Okuru mae ni maikai minaosu you ni shimasu.", "I will make a habit of checking it before every send.", "Which promise describes an ongoing change in habit rather than a one-time response?"],
    ],
    turns: [["Mori", "出発前の連絡を忘れてしまいました。", "Shuppatsu mae no renraku o wasurete shimaimashita.", "I forgot to get in touch before leaving."], ["Abe", "次回は先に予定を記録しておきましょう。", "Jikai wa saki ni yotei o kiroku shite okimashou.", "Next time, let us record the schedule in advance."]],
  },
  {
    id: "observable-changes", title: "Say what changed and what people changed", grammar: true,
    context: "Kawaru describes something changing. Kaeru describes someone changing it. Te aru describes the resulting state of a deliberate action, such as paperwork placed where you need it.",
    entries: [
      ["順番が変わりました", "Junban ga kawarimashita", "The order changed", "வரிசை மாறியது", "朝の会議で順番が変わりました。", "Asa no kaigi de junban ga kawarimashita.", "The order changed at the morning meeting.", "Which statement focuses on the order having changed without naming who changed it?"],
      ["順番を変えました", "Junban o kaemashita", "I changed the order", "வரிசையை மாற்றினேன்", "私が二つの項目の順番を変えました。", "Watashi ga futatsu no koumoku no junban o kaemashita.", "I changed the order of the two items.", "Which statement says you actively changed the order?"],
      ["書類が置いてあります", "Shorui ga oite arimasu", "The documents have been placed there", "ஆவணங்கள் அங்கு வைக்கப்பட்டுள்ளன", "机に書類が置いてあります。", "Tsukue ni shorui ga oite arimasu.", "The documents have been placed on the desk.", "Which expression describes the documents as ready because someone deliberately left them there?"],
    ],
    turns: [["Clerk", "発表の順番が変わりましたか。", "Happyou no junban ga kawarimashita ka.", "Did the presentation order change?"], ["Coordinator", "はい。私が順番を変えました。", "Hai. Watashi ga junban o kaemashita.", "Yes. I changed it."]],
  },
  {
    id: "purpose-and-means", title: "Explain how a change serves its purpose", grammar: true,
    context: "Tame ni introduces the intended purpose of a deliberate action. You ni can frame the intended outcome, such as making it possible to see. Ni yotte can connect a means to its result in formal explanations.",
    entries: [
      ["見落としを防ぐために", "Miotoshi o fusegu tame ni", "In order to prevent oversights", "கவனிக்காமல் விடுவதைத் தடுக்க", "見落としを防ぐために、一覧を作ります。", "Miotoshi o fusegu tame ni, ichiran o tsukurimasu.", "I will make a list in order to prevent oversights.", "Which phrase states the intention behind preparing a checklist?"],
      ["誰でも読めるように", "Dare demo yomeru you ni", "So that anyone can read it", "யாரும் படிக்கக்கூடிய வகையில்", "誰でも読めるように、語句を簡単にします。", "Dare demo yomeru you ni, goku o kantan ni shimasu.", "We will simplify the wording so that anyone can read it.", "Which phrase gives readability for everyone as the desired outcome?"],
      ["共有によって重複を減らします", "Kyouyuu ni yotte choufuku o herashimasu", "We will reduce duplication by sharing", "பகிர்வதன் மூலம் இரட்டைப் பணியைக் குறைப்போம்", "予定の共有によって重複を減らします。", "Yotei no kyouyuu ni yotte choufuku o herashimasu.", "We will reduce duplication by sharing schedules.", "Which expression describes sharing as the mechanism for reducing duplicated work?"],
    ],
    turns: [["Planner", "見落としを防ぐために、一覧を作ります。", "Miotoshi o fusegu tame ni, ichiran o tsukurimasu.", "I will make a list to prevent oversights."], ["Colleague", "誰でも読めるように、説明も短くしましょう。", "Dare demo yomeru you ni, setsumei mo mijikaku shimashou.", "Let us also keep the explanation short so that anyone can read it."]],
  },
];

const professionalLanguage: Scene[] = [
  {
    id: "passive-in-reports", title: "Report events when the actor is secondary", grammar: true,
    context: "Reports often foreground what happened, even when the person responsible is known. Henkou saremashita means was changed, keisai saremashita means was posted, and kakunin sarete imasu describes something that has been confirmed.",
    entries: [
      ["会場が変更されました", "Kaijou ga henkou saremashita", "The venue was changed", "நிகழ்விடம் மாற்றப்பட்டது", "昨日、会場が変更されました。", "Kinou, kaijou ga henkou saremashita.", "Yesterday, the venue was changed.", "Which notice reports that a different venue is now in use, without saying who authorised the change?"],
      ["詳細が掲載されました", "Shousai ga keisai saremashita", "Details were posted", "விவரங்கள் வெளியிடப்பட்டன", "公式サイトに詳細が掲載されました。", "Koushiki saito ni shousai ga keisai saremashita.", "Details were posted on the official website.", "Which statement lets the listener know that they can now find details online?"],
      ["三件の報告が確認されています", "Sanken no houkoku ga kakunin sarete imasu", "Three reports have been confirmed", "மூன்று அறிக்கைகள் உறுதிசெய்யப்பட்டுள்ளன", "現時点で三件の報告が確認されています。", "Genjiten de sanken no houkoku ga kakunin sarete imasu.", "At present, three reports have been confirmed.", "Which statement gives a verified count without naming the staff who confirmed it?"],
    ],
    turns: [["Participant", "新しい会場はもう分かりますか。", "Atarashii kaijou wa mou wakarimasu ka.", "Can we find out the new venue already?"], ["Administrator", "はい。公式サイトに詳細が掲載されました。", "Hai. Koushiki saito ni shousai ga keisai saremashita.", "Yes. Details were posted on the official website."]],
  },
  {
    id: "client-formality", title: "Choose polite verbs for you and your client", grammar: true,
    context: "Use gozonji for what the client knows. Use zonjite orimasu for what you know. Moushiagemasu is humble when you address the client yourself.",
    entries: [
      ["ご存じでしょうか", "Gozonji deshou ka", "Might you know?", "உங்களுக்குத் தெரியுமா?", "新しい受付時間をご存じでしょうか。", "Atarashii uketsuke jikan o gozonji deshou ka.", "Might you know the new reception hours?", "Which expression respectfully asks about the client's knowledge?"],
      ["存じております", "Zonjite orimasu", "I am aware of it", "அது எனக்குத் தெரியும்", "その変更については存じております。", "Sono henkou ni tsuite wa zonjite orimasu.", "I am aware of that change.", "Which phrase humbly describes what you already know?"],
      ["お礼を申し上げます", "Orei o moushiagemasu", "I would like to express my thanks", "என் நன்றியைத் தெரிவித்துக்கொள்கிறேன்", "ご協力に対し、お礼を申し上げます。", "Gokyouryoku ni taishi, orei o moushiagemasu.", "I would like to express my thanks for your cooperation.", "Which formal phrase delivers your own thanks to a client?"],
    ],
    turns: [["Client", "受付時間の変更はご存じでしょうか。", "Uketsuke jikan no henkou wa gozonji deshou ka.", "Are you aware of the change to reception hours?"], ["Representative", "はい、存じております。お知らせいただきありがとうございます。", "Hai, zonjite orimasu. Oshirase itadaki arigatou gozaimasu.", "Yes, I am aware. Thank you for letting me know."]],
  },
  {
    id: "schedule-contingencies", title: "Amend a written work plan", grammar: true,
    context: "Use dekinakereba when something may not be possible. Use baai ni wa to mark a contingency in a written plan. Bakari ni can attribute an unwanted result to a single cause, so avoid it for neutral planning.",
    entries: [
      ["間に合わなければ分けて送ります", "Maniawanakereba wakete okurimasu", "If it is not ready in time, we will send it separately", "காலத்திற்குள் தயாராகாவிட்டால் தனித்தனியாக அனுப்புவோம்", "間に合わなければ、資料を分けて送ります。", "Maniawanakereba, shiryou o wakete okurimasu.", "If the materials are not ready in time, we will send them separately.", "Which response names separate delivery as the fallback when the complete package cannot meet the deadline?"],
      ["変更がある場合にはお知らせします", "Henkou ga aru baai ni wa oshirase shimasu", "We will notify you in the event of changes", "மாற்றங்கள் இருந்தால் தெரிவிப்போம்", "日程に変更がある場合にはお知らせします。", "Nittei ni henkou ga aru baai ni wa oshirase shimasu.", "We will notify you in the event of a schedule change.", "Which announcement promises notification only if the schedule changes?"],
      ["返事が遅れたばかりに", "Henji ga okureta bakari ni", "All because the reply was late", "பதில் தாமதமான ஒரே காரணத்தால்", "返事が遅れたばかりに、機会を逃しました。", "Henji ga okureta bakari ni, kikai o nogashimashita.", "All because the reply was late, we missed the opportunity.", "Which clause expresses regret about a missed opportunity caused by one late reply?"],
    ],
    turns: [["Coordinator", "全部の資料を今日送れますか。", "Zenbu no shiryou o kyou okuremasu ka.", "Can we send all the materials today?"], ["Colleague", "間に合わなければ分けて送ります。", "Maniawanakereba wakete okurimasu.", "If they are not ready in time, we will send them separately."]],
  },
];

export const japaneseAdvanced: Unit[] = [
  { id: "ja-advanced-explanations", number: 40, title: "Reasons, evidence and conditions", description: "Explain a reason, qualify what you know and discuss conditional plans.", lessons: explanations.map(makeLesson) },
  { id: "ja-advanced-register", number: 41, title: "Respectful language at work", description: "Welcome visitors, answer a call and disagree politely.", lessons: register.map(makeLesson) },
  { id: "ja-advanced-written", number: 42, title: "Written messages and media", description: "Read email and public notices and recognise sourced claims in news reports.", lessons: written.map(makeLesson) },
  { id: "ja-advanced-coordination", number: 43, title: "Coordinating work with others", description: "Divide tasks, clarify decisions, and communicate revisions.", lessons: coordination.map(makeLesson) },
  { id: "ja-advanced-interpretation", number: 44, title: "Interpretation and agency", description: "Give a balanced review and explain who asks or allows someone to act.", lessons: interpretation.map(makeLesson) },
  { id: "ja-advanced-particle-nuance", number: 48, title: "Nuance with particles", description: "Limit, emphasise and confirm information with particles.", lessons: nuance.map(makeLesson) },
  { id: "ja-advanced-diplomacy", number: 49, title: "Indirect requests and commitments", description: "Soften requests, hold a reservation and name conditions before committing.", lessons: diplomacy.map(makeLesson) },
  { id: "ja-advanced-editorial", number: 50, title: "Summarising and attribution", description: "Summarise a point, attribute opposing views and restate ideas accurately.", lessons: editorial.map(makeLesson) },
  { id: "ja-advanced-feedback", number: 51, title: "Giving and receiving feedback", description: "Suggest specific improvements, clarify comments and confirm responsibility.", lessons: feedback.map(makeLesson) },
  { id: "ja-advanced-grammar-in-use", number: 52, title: "Patterns for action and purpose", description: "Explain preparation, report what changed and connect actions to their purpose.", lessons: advancedGrammar.map(makeLesson) },
  { id: "ja-advanced-professional-language", number: 53, title: "Formal reports and work plans", description: "Report events, use humble language and write contingencies.", lessons: professionalLanguage.map(makeLesson) },
  ...specialist.map(({ key, title, description, scenes }, index) => ({ id: "ja-advanced-" + key, number: 45 + index, title, description, lessons: scenes.map(makeLesson) })),
];
