import { createHash, createPublicKey, verify } from "node:crypto";
import { digest, HttpError, token } from "./security.mjs";

const authorizationEndpoint = "https://accounts.google.com/o/oauth2/v2/auth";
const tokenEndpoint = "https://oauth2.googleapis.com/token";
const keysEndpoint = "https://www.googleapis.com/oauth2/v3/certs";
const callbackPath = "/api/auth/google/callback";
const expiresInSeconds = 600;
const identifier = /^[A-Za-z0-9_-]{43}$/;

export function googleCookie(value, secure, expires = expiresInSeconds) {
  return "lingora_oauth=" + value + "; Path=" + callbackPath
    + "; HttpOnly; SameSite=Lax; Max-Age=" + expires + (secure ? "; Secure" : "");
}

export function createGoogleAuth(db, environment = process.env, fetchGoogle = fetch) {
  const clientId = environment.LINGORA_GOOGLE_CLIENT_ID;
  const clientSecret = environment.LINGORA_GOOGLE_CLIENT_SECRET;
  const configuredOrigin = environment.LINGORA_PUBLIC_ORIGIN;
  if (!clientId || !clientSecret || !configuredOrigin) return null;
  const origin = new URL(configuredOrigin);
  if (origin.protocol !== "https:" && !(origin.protocol === "http:"
    && ["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname))) {
    throw new Error("Google sign-in requires HTTPS or a loopback HTTP development origin.");
  }
  const callback = new URL(callbackPath, origin).href;
  let keySet = { keys: [], expires: 0, fetchedAt: 0 };

  async function fetchKeys() {
    const response = await fetchGoogle(keysEndpoint, {
      signal: AbortSignal.timeout(10000),
      redirect: "error",
    });
    if (!response.ok) {
      await response.body?.cancel();
      throw new HttpError(502, "Google sign-in is temporarily unavailable.");
    }
    const result = await response.json();
    const now = Date.now();
    const maxAge = Number(response.headers.get("cache-control")?.match(/(?:^|,\s*)max-age=(\d+)/i)?.[1] ?? 60);
    if (!Array.isArray(result?.keys)) throw new HttpError(502, "Google sign-in is temporarily unavailable.");
    keySet = { keys: result.keys, expires: now + Math.min(maxAge, 3600) * 1000, fetchedAt: now };
  }

  async function validateIdToken(signed, expectedNonce) {
    if (typeof signed !== "string" || signed.length > 12000 || !/^[\w-]+\.[\w-]+\.[\w-]+$/.test(signed)) {
      throw new HttpError(401, "Google did not return a valid identity.");
    }
    const [encodedHeader, encodedPayload, encodedSignature] = signed.split(".");
    const header = JSON.parse(Buffer.from(encodedHeader, "base64url").toString("utf8"));
    if (header.alg !== "RS256" || typeof header.kid !== "string") {
      throw new HttpError(401, "Google did not return a valid identity.");
    }
    let key = keySet.keys.find((candidate) => candidate.kid === header.kid);
    const now = Date.now();
    if (keySet.expires <= now || (!key && now - keySet.fetchedAt > 30000)) {
      await fetchKeys();
      key = keySet.keys.find((candidate) => candidate.kid === header.kid);
    }
    if (!key || key.kty !== "RSA" || key.alg && key.alg !== "RS256"
      || !verify("RSA-SHA256", Buffer.from(encodedHeader + "." + encodedPayload),
        createPublicKey({ key, format: "jwk" }), Buffer.from(encodedSignature, "base64url"))) {
      throw new HttpError(401, "Google did not return a valid identity.");
    }

    const claims = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));
    const nowSeconds = Math.floor(now / 1000);
    if (!["https://accounts.google.com", "accounts.google.com"].includes(claims.iss)
      || claims.aud !== clientId || claims.azp !== undefined && claims.azp !== clientId
      || !Number.isInteger(claims.exp) || claims.exp <= nowSeconds
      || !Number.isInteger(claims.iat) || claims.iat > nowSeconds + 60 || claims.iat < nowSeconds - expiresInSeconds
      || claims.nonce !== expectedNonce || typeof claims.sub !== "string" || !claims.sub || claims.sub.length > 255
      || (claims.email_verified !== true && claims.email_verified !== "true")
      || typeof claims.email !== "string") {
      throw new HttpError(401, "Google did not return a verified identity for Lingora.");
    }
    return claims;
  }

  return {
    begin() {
      const state = token();
      const browser = token();
      const nonce = token();
      const verifier = token();
      const challenge = createHash("sha256").update(verifier).digest("base64url");
      const now = Date.now();
      db.prepare("DELETE FROM google_oauth_states WHERE expires_at <= ?").run(now);
      db.prepare("INSERT INTO google_oauth_states VALUES (?, ?, ?, ?, ?)").run(
        digest(state), digest(browser), verifier, nonce, now + expiresInSeconds * 1000,
      );
      const authorize = new URL(authorizationEndpoint);
      authorize.search = new URLSearchParams({
        client_id: clientId,
        redirect_uri: callback,
        response_type: "code",
        scope: "openid email profile",
        state, nonce,
        code_challenge: challenge,
        code_challenge_method: "S256",
        prompt: "select_account",
      });
      return { url: authorize.href, cookie: googleCookie(browser, origin.protocol === "https:") };
    },

    async finish(request, params) {
      const state = params.get("state");
      const browser = request.headers.cookie?.match(/(?:^|;\s*)lingora_oauth=([\w-]{43})(?=;|$)/)?.[1];
      if (!identifier.test(state ?? "") || !browser) throw new HttpError(400, "The sign-in link expired. Start again.");
      const pending = db.prepare(`
        DELETE FROM google_oauth_states WHERE id = ? AND browser_hash = ? AND expires_at > ? RETURNING verifier, nonce
      `).get(digest(state), digest(browser), Date.now());
      if (!pending) throw new HttpError(400, "The sign-in link expired. Start again.");
      const code = params.get("code");
      if (!code || code.length > 2048 || params.has("error")) throw new HttpError(400, "Google sign-in was cancelled.");
      try {
        const response = await fetchGoogle(tokenEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            client_id: clientId,
            client_secret: clientSecret,
            code,
            redirect_uri: callback,
            grant_type: "authorization_code",
            code_verifier: pending.verifier,
          }),
          signal: AbortSignal.timeout(10000),
          redirect: "error",
        });
        if (!response.ok) {
          await response.body?.cancel();
          throw new HttpError(502, "Google sign-in could not be confirmed.");
        }
        const payload = await response.json();
        return await validateIdToken(payload.id_token, pending.nonce);
      } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(502, "Google sign-in is temporarily unavailable.");
      }
    },
  };
}
