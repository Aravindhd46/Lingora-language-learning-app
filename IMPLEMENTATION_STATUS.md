# Lingora implementation status

Status values are Pending, In progress, Implemented, Tested, and Blocked. Tested entries state what was verified. The original brief is tracked below. Examples are retained for context.

## Current implementation and verification

The current combined targets are 60 populated units, 300 complete lessons, 3,000 unique vocabulary items, 6,000 meaningful practice exercises, and 200 real-life scenarios. See the generated `CURRICULUM_COVERAGE.md` for exact integrated counts. The original targets below are historical.

| Work area | Status | Evidence and limits |
| --- | --- | --- |
| Course navigation and lesson flow | Tested | Windows Chrome exercised guest onboarding, Japanese course selection and persistence, dialogue, listening, word ordering, revision, lesson completion and progress. Context recall was added separately. |
| Curriculum content | In progress | The live course has only populated units. Original contexts, questions, examples, romanisation, and dialogues are validated by `tests/curriculum.mjs`. Lesson count, expressions, exercise and scenario targets are tracked separately from runtime-generated items. |
| Device audio and speech | Implemented | Device speech controls support locale and pace. Browser transcript matching, recording and local playback are available. Synthetic microphone recording/playback passed in Chrome. Real-device language and voice quality still need validation. |
| Hosted audio and acoustic pronunciation | Implemented | Optional authenticated synthesis and assessment gateways with locale controls and validated inputs/outputs. Mocked backend tests passed. Live gateways and verified acoustic support are external requirements. |
| Unlimited and adaptive practice | Tested | Practice engine, scheduling, curriculum filters and supported categories pass domain checks. Chrome verified the unlimited flashcard flow including persistence. Other modes have domain coverage and need browser regression coverage. |
| Accounts and progress | Tested | Local SQLite auth/session, account isolation, persistence across restarts, revisions, export/delete, and email verification/reset adapters passed integration checks. Chrome verified real local registration, invalid sign-in, cross-browser progress, isolated logout, and offline changes synced on reconnect. |
| Google sign-in | Implemented | Server and UI are wired. Mock integration verifies browser state, signed token validation, nonce and PKCE. A live Google OAuth client and consent screen are required. |
| AI tutor | Implemented | Real provider-backed adapter, modes, curriculum-based roleplay, signed-in history, and voice controls. Mock API tests and unavailable-provider browser flow passed. A live compatible provider and credentials are required to verify replies. |
| Offline and release setup | Tested | Chrome exercised the built PWA and offline reload. README, launch script, environment template, and server operations document describe local and hosted setup. Public deployment and real hosted verification have not been performed. |
| Native review and live providers | Blocked | Native review of Kannada/Japanese and Tamil glosses, a live AI provider, both speech gateways by locale, deployed mail, and Google credentials are external inputs. |

## Voice repair

- Bundled curriculum speech is generated in the Android workflow from the authored native text. Voice playback uses bundled audio, cached online clips, native Android TTS and browser TTS when applicable.
- Added bounded Android speech-recognition integration, cancellation, transcript feedback, microphone metering in recording mode, shared Tutor audio controls and opt-in narration. Recording playback and recognition are separate capture modes.
- Physical-device verification of Android playback, permissions, service responses and language accuracy remains open. See the Android voice testing checklist in README.md.

## Latest continuation checkpoint

- Compared GitHub main with the original source commit. Remote changes since that baseline were the working Android SDK workflow and PNG attributes. Local source changes were applied atop that state.
- Kannada has 77 units and 152 lessons. Japanese has 53 units and 150 lessons, including eight newly authored lessons. The unit, lesson and scenario counts now meet the numerical minimums in both courses. Content remains marked for native-language review.
- Remaining authored coverage: Kannada needs 934 distinct expressions and 2,416 question-answer pairs. Japanese needs 949 distinct expressions and 2,449 question-answer pairs. Runtime variations are excluded.
- Home streaks use recorded lesson completions and practice attempts from the selected course. Quick practice launches the selected mode. Learn has a distinct advanced course filter.
- Android build configuration declares microphone permissions and checks RECORD_AUDIO in the packaged APK. Physical-device microphone capture, playback and speech recognition still require device testing. The bundled APK has same-origin localhost API URLs; Android account, sync and tutor need a reachable HTTPS backend and a validated Android authentication transport before release.
- Live Google OAuth, AI, acoustic feedback, hosted voices and email require actual provider configuration. Backend tests use mocked provider responses. Native-speaker review of Kannada and Japanese and review of Tamil explanations remain open.

## Historical progress log

- **Tested** · Vite bound to 127.0.0.1:8443 and returned HTTP 200 during the Windows terminal check.
- **Blocked** · The in-app browser returned connection refused, and the terminal-managed server was unreachable from a separate process. Browser smoke tests, responsiveness, and end-to-end audio/microphone tests remain open. Run Vite in a persistent Windows PowerShell window and use its Local URL.
- **Implemented** · Four display preferences in Profile, with legacy preference migration and romanisation first for new learners. Applied to lesson and practice vocabulary, saved words and vocabulary answer options.
- **Implemented** · Lesson introduction and contextual examples for the drinking-water lesson in each language. Other lessons still need authored teaching sequences.
- **Implemented** · Device pronunciation playback at normal and slow speeds during lessons, with a missing-voice state. Spoken explanations and professionally verified audio remain pending.
- **Implemented** · Browser speech recognition requests Kannada or Japanese and compares recognised text with the expected phrase. Microphone capture was not verified on the host. Recording playback and acoustic pronunciation assessment remain pending.
- **Implemented** · Per-word practice attempts persist locally. Correct streaks increase review intervals, incorrect answers become due, and vocabulary sessions prefer items with earlier review dates. Distinct practice categories and user-specific server persistence remain pending.
- **Tested** · TypeScript, production build, and automated curriculum structure, display preference and speech text normalisation checks.
- **Blocked** · Native-speaker sign-off for Kannada, Japanese and Tamil translations. Cloud AI and provider-backed pronunciation assessment still need configured services and end-to-end validation. Local backend, authentication and source implementation remain pending.
- **Implemented** · Home course picker and per-course completion display from the first increment. Browser verification pending.

## Superseded checkpoint

- **Tested** | Run `node tests/learning.mjs`, `node node_modules/typescript/bin/tsc --noEmit`, and `pnpm.cmd run build` from the existing application folder using Node 22.23.5.
- **Implemented** | `src/everydayTopics.ts` adds four contextual lessons on directions and prices. Counts and review status are in `CURRICULUM_COVERAGE.md`.
- **Implemented** | `src/Recorder.tsx` records and plays short clips locally during vocabulary teaching. The recorder stops after 15 seconds and releases microphone tracks. Device permission and playback smoke tests remain open.
- **Implemented** | Practice sessions now use selected length, including unlimited with explicit finish, and choice count for Easy/Hard. Vocabulary, listening, flashcards and missed-vocabulary review use current-course items. Practice scoring is derived from attempts, including flashcard self-assessment. Adaptive difficulty beyond existing review ordering remains open.
- **Pending** | Add authored dialogue and example romanisation fields before bulk course expansion. Extend lesson step types with spoken introductions, listening, sentence assembly, conversation, and revision. Preserve existing course and lesson IDs so local progress survives.
- **Pending** | Move practice selection and attempt scheduling out of `App.tsx` into testable domain functions. Add sentence building, translation and distinct speaking practice. Incorporate lesson exercise mistakes into review in addition to missed vocabulary.
- **Pending** | Add authenticated backend, schema/migrations, account-scoped persistence, offline packaging, and real provider-backed Tutor. The existing local onboarding and scripted tutor are still present. A provider key is needed for live AI verification, and approved language support is needed for acoustic pronunciation assessment.
- **Blocked** | Browser-managed tools previously returned connection refused while a same-terminal Windows HTTP check returned 200. Use a persistent host PowerShell and browser on the same Windows loopback. Verify full flows before promoting any UI implementation to Tested.
- **Blocked** | Native-speaker review of course material and Tamil translations. Content expansion itself remains pending and can continue independently.

## 1. Project Objective

You are working on an existing language-learning application originally created using Figma Make.

Inspect the complete existing codebase, understand its architecture, components, navigation, styling, data structures and existing functionality before making changes.

Do not create another standalone prototype.

Upgrade the existing application into a fully functional, production-ready language-learning application that I can deploy and use for learning Kannada and Japanese every day.

The current application contains limited sample lessons and prototype-level functionality. Replace these limitations with a complete, structured learning experience.

Use Airlearn as a reference for its teaching methodology, conversational learning experience, progressive explanations and interactive lessons.

Do not directly copy Airlearn's proprietary content, illustrations, branding or interface.

Create original learning content and functionality.

---

## 2. Non-Negotiable Requirements

- **Pending** · Unlimited daily lessons.
- **Pending** · Unlimited practice sessions.
- **Pending** · No premium-locked lessons.
- **Pending** · No heart or life restrictions.
- **Pending** · No mandatory subscriptions.
- **Pending** · No artificial daily learning restrictions.
- **Pending** · No dummy buttons.
- **Pending** · No incomplete user flows.
- **Pending** · No fabricated learning statistics.
- **Pending** · No placeholder learning content.
- **Pending** · No simulated AI responses presented as real AI.
- **Pending** · No fake pronunciation assessment.
- **Pending** · Persistent learning progress.
- **Pending** · Fully functional Kannada and Japanese courses within the defined curriculum.
- **Pending** · Production-ready architecture.
- **Pending** · Mobile-friendly responsive experience.

The objective is to build a real application for everyday use, not a demonstration.

---

## 3. Preserve Existing Design System

Retain the existing Orange & Cream visual identity.

## Colors

- **Pending** · Primary Orange: #D95D25
- **Pending** · Primary Strong: #B84A19
- **Pending** · Secondary Orange: #FFAB76
- **Pending** · Soft Peach: #FFE8D6
- **Pending** · Cream Background: #FFFAF4
- **Pending** · Primary Text: #30241D
- **Pending** · Secondary Text: #75665C
- **Pending** · Border: #E8DED5
- **Pending** · White: #FFFFFF
- **Pending** · Success: #16A34A
- **Pending** · Error: #DC2626
- **Pending** · Warning: #D97706

## Typography

- **Pending** · Primary font: Nunito
- **Pending** · Kannada: Noto Sans Kannada
- **Pending** · Japanese: Noto Sans JP
- **Pending** · Tamil: Noto Sans Tamil

Retain the existing design language, rounded components, illustrations, navigation structure and spacing system.

Improve existing UI wherever necessary for usability and accessibility.

Do not unnecessarily redesign screens that already work correctly.

---

## 4. Change Language Switching Behaviour

Currently, the language switcher appears on multiple screens.

Remove the language switcher from:

- **Pending** · Learn.
- **Pending** · Practice.
- **Pending** · AI Tutor.
- **Pending** · Profile.
- **Pending** · Active lessons.
- **Pending** · Practice sessions.
- **Pending** · Conversation screens.

Display the language switcher only on the Home Dashboard.

Use the label:

"Change Language"

Alternatively, display the current learning language with a dropdown indicator and an accessible Change Language label.

When clicked, open a bottom sheet containing:

- **Pending** · Kannada.
- **Pending** · Japanese.
- **Pending** · Current selected language.
- **Pending** · Individual learning progress.
- **Pending** · Continue or Confirm button.

When the user changes the language, update the entire application globally.

All modules must automatically reflect the selected learning language.

Maintain independent learning progress for Kannada and Japanese.

Do not mix vocabulary, lessons, mistakes, flashcards or statistics between languages.

---

## 5. Completely Change the Teaching Methodology

The current application behaves like an assessment platform.

It directly displays foreign-language words and asks users to identify their meanings.

This is not suitable for complete beginners.

The application must teach the learner before asking questions.

Follow this learning sequence:

- **Pending** · Introduce the topic.
- **Pending** · Explain why the topic is useful.
- **Pending** · Introduce a new word or expression.
- **Pending** · Speak the word aloud.
- **Pending** · Display its pronunciation using English alphabets.
- **Pending** · Explain its meaning.
- **Pending** · Demonstrate its use in a real conversation.
- **Pending** · Ask the learner to repeat the expression.
- **Pending** · Provide interactive recognition exercises.
- **Pending** · Provide listening exercises.
- **Pending** · Provide speaking exercises.
- **Pending** · Provide sentence-building exercises.
- **Pending** · Revise the learned expressions.
- **Pending** · Complete the lesson.

Every lesson must feel like a teacher is guiding the learner through the language.

Do not simply display a word, its translation and a Continue button repeatedly.

Create a conversational teaching experience.

---

## 6. Romanisation-First Learning

This is a critical requirement.

I am a complete beginner in Kannada and Japanese.

I cannot immediately recognise Kannada characters, Hiragana, Katakana or Kanji.

Therefore, do not display native-language characters alone during beginner lessons.

Use English alphabets to represent the pronunciation of the learning language.

This should work similarly to Tanglish, where Tamil words are written using English alphabets.

## Kannada examples

Display:

Namaskara

Meaning: Hello

Native script: ನಮಸ್ಕಾರ

Display:

Illa

Meaning: No / Not there

Native script: ಇಲ್ಲ

Display:

Nanage neeru beku

Meaning: I want water

Native script: ನನಗೆ ನೀರು ಬೇಕು

## Japanese examples

Display:

Konnichiwa

Meaning: Hello / Good afternoon

Native script: こんにちは

Display:

Arigatou

Meaning: Thank you

Native script: ありがとう

Display:

Mizu o kudasai

Meaning: Water, please

Native script: 水をください

## Beginner display hierarchy

- **Pending** · Romanised pronunciation — primary and prominent.
- **Pending** · Native-language script — secondary.
- **Pending** · Meaning in the selected teaching language.
- **Pending** · Audio pronunciation.
- **Pending** · Example usage.

Use simple beginner-friendly romanisation by default.

Provide optional detailed pronunciation guidance where useful.

Maintain a consistent transliteration system throughout each course.

## Learning preferences

Allow the learner to choose:

- **Implemented** · Romanisation first.
- **Implemented** · Romanisation and native script equally.
- **Implemented** · Native script first.
- **Implemented** · Native script only.

Default to Romanisation First for beginners.

Do not automatically remove romanisation without the user's consent.

Gradually introduce native-language scripts through dedicated alphabet and reading lessons.

---

## 7. Fix All Existing Question Screens

Update all existing exercise screens throughout the application.

For example, the current question:

"Choose the correct expression for No / not there."

Currently displays options using Kannada characters alone.

Change the options to:

A. Namaskara  
ನಮಸ್ಕಾರ

B. Illa  
ಇಲ್ಲ

C. Dhanyavada  
ಧನ್ಯವಾದ

Display the romanised text prominently and native script underneath.

After the learner selects the correct answer, explain:

"Correct! Illa means No or Not there in Kannada."

Play the correct pronunciation.

Where relevant, explain the context in which the word is used.

Apply this improvement to:

- **Pending** · Multiple-choice questions.
- **Pending** · Translation exercises.
- **Pending** · Fill-in-the-blank exercises.
- **Pending** · Sentence builders.
- **Pending** · Matching exercises.
- **Pending** · Flashcards.
- **Pending** · Review mistakes.
- **Pending** · Listening exercises.
- **Pending** · Conversation exercises.

Do not include unfamiliar words in beginner assessments unless the words have been introduced or clearly explained.

---

## 8. Conversational Teaching Experience

Use Airlearn as a reference for how lessons communicate with the learner.

The application should feel like a friendly teacher rather than a textbook or examination platform.

Create an interactive lesson narrator.

The narrator should explain concepts through short, conversational teaching cards.

## Example Kannada lesson

Topic: Greetings and Introductions.

Teaching step 1:

"Hey! Today we're going to learn how to greet someone in Kannada."

"Imagine you're meeting someone for the first time. What would you say?"

Teaching step 2:

"In Kannada, you can greet someone by saying Namaskara."

Display:

Namaskara

ನಮಸ್ಕಾರ

Hello

Automatically play the Kannada pronunciation when audio playback is enabled.

Teaching step 3:

"Listen carefully to how it sounds."

Provide normal-speed and slow-speed pronunciation buttons.

Teaching step 4:

"Now it's your turn. Try saying Namaskara."

Provide a microphone button.

Teaching step 5:

"Great! You can use Namaskara when greeting someone politely."

Teaching step 6:

"Now imagine you're meeting a colleague in the morning. Which expression would you use?"

Provide interactive answer options.

Teaching step 7:

"Let's learn how to ask someone how they are."

Introduce:

Hegiddira?

ಹೇಗಿದ್ದೀರಾ?

How are you?

Teaching step 8:

Combine previously learned expressions into a short conversation.

## Japanese teaching example

"Imagine you've just arrived in Japan and want to greet someone during the afternoon."

"You can say Konnichiwa."

Display the pronunciation, native script and meaning.

Explain when the expression is appropriate.

Play the pronunciation.

Ask the learner to repeat it.

Follow with a real-life interactive exercise.

## Teaching narrator requirements

- **Pending** · Use natural, friendly explanations.
- **Pending** · Introduce one concept at a time.
- **Pending** · Explain words before testing them.
- **Pending** · Include relevant cultural context.
- **Pending** · Use real-life examples.
- **Pending** · Avoid long paragraphs.
- **Pending** · Connect one learning step naturally to the next.
- **Pending** · Provide supportive feedback.
- **Pending** · Avoid repetitive generic praise.

The narrator should be driven by structured lesson content, not require an AI API for every teaching step.

---

## 9. Audio-Based Learning

Make audio a core part of the learning experience.

Every vocabulary word, expression and example sentence must have an audio playback option.

Include:

- **Pending** · Normal-speed playback.
- **Pending** · Slow-speed playback.
- **Pending** · Replay.
- **Pending** · Automatic pronunciation playback preference.
- **Pending** · Audio loading state.
- **Pending** · Audio playback error state.

Use actual Kannada and Japanese voices.

Do not use an English voice to pronounce Kannada or Japanese text.

Use native-script text as the input to the appropriate speech synthesis service.

Use the correct language codes, including kn-IN for Kannada and ja-JP for Japanese.

Use device-supported speech synthesis when suitable voices are available.

If device voices are unavailable or pronunciation quality is inadequate, integrate a configurable cloud text-to-speech provider.

Cache generated audio where permitted to reduce repeated API calls and costs.

Support spoken lesson explanations in the selected teaching language where available.

Ensure the learner can replay any word as many times as required.

Do not limit audio playback.

---

## 10. Real Speaking Practice and Pronunciation Correction

Speaking practice must be genuinely functional.

Do not create a microphone button that only displays a simulated recording animation.

## Speaking exercise flow

- **Pending** · Introduce the target word.
- **Pending** · Play the correct pronunciation.
- **Pending** · Ask the learner to repeat it.
- **Pending** · Request microphone permission.
- **Pending** · Record the learner's voice.
- **Pending** · Process the recording using an appropriate speech service.
- **Pending** · Display what the system recognised.
- **Pending** · Compare the recognised expression with the target expression.
- **Pending** · Provide meaningful feedback.
- **Pending** · Allow unlimited retries.

## Example

Target expression:

Namaskara

ನಮಸ್ಕಾರ

Instruction:

"Listen and repeat."

Buttons:

- **Pending** · Listen.
- **Pending** · Slow pronunciation.
- **Pending** · Tap to speak.

After recording, show:

Expected expression: Namaskara

Recognised expression: Actual speech recognition result.

If recognised correctly:

"Well done! Your expression was recognised correctly."

If recognised incorrectly:

"Let's try that again. Listen carefully to the pronunciation."

Allow the user to replay the correct audio and retry.

## Advanced pronunciation feedback

Where a suitable pronunciation assessment service is available for the selected language, provide:

- **Pending** · Word-level pronunciation feedback.
- **Pending** · Mispronounced sounds.
- **Pending** · Missing sounds.
- **Pending** · Pronunciation guidance.
- **Pending** · Targeted speaking exercises.
- **Pending** · Fluency feedback.

Verify that the selected provider genuinely supports Kannada and Japanese pronunciation assessment.

Speech recognition alone is not sufficient to accurately evaluate pronunciation.

If only speech recognition is available, label the result as speech recognition feedback, not pronunciation accuracy.

Never display invented accuracy percentages or fake phoneme-level corrections.

## Speaking exercise states

Implement:

- **Pending** · Microphone permission required.
- **Pending** · Ready to record.
- **Pending** · Recording.
- **Pending** · Processing.
- **Pending** · Speech recognised.
- **Pending** · Speech not recognised.
- **Pending** · No speech detected.
- **Pending** · Background noise detected where supported.
- **Pending** · Recording interrupted.
- **Pending** · Unsupported language.
- **Pending** · Service unavailable.
- **Pending** · Retry.

Allow the user to skip a speaking exercise if their microphone or speech service is unavailable.

---

## 11. Complete Kannada Course

Replace all existing sample lessons with a complete structured curriculum.

Prioritise practical spoken Kannada for everyday communication.

The course should progress from complete beginner to independent everyday communication and intermediate learning.

Create the following course structure.

## Level 1 — Absolute Beginner

- **Pending** · Greetings and introductions.
- **Pending** · Basic expressions.
- **Pending** · Yes and no.
- **Pending** · Thanking and apologising.
- **Pending** · Asking someone's name.
- **Pending** · Introducing yourself.
- **Pending** · Asking how someone is.
- **Pending** · Basic question words.
- **Pending** · Common everyday responses.
- **Pending** · Basic conversation practice.

## Level 2 — Everyday Essentials

- **Pending** · Family members.
- **Pending** · Friends and relationships.
- **Pending** · Numbers and counting.
- **Pending** · Money and prices.
- **Pending** · Days of the week.
- **Pending** · Months.
- **Pending** · Time.
- **Pending** · Colors.
- **Pending** · Everyday objects.
- **Pending** · Common action words.
- **Pending** · Food and drinks.
- **Pending** · Personal belongings.

## Level 3 — Practical Kannada

- **Pending** · Ordering food.
- **Pending** · Restaurants.
- **Pending** · Grocery shopping.
- **Pending** · Asking prices.
- **Pending** · Public transport.
- **Pending** · Booking an auto or taxi.
- **Pending** · Asking for directions.
- **Pending** · Finding locations.
- **Pending** · Talking to neighbours.
- **Pending** · PG and rental conversations.
- **Pending** · Workplace communication.
- **Pending** · Talking to colleagues.
- **Pending** · Making requests.
- **Pending** · Asking for help.
- **Pending** · Emergency communication.

## Level 4 — Grammar and Sentence Formation

- **Pending** · Personal pronouns.
- **Pending** · Demonstratives.
- **Pending** · Question words.
- **Pending** · Common verbs.
- **Pending** · Basic sentence structure.
- **Pending** · Present tense.
- **Pending** · Past tense.
- **Pending** · Future tense.
- **Pending** · Negation.
- **Pending** · Possession.
- **Pending** · Singular and plural.
- **Pending** · Polite expressions.
- **Pending** · Requests and commands.
- **Pending** · Postpositions and case usage.
- **Pending** · Connecting sentences.
- **Pending** · Expressing wants and needs.

## Level 5 — Intermediate Conversations

- **Pending** · Talking about your daily routine.
- **Pending** · Describing people.
- **Pending** · Describing places.
- **Pending** · Expressing opinions.
- **Pending** · Discussing plans.
- **Pending** · Talking about previous experiences.
- **Pending** · Phone conversations.
- **Pending** · Professional conversations.
- **Pending** · Explaining problems.
- **Pending** · Making suggestions.
- **Pending** · Comparing things.
- **Pending** · Longer real-life conversations.

## Level 6 — Kannada Reading and Writing

Create an independent learning path for:

- **Pending** · Kannada vowels.
- **Pending** · Kannada consonants.
- **Pending** · Vowel signs.
- **Pending** · Character combinations.
- **Pending** · Basic word reading.
- **Pending** · Character recognition.
- **Pending** · Writing practice.
- **Pending** · Common signs and boards.
- **Pending** · Reading simple sentences.

Do not force users to complete the writing system before learning spoken Kannada.

---

## 12. Complete Japanese Course

Create a complete structured Japanese curriculum progressing from beginner to intermediate and advanced learning.

## Level 1 — Absolute Beginner

- **Pending** · Greetings.
- **Pending** · Introductions.
- **Pending** · Basic expressions.
- **Pending** · Yes and no.
- **Pending** · Thanking and apologising.
- **Pending** · Asking simple questions.
- **Pending** · Numbers.
- **Pending** · Family.
- **Pending** · Food and drinks.
- **Pending** · Everyday vocabulary.

## Level 2 — Japanese Writing Systems

- **Pending** · Hiragana.
- **Pending** · Katakana.
- **Pending** · Basic character recognition.
- **Pending** · Character pronunciation.
- **Pending** · Writing and tracing.
- **Pending** · Reading simple words.
- **Pending** · Introduction to Kanji.

## Level 3 — Everyday Japanese

- **Pending** · Shopping.
- **Pending** · Restaurants.
- **Pending** · Transportation.
- **Pending** · Asking directions.
- **Pending** · Time and dates.
- **Pending** · Daily routines.
- **Pending** · School.
- **Pending** · Workplace.
- **Pending** · Travel.
- **Pending** · Hotel conversations.
- **Pending** · Meeting people.
- **Pending** · Making requests.

## Level 4 — Grammar Foundations

- **Pending** · Basic sentence structure.
- **Pending** · Topic particle Wa.
- **Pending** · Subject particle Ga.
- **Pending** · Object particle O.
- **Pending** · Particles Ni, De, E, To and Mo.
- **Pending** · Demonstratives.
- **Pending** · Desu and Masu forms.
- **Pending** · Verb groups.
- **Pending** · Present and past forms.
- **Pending** · Negative forms.
- **Pending** · Adjectives.
- **Pending** · Question formation.
- **Pending** · Counters.
- **Pending** · Possession.
- **Pending** · Polite expressions.

## Level 5 — JLPT N5-Oriented Learning

- **Pending** · Foundational vocabulary.
- **Pending** · Foundational Kanji.
- **Pending** · Grammar.
- **Pending** · Reading comprehension.
- **Pending** · Listening comprehension.
- **Pending** · Everyday conversation.
- **Pending** · Revision exercises.
- **Pending** · Practice assessments.

## Level 6 — JLPT N4-Oriented Learning

- **Pending** · Expanded vocabulary.
- **Pending** · Intermediate grammar foundations.
- **Pending** · Additional Kanji.
- **Pending** · Longer sentences.
- **Pending** · Reading passages.
- **Pending** · Listening exercises.
- **Pending** · Conversation practice.

## Level 7 — Intermediate and Advanced Learning

Create structured learning paths aligned with progressively more advanced Japanese communication and JLPT N3, N2 and N1-oriented study.

Include:

- **Pending** · Advanced grammar.
- **Pending** · Reading comprehension.
- **Pending** · Formal and informal language.
- **Pending** · Honorific language.
- **Pending** · Business Japanese.
- **Pending** · Expanded Kanji.
- **Pending** · Advanced listening.
- **Pending** · Natural conversation.

Do not claim official JLPT certification or complete exam coverage unless the curriculum has been independently verified.

---

## 13. Full Curriculum Content Generation

Do not create only course names, unit titles and sample lesson cards.

Every released lesson must contain actual usable learning content.

## Initial production content targets

For each language, target:

- **Pending** · At least 30 structured units.
- **Pending** · At least 150 complete lessons.
- **Pending** · At least 1,500 unique vocabulary words and expressions.
- **Pending** · At least 3,000 meaningful practice exercises.
- **Pending** · At least 100 real-life conversation scenarios.
- **Pending** · Structured grammar explanations.
- **Pending** · Audio-enabled vocabulary and sentences.
- **Pending** · Unit revision sessions.
- **Pending** · Level completion assessments.

These are initial content targets, not claims of complete language mastery.

Expand the curriculum beyond these targets where necessary to cover the defined learning outcomes.

## Every lesson must include

- **Pending** · Unique lesson ID.
- **Pending** · Language ID.
- **Pending** · Level.
- **Pending** · Unit.
- **Pending** · Lesson title.
- **Pending** · Learning objective.
- **Pending** · Estimated duration.
- **Pending** · Prerequisite concepts.
- **Pending** · Conversational introduction.
- **Pending** · New vocabulary.
- **Pending** · Romanised pronunciation.
- **Pending** · Native script.
- **Pending** · English translation.
- **Pending** · Tamil translation.
- **Pending** · Pronunciation audio references.
- **Pending** · Example sentences.
- **Pending** · Contextual explanations.
- **Pending** · Interactive exercises.
- **Pending** · Correct answers.
- **Pending** · Answer explanations.
- **Pending** · Speaking exercises.
- **Pending** · Listening exercises.
- **Pending** · Revision content.
- **Pending** · Completion criteria.

Generate original educational content.

Do not scrape or reproduce proprietary lessons from Airlearn, Duolingo or other applications.

Use reliable language references and native-speaker-reviewed content wherever possible.

## Content quality validation

Validate:

- **Pending** · Kannada spelling.
- **Pending** · Japanese spelling.
- **Pending** · Romanisation consistency.
- **Pending** · Translation accuracy.
- **Pending** · Tamil translation accuracy.
- **Pending** · Grammar accuracy.
- **Pending** · Natural conversational usage.
- **Pending** · Formal and informal distinctions.
- **Pending** · Correct answer validity.
- **Pending** · Duplicate content.
- **Pending** · Missing audio references.
- **Pending** · Difficulty progression.
- **Pending** · Missing lesson dependencies.

Create automated content validation scripts.

Maintain a review status for each lesson:

- **Pending** · Draft.
- **Pending** · Validated.
- **Pending** · Reviewed.
- **Pending** · Published.

Only publish lessons that satisfy the required validation and review criteria.

Do not silently publish unverified AI-generated educational content.

Do not mark the curriculum as complete if the content targets have not been achieved.

Generate a curriculum coverage report showing actual implemented lessons, vocabulary, exercises and review status.

---

## 14. Learning Exercise Engine

Create a reusable exercise engine instead of hardcoding individual question screens.

Support:

- **Pending** · Multiple-choice questions.
- **Pending** · Word recognition.
- **Pending** · Meaning recognition.
- **Pending** · Translation.
- **Pending** · Fill in the blanks.
- **Pending** · Match the pairs.
- **Pending** · Sentence builder.
- **Pending** · Word arrangement.
- **Pending** · Listening comprehension.
- **Pending** · Speak and repeat.
- **Pending** · Spoken conversation responses.
- **Pending** · Type the answer.
- **Pending** · Character recognition.
- **Pending** · Character tracing.
- **Pending** · True or false.
- **Pending** · Conversation completion.

Each exercise must support:

- **Pending** · Romanised text.
- **Pending** · Native script.
- **Pending** · Teaching-language translation.
- **Pending** · Audio.
- **Pending** · Answer validation.
- **Pending** · Correct answer feedback.
- **Pending** · Incorrect answer explanation.
- **Pending** · Difficulty level.
- **Pending** · Related vocabulary.
- **Pending** · Mistake tracking.

Accept valid alternative answers where appropriate.

Handle case differences, punctuation and reasonable romanisation variations.

Do not incorrectly reject a valid translation simply because it differs from one predefined string.

---

## 15. Unlimited Practice Module

Retain the existing Practice navigation tab.

Make all practice modes functional.

## Practice categories

- **Pending** · Daily revision.
- **Pending** · Vocabulary.
- **Pending** · Grammar.
- **Pending** · Listening.
- **Pending** · Speaking.
- **Pending** · Writing.
- **Pending** · Translation.
- **Pending** · Sentence builder.
- **Pending** · Match the pairs.
- **Pending** · Flashcards.
- **Pending** · Review mistakes.
- **Pending** · Saved words.
- **Pending** · Mixed practice.
- **Pending** · Unit practice.
- **Pending** · Custom practice.

## Custom practice configuration

Allow users to choose:

- **Pending** · Practice category.
- **Pending** · Difficulty.
- **Pending** · Specific unit.
- **Pending** · Learned content.
- **Pending** · Saved words.
- **Pending** · Incorrect answers.
- **Pending** · 10 questions.
- **Pending** · 20 questions.
- **Pending** · 50 questions.
- **Pending** · Unlimited questions.

Generate sessions from the actual curriculum database.

Do not repeatedly display the same small collection of sample questions.

Implement question variation and balanced selection.

## Adaptive practice

Track performance by:

- **Pending** · Vocabulary.
- **Pending** · Grammar.
- **Pending** · Listening.
- **Pending** · Speaking.
- **Pending** · Reading.
- **Pending** · Writing.
- **Pending** · Translation.

Increase or decrease difficulty based on recent performance.

Prioritise weak concepts and previously incorrect answers.

## Spaced repetition

Implement a proper spaced-repetition scheduling system.

Track:

- **Pending** · Last reviewed date.
- **Pending** · Next review date.
- **Pending** · Review interval.
- **Pending** · Difficulty.
- **Pending** · Number of attempts.
- **Pending** · Correct and incorrect responses.
- **Pending** · Mastery status.

Support flashcard ratings:

- **Pending** · Again.
- **Pending** · Hard.
- **Pending** · Good.
- **Pending** · Easy.

Use these ratings to calculate future revision schedules.

---

## 16. AI Tutor — Real Integration

Replace simulated AI Tutor conversations with a real configurable AI service.

The AI Tutor must understand the learner's:

- **Pending** · Current language.
- **Pending** · Teaching language.
- **Pending** · Proficiency.
- **Pending** · Completed lessons.
- **Pending** · Learned vocabulary.
- **Pending** · Previous mistakes.
- **Pending** · Weak learning areas.

Support:

- **Pending** · Free conversation.
- **Pending** · Grammar explanations.
- **Pending** · Vocabulary explanations.
- **Pending** · Translation assistance.
- **Pending** · Roleplay conversations.
- **Pending** · Speaking practice.
- **Pending** · Personalised revision.
- **Pending** · Sentence correction.
- **Pending** · Real-life communication practice.

## Conversation requirements

The AI Tutor should:

- **Pending** · Use romanised language for beginners.
- **Pending** · Include native script.
- **Pending** · Explain meanings in English or Tamil.
- **Pending** · Speak responses using appropriate audio.
- **Pending** · Correct grammar.
- **Pending** · Explain mistakes.
- **Pending** · Adapt vocabulary to proficiency.
- **Pending** · Ask follow-up questions.
- **Pending** · Avoid overwhelming beginners.

## Voice conversation

Implement the following pipeline:

User microphone → Speech recognition → AI language model → Tutor response → Text-to-speech → Audio playback.

Allow natural turn-by-turn conversations.

Include:

- **Pending** · Listening state.
- **Pending** · Processing state.
- **Pending** · Speaking state.
- **Pending** · Transcript.
- **Pending** · Replay.
- **Pending** · Stop speaking.
- **Pending** · Mute.
- **Pending** · End conversation.

## AI provider architecture

Create a provider-independent AI service layer.

Support configurable providers such as:

- **Pending** · Gemini.
- **Pending** · OpenAI.
- **Pending** · Locally hosted language models where practical.

Use environment variables for configuration.

Keep secret API keys on the backend.

Never expose private API keys in frontend JavaScript.

If no AI provider is configured, display a clear setup or unavailable state.

Do not return hardcoded conversations while claiming that the tutor is live.

The core Learn and Practice modules must continue working independently of AI service availability.

---

## 17. Backend and Database

Inspect the existing architecture before selecting the final backend implementation.

Use a maintainable production architecture.

Prefer retaining existing React and TypeScript components where possible.

If no backend currently exists, implement a suitable backend using Supabase or an equivalent database and authentication solution.

## Required data models

Create database models for:

- **Pending** · Users.
- **Pending** · User profiles.
- **Pending** · Languages.
- **Pending** · Learning preferences.
- **Pending** · Proficiency levels.
- **Pending** · Courses.
- **Pending** · Units.
- **Pending** · Lessons.
- **Pending** · Lesson steps.
- **Pending** · Vocabulary.
- **Pending** · Grammar concepts.
- **Pending** · Example sentences.
- **Pending** · Translations.
- **Pending** · Exercises.
- **Pending** · Exercise answers.
- **Pending** · Audio assets.
- **Pending** · User lesson progress.
- **Pending** · User vocabulary progress.
- **Pending** · Saved words.
- **Pending** · User mistakes.
- **Pending** · Practice sessions.
- **Pending** · Practice attempts.
- **Pending** · Spaced repetition schedules.
- **Pending** · Daily learning activity.
- **Pending** · Learning streaks.
- **Pending** · AI conversations.
- **Pending** · AI messages.
- **Pending** · User settings.

Implement proper relationships, indexes, constraints and database migrations.

Use unique identifiers and consistent data schemas.

Provide database seed scripts containing the actual course content.

Do not store the entire curriculum inside individual React components.

Separate application logic, learning content, services and UI components.

---

## 18. Real Authentication

Replace simulated login with production authentication.

Support:

- **Pending** · Email registration.
- **Pending** · Email login.
- **Pending** · Password reset.
- **Pending** · Email verification.
- **Pending** · Secure session management.
- **Pending** · Logout.
- **Pending** · Guest learning where practical.
- **Pending** · Google authentication when configured.

Implement secure access controls.

Users must only access their own private learning records and conversations.

If using Supabase, configure appropriate Row Level Security policies.

Do not expose privileged service credentials to the client.

---

## 19. Learning Progress and Persistence

Save all real user activity.

Track:

- **Pending** · Current lesson position.
- **Pending** · Completed lessons.
- **Pending** · Learned vocabulary.
- **Pending** · Mastered vocabulary.
- **Pending** · Incorrect answers.
- **Pending** · Practice history.
- **Pending** · Speaking attempts.
- **Pending** · Learning time.
- **Pending** · Daily goal progress.
- **Pending** · Learning streaks.
- **Pending** · Saved words.
- **Pending** · Revision schedules.
- **Pending** · Conversation history.

The Continue Learning button must resume the exact saved lesson position.

Progress must persist after:

- **Pending** · Refreshing the page.
- **Pending** · Closing the application.
- **Pending** · Logging out and logging in again.
- **Pending** · Switching languages.
- **Pending** · Using another device with the same account.

Maintain independent progress for Kannada and Japanese.

Never display invented learning statistics.

---

## 20. Offline Learning and Performance

Implement offline-friendly learning wherever practical.

Allow users to access previously downloaded or cached lessons without an internet connection.

Support offline access to:

- **Pending** · Vocabulary.
- **Pending** · Lesson explanations.
- **Pending** · Text-based exercises.
- **Pending** · Flashcards.
- **Pending** · Previously cached audio.
- **Pending** · Review mistakes.

Synchronise learning progress when connectivity returns.

Clearly communicate which features require internet access.

Live AI conversations and cloud-based speech processing may require connectivity.

Optimise:

- **Pending** · Application loading time.
- **Pending** · Font loading.
- **Pending** · Audio loading.
- **Pending** · Image sizes.
- **Pending** · Database queries.
- **Pending** · Component rendering.
- **Pending** · Content pagination.
- **Pending** · Caching.

Do not load the entire course curriculum into memory on application startup.

---

## 21. Mobile UX Improvements

Inspect all existing mobile screens.

Fix:

- **Pending** · Content overlapping device safe areas.
- **Pending** · Header content overlapping the camera cutout.
- **Pending** · Progress bars overlapping system areas.
- **Pending** · Bottom buttons being partially hidden.
- **Pending** · Keyboard covering chat inputs.
- **Pending** · Incorrect scrolling behaviour.
- **Pending** · Fixed-height layouts clipping content.
- **Pending** · Small touch targets.
- **Pending** · Multilingual text clipping.
- **Pending** · Unnecessary horizontal scrolling.

Use responsive layouts and safe-area insets.

Ensure the primary CTA remains accessible on different mobile screen sizes.

The application should work correctly in mobile browsers and as an installable application where supported.

---

## 22. Production Security and Privacy

Implement:

- **Pending** · Secure authentication.
- **Pending** · Backend input validation.
- **Pending** · API request validation.
- **Pending** · Database access policies.
- **Pending** · Secure environment variables.
- **Pending** · Appropriate rate limiting.
- **Pending** · Error handling.
- **Pending** · Request timeouts.
- **Pending** · Retry mechanisms.
- **Pending** · Account deletion.
- **Pending** · Data export where practical.
- **Pending** · Privacy controls.
- **Pending** · Microphone permission handling.

Do not store raw microphone recordings unless necessary and explicitly permitted by the user.

Clearly explain how speech recordings and AI conversation data are processed.

Use HTTPS in production.

Protect the application against uncontrolled AI API usage and unexpected costs.

Do not introduce artificial daily restrictions to the core learning and practice experience.

---

## 23. Testing Requirements

Do not stop after implementing visual changes.

Run actual tests.

## Functional testing

Test:

- **Pending** · Registration and login.
- **Pending** · First-time setup.
- **Pending** · Home-only language switching.
- **Pending** · Kannada lessons.
- **Pending** · Japanese lessons.
- **Pending** · Romanisation display.
- **Pending** · Audio playback.
- **Pending** · Speaking exercises.
- **Pending** · Microphone permissions.
- **Pending** · Speech recognition.
- **Pending** · Answer validation.
- **Pending** · Lesson completion.
- **Pending** · Progress persistence.
- **Pending** · Practice generation.
- **Pending** · Adaptive difficulty.
- **Pending** · Flashcards.
- **Pending** · Spaced repetition.
- **Pending** · Mistake revision.
- **Pending** · AI Tutor.
- **Pending** · Language switching.
- **Pending** · Offline behaviour.
- **Pending** · Profile settings.
- **Pending** · Account deletion.

## Technical testing

Run:

- **Pending** · TypeScript checks.
- **Pending** · Linting.
- **Pending** · Unit tests.
- **Pending** · Integration tests.
- **Pending** · End-to-end tests.
- **Pending** · Production build.
- **Pending** · Responsive layout checks.
- **Pending** · Accessibility checks.
- **Pending** · Content validation scripts.

Fix discovered errors.

Do not claim that a feature works if it has not been tested or requires unavailable credentials.

---

## 24. Deployment Requirements

Prepare the application for actual production deployment.

Provide:

- **Pending** · Complete source code.
- **Pending** · Database migrations.
- **Pending** · Database seed scripts.
- **Pending** · Curriculum content files.
- **Pending** · Environment variable template.
- **Pending** · Backend configuration.
- **Pending** · AI provider configuration.
- **Pending** · Speech service configuration.
- **Pending** · Authentication configuration.
- **Pending** · Production build configuration.
- **Pending** · Deployment documentation.
- **Pending** · README.
- **Pending** · Testing documentation.
- **Pending** · Content coverage report.

Create an .env.example file containing all required environment variable names without real secret values.

If the existing project is a web application, make it installable as a Progressive Web App where practical.

Configure:

- **Pending** · Application manifest.
- **Pending** · Application icons.
- **Pending** · Service worker.
- **Pending** · Offline fallback.
- **Pending** · Mobile viewport.
- **Pending** · Application metadata.

Prepare the application for deployment using a suitable hosting platform.

Do not deploy to a public production environment or enable paid services without my approval.

---

## 25. Development Execution Instructions

Do not simply explain how to implement these requirements.

Work directly on the connected repository.

Follow this execution order:

## Phase 1 — Audit

- **Pending** · Inspect the existing codebase.
- **Pending** · Identify existing functionality.
- **Pending** · Identify prototype-only features.
- **Pending** · Identify incomplete screens.
- **Pending** · Identify technical limitations.
- **Pending** · Create an implementation checklist.

## Phase 2 — Learning Experience

- **Pending** · Implement Home-only language switching.
- **Pending** · Implement romanisation-first learning.
- **Pending** · Redesign lesson sequencing.
- **Pending** · Implement conversational teaching.
- **Pending** · Upgrade the exercise engine.
- **Pending** · Fix existing lesson UI issues.

## Phase 3 — Curriculum

- **Pending** · Create the structured content schema.
- **Pending** · Generate complete curriculum content.
- **Pending** · Implement Kannada courses.
- **Pending** · Implement Japanese courses.
- **Pending** · Validate content.
- **Pending** · Create revision content.
- **Pending** · Generate the curriculum coverage report.

## Phase 4 — Audio and Speaking

- **Pending** · Implement actual pronunciation playback.
- **Pending** · Implement microphone recording.
- **Pending** · Implement speech recognition.
- **Pending** · Implement supported pronunciation assessment.
- **Pending** · Implement meaningful speaking feedback.

## Phase 5 — Backend

- **Pending** · Implement authentication.
- **Pending** · Implement database schema.
- **Pending** · Implement progress persistence.
- **Pending** · Implement user preferences.
- **Pending** · Implement practice history.
- **Pending** · Implement spaced repetition.

## Phase 6 — AI Tutor

- **Pending** · Implement real AI provider integration.
- **Pending** · Implement conversation history.
- **Pending** · Implement roleplay.
- **Pending** · Implement voice interaction.
- **Pending** · Implement personalised learning context.

## Phase 7 — Production Readiness

- **Pending** · Improve performance.
- **Pending** · Implement security controls.
- **Pending** · Fix responsive issues.
- **Pending** · Run tests.
- **Pending** · Resolve build errors.
- **Pending** · Prepare deployment documentation.

Continue through the phases systematically.

Do not stop after completing only the UI.

If a task requires external API credentials, paid services, human content review or unavailable infrastructure, clearly identify that dependency and continue implementing other independent functionality.

Do not fabricate credentials or test results.

---

## 26. Final Acceptance Criteria

The application is ready for production release only when:

- **Pending** · Users can register and log in securely.
- **Pending** · Language switching is available only on Home.
- **Pending** · Beginners can learn using English-alphabet pronunciation.
- **Pending** · Lessons teach concepts before testing them.
- **Pending** · Lesson narration is conversational and understandable.
- **Pending** · Vocabulary audio works.
- **Pending** · Speaking exercises capture and process actual user speech.
- **Pending** · Pronunciation feedback is accurate within the capabilities of the selected provider.
- **Pending** · Kannada and Japanese courses contain real, validated learning content.
- **Pending** · Practice is unlimited.
- **Pending** · Flashcards work.
- **Pending** · Mistake revision works.
- **Pending** · Adaptive practice works.
- **Pending** · Learning progress persists.
- **Pending** · AI Tutor uses a real configured AI service.
- **Pending** · No important screen contains dummy functionality.
- **Pending** · No required learning unit is represented by placeholder content.
- **Pending** · Production build succeeds.
- **Pending** · Critical tests pass.
- **Pending** · Security and privacy requirements are satisfied.
- **Pending** · Deployment instructions are complete.

At the end, provide an implementation report containing:

- **Pending** · Features completed.
- **Pending** · Files created and modified.
- **Pending** · Actual number of implemented units.
- **Pending** · Actual number of complete lessons.
- **Pending** · Actual number of vocabulary entries.
- **Pending** · Actual number of practice exercises.
- **Pending** · Content validation and review results.
- **Pending** · Audio and speech integration status.
- **Pending** · AI integration status.
- **Pending** · Test results.
- **Pending** · Remaining blockers.
- **Pending** · Required environment variables.
- **Pending** · Estimated operating costs.
- **Pending** · Deployment instructions.

Do not describe the application as fully production-ready if any critical acceptance criteria remain incomplete.

The final goal is a reliable, original language-learning application that I can genuinely use every day to learn Kannada and Japanese without artificial lesson or practice restrictions.