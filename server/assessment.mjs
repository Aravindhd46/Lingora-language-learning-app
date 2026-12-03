import { HttpError } from "./security.mjs";

export const audioLimit = 1572864;
export const assessmentBodyLimit = audioLimit * 4 / 3 + 4096;
const locales = { kn: "kn-IN", ja: "ja-JP" };
const audioTypes = new Set(["audio/webm", "audio/ogg", "audio/mp4", "audio/wav", "audio/x-wav", "audio/mpeg", "audio/aac"]);

function validContainer(buffer, format) {
  if (format === "audio/webm") return buffer.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3]));
  if (format === "audio/ogg") return buffer.toString("ascii", 0, 4) === "OggS";
  if (format === "audio/mp4") return buffer.toString("ascii", 4, 8) === "ftyp";
  if (format === "audio/wav" || format === "audio/x-wav") {
    return buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WAVE";
  }
  if (format === "audio/mpeg" && buffer.toString("ascii", 0, 3) === "ID3") return true;
  return buffer[0] === 255 && (buffer[1] & 0xe0) === 0xe0;
}

export function parseAssessment({ language, expected, mimeType, audioBase64 }) {
  if (!["kn", "ja"].includes(language) || typeof expected !== "string" || !expected.trim() || expected.length > 500) {
    throw new HttpError(400, "Choose Kannada or Japanese and enter a target phrase of up to 500 characters.");
  }
  const format = typeof mimeType === "string" ? mimeType.toLowerCase().split(";")[0].trim() : "";
  if (!audioTypes.has(format) || typeof audioBase64 !== "string" || !audioBase64.length
    || audioBase64.length > audioLimit * 4 / 3 || !/^[A-Za-z0-9+/]*={0,2}$/.test(audioBase64) || audioBase64.length % 4) {
    throw new HttpError(400, "Send supported base64 audio no larger than 1.5 MiB.");
  }
  const buffer = Buffer.from(audioBase64, "base64");
  if (buffer.length < 16 || buffer.length > audioLimit || buffer.toString("base64") !== audioBase64
    || !validContainer(buffer, format)) throw new HttpError(400, "The recording audio format is invalid.");
  return { language, locale: locales[language], expected: expected.trim(), mimeType: format, audioBase64 };
}

export function createAssessmentProvider(environment = process.env, fetchProvider = fetch) {
  const { LINGORA_SPEECH_URL, LINGORA_SPEECH_KEY, LINGORA_SPEECH_LANGUAGES, LINGORA_SPEECH_PROVIDER } = environment;
  const languages = [...new Set((LINGORA_SPEECH_LANGUAGES ?? "").split(",").map((code) => code.trim()).filter(Boolean))];
  if (!LINGORA_SPEECH_URL || !languages.length) {
    return { configured: false, languages: [], async assess() { throw new HttpError(503, "Pronunciation assessment is not configured."); } };
  }
  if (!languages.every((code) => ["kn", "ja"].includes(code))) throw new Error("Only kn and ja are valid in LINGORA_SPEECH_LANGUAGES.");
  const endpoint = new URL(LINGORA_SPEECH_URL);
  if (endpoint.username || endpoint.password || (endpoint.protocol !== "https:" && !(endpoint.protocol === "http:"
    && ["localhost", "127.0.0.1", "[::1]"].includes(endpoint.hostname)))) {
    throw new Error("LINGORA_SPEECH_URL must use HTTPS or local loopback HTTP without credentials.");
  }

  return {
    configured: true,
    languages,
    async assess(input) {
      if (!languages.includes(input.language)) throw new HttpError(503, "This language has no configured pronunciation provider.");
      try {
        const response = await fetchProvider(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...(LINGORA_SPEECH_KEY ? { Authorization: "Bearer " + LINGORA_SPEECH_KEY } : {}) },
          body: JSON.stringify(input),
          signal: AbortSignal.timeout(25000),
          redirect: "error",
        });
        if (!response.ok) {
          await response.body?.cancel();
          if (response.status === 429) throw new HttpError(429, "The pronunciation provider is busy. Try again shortly.");
          throw new HttpError(502, "The pronunciation provider could not assess this recording.");
        }
        const result = await response.json();
        if (typeof result?.feedback !== "string" || !result.feedback.trim()) {
          throw new HttpError(502, "The pronunciation provider returned no feedback.");
        }
        const score = result.score;
        if (score !== undefined && (!Number.isFinite(score) || score < 0 || score > 100)) {
          throw new HttpError(502, "The pronunciation provider returned an invalid score.");
        }
        return {
          provider: LINGORA_SPEECH_PROVIDER || "Configured pronunciation provider",
          feedback: result.feedback.trim().slice(0, 4000),
          ...(typeof result.transcript === "string" ? { transcript: result.transcript.slice(0, 1000) } : {}),
          ...(score !== undefined ? { score } : {}),
        };
      } catch (error) {
        if (error instanceof HttpError) throw error;
        if (error?.name === "TimeoutError") throw new HttpError(504, "The pronunciation provider took too long.");
        throw new HttpError(502, "The pronunciation provider is unavailable.");
      }
    },
  };
}
