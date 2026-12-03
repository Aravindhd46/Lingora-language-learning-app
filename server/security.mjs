import { randomBytes, scrypt as deriveKey, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(deriveKey);
const passwordOptions = { N: 131072, r: 8, p: 1, maxmem: 160 * 1024 * 1024 };
const dummySalt = randomBytes(16).toString("hex");
let activeHashes = 0;

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function token() {
  return randomBytes(32).toString("base64url");
}

export function digest(value) {
  return createHash("sha256").update(value).digest("hex");
}

async function passwordKey(password, salt) {
  if (activeHashes >= 2) throw new HttpError(503, "Authentication is busy. Try again shortly.");
  activeHashes++;
  try {
    return await scrypt(password, salt, 64, passwordOptions);
  } finally {
    activeHashes--;
  }
}

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  return salt + ":" + (await passwordKey(password, salt)).toString("hex");
}

export async function checkPassword(password, stored) {
  const hasPassword = typeof stored === "string" && /^[a-f0-9]{32}:[a-f0-9]{128}$/.test(stored);
  const [salt, key] = hasPassword ? stored.split(":") : [dummySalt, "00".repeat(64)];
  const derived = await passwordKey(password, salt);
  return hasPassword && timingSafeEqual(derived, Buffer.from(key, "hex"));
}

export function sessionToken(request) {
  const session = request.headers.cookie?.match(/(?:^|;\s*)lingora_session=([\w-]{43})(?=;|$)/)?.[1];
  return session ? digest(session) : null;
}

export function sessionCookie(value, maxAge, secure) {
  return "lingora_session=" + value + "; Path=/; HttpOnly; SameSite=Strict; Max-Age=" + maxAge
    + (secure ? "; Secure" : "");
}

export function createRateLimiter() {
  const windows = new Map();
  let sweepAt = 0;
  return function limit(key, maximum, seconds) {
    const now = Date.now();
    if (now >= sweepAt) {
      for (const [bucket, value] of windows) if (value.expires <= now) windows.delete(bucket);
      sweepAt = now + 60000;
    }
    if (windows.get(key)?.expires <= now) windows.delete(key);
    const entry = windows.get(key) ?? { expires: now + seconds * 1000, count: 0 };
    if (entry.count >= maximum || windows.size >= 30000 && !windows.has(key)) {
      throw new HttpError(429, "Too many requests. Try again later.");
    }
    entry.count++;
    windows.set(key, entry);
  };
}
