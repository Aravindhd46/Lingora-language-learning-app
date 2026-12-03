import { createSynthesisProvider, parseSynthesis } from "./synthesis.mjs";
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { randomUUID } from "node:crypto";
import { openDatabase, transaction } from "./database.mjs";
import { assessmentBodyLimit, createAssessmentProvider, parseAssessment } from "./assessment.mjs";
import { createGoogleAuth, googleCookie } from "./google.mjs";
import { createMail } from "./mail.mjs";
import { createTutor, parseTutor, parseTutorScope } from "./tutor.mjs";
import { checkPassword, createRateLimiter, digest, hashPassword, HttpError, sessionCookie, sessionToken, token } from "./security.mjs";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const sessionSeconds = 7 * 86400;
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json", ".webmanifest": "application/manifest+json",
  ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".webp": "image/webp",
  ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".wav": "audio/wav",
};

function send(response, status, payload) {
  response.setHeader("Cache-Control", "no-store");
  if (payload === undefined) {
    response.writeHead(status).end();
    return;
  }
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" }).end(JSON.stringify(payload));
}

async function body(request, maximum = 32000) {
  if (request.headers["content-type"]?.split(";")[0].trim().toLowerCase() !== "application/json") {
    throw new HttpError(415, "Send application/json.");
  }
  if (Number(request.headers["content-length"]) > maximum) throw new HttpError(413, "The request is too large.");
  let received = 0;
  const chunks = [];
  // Keep the socket writable long enough to send 413 when a chunk exceeds the limit.
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    received += chunk.length;
    if (received > maximum) {
      request.resume();
      throw new HttpError(413, "The request is too large.");
    }
    chunks.push(chunk);
  }
  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!parsed || Array.isArray(parsed) || typeof parsed !== "object") throw new Error();
    return parsed;
  } catch {
    throw new HttpError(400, "Send a valid JSON object.");
  }
}

function emailAddress(value) {
  const email = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new HttpError(400, "Enter a valid email address.");
  }
  return email;
}

function passwordValue(value, minimum = 1) {
  if (typeof value !== "string" || [...value].length < minimum || [...value].length > 128) {
    throw new HttpError(400, minimum === 12 ? "Use a password of 12–128 characters." : "Enter your password.");
  }
  return value;
}

function publicUser(user) {
  return user && {
    id: user.id, name: user.name, email: user.email, emailVerified: !!user.email_verified,
    ...(user.google_subject ? { authMethod: "google" } : {}),
  };
}

async function staticFile(request, response, path, directory) {
  if (!["GET", "HEAD"].includes(request.method)) return false;
  const filePath = path === "/" ? "index.html" : decodeURIComponent(path.slice(1));
  if (filePath.split(/[\\/]/).some((part) => !part || part.startsWith(".") || part.includes(":"))) return false;
  const filename = resolve(directory, filePath);
  const subpath = relative(directory, filename);
  if (isAbsolute(subpath) || subpath.startsWith("..") || !types[extname(filename)]) return false;
  const file = await stat(filename).catch(() => null);
  if (!file?.isFile()) return false;
  response.writeHead(200, {
    "Content-Type": types[extname(filename)],
    "Content-Length": file.size,
    "Cache-Control": subpath.startsWith("assets") && /[-_][A-Za-z0-9]{8,}\./.test(filename)
      ? "public, max-age=31536000, immutable" : "no-cache",
  });
  if (request.method === "HEAD") response.end();
  else createReadStream(filename).on("error", () => response.destroy()).pipe(response);
  return true;
}

export function createLingoraServer({ environment = process.env, filename, webRoot, fetchProvider, fetchSpeech, fetchSynthesis, fetchMail, fetchGoogle } = {}) {
  const configuredOrigin = environment.LINGORA_PUBLIC_ORIGIN ? new URL(environment.LINGORA_PUBLIC_ORIGIN).origin : null;
  const production = environment.NODE_ENV === "production";
  if (production && !configuredOrigin?.startsWith("https://")) {
    throw new Error("Production requires an HTTPS LINGORA_PUBLIC_ORIGIN.");
  }
  const db = openDatabase(filename ?? environment.LINGORA_DB ?? join(projectRoot, "data", "lingora.sqlite"));
  let tutor;
  let emailDelivery;
  let assessment;
  let synthesis;
  let google;
  try {
    tutor = createTutor(environment, fetchProvider);
    emailDelivery = createMail(environment, fetchMail);
    assessment = createAssessmentProvider(environment, fetchSpeech);
    synthesis = createSynthesisProvider(environment, fetchSynthesis);
    google = createGoogleAuth(db, environment, fetchGoogle);
  } catch (error) {
    db.close();
    throw error;
  }
  const directory = resolve(webRoot ?? join(projectRoot, "dist"));
  const secureCookie = configuredOrigin?.startsWith("https://") ?? false;
  const rateLimit = createRateLimiter();

  db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(Date.now());
  db.prepare("DELETE FROM account_tokens WHERE expires_at <= ?").run(Date.now());

  function currentUser(request) {
    const session = sessionToken(request);
    if (!session) return null;
    return db.prepare(`
      SELECT users.*, sessions.authenticated_at FROM sessions JOIN users ON users.id = sessions.user_id
      WHERE sessions.id = ? AND sessions.expires_at > ?
    `).get(session, Date.now()) ?? null;
  }

  function member(request) {
    const user = currentUser(request);
    if (!user || (request.headers["x-lingora-account"] && request.headers["x-lingora-account"] !== user.id)) {
      throw new HttpError(401, "Sign in to continue.");
    }
    return user;
  }

  function setSession(request, response, user) {
    const old = sessionToken(request);
    const value = token();
    const now = Date.now();
    transaction(db, () => {
      if (old) db.prepare("DELETE FROM sessions WHERE id = ?").run(old);
      db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(now);
      db.prepare("INSERT INTO sessions(id, user_id, expires_at, authenticated_at) VALUES (?, ?, ?, ?)")
        .run(digest(value), user.id, now + sessionSeconds * 1000, now);
    });
    response.appendHeader("Set-Cookie", sessionCookie(value, sessionSeconds, secureCookie));
  }

  function loadState(id) {
    const record = db.prepare("SELECT state_json, revision FROM learning_progress WHERE user_id = ?").get(id);
    return record ? { state: JSON.parse(record.state_json), revision: record.revision } : { state: null, revision: 0 };
  }

  async function issueAccountToken(user, purpose) {
    const value = token();
    const expiration = Date.now() + (purpose === "reset" ? 30 * 60 : 86400) * 1000;
    db.prepare(`
      INSERT INTO account_tokens VALUES (?, ?, ?, ?)
      ON CONFLICT(user_id, purpose) DO UPDATE SET id = excluded.id, expires_at = excluded.expires_at
    `).run(digest(value), user.id, purpose, expiration);
    await emailDelivery(user.email, purpose, value);
  }

  function consumeToken(value, purpose) {
    if (typeof value !== "string" || !/^[\w-]{43}$/.test(value)) throw new HttpError(400, "This account link is invalid or expired.");
    const result = db.prepare("DELETE FROM account_tokens WHERE id = ? AND purpose = ? AND expires_at > ? RETURNING user_id")
      .get(digest(value), purpose, Date.now());
    if (!result) throw new HttpError(400, "This account link is invalid or expired.");
    return result.user_id;
  }

  const server = createServer({ requestTimeout: 12000, headersTimeout: 8000 }, async (request, response) => {
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Referrer-Policy", "no-referrer");
    response.setHeader("X-Frame-Options", "DENY");
    response.setHeader("Permissions-Policy", "camera=(), geolocation=(), microphone=(self)");
    if (secureCookie) response.setHeader("Strict-Transport-Security", "max-age=31536000");
    try {
      const host = request.headers.host;
      const localHost = /^(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?$/i.test(host ?? "");
      if (!localHost && (!configuredOrigin || host !== new URL(configuredOrigin).host)) {
        throw new HttpError(421, "Host is not configured for Lingora.");
      }
      const parsed = new URL(request.url, "http://lingora.local");
      const path = parsed.pathname;
      if (!path.startsWith("/api/")) {
        if (!await staticFile(request, response, path, directory)) send(response, 404, { error: "Not found." });
        return;
      }
      const method = request.method;
      if (method !== "GET") {
        const origin = request.headers.origin;
        const allowedOrigin = configuredOrigin ?? "http://" + request.headers.host;
        if (request.headers["sec-fetch-site"] === "cross-site" || (origin && origin !== allowedOrigin)) {
          throw new HttpError(403, "Requests must come from Lingora.");
        }
      }
      const ip = request.socket.remoteAddress ?? "unknown";
      const route = method + " " + path;
      if (route === "GET /api/health") return send(response, 200, { ok: true });
      if (route === "GET /api/auth/session") return send(response, 200, { user: publicUser(currentUser(request)) });
      if (route === "GET /api/auth/options") {
        return send(response, 200, { emailDelivery: !!emailDelivery, ...(google ? { googleSignIn: true } : {}) });
      }
      if (route === "GET /api/auth/google/start") {
        if (!google) throw new HttpError(503, "Google sign-in is not configured.");
        rateLimit("google-start:" + ip, 20, 900);
        const start = google.begin();
        response.writeHead(302, { Location: start.url, "Set-Cookie": start.cookie, "Cache-Control": "no-store" }).end();
        return;
      }
      if (route === "GET /api/auth/google/callback") {
        if (!google) throw new HttpError(503, "Google sign-in is not configured.");
        rateLimit("google-finish:" + ip, 20, 900);
        response.setHeader("Cache-Control", "no-store");
        response.setHeader("Set-Cookie", googleCookie("", secureCookie, 0));
        try {
          const identity = await google.finish(request, parsed.searchParams);
          const user = transaction(db, () => {
            const linked = db.prepare("SELECT * FROM users WHERE google_subject = ?").get(identity.sub);
            if (linked) return linked;
            const email = emailAddress(identity.email);
            if (db.prepare("SELECT 1 FROM users WHERE email = ?").get(email)) {
              throw new HttpError(409, "An account with this email already exists. Sign in with your password.");
            }
            const id = randomUUID();
            const name = typeof identity.name === "string" && identity.name.trim()
              ? identity.name.trim().slice(0, 80) : email.split("@")[0].slice(0, 80);
            db.prepare("INSERT INTO users(id, name, email, password_hash, email_verified, created_at, google_subject) VALUES (?, ?, ?, ?, 1, ?, ?)")
              .run(id, name, email, "!external", Date.now(), identity.sub);
            return { id };
          });
          setSession(request, response, user);
          response.writeHead(303, { Location: "/" }).end();
        } catch (error) {
          const message = error instanceof HttpError ? error.message : "Google sign-in failed. Try again.";
          response.writeHead(303, { Location: "/#googleSignInError=" + encodeURIComponent(message) }).end();
        }
        return;
      }
      if (route === "POST /api/auth/register") {
        rateLimit("register:" + ip, 10, 3600);
        const value = await body(request);
        const email = emailAddress(value.email);
        const password = passwordValue(value.password, 12);
        const name = typeof value.name === "string" ? value.name.trim() : "";
        if (!name || name.length > 80) throw new HttpError(400, "Enter a name of up to 80 characters.");
        const user = { id: randomUUID(), name, email, email_verified: 0 };
        const passwordHash = await hashPassword(password);
        const result = db.prepare("INSERT INTO users(id, name, email, password_hash, email_verified, created_at) VALUES (?, ?, ?, ?, 0, ?) ON CONFLICT(email) DO NOTHING")
          .run(user.id, name, email, passwordHash, Date.now());
        if (!result.changes) throw new HttpError(409, "An account could not be created with that email.");
        if (emailDelivery) await issueAccountToken(user, "verify").catch(() => null);
        setSession(request, response, user);
        return send(response, 201, { user: publicUser(user) });
      }
      if (route === "POST /api/auth/login") {
        const value = await body(request);
        const email = emailAddress(value.email);
        rateLimit("login-ip:" + ip, 35, 900);
        rateLimit("login-account:" + email, 8, 900);
        const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
        if (!await checkPassword(passwordValue(value.password), user?.password_hash)
          || db.prepare("SELECT password_hash FROM users WHERE id = ?").get(user.id)?.password_hash !== user.password_hash) {
          throw new HttpError(401, "The email or password is incorrect.");
        }
        setSession(request, response, user);
        return send(response, 200, { user: publicUser(user) });
      }
      if (route === "POST /api/auth/logout") {
        const session = sessionToken(request);
        if (session) db.prepare("DELETE FROM sessions WHERE id = ?").run(session);
        response.setHeader("Set-Cookie", sessionCookie("", 0, secureCookie));
        return send(response, 204);
      }
      if (route === "POST /api/auth/request-reset") {
        if (!emailDelivery) throw new HttpError(503, "Password reset email is not configured.");
        rateLimit("reset:" + ip, 8, 900);
        const email = emailAddress((await body(request)).email);
        rateLimit("reset-account:" + email, 3, 900);
        const user = db.prepare("SELECT id, email FROM users WHERE email = ? AND google_subject IS NULL").get(email);
        if (user) void issueAccountToken(user, "reset").catch(() => null);
        return send(response, 202, { message: "If the address is registered, a reset link will be sent." });
      }
      if (route === "POST /api/auth/reset") {
        rateLimit("change:" + ip, 12, 900);
        const value = await body(request);
        if (typeof value.token !== "string" || !/^[\w-]{43}$/.test(value.token)
          || !db.prepare("SELECT 1 FROM account_tokens WHERE id = ? AND purpose = 'reset' AND expires_at > ?")
            .get(digest(value.token), Date.now())) throw new HttpError(400, "This account link is invalid or expired.");
        const passwordHash = await hashPassword(passwordValue(value.password, 12));
        transaction(db, () => {
          const user = consumeToken(value.token, "reset");
          db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(passwordHash, user);
          db.prepare("DELETE FROM sessions WHERE user_id = ?").run(user);
        });
        response.setHeader("Set-Cookie", sessionCookie("", 0, secureCookie));
        return send(response, 204);
      }
      if (route === "POST /api/auth/send-verification") {
        const user = member(request);
        if (!emailDelivery) throw new HttpError(503, "Verification email is not configured.");
        rateLimit("verify-send:" + user.id, 4, 3600);
        if (!user.email_verified) await issueAccountToken(user, "verify");
        return send(response, 204);
      }
      if (route === "POST /api/auth/verify") {
        rateLimit("verify:" + ip, 15, 900);
        const value = await body(request);
        transaction(db, () => {
          const user = consumeToken(value.token, "verify");
          db.prepare("UPDATE users SET email_verified = 1 WHERE id = ?").run(user);
        });
        return send(response, 204);
      }
      if (route === "GET /api/tutor/status") return send(response, 200, { configured: tutor.configured });

      if (route === "GET /api/speech/status") {
        return send(response, 200, { configured: synthesis.configured, locales: synthesis.locales });
      }
      if (route === "POST /api/speech/synthesize") {
        const user = member(request);
        rateLimit("synthesis:" + user.id, 30, 60);
        if (!synthesis.configured) throw new HttpError(503, "Speech synthesis is not configured.");
        const result = await synthesis.synthesize(parseSynthesis(await body(request, 8192)));
        member(request);
        response.writeHead(200, {
          "Cache-Control": "no-store",
          "Content-Type": result.type,
          "Content-Length": result.bytes.length,
        }).end(result.bytes);
        return;
      }
      if (route === "GET /api/pronunciation/status") {
        return send(response, 200, { configured: assessment.configured, languages: assessment.languages });
      }
      if (route === "POST /api/pronunciation/assess") {
        const user = member(request);
        rateLimit("pronunciation:" + user.id, 15, 60);
        if (!assessment.configured) throw new HttpError(503, "Pronunciation assessment is not configured.");
        const input = parseAssessment(await body(request, assessmentBodyLimit));
        const result = await assessment.assess(input);
        if (!currentUser(request)) throw new HttpError(401, "Sign in to continue.");
        return send(response, 200, result);
      }
      const user = member(request);
      if (route === "GET /api/progress") return send(response, 200, loadState(user.id));
      if (route === "PUT /api/progress") {
        rateLimit("progress:" + user.id, 180, 60);
        const { state, revision } = await body(request, 1024 * 1024);
        if (!state || typeof state !== "object" || Array.isArray(state) || !Number.isSafeInteger(revision) || revision < 0) {
          throw new HttpError(400, "Send a progress object with its current revision.");
        }
        const outcome = transaction(db, () => {
          const current = loadState(user.id);
          if (current.revision !== revision) return { conflict: true, ...current };
          const next = revision + 1;
          db.prepare(`
            INSERT INTO learning_progress VALUES (?, ?, ?, ?)
            ON CONFLICT(user_id) DO UPDATE SET state_json = excluded.state_json,
              revision = excluded.revision, updated_at = excluded.updated_at
          `).run(user.id, JSON.stringify(state), next, Date.now());
          return { state, revision: next };
        });
        if (outcome.conflict) {
          return send(response, 409, { error: "Progress changed on another device.", state: outcome.state, revision: outcome.revision });
        }
        return send(response, 200, outcome);
      }
      if (route === "GET /api/account/export") {
        return send(response, 200, {
          user: publicUser(user), progress: loadState(user.id),
          conversations: db.prepare("SELECT language, mode, role, content, created_at FROM tutor_messages WHERE user_id = ? ORDER BY id").all(user.id),
        });
      }
      if (route === "DELETE /api/account") {
        rateLimit("delete:" + user.id, 4, 3600);
        const input = await body(request);
        if (user.google_subject) {
          if (Date.now() - user.authenticated_at > 5 * 60 * 1000) {
            throw new HttpError(403, "Sign in with Google again before deleting this account.");
          }
        } else if (!await checkPassword(passwordValue(input.password), user.password_hash)) {
          throw new HttpError(401, "The password is incorrect.");
        }
        const deletion = db.prepare("DELETE FROM users WHERE id = ? AND password_hash = ?").run(user.id, user.password_hash);
        if (!deletion.changes) throw new HttpError(409, "The account changed. Sign in and try again.");
        response.setHeader("Set-Cookie", sessionCookie("", 0, secureCookie));
        return send(response, 204);
      }
      if (route === "GET /api/tutor/history" || route === "DELETE /api/tutor/history") {
        const { mode, language } = parseTutorScope(parsed.searchParams.get("language"), parsed.searchParams.get("mode"));
        if (method === "DELETE") {
          db.prepare("DELETE FROM tutor_messages WHERE user_id = ? AND language = ? AND mode = ?").run(user.id, language, mode);
          return send(response, 204);
        }
        const messages = db.prepare(`
          SELECT role, content FROM tutor_messages WHERE user_id = ? AND language = ? AND mode = ? ORDER BY id DESC LIMIT 100
        `).all(user.id, language, mode).reverse();
        return send(response, 200, { messages });
      }
      if (route === "POST /api/tutor/chat") {
        rateLimit("tutor:" + user.id, 20, 60);
        const input = parseTutor(await body(request, 170000));
        const reply = await tutor.reply(input);
        if (!currentUser(request)) throw new HttpError(401, "Sign in to continue.");
        const now = Date.now();
        transaction(db, () => {
          const append = db.prepare("INSERT INTO tutor_messages(user_id, language, mode, role, content, created_at) VALUES (?, ?, ?, ?, ?, ?)");
          append.run(user.id, input.language, input.mode, "user", input.messages.at(-1).content, now);
          append.run(user.id, input.language, input.mode, "assistant", reply, now);
        });
        return send(response, 200, { reply });
      }
      send(response, 404, { error: "Not found." });
    } catch (error) {
      if (response.destroyed || response.headersSent) return;
      if (error instanceof HttpError) send(response, error.status, { error: error.message });
      else if (error instanceof URIError) send(response, 400, { error: "Invalid request URL." });
      else {
        console.error("Lingora request failed:", error?.code ?? error?.name ?? "unexpected error");
        send(response, 500, { error: "Something went wrong. Try again." });
      }
    }
  });
  server.once("close", () => db.close());
  return server;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const host = process.env.LINGORA_HOST ?? "127.0.0.1";
  const port = Number(process.env.LINGORA_PORT ?? 3001);
  const server = createLingoraServer();
  server.listen(port, host, () => console.log("Lingora backend listening on http://" + host + ":" + port));
  const close = () => server.close();
  process.once("SIGTERM", close);
  process.once("SIGINT", close);
}
