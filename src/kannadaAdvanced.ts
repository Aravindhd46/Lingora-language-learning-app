import type { Unit } from "./content";

type Entry = [native: string, roman: string, meaning: string, tamil: string, example: string, exampleRoman: string, exampleMeaning: string, prompt: string];
type Turn = [speaker: string, native: string, roman: string, meaning: string];
type Topic = { id: string; title: string; context: string; dialogue: Turn[]; entries: Entry[] };
type Module = { id: string; title: string; description: string; lessons: Topic[] };

const modules: Module[] = [
  {
    id: "discussion", title: "Connecting ideas", description: "Give reasons, contrast plans, and explain decisions.",
    lessons: [
      {
        id: "reasons", title: "Explain a change of plans",
        context: "Use ekendare before the reason and aaddarinda before the consequence. These connectors organise the same facts in different orders.",
        dialogue: [
          ["Meera","ನೀವು ಸಭೆಯನ್ನು ಯಾಕೆ ಮುಂದೂಡಿದಿರಿ?","Neevu sabheyannu yaake mundoodidiri?","Why did you postpone the meeting?"],
          ["Ravi","ಹಲವರು ಬರಲು ಆಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಸಭೆಯನ್ನು ಮುಂದೂಡಿದೆವು.","Halavaru baralu aagalilla, aaddarinda sabheyannu mundoodidevu.","Several people could not come, so we postponed it."],
        ],
        entries: [
          ["ಏಕೆಂದರೆ","Ekendare","Because","ஏனெனில்","ನಾನು ಬೇಗ ಹೊರಟೆ, ಏಕೆಂದರೆ ಮಳೆ ಬರುತ್ತಿತ್ತು.","Naanu bega horate, ekendare male baruttittu.","I left early because it was raining.","Your second clause gives the reason for leaving early. Which connector introduces that reason?"],
          ["ಆದ್ದರಿಂದ","Aaddarinda","Therefore","ஆகையால்","ಬಸ್ ಬರಲಿಲ್ಲ, ಆದ್ದರಿಂದ ನಾವು ನಡೆದೆವು.","Bas baralilla, aaddarinda naavu nadedevu.","The bus did not come, so we walked.","The cancelled bus is already mentioned and you now tell what happened as a result. Which connector fits?"],
          ["ಆದರೂ","Aadaroo","Even so","இருப்பினும்","ಮಳೆ ಇತ್ತು, ಆದರೂ ಆಟ ನಡೆಯಿತು.","Male ittu, aadaroo aata nadeyitu.","It was raining, but the game went ahead anyway.","An outdoor match continued despite the weather. Which connector introduces the surprising result?"],
          ["ಹಾಗಾಗಿ","Haagaagi","So, as a result","அதனால்","ರಸ್ತೆ ಮುಚ್ಚಿತ್ತು, ಹಾಗಾಗಿ ಬೇರೆ ದಾರಿಯಲ್ಲಿ ಹೋದೆವು.","Raste muchchittu, haagaagi bere daariyalli hodevu.","The road was closed, so we took another route.","In an informal retelling you need a conversational alternative to the more formal consequence connector aaddarinda. Which word works?"],
        ],
      },
      {
        id: "contrast", title: "Compare contrasting facts",
        context: "Use aadare for contrast, badalaagi for a replacement, and eradoo for both options together. In a fuller argument ondedee introduces one side.",
        dialogue: [
          ["Meera","ಈ ಯೋಜನೆ ಅಗ್ಗವಾಗಿದೆ, ಆದರೆ ಸಮಯ ಹೆಚ್ಚು ಬೇಕು.","Ee yojane aggaavaagide, aadare samaya hechchu beku.","This plan is cheaper, but it takes more time."],
          ["Ravi","ಅದರ ಬದಲಾಗಿ ಚಿಕ್ಕ ಯೋಜನೆಯನ್ನು ಪ್ರಯತ್ನಿಸೋಣ.","Adara badalaagi chikka yojaneyannu prayatnisona.","Let us try a smaller plan instead."],
        ],
        entries: [
          ["ಆದರೆ","Aadare","But","ஆனால்","ಕೆಲಸ ಸರಳವಾಗಿದೆ, ಆದರೆ ತಡವಾಗುತ್ತದೆ.","Kelasa saralavaagide, aadare tadavaaguttade.","The work is simple, but it will take a while.","You first say the task is straightforward, then introduce a drawback. Which simple conjunction links the two?"],
          ["ಬದಲಾಗಿ","Badalaagi","Instead of, instead","பதிலாக","ಕಾಫಿಯ ಬದಲಾಗಿ ಹಾಲು ತಗೊಳ್ಳೋಣ.","Kaafiya badalaagi haalu tagollona.","Let us have milk instead of coffee.","You substitute milk for coffee. Which word expresses the replacement?"],
          ["ಎರಡೂ","Eradoo","Both","இரண்டும்","ಎರಡೂ ಸಲಹೆಗಳು ಉಪಯುಕ್ತವಾಗಿವೆ.","Eradoo salahegalu upayuktavaagive.","Both suggestions are useful.","You want to include both suggestions without choosing between them. Which word does that?"],
          ["ಒಂದೆಡೆ","Ondede","On one side, on the one hand","ஒருபுறம்","ಒಂದೆಡೆ ಖರ್ಚು ಕಡಿಮೆ, ಇನ್ನೊಂದೆಡೆ ಸಮಯ ಹೆಚ್ಚು ಬೇಕು.","Ondede kharchu kadime, innondede samaya hechchu beku.","On the one hand the cost is low, but on the other hand it takes longer.","You open the first side of a trade-off before using innondede for the second. Which expression opens it?"],
        ],
      },
    ],
  },
  {
    id: "conditions", title: "Plans and exceptions", description: "Describe likely outcomes, set prerequisites, and make exceptions.",
    lessons: [
      {
        id: "rain-plan", title: "Set a conditional meeting place",
        context: "Male bandare means if it rains. Illadiddare means otherwise or if that is not the case. Modal expressions distinguish what is possible from what is necessary.",
        dialogue: [
          ["Organiser","ಮಳೆ ಬಂದರೆ ನಾವು ಒಳಗೆ ಸೇರುತ್ತೇವೆ.","Male bandare naavu olage serutteve.","If it rains, we will meet inside."],
          ["Member","ಇಲ್ಲದಿದ್ದರೆ ತೋಟದಲ್ಲೇ ಸೇರೋಣ.","Illadiddare totadalle serona.","Otherwise, let us meet in the garden."],
        ],
        entries: [
          ["ಮಳೆ ಬಂದರೆ","Male bandare","If it rains","மழை பெய்தால்","ಮಳೆ ಬಂದರೆ ಕಿಟಕಿಯನ್ನು ಮುಚ್ಚಿ.","Male bandare kitakiyannu muchchi.","If it rains, close the window.","You want to make closing a window conditional on rain. Which clause gives that condition?"],
          ["ಇಲ್ಲದಿದ್ದರೆ","Illadiddare","Otherwise","இல்லையெனில்","ಈಗಲೇ ಹೊರಡಿ, ಇಲ್ಲದಿದ್ದರೆ ತಡವಾಗುತ್ತದೆ.","Eegale horadi, illadiddare tadavaaguttade.","Leave now, otherwise you will be late.","You give an instruction and add what will happen if it is ignored. Which connector introduces that warning?"],
          ["ಸಾಧ್ಯವಾದರೆ","Saadhyavaadare","If possible","முடிந்தால்","ಸಾಧ್ಯವಾದರೆ ಇಂದೇ ಉತ್ತರಿಸಿ.","Saadhyavaadare inde uttarisi.","Reply today if possible.","You prefer a reply today but want to leave room for the other person to decline. Which opening softens the request?"],
          ["ಅಗತ್ಯವಿದ್ದರೆ","Agatyaviddare","If necessary","தேவைப்பட்டால்","ಅಗತ್ಯವಿದ್ದರೆ ಮತ್ತೊಂದು ಕುರ್ಚಿ ತರೋಣ.","Agatyaviddare mattondu kurchi tarona.","If necessary, let us bring another chair.","You will fetch another chair only if it turns out to be needed. Which expression states that condition?"],
        ],
      },
      {
        id: "exception", title: "Explain an exception to a rule",
        context: "Horatupaḍisi excludes one item. Maatra restricts the rule to a named item. Ellaroo includes everyone.",
        dialogue: [
          ["Coordinator","ಭಾನುವಾರವನ್ನು ಹೊರತುಪಡಿಸಿ ಪ್ರತಿದಿನ ಕಚೇರಿ ತೆರೆದಿರುತ್ತದೆ.","Bhaanuvaaravannu horatupadisi pratidina kacheri terediruttade.","The office is open every day except Sunday."],
          ["Visitor","ಇಂದು ನೋಂದಾಯಿಸಿದವರು ಮಾತ್ರ ಒಳಗೆ ಬರಬಹುದೇ?","Indu noondaayisidavaru maatra olage barabahude?","Can only those who registered come in today?"],
        ],
        entries: [
          ["ಹೊರತುಪಡಿಸಿ","Horatupadisi","Except for","தவிர","ರಜಾದಿನಗಳನ್ನು ಹೊರತುಪಡಿಸಿ ಗ್ರಂಥಾಲಯ ತೆರೆದಿರುತ್ತದೆ.","Rajaadinagalannu horatupadisi granthaalaya terediruttade.","The library is open except on holidays.","Every day follows the rule apart from holidays. Which expression excludes the holidays?"],
          ["ಮಾತ್ರ","Maatra","Only","மட்டும்","ಸದಸ್ಯರು ಮಾತ್ರ ಮತ ಹಾಕಬಹುದು.","Sadasyaru maatra mata haakabahudu.","Only members may vote.","You want to restrict voting to the named participants. Which small word marks the restriction?"],
          ["ಎಲ್ಲರೂ","Ellaroo","Everyone","அனைவரும்","ಎಲ್ಲರೂ ಸಮಯಕ್ಕೆ ಬಂದರು.","Ellaroo samayakke bandaru.","Everyone arrived on time.","You checked the whole group and nobody arrived late. Which pronoun covers the entire group?"],
          ["ಕೆಲವರು","Kelavaru","Some people","சிலர்","ಕೆಲವರು ಮುಂಚಿತವಾಗಿ ಹೊರಟರು.","Kelavaru munchitavaagi horataru.","Some people left early.","Only a subset of the group left early. Which expression avoids claiming it was everyone?"],
        ],
      },
    ],
  },
  {
    id: "diplomacy", title: "Tactful conversation", description: "Hedge opinions and respond constructively to disagreements.",
    lessons: [
      {
        id: "opinions", title: "Offer an opinion without claiming certainty",
        context: "Nanaganisuttade expresses a personal impression. Bahusha lowers certainty. Khanditavaagi signals strong certainty and is less suitable if the speaker has little evidence.",
        dialogue: [
          ["Meera","ಈ ಬದಲಾವಣೆ ಒಳ್ಳೆಯದು ಎಂದು ನನಗನಿಸುತ್ತದೆ.","Ee badalaavane olleyadu endu nanaganisuttade.","I think this change is good."],
          ["Ravi","ಬಹುಶಃ, ಆದರೆ ಮೊದಲು ಪ್ರಯತ್ನಿಸಿ ನೋಡೋಣ.","Bahusha, aadare modalu prayatnisi nodona.","Perhaps, but let us try it first."],
        ],
        entries: [
          ["ನನಗನಿಸುತ್ತದೆ","Nanaganisuttade","I think, it seems to me","எனக்குத் தோன்றுகிறது","ಇದು ಸುಲಭ ಎಂದು ನನಗನಿಸುತ್ತದೆ.","Idu sulabha endu nanaganisuttade.","I think this is easy.","You want to mark the whole statement as your personal impression. Which verb phrase does that?"],
          ["ಬಹುಶಃ","Bahusha","Perhaps","ஒருவேளை","ಬಹುಶಃ ಅವರು ನಾಳೆ ಬರುತ್ತಾರೆ.","Bahusha avaru naale baruttaare.","Perhaps they will come tomorrow.","You consider tomorrow likely but do not have confirmation. Which adverb keeps the claim uncertain?"],
          ["ಖಂಡಿತವಾಗಿ","Khanditavaagi","Certainly","நிச்சயமாக","ನಾನು ಖಂಡಿತವಾಗಿ ಬರುತ್ತೇನೆ.","Naanu khanditavaagi baruttene.","I will definitely come.","You want to make an unqualified commitment about your own attendance. Which adverb strengthens it?"],
          ["ನನ್ನ ಅಭಿಪ್ರಾಯದಲ್ಲಿ","Nanna abhipraayadalli","In my opinion","என் கருத்தில்","ನನ್ನ ಅಭಿಪ್ರಾಯದಲ್ಲಿ ಎರಡನೆಯ ಆಯ್ಕೆ ಉತ್ತಮ.","Nanna abhipraayadalli eradaneya aayke uttama.","In my opinion, the second option is better.","You need an opening frame before stating a preference in a discussion. Which expression explicitly means in my opinion?"],
        ],
      },
      {
        id: "disagreement", title: "Disagree with a proposal respectfully",
        context: "Acknowledge the other person's point before disagreeing. Ask permission to offer a suggestion when speaking in a group.",
        dialogue: [
          ["Meera","ನಿಮ್ಮ ಮಾತು ಅರ್ಥವಾಯಿತು, ಆದರೆ ನಾನು ಒಪ್ಪುವುದಿಲ್ಲ.","Nimma maatu arthavaayitu, aadare naanu oppuvudilla.","I understand your point, but I disagree."],
          ["Ravi","ಒಂದು ಸಲಹೆ ಕೊಡಬಹುದೇ?","Ondu salahe kodabahude?","May I offer a suggestion?"],
        ],
        entries: [
          ["ನಿಮ್ಮ ಮಾತು ಅರ್ಥವಾಯಿತು","Nimma maatu arthavaayitu","I understand your point","உங்கள் கருத்து புரிந்தது","ನಿಮ್ಮ ಮಾತು ಅರ್ಥವಾಯಿತು, ಅದನ್ನು ಪರಿಶೀಲಿಸೋಣ.","Nimma maatu arthavaayitu, adannu parisheelisona.","I understand your point. Let us look into it.","Before disagreeing, you want to show that you understood what the speaker said. Which full phrase does that?"],
          ["ಒಪ್ಪುವುದಿಲ್ಲ","Oppuvudilla","Do not agree","ஏற்கவில்லை","ಈ ನಿರ್ಧಾರವನ್ನು ನಾನು ಒಪ್ಪುವುದಿಲ್ಲ.","Ee nirdhaaravannu naanu oppuvudilla.","I do not agree with this decision.","You need a direct negative form of agree when responding to a decision. Which form fits?"],
          ["ಸಲಹೆ ಕೊಡಬಹುದೇ","Salahe kodabahude","May I offer a suggestion?","ஒரு ஆலோசனை கூறலாமா?","ಈ ವಿಷಯದಲ್ಲಿ ಒಂದು ಸಲಹೆ ಕೊಡಬಹುದೇ?","Ee vishayadalli ondu salahe kodabahude?","May I offer a suggestion on this topic?","Before proposing an alternative, which question politely asks whether you can offer it?"],
          ["ಮತ್ತೊಮ್ಮೆ ಯೋಚಿಸೋಣ","Mattomme yochisona","Let us think about it again","மீண்டும் யோசிப்போம்","ನಿರ್ಧಾರ ಮಾಡುವ ಮೊದಲು ಮತ್ತೊಮ್ಮೆ ಯೋಚಿಸೋಣ.","Nirdhaara maaduva modalu mattomme yochisona.","Let us think about it again before deciding.","You suggest reconsidering together rather than voting immediately. Which phrase invites the group to do so?"],
        ],
      },
    ],
  },
  {
    id: "public-info", title: "Public information and local news", description: "Read notices and separate confirmed updates from rumours.",
    lessons: [
      {
        id: "notices", title: "Read a community notice",
        context: "A public notice usually gives an event, place, and date. A closing date concerns submission, while postponement moves the event.",
        dialogue: [
          ["Resident","ಪ್ರಕಟಣೆಯಲ್ಲಿ ಕೊನೆಯ ದಿನಾಂಕ ಯಾವುದು?","Prakataneyalli koneya dinaanka yaavudu?","What is the deadline stated in the notice?"],
          ["Volunteer","ಈ ತಿಂಗಳ ಹದಿನೈದು ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಕೊನೆಯ ದಿನಾಂಕ.","Ee tingala hadinaidu arji sallisuva koneya dinaanka.","The fifteenth of this month is the deadline to submit the application."],
        ],
        entries: [
          ["ಪ್ರಕಟಣೆ","Prakatane","Announcement, public notice","அறிவிப்பு","ಹೊಸ ಪ್ರಕಟಣೆ ಫಲಕದಲ್ಲಿದೆ.","Hosa prakatane phalakadallide.","The new notice is on the board.","You are looking for the official message posted on the community noticeboard. Which noun names it?"],
          ["ಕೊನೆಯ ದಿನಾಂಕ","Koneya dinaanka","Deadline, last date","கடைசி தேதி","ಅರ್ಜಿಯ ಕೊನೆಯ ದಿನಾಂಕ ಶುಕ್ರವಾರ.","Arjiya koneya dinaanka shukravaara.","The last date for the application is Friday.","You need the final day on which the application is accepted. Which phrase labels it?"],
          ["ಅರ್ಜಿ ಸಲ್ಲಿಸಿ","Arji sallisi","Submit an application","விண்ணப்பத்தைச் சமர்ப்பியுங்கள்","ದಯವಿಟ್ಟು ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.","Dayavittu arji sallisi.","Please submit the application.","The notice tells residents to hand in an application. Which instruction asks them to do so?"],
          ["ಮುಂದೂಡಲಾಗಿದೆ","Mundoodalaagide","Has been postponed","ஒத்திவைக்கப்பட்டுள்ளது","ಕಾರ್ಯಕ್ರಮವನ್ನು ಮುಂದೂಡಲಾಗಿದೆ.","Kaaryakramavannu mundoodalaagide.","The event has been postponed.","The event will happen later rather than on the announced date. Which status describes that change?"],
        ],
      },
      {
        id: "news", title: "Ask whether a report is confirmed",
        context: "Varadi names a report. Vadanti is a rumour. Drudheekarana means confirmation and does not say that confirmation has already been obtained.",
        dialogue: [
          ["Meera","ಇದು ದೃಢೀಕರಣವಾದ ಸುದ್ದಿಯೇ?","Idu drudheekaranavaada suddiye?","Is this confirmed news?"],
          ["Ravi","ಇನ್ನೂ ದೃಢೀಕರಣ ಇಲ್ಲ, ಸದ್ಯಕ್ಕೆ ಅದು ವದಂತಿ.","Innoo drudheekarana illa, sadyakke adu vadanti.","There is no confirmation yet. For now it is a rumour."],
        ],
        entries: [
          ["ವರದಿ","Varadi","Report","அறிக்கை","ವರದಿಯನ್ನು ನಾಳೆ ಪ್ರಕಟಿಸುತ್ತಾರೆ.","Varadiyannu naale prakatisuttaare.","They will publish the report tomorrow.","Which noun identifies a document presenting reported information?"],
          ["ವದಂತಿ","Vadanti","Rumour","வதந்தி","ಆ ಮಾತು ಕೇವಲ ವದಂತಿ.","Aa maatu kevala vadanti.","That claim is merely a rumour.","An unverified story circulates among neighbours. Which noun identifies it without validating it?"],
          ["ದೃಢೀಕರಣ","Drudheekarana","Confirmation","உறுதிப்படுத்தல்","ಇನ್ನೂ ಅಧಿಕೃತ ದೃಢೀಕರಣ ಬಂದಿಲ್ಲ.","Innoo adhikruta drudheekarana bandilla.","Official confirmation has not arrived yet.","You are waiting for official verification of a claim. Which noun names the verification?"],
          ["ಸದ್ಯಕ್ಕೆ","Sadyakke","For now, for the time being","இப்போதைக்கு","ಸದ್ಯಕ್ಕೆ ಬೇರೆ ಮಾಹಿತಿ ಇಲ್ಲ.","Sadyakke bere maahiti illa.","For now there is no other information.","You limit your statement to the present and leave open the chance of later updates. Which time expression fits?"],
        ],
      },
    ],
  },
  {
    id: "work-writing", title: "Writing at work", description: "Acknowledge an email, refer to attachments, and record agreed next steps.",
    lessons: [
      {
        id: "email", title: "Acknowledge a formal email",
        context: "Swikr̥ti names acknowledgement or receipt. Lagattu refers to an attachment. In a formal reply, say what you have received and explain when you can respond.",
        dialogue: [
          ["Manager","ವರದಿಯನ್ನು ಲಗತ್ತಿನಲ್ಲಿ ಕಳುಹಿಸಿದ್ದೇನೆ.","Varadiyannu lagattinalli kaluhisiddene.","I have sent the report as an attachment."],
          ["Analyst","ವರದಿ ತಲುಪಿದೆ, ಓದಿ ತಿಳಿಸುತ್ತೇನೆ.","Varadi talupide, odi tilisuttene.","I received the report. I will read it and let you know."],
        ],
        entries: [
          ["ಸ್ವೀಕೃತಿ","Sweekruti","Acknowledgement, receipt","பெறுதல் உறுதி","ದಯವಿಟ್ಟು ಸ್ವೀಕೃತಿ ಕಳುಹಿಸಿ.","Dayavittu sweekruti kaluhisi.","Please send an acknowledgement.","You ask the recipient to confirm that the email reached them. Which noun names that confirmation of receipt?"],
          ["ಲಗತ್ತು","Lagattu","Attachment","இணைப்பு","ಲಗತ್ತನ್ನು ತೆರೆಯಲು ಆಗುತ್ತಿಲ್ಲ.","Lagattannu tereyalu aaguttilla.","I cannot open the attachment.","You are reporting trouble opening the file attached to an email. What is the attached file called?"],
          ["ವಿಷಯ ಸಾಲು","Vishaya saalu","Subject line","பொருள் வரி","ವಿಷಯ ಸಾಲಿನಲ್ಲಿ ಸಭೆಯ ದಿನಾಂಕ ಬರೆಯಿರಿ.","Vishaya saalinalli sabheya dinaanka bareyiri.","Write the meeting date in the subject line.","The mail sender needs a short heading identifying the topic before the email body. Which expression names that heading?"],
          ["ಓದಿ ತಿಳಿಸುತ್ತೇನೆ","Odi tilisuttene","I will read it and let you know","படித்துத் தெரிவிக்கிறேன்","ವಿವರಗಳನ್ನು ಓದಿ ತಿಳಿಸುತ್ತೇನೆ.","Vivaranagalannu odi tilisuttene.","I will read the details and let you know.","Your reply makes a promise to read first and respond afterward. Which phrase makes both steps clear?"],
        ],
      },
      {
        id: "minutes", title: "Record decisions and tasks",
        context: "Separate a draft from a final decision. Honegaarike denotes responsibility, and mundina hanta refers to the next step in a process.",
        dialogue: [
          ["Chair","ಇದು ಕರಡು ಮಾತ್ರ, ಅಂತಿಮ ನಿರ್ಣಯವಲ್ಲ.","Idu karadu maatra, antima nirnayavalla.","This is only a draft, not the final decision."],
          ["Recorder","ಮುಂದಿನ ಹಂತವನ್ನು ದಾಖಲಿಸುತ್ತೇನೆ.","Mundina hantavannu daakhalisuttene.","I will record the next step."],
        ],
        entries: [
          ["ಕರಡು","Karadu","Draft","வரைவு","ಮೊದಲು ಕರಡನ್ನು ಓದೋಣ.","Modalu karadannu odona.","Let us read the draft first.","You need to refer to a working document that can still be changed. Which noun labels it as provisional?"],
          ["ಅಂತಿಮ ನಿರ್ಣಯ","Antima nirnaya","Final decision","இறுதி முடிவு","ಅಂತಿಮ ನಿರ್ಣಯವನ್ನು ನಾಳೆ ತಿಳಿಸುತ್ತೇವೆ.","Antima nirnayavannu naale tilisutteve.","We will communicate the final decision tomorrow.","The minutes need a label for the binding outcome rather than the preliminary proposal. Which phrase fits?"],
          ["ಹೊಣೆಗಾರಿಕೆ","Honegaarike","Responsibility","பொறுப்பு","ಈ ಕೆಲಸದ ಹೊಣೆಗಾರಿಕೆ ನನ್ನದು.","Ee kelasada honegaarike nannadu.","This task is my responsibility.","Which noun names an obligation assigned to a specific person?"],
          ["ಮುಂದಿನ ಹಂತ","Mundina hanta","Next step","அடுத்த கட்டம்","ಮುಂದಿನ ಹಂತದ ಬಗ್ಗೆ ಚರ್ಚಿಸೋಣ.","Mundina hantada bagge charchisona.","Let us discuss the next step.","You ask what will happen immediately after the present stage. Which phrase points to that upcoming stage?"],
        ],
      },
    ],
  },
  {
    id: "document-review", title: "Reviewing written work", description: "Explain edits to a document and ask for constructive feedback.",
    lessons: [
      {
        id: "editing", title: "Request changes to a draft",
        context: "Specify whether you want a correction or an additional detail. Tiddupadi can refer to an amendment; serisi asks someone to add something.",
        dialogue: [
          ["Editor","ಈ ಪ್ಯಾರಾಗ್ರಾಫಿಗೆ ಒಂದು ಉದಾಹರಣೆ ಸೇರಿಸಿ.","Ee pyaaraagraaphige ondu udaaharane serisi.","Add one example to this paragraph."],
          ["Writer","ತಿದ್ದುಪಡಿ ಮಾಡಿದ ಮೇಲೆ ಮತ್ತೆ ಕಳುಹಿಸುತ್ತೇನೆ.","Tiddupadi maadida mele matte kaluhisuttene.","I will send it again after making the correction."],
        ],
        entries: [
          ["ತಿದ್ದುಪಡಿ","Tiddupadi","Correction, amendment","திருத்தம்","ಈ ಸಾಲಿಗೆ ತಿದ್ದುಪಡಿ ಬೇಕು.","Ee saalige tiddupadi beku.","This line needs a correction.","An incorrect line needs an edit that fixes it. Which noun expresses the required correction?"],
          ["ಸೇರಿಸಿ","Serisi","Please add","சேருங்கள்","ದಿನಾಂಕವನ್ನೂ ಸೇರಿಸಿ.","Dinaankavannoo serisi.","Please add the date as well.","You want the writer to include another piece of information without removing anything. Which instruction does that?"],
          ["ಕೈಬಿಡಿ","Kaibidi","Leave out, omit","விட்டுவிடுங்கள்","ಅನಗತ್ಯ ವಿವರಗಳನ್ನು ಕೈಬಿಡಿ.","Anagatya vivaragalannu kaibidi.","Leave out unnecessary details.","Your editor wants to shorten the draft by removing unnecessary details. Which instruction tells the writer to omit them?"],
          ["ಮತ್ತೆ ಕಳುಹಿಸಿ","Matte kaluhisi","Send it again","மீண்டும் அனுப்புங்கள்","ಸರಿಯಾದ ಕಡತವನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಿ.","Sariyaada kadatavannu matte kaluhisi.","Send the correct file again.","The wrong file was attached and you want the sender to submit another copy. Which instruction asks for another transmission?"],
        ],
      },
      {
        id: "feedback", title: "Ask for revision feedback",
        context: "Phrases that ask for an example or a clearer explanation make a review conversation specific and actionable.",
        dialogue: [
          ["Writer","ಇದನ್ನು ಇನ್ನಷ್ಟು ಸ್ಪಷ್ಟಪಡಿಸಬಹುದೇ?","Idannu innashtu spashtapadisabahude?","Could this be made clearer?"],
          ["Reviewer","ಹೌದು, ಒಂದು ಉದಾಹರಣೆ ಕೊಟ್ಟರೆ ಸಹಾಯವಾಗುತ್ತದೆ.","Haudu, ondu udaaharane kottare sahaayavaaguttade.","Yes, giving an example would help."],
        ],
        entries: [
          ["ಸ್ಪಷ್ಟಪಡಿಸಿ","Spashtapadisi","Please clarify","தெளிவுபடுத்துங்கள்","ಈ ಅಂಶವನ್ನು ಸ್ಪಷ್ಟಪಡಿಸಿ.","Ee amshavannu spashtapadisi.","Please clarify this point.","You understand the topic but need a more precise explanation of one point. Which request targets clarity?"],
          ["ಉದಾಹರಣೆ","Udaaharane","Example","உதாரணம்","ಇನ್ನೊಂದು ಉದಾಹರಣೆ ಕೊಡಿ.","Innondu udaaharane kodi.","Give another example.","You want a specific case that illustrates a general statement. Which word names what you need?"],
          ["ಅಸ್ಪಷ್ಟವಾಗಿದೆ","Aspashtavaagide","It is unclear","தெளிவில்லாமல் உள்ளது","ಈ ಸೂಚನೆ ಅಸ್ಪಷ್ಟವಾಗಿದೆ.","Ee soochane aspashtavaagide.","This instruction is unclear.","You tell the writer that the instruction itself is vague. Which description fits?"],
          ["ಮರುಪರಿಶೀಲಿಸಿ","Maruparisheelisi","Please review again","மீண்டும் பரிசீலியுங்கள்","ಕಳುಹಿಸುವ ಮೊದಲು ಕಡತವನ್ನು ಮರುಪರಿಶೀಲಿಸಿ.","Kaluhisuva modalu kadatavannu maruparisheelisi.","Review the file again before sending it.","Before submission you want a second careful review of the whole file. Which instruction requests that?"],
        ],
      },
    ],
  },
  {
    id: "community-decisions", title: "Community decisions", description: "Discuss a proposal, express support, and understand plain-language meeting outcomes.",
    lessons: [
      {
        id: "vote", title: "Take part in a community vote",
        context: "When a committee discusses a proposal, ask whether it is still under discussion or has passed. Paksha indicates the side supporting a motion and virodha indicates opposition.",
        dialogue: [
          ["Chair","ಈ ಪ್ರಸ್ತಾವನೆಯ ಪರವಾಗಿ ಯಾರು ಮತ ಹಾಕುತ್ತಾರೆ?","Ee prastaavaneya paravaagi yaaru mata haakuttaare?","Who will vote in favour of this proposal?"],
          ["Resident","ನಾನು ಪರವಾಗಿದ್ದೇನೆ, ಆದರೆ ಇನ್ನಷ್ಟು ವಿವರ ಬೇಕು.","Naanu paravaagiddene, aadare innashtu vivara beku.","I am in favour, but I need more detail."],
        ],
        entries: [
          ["ಪ್ರಸ್ತಾವನೆ","Prastaavane","Proposal","முன்மொழிவு","ಪ್ರಸ್ತಾವನೆಯನ್ನು ಓದಿ.","Prastaavaneyannu odi.","Read the proposal.","Which noun names an idea formally put to the committee for consideration?"],
          ["ಪರವಾಗಿ","Paravaagi","In favour of","ஆதரவாக","ಅವರು ಯೋಜನೆಯ ಪರವಾಗಿ ಮತ ಹಾಕಿದರು.","Avaru yojaneya paravaagi mata haakidaru.","They voted in favour of the plan.","A participant supported the plan in the vote. Which word identifies that side?"],
          ["ವಿರೋಧವಾಗಿ","Virodhavaagi","Against, in opposition to","எதிராக","ಮೂರು ಜನ ವಿರೋಧವಾಗಿ ಮತ ಹಾಕಿದರು.","Mooru jana virodhavaagi mata haakidaru.","Three people voted against.","You are counting those who opposed the motion. Which adverb describes their vote?"],
          ["ಒಮ್ಮತ","Ommata","Consensus, unanimity","ஒருமித்த கருத்து","ಸಭೆಯಲ್ಲಿ ಒಮ್ಮತ ಮೂಡಿತು.","Sabheyalli ommata mooditu.","A consensus emerged at the meeting.","Everyone eventually agreed on the same course of action. Which noun describes their shared agreement?"],
        ],
      },
      {
        id: "report-out", title: "Report the result to someone absent",
        context: "Use maahiti to refer to information. Prakatavaayitu says something became public. A result and the process that led to it are different things.",
        dialogue: [
          ["Resident","ಚರ್ಚೆಯ ಫಲಿತಾಂಶ ಏನು?","Charcheya phalitaamsha enu?","What was the outcome of the discussion?"],
          ["Volunteer","ತೀರ್ಮಾನ ಪ್ರಕಟವಾಯಿತು, ವಿವರಗಳನ್ನು ಕಳುಹಿಸುತ್ತೇನೆ.","Teermaana prakatavaayitu, vivaragalannu kaluhisuttene.","The decision was announced. I will send the details."],
        ],
        entries: [
          ["ಫಲಿತಾಂಶ","Phalitaamsha","Result, outcome","முடிவு","ಚುನಾವಣೆಯ ಫಲಿತಾಂಶ ಬಂದಿದೆ.","Chunaavaneya phalitaamsha bandide.","The election result has come in.","A resident asks what came out of the vote rather than how it was run. Which noun means outcome?"],
          ["ಪ್ರಕಟವಾಯಿತು","Prakatavaayitu","Was made public","வெளியிடப்பட்டது","ಪಟ್ಟಿ ಇಂದು ಪ್ರಕಟವಾಯಿತು.","Patti indu prakatavaayitu.","The list was published today.","A previously private list is now public. Which completed verb reports the publication?"],
          ["ವಿವರಗಳು","Vivaragalu","Details","விவரங்கள்","ಹೆಚ್ಚಿನ ವಿವರಗಳು ನಾಳೆ ಸಿಗುತ್ತವೆ.","Hechchina vivaragalu naale siguttave.","More details will be available tomorrow.","The headline is already known, but a reader wants the specifics. Which plural noun names those specifics?"],
          ["ಮುಂದಿನ ಸಭೆ","Mundina sabhe","Next meeting","அடுத்த கூட்டம்","ಮುಂದಿನ ಸಭೆಯಲ್ಲಿ ಈ ವಿಷಯ ಚರ್ಚಿಸೋಣ.","Mundina sabheyalli ee vishaya charchisona.","Let us discuss this topic at the next meeting.","The follow-up is planned for the next gathering. Which phrase refers to that meeting?"],
        ],
      },
    ],
  },
  {
    id: "results-and-advice", title: "Advice and predictions", description: "Distinguish a recommendation from a requirement, and explain what may happen next.",
    lessons: [
      {
        id: "recommendations", title: "Give advice at a workshop",
        context: "A colleague is deciding what to prepare. Use the negative imperative beda to discourage an action and uttama to identify a preferable choice.",
        dialogue: [
          ["Mentor","ದಾಖಲೆಗಳನ್ನು ಮೊದಲೇ ಸಿದ್ಧಪಡಿಸುವುದು ಉತ್ತಮ.","Daakhalegalannu modale siddhapadisuvudu uttama.","It is better to prepare the documents in advance."],
          ["Learner","ಹಾಗಿದ್ದರೆ, ಅವುಗಳನ್ನು ಇಂದು ಸಿದ್ಧಪಡಿಸುತ್ತೇನೆ.","Haagiddare, avugalannu indu siddhapadisuttene.","In that case I will prepare them today."],
        ],
        entries: [
          ["ಮೊದಲೇ","Modale","In advance, beforehand","முன்கூட்டியே","ಸ್ಥಳವನ್ನು ಮೊದಲೇ ಕಾಯ್ದಿರಿಸಿ.","Sthalavannu modale kaaydirisi.","Reserve the place in advance.","The mentor wants planning to happen before the event day. Which time adverb says beforehand?"],
          ["ಸಿದ್ಧಪಡಿಸುವುದು","Siddhapadisuvudu","Preparing, getting ready","தயார்செய்வது","ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುವುದು ಮುಖ್ಯ.","Daakhalegalannu siddhapadisuvudu mukhya.","Preparing the documents is important.","You need the verbal noun for getting materials ready. Which form can be the subject of the sentence?"],
          ["ಚಿಂತಿಸಬೇಡಿ","Chintisabedi","Please do not worry","கவலைப்பட வேண்டாம்","ಸಣ್ಣ ತಪ್ಪಿಗೆ ಚಿಂತಿಸಬೇಡಿ.","Sanna tappige chintisabedi.","Do not worry about a small mistake.","You reassure someone who is worried about a minor error. Which negative instruction is suitable?"],
          ["ಹಾಗಿದ್ದರೆ","Haagiddare","In that case","அப்படியானால்","ಹಾಗಿದ್ದರೆ, ನಾವು ಈಗ ಹೊರಡೋಣ.","Haagiddare, naavu eega horadona.","In that case, let us leave now.","On hearing new information, you introduce the action you will take because of it. Which phrase refers back to that information?"],
        ],
      },
      {
        id: "predictions", title: "Discuss possible outcomes",
        context: "A prediction can be strong or tentative. Iruva saadhyate ide expresses that something is possible, and nireekshe names an expectation.",
        dialogue: [
          ["Planner","ಬೆಳಿಗ್ಗೆ ಜನಸಂದಣಿ ಇರುವ ಸಾಧ್ಯತೆ ಇದೆಯೇ?","Beligge janasandani iruva saadhyate ideye?","Is there a possibility of crowds in the morning?"],
          ["Colleague","ಹೌದು, ಆದ್ದರಿಂದ ನಾವು ಕೆಲವು ಪರ್ಯಾಯಗಳನ್ನು ನೋಡಬೇಕು.","Haudu, aaddarinda naavu kelavu paryaayagalannu nodabeku.","Yes, so we need to look at some alternatives."],
        ],
        entries: [
          ["ಸಾಧ್ಯತೆ ಇದೆ","Saadhyate ide","There is a possibility","வாய்ப்பு உள்ளது","ವಿಳಂಬವಾಗುವ ಸಾಧ್ಯತೆ ಇದೆ.","Vilambavaaguva saadhyate ide.","There is a possibility of a delay.","The delay is possible but has not been confirmed. Which phrase states only that it might happen?"],
          ["ನಿರೀಕ್ಷೆ","Nireekshe","Expectation","எதிர்பார்ப்பு","ಜನ ಕಡಿಮೆ ಬರುತ್ತಾರೆ ಎಂಬ ನಿರೀಕ್ಷೆ ಇದೆ.","Jana kadime baruttaare emba nireekshe ide.","The expectation is that fewer people will come.","You need a noun for what a planner expects, rather than the outcome that has actually occurred. Which one fits?"],
          ["ಪರ್ಯಾಯ","Paryaaya","Alternative","மாற்று வழி","ಈ ಮಾರ್ಗಕ್ಕೆ ಇನ್ನೊಂದು ಪರ್ಯಾಯ ಇದೆ.","Ee maargakke innondu paryaaya ide.","There is another alternative to this route.","You are picking a backup option if your first plan is impractical. What is a different available choice called?"],
          ["ಜನಸಂದಣಿ","Janasandani","Crowd, congestion from people","மக்கள் நெரிசல்","ಪ್ರವೇಶದ ಬಳಿ ಜನಸಂದಣಿ ಇದೆ.","Praveshada bali janasandani ide.","There is a crowd at the entrance.","Lots of people are concentrated in a small space at the entrance. Which noun describes that congestion?"],
        ],
      },
    ],
  },
  {
    id: "reports-and-requests", title: "Reporting and clarifying information", description: "Report instructions without presenting them as your own and ask for greater specificity.",
    lessons: [
      {
        id: "reported-speech", title: "Pass on a message accurately",
        context: "Endu helidaru marks reported speech. Prakaara introduces the source you rely on. Use an explicit source so the listener can separate a report from your own view.",
        dialogue: [
          ["Meera","ಶಿಕ್ಷಕರು ಯಾವಾಗ ಬರಲು ಹೇಳಿದರು?","Shikshakaru yaavaaga baralu helidaru?","When did the teacher say to come?"],
          ["Ravi","ಒಂಬತ್ತು ಗಂಟೆಗೆ ಬನ್ನಿ ಎಂದು ಹೇಳಿದರು.","Ombattu gantege banni endu helidaru.","They said to come at nine."],
        ],
        entries: [
          ["ಎಂದು ಹೇಳಿದರು","Endu helidaru","Said that, told us to","என்று கூறினார்","ಅಲ್ಲಿ ಕಾಯಿರಿ ಎಂದು ಹೇಳಿದರು.","Alli kaayiri endu helidaru.","They told us to wait there.","You have repeated an instruction inside a sentence. Which phrase at the end attributes it to someone else?"],
          ["ಪ್ರಕಾರ","Prakaara","According to","படி","ಸೂಚನೆಯ ಪ್ರಕಾರ ಇಲ್ಲಿ ನಿಲ್ಲಬೇಕು.","Soochaneya prakaara illi nillabeku.","According to the instructions, we should stand here.","You introduce instructions as the authority for where to stand. Which postposition means according to?"],
          ["ಹೇಳಿಕೆಯಂತೆ","Helikeyante","As stated, according to the statement","அறிக்கையின்படி","ಹೇಳಿಕೆಯಂತೆ ಸಭೆ ಮುಂದುವರಿಯುತ್ತದೆ.","Helikeyante sabhe munduvariyuttade.","According to the statement, the meeting will continue.","The wording specifically attributes the update to an issued statement. Which expression combines the statement with that attribution?"],
          ["ಮಾಹಿತಿಯ ಮೂಲ","Maahitiya moola","Source of information","தகவலின் மூலம்","ಮಾಹಿತಿಯ ಮೂಲವನ್ನು ಕೇಳಿ.","Maahitiya moolavannu keli.","Ask for the source of the information.","You want to know where a report originated, rather than merely hearing the report again. Which noun phrase names what you need?"],
        ],
      },
      {
        id: "clarify-scope", title: "Ask exactly what a statement covers",
        context: "Nikhara can mean precise. Kanishtha and garishtha specify lower and upper limits, so they do different jobs in a practical instruction.",
        dialogue: [
          ["Learner","ಈ ನಿಯಮ ಎಲ್ಲರಿಗೂ ಅನ್ವಯಿಸುತ್ತದೆಯೇ?","Ee niyama ellarigoo anvayisuttadeye?","Does this rule apply to everyone?"],
          ["Coordinator","ದಯವಿಟ್ಟು ನಿಖರವಾದ ಮಿತಿಯನ್ನು ಓದಿ.","Dayavittu nikharavaada mitiyannu odi.","Please read the exact limit."],
        ],
        entries: [
          ["ನಿಖರವಾಗಿ","Nikharavaagi","Exactly, precisely","துல்லியமாக","ನಿಖರವಾಗಿ ಎಷ್ಟು ಸಮಯ ಬೇಕು?","Nikharavaagi eshtu samaya beku?","Exactly how much time is needed?","An approximate estimate is insufficient. Which adverb asks for precision?"],
          ["ಅನ್ವಯಿಸುತ್ತದೆ","Anvayisuttade","Applies","பொருந்துகிறது","ಈ ನಿಯಮ ಎಲ್ಲರಿಗೂ ಅನ್ವಯಿಸುತ್ತದೆ.","Ee niyama ellarigoo anvayisuttade.","This rule applies to everyone.","Which verb expresses that a rule governs the people being discussed?"],
          ["ಕನಿಷ್ಠ","Kanishtha","At least, minimum","குறைந்தபட்சம்","ಕನಿಷ್ಠ ಇಬ್ಬರು ಬೇಕು.","Kanishtha ibbaru beku.","At least two people are needed.","Two people are enough and more are allowed. Which word sets a lower bound?"],
          ["ಗರಿಷ್ಠ","Garishta","At most, maximum","அதிகபட்சம்","ಗರಿಷ್ಠ ನಾಲ್ಕು ಮಂದಿ ಒಳಗೆ ಬರಬಹುದು.","Garishta naalku mandi olage barabahudu.","At most four people may enter.","Four people may enter but a fifth cannot. Which word sets an upper bound?"],
        ],
      },
    ],
  },
  {
    id: "project-logistics", title: "Project logistics", description: "Request a service quote, confirm an order, and coordinate responsibility.",
    lessons: [
      {
        id: "service-quote", title: "Ask for a written quote",
        context: "A quote gives a price before work begins. Ask what is included and whether a separately itemised cost is necessary.",
        dialogue: [
          ["Customer","ಈ ಕೆಲಸಕ್ಕೆ ಲಿಖಿತ ದರಪಟ್ಟಿ ಕಳುಹಿಸಬಹುದೇ?","Ee kelasakke likhita darapatti kaluhisabahude?","Could you send a written price list for this work?"],
          ["Contractor","ಹೌದು, ಸಾಮಗ್ರಿ ಮತ್ತು ಕೂಲಿಯನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ತೋರಿಸುತ್ತೇನೆ.","Haudu, saamagri mattu kooliyannu pratyekavaagi torisuttene.","Yes, I will show materials and labour separately."],
        ],
        entries: [
          ["ದರಪಟ್ಟಿ","Darapatti","Price list","விலைப்பட்டியல்","ದರಪಟ್ಟಿಯನ್ನು ಮೊದಲು ನೋಡಿ.","Darapattiyannu modalu nodi.","Look at the price list first.","You want a written list of the prices before approving work. Which noun names that document?"],
          ["ಸಾಮಗ್ರಿ","Saamagri","Materials, supplies","பொருட்கள்","ಸಾಮಗ್ರಿಯನ್ನು ನಾಳೆ ತರುತ್ತಾರೆ.","Saamagriyannu naale taruttaare.","They will bring the materials tomorrow.","The contractor is referring to the items used to complete the work. Which noun labels the supplies?"],
          ["ಕೂಲಿ","Kooli","Wages, labour charge","கூலி","ಕೂಲಿ ಪ್ರತ್ಯೇಕವಾಗಿದೆ.","Kooli pratyekavaagide.","The labour charge is separate.","You are asking about the labour charge rather than the charge for materials. Which word refers to wages or labour?"],
          ["ಪ್ರತ್ಯೇಕವಾಗಿ","Pratyekavaagi","Separately","தனித்தனியாக","ಎರಡು ವೆಚ್ಚಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ತೋರಿಸಿ.","Eradu vechchagalannu pratyekavaagi torisi.","Show the two costs separately.","You want two line items rather than a combined price. Which adverb describes how to list them?"],
        ],
      },
      {
        id: "delegation", title: "Hand over responsibility clearly",
        context: "Assign a named person to a responsibility. Discuss the deadline and what still needs doing so the handover is complete.",
        dialogue: [
          ["Lead","ಈ ಕೆಲಸವನ್ನು ನಿಮಗೆ ವಹಿಸಬಹುದೇ?","Ee kelasavannu nimage vahisabahude?","May I assign this work to you?"],
          ["Colleague","ಹೌದು, ಉಳಿದ ಕೆಲಸದ ಪಟ್ಟಿಯನ್ನು ಕಳುಹಿಸಿ.","Haudu, ulida kelasada pattiyannu kaluhisi.","Yes, send the list of remaining work."],
        ],
        entries: [
          ["ವಹಿಸಿ","Vahisi","Entrust, assign","ஒப்படையுங்கள்","ಈ ಜವಾಬ್ದಾರಿಯನ್ನು ಅವಳಿಗೆ ವಹಿಸಿ.","Ee javaabdaariyannu avalige vahisi.","Assign this responsibility to her.","You want a colleague to entrust a responsibility to another person. Which verb gives that instruction?"],
          ["ಉಳಿದ ಕೆಲಸ","Ulida kelasa","Remaining work","மீதமுள்ள வேலை","ಉಳಿದ ಕೆಲಸವನ್ನು ನಾಳೆ ಮುಗಿಸೋಣ.","Ulida kelasavannu naale mugisona.","Let us finish the remaining work tomorrow.","You need the phrase for tasks still unfinished rather than everything already done. Which expression fits?"],
          ["ಗಡುವು","Gaduvu","Deadline","காலக்கெடு","ಈ ಕೆಲಸಕ್ಕೆ ಸೋಮವಾರ ಗಡುವು.","Ee kelasakke somavaara gaduvu.","Monday is the deadline for this task.","Which word identifies the latest allowed time or date for a task?"],
          ["ಪುರಾವೆ","Puraave","Evidence, proof","ஆதாரம்","ಪಾವತಿಯ ಪುರಾವೆಯನ್ನು ಉಳಿಸಿ.","Paavatiya puraaveyannu ulisi.","Keep evidence of the payment.","You need to retain something that proves a transaction happened. Which noun describes it?"],
        ],
      },
    ],
  },
  {
    id: "arts-and-public-events", title: "Arts and public events", description: "Interpret what a venue advertises and talk about access and participation.",
    lessons: [
      {
        id: "exhibition", title: "Ask about an exhibition",
        context: "Distinguish where an exhibition takes place from the people or objects it features. Use pradarshana for a showing or exhibition.",
        dialogue: [
          ["Visitor","ಚಿತ್ರಕಲಾ ಪ್ರದರ್ಶನ ಎಲ್ಲಿ ನಡೆಯುತ್ತದೆ?","Chitrakalaa pradarshana elli nadeyuttade?","Where is the painting exhibition taking place?"],
          ["Volunteer","ನಗರದ ಕಲಾಭವನದಲ್ಲಿ ನಡೆಯುತ್ತದೆ.","Nagarada kalaabhavanadalli nadeyuttade.","It is taking place in the city arts centre."],
        ],
        entries: [
          ["ಪ್ರದರ್ಶನ","Pradarshana","Exhibition, showing","கண்காட்சி","ಪ್ರದರ್ಶನ ಸೋಮವಾರ ಆರಂಭವಾಗುತ್ತದೆ.","Pradarshana somavaara aarambhavaaguttade.","The exhibition begins on Monday.","You want the general word for a public display of artworks rather than the building that hosts it. Which noun works?"],
          ["ಕಲಾಭವನ","Kalaabhavana","Arts centre","கலை அரங்கம்","ಕಲಾಭವನದಲ್ಲಿ ಎರಡು ಸಭಾಂಗಣಗಳಿವೆ.","Kalaabhavanadalli eradu sabhaanganagalive.","There are two halls in the arts centre.","Which noun names the arts venue in which a public exhibition might be arranged?"],
          ["ಕಲಾವಿದರು","Kalaavidaru","Artists","கலைஞர்கள்","ಕಲಾವಿದರು ತಮ್ಮ ಕೃತಿಗಳ ಬಗ್ಗೆ ಮಾತನಾಡುತ್ತಾರೆ.","Kalaavidaru tamma krutigala bagge maatanaaduttaare.","The artists talk about their works.","You want to ask about the people who made the artwork. Which plural noun identifies them?"],
          ["ಶಾಶ್ವತ ಸಂಗ್ರಹ","Shaashvata sangraha","Permanent collection","நிரந்தரச் சேகரிப்பு","ಇದು ವಸ್ತುಸಂಗ್ರಹಾಲಯದ ಶಾಶ್ವತ ಸಂಗ್ರಹ.","Idu vastusangrahaalayada shaashvata sangraha.","This is the museum’s permanent collection.","You need the phrase for objects held long-term instead of a visiting exhibition. Which phrase fits?"],
        ],
      },
      {
        id: "event-access", title: "Ask about venue access",
        context: "Describe what kind of entrance or seating you need. In a question, vyavasthe ideye asks whether a facility or arrangement exists.",
        dialogue: [
          ["Guest","ಗಾಲಿಕುರ್ಚಿಗೆ ಪ್ರವೇಶ ವ್ಯವಸ್ಥೆ ಇದೆಯೇ?","Gaalikurchige pravesha vyavasthe ideye?","Is there wheelchair access?"],
          ["Volunteer","ಹೌದು, ಪಕ್ಕದ ಪ್ರವೇಶದ್ವಾರದಲ್ಲಿ ಇಳಿಜಾರು ಇದೆ.","Haudu, pakkada praveshadwaaradalli ilijaaru ide.","Yes, there is a ramp at the side entrance."],
        ],
        entries: [
          ["ಗಾಲಿಕುರ್ಚಿ","Gaalikurchi","Wheelchair","சக்கர நாற்காலி","ಗಾಲಿಕುರ್ಚಿಗೆ ಸಾಕಷ್ಟು ಜಾಗ ಇದೆ.","Gaalikurchige saakashtu jaaga ide.","There is enough room for a wheelchair.","Which Kannada noun identifies a wheelchair when you ask about space?"],
          ["ವ್ಯವಸ್ಥೆ ಇದೆಯೇ","Vyavasthe ideye","Is there an arrangement or facility?","வசதி இருக்கிறதா?","ಕುಳಿತುಕೊಳ್ಳಲು ವ್ಯವಸ್ಥೆ ಇದೆಯೇ?","Kulitukollalu vyavasthe ideye?","Is there somewhere to sit?","You ask whether the organiser has provided a seating facility. Which question fragment asks about that provision?"],
          ["ಇಳಿಜಾರು","Ilijaaru","Slope, inclined access","சாய்வு","ಇಳಿಜಾರು ಪಕ್ಕದ ಬಾಗಿಲಿನ ಬಳಿ ಇದೆ.","Ilijaaru pakkada baagilina bali ide.","The sloping access is near the side door.","You need the word referring to an inclined route rather than steps. Which term distinguishes it?"],
          ["ಕಾಯ್ದಿರಿಸಿದ ಆಸನ","Kaaydirisida aasana","Reserved seat","ஒதுக்கப்பட்ட இருக்கை","ಅದು ಕಾಯ್ದಿರಿಸಿದ ಆಸನ.","Adu kaaydirisida aasana.","That is a reserved seat.","The chair is being held for a particular attendee. Which phrase describes its status?"],
        ],
      },
    ],
  },
  {
    id: "environment-and-neighbourhood", title: "Neighbourhood environmental action", description: "Read waste signs and coordinate a public cleanup.",
    lessons: [
      {
        id: "waste", title: "Read sorting instructions",
        context: "Hasi kasa and ona kasa distinguish wet and dry waste in common sorting instructions. Ask local staff for the categories used at the site.",
        dialogue: [
          ["Resident","ಒಣ ಕಸವನ್ನು ಯಾವ ತೊಟ್ಟಿಗೆ ಹಾಕಬೇಕು?","Ona kasavannu yaava tottige haakabeku?","Which bin is for dry waste?"],
          ["Caretaker","ನೀಲಿ ತೊಟ್ಟಿಗೆ ಹಾಕಿ, ಹಸಿ ಕಸವನ್ನು ಬೇರ್ಪಡಿಸಿ.","Neeli tottige haaki, hasi kasavannu berpadasi.","Put it in the blue bin and separate the wet waste."],
        ],
        entries: [
          ["ಹಸಿ ಕಸ","Hasi kasa","Wet waste","ஈரக் கழிவு","ತರಕಾರಿ ಸಿಪ್ಪೆಗಳು ಹಸಿ ಕಸ.","Tarkaari sippegalu hasi kasa.","Vegetable peels are wet waste.","Which category name identifies moist food scraps in a sorting notice?"],
          ["ಒಣ ಕಸ","Ona kasa","Dry waste","உலர் கழிவு","ಕಾಗದವನ್ನು ಒಣ ಕಸದ ಜೊತೆ ಹಾಕಿ.","Kaagadavannu ona kasada jote haaki.","Put paper with the dry waste.","You are reading a sign for the dry-waste stream. Which phrase would be on the sign?"],
          ["ತೊಟ್ಟಿ","Totti","Bin, container","தொட்டி","ತೊಟ್ಟಿಯ ಮುಚ್ಚಳವನ್ನು ಮುಚ್ಚಿ.","Tottiya muchchalavannu muchchi.","Close the lid of the bin.","Which noun names the container where the waste goes?"],
          ["ಬೇರ್ಪಡಿಸಿ","Berpadisi","Separate, sort apart","பிரித்துவையுங்கள்","ಈ ಎರಡು ವಸ್ತುಗಳನ್ನು ಬೇರ್ಪಡಿಸಿ.","Ee eradu vastugalannu berpadisi.","Separate these two objects.","The caretaker wants two materials kept apart. Which imperative requests that?"],
        ],
      },
      {
        id: "cleanup", title: "Join a park cleanup",
        context: "Ask who is responsible for collecting material and where volunteers should gather. Pauraru are citizens, while svayamsevaka names a volunteer.",
        dialogue: [
          ["Resident","ಸ್ವಯಂಸೇವಕರು ಎಲ್ಲಿ ಕೂಡಬೇಕು?","Svayamsevakaru elli koodabeku?","Where should the volunteers gather?"],
          ["Coordinator","ಉದ್ಯಾನದ ಮುಖ್ಯ ಬಾಗಿಲಿನ ಬಳಿ ಕೂಡಬೇಕು.","Udyaanada mukhya baagilina bali koodabeku.","They should gather near the park’s main gate."],
        ],
        entries: [
          ["ಸ್ವಯಂಸೇವಕ","Svayamsevaka","Volunteer","தன்னார்வலர்","ಒಬ್ಬ ಸ್ವಯಂಸೇವಕ ನಮಗೆ ದಾರಿ ತೋರಿಸಿದರು.","Obba svayamsevaka namage daari torisidaru.","A volunteer showed us the way.","Which noun identifies someone who is helping voluntarily at a neighbourhood event?"],
          ["ಕೂಡಬೇಕು","Koodabeku","Should gather","கூட வேண்டும்","ಬೆಳಿಗ್ಗೆ ಒಂಬತ್ತಕ್ಕೆ ಎಲ್ಲರೂ ಕೂಡಬೇಕು.","Beligge ombattakke ellaroo koodabeku.","Everyone should gather at nine in the morning.","You are telling the group when to assemble. Which verb expression shows the expectation to gather?"],
          ["ಸ್ವಚ್ಛತಾ ಕಾರ್ಯ","Svachchhataa kaarya","Cleanup activity","தூய்மைப் பணி","ಭಾನುವಾರ ಸ್ವಚ್ಛತಾ ಕಾರ್ಯ ಇದೆ.","Bhaanuvaara svachchhataa kaarya ide.","There is a cleanup activity on Sunday.","Which phrase names the collective task of cleaning a shared public space?"],
          ["ಸಂಗ್ರಹಿಸಿ","Sangrahisi","Collect, gather up","சேகரியுங்கள்","ಖಾಲಿ ಬಾಟಲಿಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ.","Khaali baataligalannu sangrahisi.","Collect the empty bottles.","The organiser wants people to gather the empty bottles into one place. Which instruction expresses that?"],
        ],
      },
    ],
  },
  {
    id: "form-and-enrolment", title: "Course enrolment and forms", description: "Ask what documents a registration needs and how to correct an entry.",
    lessons: [
      {
        id: "enrolment", title: "Enrol in a public class",
        context: "Nondaṇi refers to registration and shulka names the charge. Check the schedules and requirements before submitting a form.",
        dialogue: [
          ["Learner","ತರಗತಿಗೆ ನೋಂದಣಿ ಯಾವಾಗ ಶುರುವಾಗುತ್ತದೆ?","Taragatige nondani yaavaaga shuruvaaguttade?","When does class registration start?"],
          ["Registrar","ಸೋಮವಾರ ಶುರುವಾಗುತ್ತದೆ; ಗುರುತಿನ ಚೀಟಿ ತಂದುಕೊಡಿ.","Somavaara shuruvaaguttade, gurutina cheeti tandukodi.","It starts on Monday. Please bring an identity card."],
        ],
        entries: [
          ["ನೋಂದಣಿ","Nondani","Registration","பதிவு","ಆನ್‌ಲೈನ್ ನೋಂದಣಿ ಇಂದು ತೆರೆದಿದೆ.","Aonline nondani indu teredide.","Online registration is open today.","Which noun means signing up officially for the upcoming class?"],
          ["ಗುರುತಿನ ಚೀಟಿ","Gurutina cheeti","Identity card","அடையாள அட்டை","ಗುರುತಿನ ಚೀಟಿಯನ್ನು ತೋರಿಸಿ.","Gurutina cheetiyannu torisi.","Show the identity card.","The registrar asks for a card used to establish who you are. Which phrase identifies it?"],
          ["ಪಠ್ಯಕ್ರಮ","Pathyakrama","Syllabus, course of study","பாடத்திட்டம்","ಪಠ್ಯಕ್ರಮದಲ್ಲಿ ಐದು ಘಟಕಗಳಿವೆ.","Pathyakramadalli aidu ghatakagalive.","There are five units in the syllabus.","You want the document or plan listing what the class teaches. Which noun names it?"],
          ["ಪ್ರವೇಶ ಶುಲ್ಕ","Pravesha shulka","Admission fee","சேர்க்கைக் கட்டணம்","ಪ್ರವೇಶ ಶುಲ್ಕವನ್ನು ಒಮ್ಮೆ ಮಾತ್ರ ಪಾವತಿಸಿ.","Pravesha shulkavannu omme maatra paavatisi.","Pay the admission fee only once.","Which phrase identifies a charge due at entry to the programme?"],
        ],
      },
      {
        id: "form-update", title: "Update information in a form",
        context: "Use paryaaya or bere for alternatives, but use badalaayisi when instructing someone to change an existing field. A form can ask for present and permanent addresses separately.",
        dialogue: [
          ["Applicant","ನನ್ನ ಶಾಶ್ವತ ವಿಳಾಸವನ್ನು ಬದಲಾಯಿಸಬಹುದೇ?","Nanna shaashvata vilaasavannu badalaayisabahude?","May I change my permanent address?"],
          ["Registrar","ಹೌದು, ಹೊಸ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.","Haudu, hosa vilaasavannu namoodisi.","Yes, enter your new address."],
        ],
        entries: [
          ["ಶಾಶ್ವತ ವಿಳಾಸ","Shaashvata vilaasa","Permanent address","நிரந்தர முகவரி","ಶಾಶ್ವತ ವಿಳಾಸವನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ.","Shaashvata vilaasavannu illi bareyiri.","Write the permanent address here.","The registrar wants your long-term address, not temporary accommodation. What field should you look for?"],
          ["ಪ್ರಸ್ತುತ ವಿಳಾಸ","Prastuta vilaasa","Current address","தற்போதைய முகவரி","ಪ್ರಸ್ತುತ ವಿಳಾಸ ಬೇರೆ ಇದೆ.","Prastuta vilaasa bere ide.","The current address is different.","You currently live apart from the address on your permanent documents. Which field asks for where you now live?"],
          ["ನಮೂದಿಸಿ","Namoodisi","Enter, record in a field","உள்ளிடுங்கள்","ಅರ್ಜಿಯಲ್ಲಿ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.","Arjiyalli phone sankhyeyannu namoodisi.","Enter the phone number in the application.","The instruction asks you to fill in an existing field with your phone number. Which verb does that?"],
          ["ಬದಲಾಯಿಸಿ","Badalaayisi","Please change","மாற்றுங்கள்","ಹಳೆಯ ವಿಳಾಸವನ್ನು ಬದಲಾಯಿಸಿ.","Haleya vilaasavannu badalaayisi.","Please change the old address.","The form already holds an outdated value. Which verb asks the clerk to change it?"],
        ],
      },
    ],
  },
  {
    id: "preference-and-intention", title: "Preferences and intentions", description: "Describe preferences, then explain what you intend to do and why.",
    lessons: [
      {
        id: "preferences", title: "Choose between free-time activities",
        context: "Hechchu ishta expresses that you like one option more. Idakkinta identifies what the comparison is against. A choice can remain open even when you have a preference.",
        dialogue: [
          ["Anu","ನಿಮಗೆ ಚಿತ್ರ ನೋಡುವುದಕ್ಕಿಂತ ಪುಸ್ತಕ ಓದುವುದು ಮೇಲಾ?","Nimage chitra noduvudakkinta pustaka oduvudu melaa?","Would you rather read a book than watch a film?"],
          ["Meera","ಇಂದು ಪುಸ್ತಕ ಓದುವುದೇ ನನಗೆ ಹೆಚ್ಚು ಇಷ್ಟ.","Indu pustaka oduvude nanage hechchu ishta.","Today I would rather read a book."],
        ],
        entries: [
          ["ಹೆಚ್ಚು ಇಷ್ಟ","Hechchu ishta","Prefer, like more","அதிகம் பிடிக்கும்","ನನಗೆ ಸಂಜೆ ಓದುವುದು ಹೆಚ್ಚು ಇಷ್ಟ.","Nanage sanje oduvudu hechchu ishta.","I prefer reading in the evening.","The speaker already likes both options and now states which one they like more. Which phrase expresses that preference?"],
          ["ಇದಕ್ಕಿಂತ","Idakkinta","Than this","இதைவிட","ಇದಕ್ಕಿಂತ ಶಾಂತವಾದ ಸ್ಥಳ ಬೇಕು.","Idakkinta shaantavaada sthala beku.","We need a place quieter than this.","You use the present location as the thing being compared against. Which phrase means than this?"],
          ["ಇನ್ನೊಂದು ಆಯ್ಕೆ","Innondu aayke","Another choice","மற்றொரு தேர்வு","ನಮಗೆ ಇನ್ನೊಂದು ಆಯ್ಕೆ ಇದೆಯೇ?","Namage innondu aayke ideye?","Do we have another choice?","You ask whether there is one more possible option. Which phrase names it?"],
          ["ಮನಸ್ಸಿಲ್ಲ","Manassilla","Do not feel like it","மனமில்லை","ಇಂದು ಹೊರಗೆ ಹೋಗಲು ಮನಸ್ಸಿಲ್ಲ.","Indu horage hogalu manassilla.","I do not feel like going out today.","You respectfully decline because you are not in the mood. Which word gives that reason?"],
        ],
      },
      {
        id: "intention", title: "Explain a personal plan",
        context: "Uddesha is an aim. Nirdharisiddene reports a decision already made, while yochisuttiddene reports ongoing consideration.",
        dialogue: [
          ["Anu","ಈ ವರ್ಷ ಏನು ಕಲಿಯಲು ಯೋಚಿಸುತ್ತಿದ್ದೀರಿ?","Ee varsha enu kaliyalu yochisuttiddiri?","What are you thinking of learning this year?"],
          ["Meera","ಕನ್ನಡದಲ್ಲಿ ದಿನಚರಿ ಬರೆಯಲು ನಿರ್ಧರಿಸಿದ್ದೇನೆ.","Kannadadalli dinachari bareyalu nirdharisiddene.","I have decided to keep a diary in Kannada."],
        ],
        entries: [
          ["ಉದ್ದೇಶ","Uddesha","Aim, intention","நோக்கம்","ನನ್ನ ಉದ್ದೇಶ ಪ್ರತಿದಿನ ಬರೆಯುವುದು.","Nanna uddesha pratidina bareyuvudu.","My aim is to write every day.","You introduce the purpose behind your habit of writing daily. Which noun names the aim?"],
          ["ನಿರ್ಧರಿಸಿದ್ದೇನೆ","Nirdharisiddene","I have decided","முடிவு செய்துள்ளேன்","ನಾನು ತರಗತಿಗೆ ಸೇರಲು ನಿರ್ಧರಿಸಿದ್ದೇನೆ.","Naanu taragatige seralu nirdharisiddene.","I have decided to join the class.","You made a decision already and report it in the first person. Which verb form says that?"],
          ["ಯೋಚಿಸುತ್ತಿದ್ದೇನೆ","Yochisuttiddene","I am thinking about it","யோசித்துக்கொண்டிருக்கிறேன்","ಹೊಸ ಯೋಜನೆಯ ಬಗ್ಗೆ ಯೋಚಿಸುತ್ತಿದ್ದೇನೆ.","Hosa yojaneya bagge yochisuttiddene.","I am thinking about a new plan.","You are still considering a plan and have not committed. Which expression signals that you are thinking?"],
          ["ಆರಂಭಿಸಲು","Aarambhisalu","To begin","தொடங்குவதற்கு","ಹೊಸ ಅಭ್ಯಾಸವನ್ನು ಆರಂಭಿಸಲು ಸಮಯ ಬೇಕು.","Hosa abhyaasavannu aarambhisalu samaya beku.","It takes time to begin a new habit.","You need the infinitive for starting an activity. Which form fits?"],
        ],
      },
    ],
  },
  {
    id: "comparisons-in-context", title: "Explaining comparisons", description: "Compare costs, time and usefulness while stating what the comparison depends on.",
    lessons: [
      {
        id: "comparison-amount", title: "Compare two prices precisely",
        context: "Use holisidare to introduce a comparison. Dara vyatyaasa names the actual difference in price.",
        dialogue: [
          ["Buyer","ಈ ದರವನ್ನು ಹಿಂದಿನ ದರದ ಜೊತೆ ಹೋಲಿಸಿದರೆ ಹೇಗಿದೆ?","Ee daravannu hindina darada jote holisidare hegide?","How does this price compare with the previous price?"],
          ["Seller","ಹಿಂದಿನ ದರಕ್ಕಿಂತ ಇದು ಕಡಿಮೆ.","Hindina darakkinta idu kadime.","It is lower than the previous price."],
        ],
        entries: [
          ["ಹೋಲಿಸಿದರೆ","Holisidare","When compared","ஒப்பிட்டால்","ಹಳೆಯ ಮಾದರಿಯ ಜೊತೆ ಹೋಲಿಸಿದರೆ ಇದು ಹಗುರ.","Haleya maadariya jote holisidare idu hagura.","Compared with the old model, this is light.","You explicitly introduce the act of comparing two models before stating a difference. Which verb form does that?"],
          ["ಹಿಂದಿನ ದರ","Hindina dara","Previous price","முந்தைய விலை","ಹಿಂದಿನ ದರ ಇನ್ನೂ ಫಲಕದಲ್ಲಿದೆ.","Hindina dara innoo phalakadallide.","The previous price is still on the board.","Which phrase identifies the price in force previously rather than the current price?"],
          ["ಹಗುರ","Hagura","Light in weight","எடை குறைவு","ಈ ಚೀಲ ಹಗುರವಾಗಿದೆ.","Ee cheela haguravaagide.","This bag is light.","The comparison concerns a bag’s low weight rather than the colour or price. Which adjective fits?"],
          ["ದರ ವ್ಯತ್ಯಾಸ","Dara vyatyaasa","Price difference","விலை வேறுபாடு","ಎರಡು ಮಾದರಿಗಳ ದರ ವ್ಯತ್ಯಾಸ ಕಡಿಮೆ.","Eradu maadarigala dara vyatyaasa kadime.","The price difference between the two models is small.","You are measuring the gap between two prices. Which noun phrase names that gap?"],
        ],
      },
      {
        id: "trade-offs", title: "Explain what a choice depends on",
        context: "Avalambiside means depends on. Prayojana is a benefit, while anaanukoola identifies a drawback without rejecting the whole option.",
        dialogue: [
          ["Buyer","ಯಾವ ಆಯ್ಕೆ ಸೂಕ್ತವೆಂಬುದು ಬಳಕೆಯನ್ನು ಅವಲಂಬಿಸಿದೆ.","Yaava aayke sooktavembudu balakeyannu avalambiside.","Which option is suitable depends on how you will use it."],
          ["Friend","ಹಾಗಾದರೆ, ಪ್ರತಿ ಆಯ್ಕೆಯ ಪ್ರಯೋಜನ ನೋಡೋಣ.","Haagaadare, prati aaykeya prayojana nodona.","Then let us look at the benefit of each option."],
        ],
        entries: [
          ["ಅವಲಂಬಿಸಿದೆ","Avalambiside","Depends on","சார்ந்துள்ளது","ಆಯ್ಕೆ ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಅವಲಂಬಿಸಿದೆ.","Aayke nimma agatyavannu avalambiside.","The choice depends on your needs.","You do not claim one answer works for everyone, because different needs change the choice. Which verb expresses that dependence?"],
          ["ಪ್ರಯೋಜನ","Prayojana","Benefit, usefulness","பயன்","ಈ ಕ್ರಮದಿಂದ ಒಂದು ಪ್ರಯೋಜನ ಇದೆ.","Ee kramadinda ondu prayojana ide.","There is one benefit to this approach.","You identify what is gained from a method when weighing it. Which noun means a benefit?"],
          ["ಅನಾನುಕೂಲ","Anaanukoola","Disadvantage","பாதகம்","ಕಡಿಮೆ ಜಾಗವೇ ಇದರ ಅನಾನುಕೂಲ.","Kadime jaagave idara anaanukoola.","The limited space is its drawback.","You want to label one negative point without declaring the whole option bad. Which noun names a drawback?"],
          ["ಸೂಕ್ತ","Sookta","Suitable, appropriate","பொருத்தமான","ಈ ಸಾಧನ ಚಿಕ್ಕ ಕಚೇರಿಗೆ ಸೂಕ್ತ.","Ee saadhana chikka kacherige sookta.","This device is suitable for a small office.","You judge an item by how well it fits the intended situation. Which adjective describes that fit?"],
        ],
      },
    ],
  },
  {
    id: "indirect-requests", title: "Indirect requests and register", description: "Make a request to a peer or a supervisor without sounding abrupt.",
    lessons: [
      {
        id: "indirect-help", title: "Ask for work without issuing a command",
        context: "Maadi kodabahude lets you ask whether someone can do a task for you. Saadhyave asks whether a task is possible and can soften a request.",
        dialogue: [
          ["Analyst","ಈ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಕೊಡಬಹುದೇ?","Ee pattiyannu parisheelisi kodabahude?","Could you review this list for me?"],
          ["Colleague","ಹೌದು, ಆದರೆ ಸಂಜೆಗಷ್ಟೇ ಸಾಧ್ಯ.","Haudu, aadare sanjegashte saadhya.","Yes, but it is only possible by evening."],
        ],
        entries: [
          ["ಪರಿಶೀಲಿಸಿ ಕೊಡಬಹುದೇ","Parisheelisi kodabahude","Could you check it for me?","சரிபார்த்துத் தர முடியுமா?","ಈ ಲೆಕ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಕೊಡಬಹುದೇ?","Ee lekkavannu parisheelisi kodabahude?","Could you check this calculation for me?","Rather than ordering a colleague to check the calculation, you ask if they could do it for you. Which request does that?"],
          ["ಸಾಧ್ಯವೇ","Saadhyave","Is it possible?","சாத்தியமா?","ಈ ವಾರ ಮುಗಿಸುವುದು ಸಾಧ್ಯವೇ?","Ee vaara mugisuvudu saadhyave?","Is it possible to finish this week?","You ask about feasibility before assigning the work. Which word forms that question?"],
          ["ನಿಮಗೆ ಅನುಕೂಲವಾದಾಗ","Nimage anukoolavaadaaga","When convenient for you","உங்களுக்கு வசதியானபோது","ನಿಮಗೆ ಅನುಕೂಲವಾದಾಗ ಕರೆ ಮಾಡಿ.","Nimage anukoolavaadaaga kare maadi.","Call when it is convenient for you.","You let the other person choose a suitable time rather than naming one. Which phrase gives that flexibility?"],
          ["ಆದಷ್ಟು ಬೇಗ","Aadashtu bega","As soon as possible","முடிந்தவரை விரைவில்","ಆದಷ್ಟು ಬೇಗ ಉತ್ತರ ಕಳುಹಿಸಿ.","Aadashtu bega uttara kaluhisi.","Send a response as soon as possible.","You express urgency without setting a specific day or hour. Which phrase communicates it?"],
        ],
      },
      {
        id: "formal-register", title: "Choose an appropriate greeting and closing",
        context: "Aadaraneeya is a respectful written salutation. Vandanegalondige is a formal closing. Compare these with the shorter messages you normally send friends.",
        dialogue: [
          ["Assistant","ಅರ್ಜಿಯ ಆರಂಭದಲ್ಲಿ ಯಾವ ಸಂಬೋಧನೆ ಸೂಕ್ತ?","Arjiya aarambhadalli yaava sambodhane sookta?","What form of address suits the beginning of an application?"],
          ["Supervisor","ಹೆಸರು ತಿಳಿದಿದ್ದರೆ ಆದರಣೀಯ ಎಂದು ಬರೆಯಬಹುದು.","Hesaru tilididdare aadaraneeya endu bareyabahudu.","If you know the name, you can write a respectful Dear."],
        ],
        entries: [
          ["ಆದರಣೀಯ","Aadaraneeya","Respected, dear in formal address","மதிப்பிற்குரிய","ಆದರಣೀಯ ಪ್ರಾಂಶುಪಾಲರೇ, ನಿಮ್ಮ ಗಮನಕ್ಕೆ.","Aadaraneeya praamshupaalare, nimma gamanakke.","Respected principal, for your attention.","You begin a respectful written message to the principal. Which formal salutation word suits that setting?"],
          ["ಸಂಬೋಧನೆ","Sambodhane","Form of address","விளிப்புமுறை","ಪತ್ರದ ಸಂಬೋಧನೆಯನ್ನು ಬದಲಾಯಿಸಿ.","Patrada sambodhaneyannu badalaayisi.","Change the form of address in the letter.","The wording used to address the recipient is inappropriate. Which noun identifies exactly what needs changing?"],
          ["ವಂದನೆಗಳೊಂದಿಗೆ","Vandanegalondige","With regards","வாழ்த்துகளுடன்","ವಂದನೆಗಳೊಂದಿಗೆ, ರವಿ.","Vandanegalondige, Ravi.","With regards, Ravi.","You need a respectful sign-off at the end of a formal note. Which expression fits?"],
          ["ನಿಮ್ಮ ಗಮನಕ್ಕೆ","Nimma gamanakke","For your attention","உங்கள் கவனத்திற்கு","ಈ ಬದಲಾವಣೆ ನಿಮ್ಮ ಗಮನಕ್ಕೆ.","Ee badalaavane nimma gamanakke.","This change is for your attention.","You are flagging a change for a recipient to take note of, not making another request. Which phrase does that?"],
        ],
      },
    ],
  },
  {
    id: "narrative-sequences", title: "Telling a short story", description: "Use sequencing expressions to explain what happened and when.",
    lessons: [
      {
        id: "sequence", title: "Tell a story in three stages",
        context: "Modalu sets the first action. Tadanantara moves to what followed. Koneyalli closes a sequence with the final action.",
        dialogue: [
          ["Friend","ಮೊದಲು ಏನಾಯಿತು?","Modalu enaayitu?","What happened first?"],
          ["Narrator","ಮೊದಲು ಮಳೆ ಶುರುವಾಯಿತು. ತದನಂತರ ವಿದ್ಯುತ್ ಹೋಯಿತು.","Modalu male shuruvaayitu. Tadanantara vidyut hoyitu.","First it began to rain. After that the power went out."],
        ],
        entries: [
          ["ಮೊದಲು ಏನಾಯಿತು","Modalu enaayitu","What happened first?","முதலில் என்ன நடந்தது?","ಅಲ್ಲಿ ಮೊದಲು ಏನಾಯಿತು?","Alli modalu enaayitu?","What happened there first?","You ask for the first event in the story, before asking about its result. Which question does that?"],
          ["ತದನಂತರ","Tadanantara","After that","அதன் பின்னர்","ಸಭೆ ಮುಗಿಯಿತು, ತದನಂತರ ನಾವು ಮನೆಗೆ ಹೋದೆವು.","Sabhe mugiyitu, tadanantara naavu manege hodevu.","The meeting ended, after which we went home.","You finish stating the earlier event and need a word linking it to the next action. Which connector fits?"],
          ["ಕೊನೆಯಲ್ಲಿ","Koneyalli","At the end","இறுதியில்","ಕೊನೆಯಲ್ಲಿ ಎಲ್ಲರೂ ಒಟ್ಟಿಗೆ ಊಟ ಮಾಡಿದರು.","Koneyalli ellaroo ottige oota maadidaru.","At the end everyone ate together.","You introduce the event that closed the story. Which time expression points to the end?"],
          ["ಅಷ್ಟರಲ್ಲಿ","Ashtaralli","By then, in the meantime","அதற்குள்","ಅಷ್ಟರಲ್ಲಿ ಅತಿಥಿಗಳು ಬಂದಿದ್ದರು.","Ashtaralli atithigalu bandiddaru.","By then the guests had arrived.","An event had already occurred by the point you have reached in the telling. Which adverb marks that timing?"],
        ],
      },
      {
        id: "surprise", title: "Describe a surprising event",
        context: "Iddakkiddante introduces something that happened suddenly. Nantara tilidubantu separates a later discovery from what you knew at the time.",
        dialogue: [
          ["Meera","ಇದ್ದಕ್ಕಿದ್ದಂತೆ ಬಾಗಿಲು ತೆರೆದುಕೊಂಡಿತು.","Iddakkiddante baagilu teredukonditu.","Suddenly the door opened."],
          ["Ravi","ನಂತರ ಅದು ಗಾಳಿಯಿಂದ ತೆರೆದದ್ದು ತಿಳಿದುಬಂತು.","Nantara adu gaaliyinda teredaddhu tilidubantu.","Later it became clear that it had opened because of the wind."],
        ],
        entries: [
          ["ಇದ್ದಕ್ಕಿದ್ದಂತೆ","Iddakkiddante","Suddenly","திடீரென்று","ಇದ್ದಕ್ಕಿದ್ದಂತೆ ದೊಡ್ಡ ಶಬ್ದ ಕೇಳಿಸಿತು.","Iddakkiddante dodda shabda kelisitu.","Suddenly a loud noise was heard.","The sound came unexpectedly, with no warning. Which adverb introduces that event?"],
          ["ತಿಳಿದುಬಂತು","Tilidubantu","Became known, turned out","தெரியவந்தது","ನಂತರ ನಿಜವಾದ ಕಾರಣ ತಿಳಿದುಬಂತು.","Nantara nijavaada kaarana tilidubantu.","Later the real reason became known.","You report that the reason was discovered only later. Which completed form indicates that discovery?"],
          ["ನಿಜವಾದ ಕಾರಣ","Nijavaada kaarana","Real reason","உண்மையான காரணம்","ನಿಜವಾದ ಕಾರಣ ಏನೆಂದು ಯಾರಿಗೂ ತಿಳಿದಿರಲಿಲ್ಲ.","Nijavaada kaarana enendu yaarigoo tilidiralilla.","Nobody knew the real reason.","You distinguish the actual cause from the guesses people made. Which phrase identifies the cause?"],
          ["ನೆನಪಾಯಿತು","Nenapaayitu","I remembered, it came to mind","நினைவுக்கு வந்தது","ಮನೆಗೆ ಬಂದ ಮೇಲೆ ಅದು ನೆನಪಾಯಿತು.","Manege banda mele adu nenapaayitu.","I remembered it after I got home.","An earlier detail came back to you after the event. Which verb describes that?"],
        ],
      },
    ],
  },
  {
    id: "written-notes", title: "Short written notes", description: "Write a handover note or an announcement that includes a clear action.",
    lessons: [
      {
        id: "handover-note", title: "Leave a note about an object",
        context: "State where the object is, then say what the reader should do. Idi says put or keep, while tegedukolli politely tells someone to take it.",
        dialogue: [
          ["Resident","ಕೀಲಿಯನ್ನು ಕಪಾಟಿನ ಮೇಲೆ ಇಟ್ಟಿದ್ದೇನೆ.","Keeliyannu kapaatina mele ittiddene.","I have left the key on top of the cupboard."],
          ["Housemate","ಸರಿ, ನಾನು ಹೊರಡುವ ಮೊದಲು ತೆಗೆದುಕೊಳ್ಳುತ್ತೇನೆ.","Sari, naanu horaduva modalu tegedukolluttene.","Okay, I will take it before I leave."],
        ],
        entries: [
          ["ಇಟ್ಟಿದ್ದೇನೆ","Ittiddene","I have put it","வைத்துள்ளேன்","ಚೀಟಿಯನ್ನು ಮೇಜಿನ ಮೇಲೆ ಇಟ್ಟಿದ್ದೇನೆ.","Cheetiyannu mejina mele ittiddene.","I have placed the note on the table.","You tell the reader that you have already placed the note somewhere. Which form fits?"],
          ["ತೆಗೆದುಕೊಳ್ಳಿ","Tegedukolli","Please take it","எடுத்துக்கொள்ளுங்கள்","ನಿಮ್ಮ ಪ್ರತಿಯನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.","Nimma pratiyannu tegedukolli.","Please take your copy.","The material is available and you invite the reader to take their copy. Which instruction does that?"],
          ["ಹೊರಡುವ ಮೊದಲು","Horaduva modalu","Before leaving","புறப்படுவதற்கு முன்","ಹೊರಡುವ ಮೊದಲು ಕಿಟಕಿಯನ್ನು ಮುಚ್ಚಿ.","Horaduva modalu kitakiyannu muchchi.","Before leaving, close the window.","You specify that the window should be closed before someone departs. Which phrase sets the time?"],
          ["ಮರೆಯಬೇಡಿ","Mareyabedi","Please do not forget","மறக்க வேண்டாம்","ಕೀಲಿಯನ್ನು ಮರೆಯಬೇಡಿ.","Keeliyannu mareyabedi.","Do not forget the key.","Your note ends with a reminder not to leave the key behind. Which verb form expresses that?"],
        ],
      },
      {
        id: "notice-writing", title: "Write a short closure notice",
        context: "A short notice should state what is closed, why, and what visitors should do instead. Taathkaalikavaagi shows the closure is temporary.",
        dialogue: [
          ["Volunteer","ದುರಸ್ತಿ ಕೆಲಸದಿಂದ ಈ ಕೊಠಡಿ ತಾತ್ಕಾಲಿಕವಾಗಿ ಮುಚ್ಚಿದೆ.","Durasti kelasadiinda ee kothadi taathkaalikavaagi muchchide.","This room is temporarily closed for repairs."],
          ["Visitor","ಹಾಗಾದರೆ ಪಕ್ಕದ ಕೊಠಡಿಯನ್ನು ಬಳಸೋಣ.","Haagaadare pakkada kothadiyannu balasona.","Then let us use the next room."],
        ],
        entries: [
          ["ತಾತ್ಕಾಲಿಕವಾಗಿ","Taathkaalikavaagi","Temporarily","தற்காலிகமாக","ಸೇವೆಯನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ.","Seveyannu taathkaalikavaagi nillisalaagide.","The service has temporarily been stopped.","Which word reassures readers that the interruption is not expected to be permanent?"],
          ["ದುರಸ್ತಿ ಕೆಲಸ","Durasti kelasa","Repair work","பழுதுபார்க்கும் பணி","ದುರಸ್ತಿ ಕೆಲಸ ನಾಳೆ ಮುಗಿಯುತ್ತದೆ.","Durasti kelasa naale mugiyuttade.","The repair work will finish tomorrow.","The reason for the closure is work to fix a broken facility. Which noun phrase identifies that work?"],
          ["ಪಕ್ಕದ ಕೊಠಡಿ","Pakkada kothadi","Next room, adjacent room","பக்கத்து அறை","ಪಕ್ಕದ ಕೊಠಡಿ ತೆರೆದಿದೆ.","Pakkada kothadi teredide.","The next room is open.","Your sign directs visitors to the room immediately beside this one. Which phrase names the destination?"],
          ["ಮಾಹಿತಿಗಾಗಿ","Maahitigaagi","For information","தகவலுக்காக","ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ಕೌಂಟರಿಗೆ ಬನ್ನಿ.","Hechchina maahitigaagi kauntarige banni.","For more information, come to the counter.","Your notice says where to go in order to learn more. Which word expresses the purpose of seeking information?"],
        ],
      },
    ],
  },
  {
    id: "agreement-details", title: "Clarifying an agreement", description: "State what has been accepted and confirm exact limits before proceeding.",
    lessons: [
      {
        id: "terms", title: "Restate an agreed arrangement",
        context: "Oppanda names an agreement or contract. Sharattu names a condition within it. Terms can be temporary or lasting, so ask what exactly was accepted.",
        dialogue: [
          ["Coordinator","ಈ ಒಪ್ಪಂದಕ್ಕೆ ಯಾವ ಷರತ್ತುಗಳಿವೆ?","Ee oppandakke yaava sharattugalive?","What conditions apply to this agreement?"],
          ["Partner","ಒಂದು ಷರತ್ತು ಇದೆ: ಮೊದಲು ಮಾದರಿ ತೋರಿಸಬೇಕು.","Ondu sharattu ide: modalu maadari torisabeku.","There is one condition: a sample must be shown first."],
        ],
        entries: [
          ["ಒಪ್ಪಂದ","Oppanda","Agreement, contract","ஒப்பந்தம்","ಒಪ್ಪಂದಕ್ಕೆ ಇಬ್ಬರೂ ಸಹಿ ಹಾಕಿದರು.","Oppandakke ibbaroo sahi haakidaru.","Both people signed the agreement.","Which noun identifies what the parties agreed to and signed?"],
          ["ಷರತ್ತು","Sharattu","Condition, term","நிபந்தனை","ಈ ಷರತ್ತನ್ನು ಮೊದಲು ಓದಿ.","Ee sharattannu modalu odi.","Read this condition first.","You are pointing to a single required term inside a larger agreement. Which noun fits?"],
          ["ಮಾದರಿ ತೋರಿಸಿ","Maadari torisi","Show a sample","மாதிரியைக் காட்டுங்கள்","ಒಂದು ಸಣ್ಣ ಮಾದರಿ ತೋರಿಸಿ.","Ondu sanna maadari torisi.","Show a small sample.","The client wants to see one sample before deciding whether to proceed. Which instruction requests that?"],
          ["ಅನುಮೋದನೆ","Anumodane","Approval","ஒப்புதல்","ಯೋಜನೆಗೆ ಅನುಮೋದನೆ ಸಿಕ್ಕಿದೆ.","Yojanege anumodane sikkide.","The project received approval.","Which noun names the assent needed before the proposed work may go ahead?"],
        ],
      },
      {
        id: "tally", title: "Confirm figures and discrepancies",
        context: "Raseedi acknowledges receipt, mottu is the total or sum and lekkadalli tappu identifies an error in the calculation.",
        dialogue: [
          ["Customer","ಈ ರಸೀದಿಯಲ್ಲಿ ಒಟ್ಟು ಮೊತ್ತ ಎಷ್ಟು?","Ee raseediyalli ottu motta eshtu?","What is the total on this receipt?"],
          ["Clerk","ಲೆಕ್ಕದಲ್ಲಿ ತಪ್ಪು ಇದೆ, ಅದನ್ನು ಸರಿಪಡಿಸುತ್ತೇನೆ.","Lekkadalli tappu ide, adannu saripadisuttene.","There is an error in the calculation. I will correct it."],
        ],
        entries: [
          ["ರಸೀದಿ","Raseedi","Receipt","ரசீது","ದಯವಿಟ್ಟು ರಸೀದಿಯನ್ನು ಕೊಡಿ.","Dayavittu raseediyannu kodi.","Please give me the receipt.","Which noun names the document that records payment after a transaction?"],
          ["ಒಟ್ಟು ಮೊತ್ತ","Ottu motta","Total amount","மொத்தத் தொகை","ದಯವಿಟ್ಟು ಒಟ್ಟು ಮೊತ್ತವನ್ನು ಪರಿಶೀಲಿಸಿ.","Dayavittu ottu mottavannu parisheelisi.","Please check the total amount.","You need the amount after all lines have been added together. Which phrase names the sum?"],
          ["ಲೆಕ್ಕದಲ್ಲಿ ತಪ್ಪು","Lekkadalli tappu","Error in the calculation","கணக்கில் தவறு","ರಸೀದಿಯ ಲೆಕ್ಕದಲ್ಲಿ ತಪ್ಪು ಇದೆ.","Raseediya lekkadalli tappu ide.","There is an error in the calculation on the receipt.","The arithmetic, rather than the spelling or date, is incorrect. Which expression points to that problem?"],
          ["ಸರಿಪಡಿಸುತ್ತೇನೆ","Saripadisuttene","I will fix it","சரிசெய்கிறேன்","ಈ ಸಂಖ್ಯೆಯನ್ನು ಈಗಲೇ ಸರಿಪಡಿಸುತ್ತೇನೆ.","Ee sankhyeyannu eegale saripadisuttene.","I will fix this number right away.","You promise in the first person to correct the wrong number. Which verb form makes that promise?"],
        ],
      },
    ],
  },
];

export const kannadaAdvanced: Unit[] = modules.map((module, index) => ({
  id: "kn-advanced-unit-" + module.id,
  number: index + 1,
  title: module.title,
  description: module.description,
  lessons: module.lessons.map((topic) => {
    const id = "kn-advanced-" + topic.id;
    const vocab = topic.entries.map(([word, roman, meaning, tamil, example, exampleRoman, exampleMeaning], entry) => ({
      id: id + "-term-" + (entry + 1), word, roman, meaning, tamil, example, exampleRoman, exampleMeaning,
    }));
    return {
      id,
      title: topic.title,
      context: topic.context,
      duration: 7,
      vocab,
      dialogue: topic.dialogue.map(([speaker, native, roman, meaning]) => ({ speaker, native, roman, meaning })),
      reviewStatus: "needs-native-review",
      exercises: topic.entries.map((entry, entryIndex) => {
        const target = vocab[entryIndex];
        const offset = ((entryIndex + topic.id.length) * 3) % vocab.length;
        return {
          id: target.id + "-context",
          prompt: entry[7],
          answer: target.word,
          options: [...vocab.slice(offset), ...vocab.slice(0, offset)].map((word) => word.word),
          explanation: target.roman + " means " + target.meaning.toLowerCase() + ". In context: " + target.exampleMeaning,
          ...(index < 2 ? { category: "grammar" as const } : {}),
        };
      }),
    };
  }),
}));
