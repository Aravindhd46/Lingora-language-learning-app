import { HttpError } from "./security.mjs";

export const tutorModes = ["conversation", "grammar", "roleplay", "vocabulary", "translation", "revision"];
const directions = {
  conversation: "Have a short two-way conversation about an everyday topic.",
  grammar: "Explain one relevant grammar rule and provide a worked example.",
  roleplay: "Play the requested role in a practical setting and wait for the learner's reply.",
  vocabulary: "Explain the requested word, its register, and one example use.",
  translation: "Translate the requested expression and explain any ambiguity.",
  revision: "Review one weak area, then ask the learner to retrieve an expression.",
};

export function createTutor(environment = process.env, fetchProvider = fetch) {
  const { LINGORA_AI_URL, LINGORA_AI_MODEL, LINGORA_AI_KEY } = environment;
  if (!LINGORA_AI_URL || !LINGORA_AI_MODEL) {
    return { configured: false, async reply() { throw new HttpError(503, "AI Tutor has no configured provider."); } };
  }
  const endpoint = new URL(LINGORA_AI_URL);
  if (endpoint.protocol !== "https:" && !(endpoint.protocol === "http:"
    && ["localhost", "127.0.0.1", "[::1]"].includes(endpoint.hostname))) {
    throw new Error("LINGORA_AI_URL must use HTTPS or local loopback HTTP.");
  }
  if (endpoint.username || endpoint.password) throw new Error("Use LINGORA_AI_KEY for provider credentials.");

  return {
    configured: true,
    async reply({ language, mode, messages, context }) {
      const selected = language === "kn" ? "Kannada" : "Japanese";
      const instruction = [
        "You are the Lingora language tutor. Teach " + selected + " only. Refuse unrelated requests politely.",
        "Be concise and accurate. For phrases give romanisation, native script, and a translation.",
        "Use English or Tamil according to the learner's preference. Correct mistakes constructively.",
        "Start with familiar examples for beginners and ask one follow-up question.",
        "Respond as plain text, avoid tables, and keep replies under 180 words.",
        directions[mode],
      ].join("\n");
      const conversation = [...messages];
      if (context) conversation[conversation.length - 1] = {
        role: "user",
        content: "Learner context:\n" + context + "\n\nCurrent message:\n" + conversation.at(-1).content,
      };
      let response;
      try {
        response = await fetchProvider(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...(LINGORA_AI_KEY ? { Authorization: "Bearer " + LINGORA_AI_KEY } : {}) },
          body: JSON.stringify({ model: LINGORA_AI_MODEL, messages: [{ role: "system", content: instruction }, ...conversation] }),
          signal: AbortSignal.timeout(25000),
          redirect: "error",
        });
        if (!response.ok) {
          await response.body?.cancel();
          if (response.status === 429) throw new HttpError(429, "The tutor provider is busy. Try again shortly.");
          throw new HttpError(502, "The tutor provider could not complete the request.");
        }
        const data = await response.json();
        const reply = data?.choices?.[0]?.message?.content?.trim();
        if (typeof reply !== "string" || !reply) throw new HttpError(502, "The tutor provider returned no text.");
        return reply.slice(0, 6000);
      } catch (error) {
        if (error instanceof HttpError) throw error;
        if (error?.name === "TimeoutError") throw new HttpError(504, "The tutor provider took too long. Try again.");
        throw new HttpError(502, "The tutor provider is unavailable.");
      }
    },
  };
}

export function parseTutorScope(language, mode) {
  if (!["kn", "ja"].includes(language) || !tutorModes.includes(mode)) {
    throw new HttpError(400, "Choose a supported tutor language and mode.");
  }
  return { language, mode };
}

export function parseTutor(body) {
  const { language, mode } = parseTutorScope(body.language, body.mode);
  const { context, messages } = body;
  if (context !== undefined && (typeof context !== "string" || context.length > 3000)) {
    throw new HttpError(400, "Tutor context is too long or invalid.");
  }
  if (!Array.isArray(messages) || !messages.length || messages.length > 20 || messages.at(-1)?.role !== "user"
    || messages.some((message) => !["user", "assistant"].includes(message?.role)
      || typeof message.content !== "string" || !message.content.trim()
      || message.content.length > (message.role === "assistant" ? 6000 : 2000))) {
    throw new HttpError(400, "Send up to 20 valid messages, ending in a learner message of 2,000 characters or fewer.");
  }
  return { language, mode, context, messages: messages.map(({ role, content }) => ({ role, content: content.trim() })) };
}
