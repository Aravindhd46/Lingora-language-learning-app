import assert from "node:assert/strict";
import { createHash, generateKeyPairSync, sign } from "node:crypto";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { createLingoraServer } from "./index.mjs";

const credentials = { email: "learner@example.com", password: "example-test-password", name: "Lingora Learner" };

async function start(options) {
  const app = createLingoraServer(options);
  await new Promise((resolve, reject) => app.once("error", reject).listen(0, "127.0.0.1", resolve));
  const { port } = app.address();
  return {
    async call(path, method = "GET", value, cookie, headers = {}, redirect = "follow") {
      const response = await fetch("http://127.0.0.1:" + port + "/api" + path, {
        method, redirect,
        headers: {
          ...(cookie ? { Cookie: cookie } : {}),
          ...(value === undefined ? {} : { "Content-Type": "application/json" }),
          ...headers,
        },
        ...(value === undefined ? {} : { body: JSON.stringify(value) }),
      });
      return {
        status: response.status,
        session: response.headers.get("set-cookie"),
        cookies: response.headers.getSetCookie(),
        location: response.headers.get("location"),
        cacheControl: response.headers.get("cache-control"),
        data: response.headers.get("content-type")?.startsWith("audio/")
          ? Buffer.from(await response.arrayBuffer())
          : response.status === 204 || response.status >= 300 && response.status < 400 ? null : await response.json(),
      };
    },
    async close() { await new Promise((resolve, reject) => app.close((error) => error ? reject(error) : resolve())); },
  };
}

test("account registration, independent persistent progress, conflicts, logout, and deletion", async () => {
  const directory = await mkdtemp(join(tmpdir(), "lingora-api-"));
  const filename = join(directory, "lingora.sqlite");
  let api = await start({ filename, environment: {} });
  try {
    assert.equal((await api.call("/progress")).status, 401);
    assert.equal((await api.call("/auth/register", "POST", { ...credentials, password: "short" })).status, 400);
    assert.equal((await api.call("/auth/register", "POST", credentials, null, { Origin: "https://other.test" })).status, 403);
    const registration = await api.call("/auth/register", "POST", credentials);
    assert.equal(registration.status, 201);
    assert.ok(registration.session.includes("HttpOnly") && registration.session.includes("SameSite=Strict"));
    assert.deepEqual(Object.keys(registration.data.user).sort(), ["email", "emailVerified", "id", "name"]);
    const session = registration.session.split(";")[0];
    assert.equal((await api.call("/auth/register", "POST", credentials)).status, 409);
    assert.equal((await api.call("/auth/login", "POST", { ...credentials, password: "incorrect" })).status, 401);
    assert.deepEqual((await api.call("/progress", "GET", undefined, session)).data, { state: null, revision: 0 });
    const state = { completed: { kn: ["kn-l1"], ja: [] }, displayMode: "romanisation" };
    assert.equal((await api.call("/progress", "PUT", { state, revision: 0 }, session)).status, 200);
    const conflict = await api.call("/progress", "PUT", { state: {}, revision: 0 }, session);
    assert.equal(conflict.status, 409);
    assert.deepEqual(conflict.data.state, state);
    assert.equal(conflict.data.revision, 1);
    const other = await api.call("/auth/register", "POST", { ...credentials, email: "other@example.com" });
    assert.equal(other.status, 201);
    assert.deepEqual((await api.call("/progress", "GET", undefined, other.session.split(";")[0])).data, { state: null, revision: 0 });

    await api.close();
    api = await start({ filename, environment: {} });
    assert.deepEqual((await api.call("/progress", "GET", undefined, session)).data, { state, revision: 1 });
    assert.equal((await api.call("/auth/logout", "POST", undefined, session)).status, 204);
    assert.equal((await api.call("/progress", "GET", undefined, session)).status, 401);
    const reauthentication = await api.call("/auth/login", "POST", credentials);
    assert.equal(reauthentication.status, 200);
    const newCookie = reauthentication.session.split(";")[0];
    assert.deepEqual((await api.call("/account/export", "GET", undefined, newCookie)).data.progress.state, state);
    assert.equal((await api.call("/account", "DELETE", { password: credentials.password }, newCookie)).status, 204);
    assert.equal((await api.call("/progress", "GET", undefined, newCookie)).status, 401);
    assert.equal((await api.call("/auth/login", "POST", credentials)).status, 401);
  } finally {
    await api.close();
    await rm(directory, { recursive: true, force: true });
  }
});

test("tutor transport, privacy controls, and unconfigured state", async () => {
  const initial = await start({ filename: ":memory:", environment: {} });
  try {
    assert.deepEqual((await initial.call("/tutor/status")).data, { configured: false });
    assert.equal((await initial.call("/auth/request-reset", "POST", { email: credentials.email })).status, 503);
  } finally { await initial.close(); }

  const environment = {
    LINGORA_AI_URL: "https://provider.example.com/v1/chat/completions",
    LINGORA_AI_MODEL: "configured-model",
    LINGORA_AI_KEY: "test-only-key",
  };
  const api = await start({
    filename: ":memory:", environment,
    fetchProvider(url, request) {
      assert.equal(url.href, environment.LINGORA_AI_URL);
      assert.equal(request.headers.Authorization, "Bearer test-only-key");
      const payload = JSON.parse(request.body);
      assert.equal(payload.model, environment.LINGORA_AI_MODEL);
      assert.match(payload.messages[0].content, /Japanese/);
      return Promise.resolve(Response.json({ choices: [{ message: { content: "Konnichiwa. Hello." } }] }));
    },
  });
  try {
    assert.deepEqual((await api.call("/tutor/status")).data, { configured: true });
    const input = { language: "ja", mode: "conversation", messages: [{ role: "user", content: "How do I greet someone?" }] };
    assert.equal((await api.call("/tutor/chat", "POST", input)).status, 401);
    const { session } = await api.call("/auth/register", "POST", credentials);
    const cookie = session.split(";")[0];
    assert.equal((await api.call("/tutor/chat", "POST", { ...input, language: "invalid" }, cookie)).status, 400);
    assert.equal((await api.call("/tutor/chat", "POST", { ...input, messages: [{ role: "system", content: "invalid" }] }, cookie)).status, 400);
    assert.deepEqual((await api.call("/tutor/chat", "POST", input, cookie)).data, { reply: "Konnichiwa. Hello." });
    const history = "/tutor/history?language=ja&mode=conversation";
    assert.equal((await api.call(history, "GET", undefined, cookie)).data.messages.length, 2);
    assert.deepEqual((await api.call("/tutor/history?language=kn&mode=conversation", "GET", undefined, cookie)).data, { messages: [] });
    const other = await api.call("/auth/register", "POST", { ...credentials, email: "other@example.com" });
    assert.equal(other.status, 201);
    assert.deepEqual((await api.call(history, "GET", undefined, other.session.split(";")[0])).data, { messages: [] });
    assert.equal((await api.call(history, "DELETE", undefined, cookie)).status, 204);
    assert.deepEqual((await api.call(history, "GET", undefined, cookie)).data, { messages: [] });
  } finally { await api.close(); }
});

test("pronunciation adapter validates audio, limits provider locales, and exposes only upstream feedback", async () => {
  const audioBase64 = Buffer.concat([Buffer.from([0x1a, 0x45, 0xdf, 0xa3]), Buffer.alloc(32)]).toString("base64");
  const sample = { language: "ja", expected: "こんにちは", mimeType: "audio/webm;codecs=opus", audioBase64 };
  let requests = 0;
  const api = await start({
    filename: ":memory:",
    environment: {
      LINGORA_SPEECH_URL: "https://speech.example.com/assess",
      LINGORA_SPEECH_LANGUAGES: "ja",
      LINGORA_SPEECH_PROVIDER: "Configured provider",
      LINGORA_SPEECH_KEY: "test-only-key",
    },
    fetchSpeech(url, request) {
      requests++;
      assert.equal(url.href, "https://speech.example.com/assess");
      assert.equal(request.headers.Authorization, "Bearer test-only-key");
      const data = JSON.parse(request.body);
      assert.deepEqual(data, { ...sample, mimeType: "audio/webm", locale: "ja-JP" });
      return Promise.resolve(Response.json({ feedback: "Provider feedback.", transcript: "こんにちは", ...(requests === 1 ? {} : { score: 105 }) }));
    },
  });
  try {
    assert.deepEqual((await api.call("/pronunciation/status")).data, { configured: true, languages: ["ja"] });
    assert.equal((await api.call("/pronunciation/assess", "POST", sample)).status, 401);
    const result = await api.call("/auth/register", "POST", credentials);
    const cookie = result.session.split(";")[0];
    assert.equal((await api.call("/pronunciation/assess", "POST", { ...sample, audioBase64: "fake" }, cookie)).status, 400);
    assert.equal((await api.call("/pronunciation/assess", "POST", { ...sample, language: "kn" }, cookie)).status, 503);
    const assessment = await api.call("/pronunciation/assess", "POST", sample, cookie);
    assert.equal(assessment.status, 200);
    assert.deepEqual(assessment.data, {
      provider: "Configured provider", feedback: "Provider feedback.", transcript: "こんにちは",
    });
    const invalid = await api.call("/pronunciation/assess", "POST", sample, cookie);
    assert.equal(invalid.status, 502);
    assert.equal(requests, 2);
    const exported = await api.call("/account/export", "GET", undefined, cookie);
    assert(!JSON.stringify(exported.data).includes(audioBase64));
  } finally { await api.close(); }
});

test("email account links verify and reset once, revoking old sessions", async () => {
  const deliveries = [];
  const api = await start({
    filename: ":memory:",
    environment: {
      LINGORA_PUBLIC_ORIGIN: "https://lingora.example.com",
      LINGORA_MAIL_WEBHOOK: "https://mailer.example.com/lingora",
      LINGORA_MAIL_KEY: "test-only-key",
    },
    fetchMail(url, request) {
      assert.equal(url.href, "https://mailer.example.com/lingora");
      assert.equal(request.headers.Authorization, "Bearer test-only-key");
      deliveries.push(JSON.parse(request.body));
      return Promise.resolve(new Response(null, { status: 204 }));
    },
  });
  try {
    assert.deepEqual((await api.call("/auth/options")).data, { emailDelivery: true });
    const registration = await api.call("/auth/register", "POST", credentials);
    assert.equal(registration.status, 201);
    assert.match(registration.session, /; Secure$/);
    const cookie = registration.session.split(";")[0];
    const extract = (purpose) => {
      const payload = deliveries.findLast((delivery) => delivery.purpose === purpose);
      assert.equal(payload.to, credentials.email);
      const link = new URL(payload.link);
      assert.equal(link.origin, "https://lingora.example.com");
      assert.equal(link.search, "");
      const fragment = new URLSearchParams(link.hash.slice(1));
      assert.equal(fragment.get("accountAction"), purpose);
      return fragment.get("token");
    };
    const verify = extract("verify");
    assert.equal((await api.call("/auth/verify", "POST", { token: verify })).status, 204);
    assert.equal((await api.call("/auth/verify", "POST", { token: verify })).status, 400);
    assert((await api.call("/auth/session", "GET", undefined, cookie)).data.user.emailVerified);
    assert.equal((await api.call("/auth/request-reset", "POST", { email: credentials.email })).status, 202);
    const reset = extract("reset");
    const password = "rotated-test-password";
    assert.equal((await api.call("/auth/reset", "POST", { token: reset, password })).status, 204);
    assert.equal((await api.call("/auth/reset", "POST", { token: reset, password })).status, 400);
    assert.equal((await api.call("/progress", "GET", undefined, cookie)).status, 401);
    assert.equal((await api.call("/auth/login", "POST", credentials)).status, 401);
    assert.equal((await api.call("/auth/login", "POST", { ...credentials, password })).status, 200);
  } finally { await api.close(); }
});

test("Google OAuth binds browser, state, signed identity, nonce, and PKCE before creating a session", async () => {
  const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const clientId = "client-id.example";
  const origin = "https://lingora.example.com";
  const keyId = "test-rsa";
  const publicJwk = { ...publicKey.export({ format: "jwk" }), kid: keyId, alg: "RS256" };
  const encode = (object) => Buffer.from(JSON.stringify(object)).toString("base64url");
  let browserAuth;
  let exchangeCount = 0;
  const api = await start({
    filename: ":memory:", environment: {
      LINGORA_PUBLIC_ORIGIN: origin,
      LINGORA_GOOGLE_CLIENT_ID: clientId,
      LINGORA_GOOGLE_CLIENT_SECRET: "test-secret",
    },
    async fetchGoogle(url, request) {
      if (url.endsWith("/certs")) {
        return Response.json({ keys: [publicJwk] }, { headers: { "cache-control": "public, max-age=600" } });
      }
      assert.equal(url, "https://oauth2.googleapis.com/token");
      exchangeCount++;
      const params = request.body;
      assert.equal(params.get("client_secret"), "test-secret");
      assert.equal(params.get("redirect_uri"), origin + "/api/auth/google/callback");
      const challenge = createHash("sha256").update(params.get("code_verifier")).digest("base64url");
      assert.equal(challenge, browserAuth.searchParams.get("code_challenge"));
      const now = Math.floor(Date.now() / 1000);
      const claims = {
        iss: "https://accounts.google.com", sub: "verified-subject", aud: clientId, iat: now, exp: now + 3600,
        nonce: params.get("code") === "bad-nonce" ? "wrong-nonce" : browserAuth.searchParams.get("nonce"),
        email: "google-learner@example.com", email_verified: true, name: "Google Learner",
      };
      const message = encode({ alg: "RS256", kid: keyId }) + "." + encode(claims);
      const signature = sign("RSA-SHA256", Buffer.from(message), privateKey).toString("base64url");
      return Response.json({ id_token: message + "." + signature });
    },
  });
  try {
    assert.deepEqual((await api.call("/auth/options")).data, { emailDelivery: false, googleSignIn: true });
    const begin = async () => {
      const result = await api.call("/auth/google/start", "GET", undefined, undefined, {}, "manual");
      assert.equal(result.status, 302);
      assert.match(result.session, /SameSite=Lax;.*Secure/);
      browserAuth = new URL(result.location);
      assert.equal(browserAuth.hostname, "accounts.google.com");
      assert.equal(browserAuth.searchParams.get("code_challenge_method"), "S256");
      const callback = (code) => "/auth/google/callback?" + new URLSearchParams({ code, state: browserAuth.searchParams.get("state") });
      return { callback, cookie: result.session.split(";")[0] };
    };
    const finish = (path, cookie) => api.call(path, "GET", undefined, cookie, {}, "manual");

    const first = await begin();
    const unbound = await finish(first.callback("good"));
    assert.match(unbound.location, /googleSignInError/);
    assert.equal(exchangeCount, 0);
    const nonce = await finish(first.callback("bad-nonce"), first.cookie);
    assert.match(nonce.location, /googleSignInError/);
    const replay = await finish(first.callback("good"), first.cookie);
    assert.match(replay.location, /googleSignInError/);
    assert.equal(exchangeCount, 1);

    const second = await begin();
    const result = await finish(second.callback("good"), second.cookie);
    assert.equal(result.status, 303);
    assert.equal(result.location, "/");
    const session = result.cookies.find((cookie) => cookie.startsWith("lingora_session=")).split(";")[0];
    const { user } = (await api.call("/auth/session", "GET", undefined, session)).data;
    assert.equal(user.email, "google-learner@example.com");
    assert(user.emailVerified);
    assert.equal(user.authMethod, "google");
    assert.equal((await api.call("/progress", "GET", undefined, session, { "X-Lingora-Account": "wrong-account" })).status, 401);
    assert.equal((await api.call("/account", "DELETE", {}, session)).status, 204);
  } finally { await api.close(); }
});

test("speech synthesis protects the provider, validates audio, and serves uncached bytes", async () => {
  const audio = Buffer.alloc(60);
  audio.write("RIFF", 0);
  audio.write("WAVE", 8);
  let calls = 0;
  const api = await start({
    filename: ":memory:",
    environment: { LINGORA_TTS_URL: "https://tts.example.com/speak", LINGORA_TTS_LOCALES: "ja-JP, kn-IN", LINGORA_TTS_KEY: "unit-test-key" },
    fetchSynthesis(url, request) {
      calls++;
      assert.equal(url.href, "https://tts.example.com/speak");
      assert.equal(request.headers.Authorization, "Bearer unit-test-key");
      assert.equal(request.redirect, "error");
      assert.deepEqual(JSON.parse(request.body), { text: "Lesson phrase.", locale: "ja-JP", slow: true });
      if (calls === 1) return Response.json({ error: "Not audio" });
      if (calls === 2) return new Response(Buffer.alloc(60), { headers: { "Content-Type": "audio/wav" } });
      if (calls === 3) return new Response(Buffer.alloc(2 * 1024 * 1024 + 1), { headers: { "Content-Type": "audio/wav" } });
      return new Response(audio, { headers: { "Content-Type": "audio/wav" } });
    },
  });
  try {
    assert.deepEqual((await api.call("/speech/status")).data, { configured: true, locales: ["ja-JP", "kn-IN"] });
    const input = { text: " Lesson phrase. ", locale: "ja-JP", slow: true };
    assert.equal((await api.call("/speech/synthesize", "POST", input)).status, 401);
    const user = await api.call("/auth/register", "POST", credentials);
    const cookie = user.session.split(";")[0];
    assert.equal((await api.call("/speech/synthesize", "POST", input, cookie, { "X-Lingora-Account": "another" })).status, 401);
    assert.equal((await api.call("/speech/synthesize", "POST", input, cookie, { Origin: "https://other.test" })).status, 403);
    assert.equal((await api.call("/speech/synthesize", "POST", { ...input, text: "x".repeat(601) }, cookie)).status, 400);
    assert.equal((await api.call("/speech/synthesize", "POST", { ...input, locale: "ta-IN" }, cookie)).status, 503);
    assert.equal(calls, 0);
    for (let attempt = 0; attempt < 3; attempt++) {
      assert.equal((await api.call("/speech/synthesize", "POST", input, cookie)).status, 502);
    }
    const success = await api.call("/speech/synthesize", "POST", input, cookie);
    assert.equal(success.status, 200);
    assert.equal(success.cacheControl, "no-store");
    assert.deepEqual(success.data, audio);
  } finally { await api.close(); }

  const missing = await start({ filename: ":memory:", environment: {} });
  try {
    assert.deepEqual((await missing.call("/speech/status")).data, { configured: false, locales: [] });
  } finally { await missing.close(); }
});
