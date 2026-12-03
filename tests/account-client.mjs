import assert from "node:assert/strict";
import { createServer } from "vite";

const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom" });
const originalFetch = globalThis.fetch;
const json = (data, status = 200) => new Response(JSON.stringify(data), { status });
try {
  const { api, ApiError, isUnreachable } = await vite.ssrLoadModule("/src/account.ts");
  globalThis.fetch = async (path, options) => {
    assert.equal(path, "/api/progress");
    assert.equal(options.credentials, "same-origin");
    assert.equal(options.headers["Content-Type"], "application/json");
    assert.equal(options.method, "PUT");
    assert.equal(options.headers["X-Lingora-Account"], "user-1");
    assert.deepEqual(JSON.parse(options.body), { state: { lessons: 3 }, revision: 4 });
    return json({ state: { lessons: 3 }, revision: 5 });
  };
  assert.equal((await api("/progress", { method: "PUT", body: JSON.stringify({ state: { lessons: 3 }, revision: 4 }) }, "user-1")).revision, 5);

  globalThis.fetch = async () => json({ error: "Out of date" }, 409);
  await assert.rejects(api("/progress"), (error) => error instanceof ApiError && error.status === 409 && error.message === "Out of date");
  globalThis.fetch = async () => new Response(null, { status: 204 });
  assert.equal(await api("/auth/logout", { method: "POST" }), undefined);
  globalThis.fetch = async () => new Response("<html>Host unavailable</html>", { status: 503 });
  await assert.rejects(api("/auth/session"), /Lingora server is unavailable/);
  assert.equal(isUnreachable(new TypeError("Failed to fetch")), true);
  assert.equal(isUnreachable(new ApiError(503, "Unavailable")), true);
  assert.equal(isUnreachable(new ApiError(401, "Sign in")), false);
  assert.equal(isUnreachable(new ApiError(409, "Conflict")), false);
  console.log("Account request, scope and offline failure checks passed.");
} finally {
  globalThis.fetch = originalFetch;
  await vite.close();
}
