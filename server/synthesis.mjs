import { HttpError } from "./security.mjs";

const supportedLocales = new Set(["kn-IN", "ja-JP", "ta-IN", "en-IN"]);
const formats = new Set(["audio/mpeg", "audio/wav", "audio/ogg"]);
const maxBytes = 2 * 1024 * 1024;

export function parseSynthesis({ text, locale, slow }) {
  if (typeof text !== "string" || !text.trim() || [...text].length > 600
    || !supportedLocales.has(locale) || (slow !== undefined && typeof slow !== "boolean")) {
    throw new HttpError(400, "Choose a supported locale and provide up to 600 characters of text.");
  }
  return { text: text.trim(), locale, slow: slow ?? false };
}

function hasAudioHeader(bytes, type) {
  if (bytes.length < 16) return false;
  if (type === "audio/wav") {
    return bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WAVE";
  }
  if (type === "audio/ogg") return bytes.toString("ascii", 0, 4) === "OggS";
  return bytes.toString("ascii", 0, 3) === "ID3" || (bytes[0] === 255 && (bytes[1] & 0xe0) === 0xe0);
}

async function readAudio(response) {
  const type = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (!response.body || !formats.has(type) || Number(response.headers.get("content-length")) > maxBytes) {
    await response.body?.cancel();
    throw new HttpError(502, "The speech provider returned unsupported audio.");
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > maxBytes) throw new HttpError(502, "The speech provider returned too much audio.");
    chunks.push(chunk);
  }
  const bytes = Buffer.concat(chunks, size);
  if (!hasAudioHeader(bytes, type)) throw new HttpError(502, "The speech provider returned invalid audio.");
  return { bytes, type };
}

export function createSynthesisProvider(environment = process.env, fetchProvider = fetch) {
  const { LINGORA_TTS_URL, LINGORA_TTS_LOCALES, LINGORA_TTS_KEY } = environment;
  const locales = [...new Set((LINGORA_TTS_LOCALES ?? "").split(",").map((locale) => locale.trim()).filter(Boolean))];
  if (locales.some((locale) => !supportedLocales.has(locale))) {
    throw new Error("LINGORA_TTS_LOCALES accepts kn-IN, ja-JP, ta-IN, and en-IN.");
  }
  if (!LINGORA_TTS_URL || !locales.length) {
    return { configured: false, locales: [], async synthesize() { throw new HttpError(503, "Speech synthesis is not configured."); } };
  }
  const endpoint = new URL(LINGORA_TTS_URL);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(endpoint.hostname);
  if (endpoint.username || endpoint.password || (endpoint.protocol !== "https:" && !(local && endpoint.protocol === "http:"))) {
    throw new Error("LINGORA_TTS_URL must use HTTPS or local loopback HTTP without credentials.");
  }
  return {
    configured: true,
    locales,
    async synthesize(input) {
      if (!locales.includes(input.locale)) throw new HttpError(503, "This locale has no configured speech voice.");
      try {
        const response = await fetchProvider(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "audio/mpeg, audio/wav, audio/ogg",
            ...(LINGORA_TTS_KEY ? { Authorization: "Bearer " + LINGORA_TTS_KEY } : {}),
          },
          body: JSON.stringify(input),
          signal: AbortSignal.timeout(20000),
          redirect: "error",
        });
        if (!response.ok) {
          await response.body?.cancel();
          if (response.status === 429) throw new HttpError(429, "The speech provider is busy. Try again shortly.");
          throw new HttpError(502, "The speech provider could not synthesize this text.");
        }
        return await readAudio(response);
      } catch (error) {
        if (error instanceof HttpError) throw error;
        if (error?.name === "TimeoutError") throw new HttpError(504, "The speech provider took too long.");
        throw new HttpError(502, "The speech provider is unavailable.");
      }
    },
  };
}
