import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";

const root = new URL("../../", import.meta.url);
const launcher = spawn(process.execPath, ["build-tools/dev.mjs"], {
  cwd: root,
  env: { ...process.env, LINGORA_HOST: "127.0.0.1", LINGORA_PORT: "3001", LINGORA_DB: ":memory:" },
  stdio: ["ignore", "pipe", "pipe", "ipc"],
  windowsHide: true,
});
const closed = once(launcher, "close");
let log = "";
for (const output of [launcher.stdout, launcher.stderr]) {
  output.setEncoding("utf8");
  output.on("data", (chunk) => { log += chunk; process.stdout.write(chunk); });
}

try {
  const deadline = Date.now() + 20000;
  while ((!log.includes("Lingora backend listening") || !log.includes("ready in")) && launcher.exitCode === null) {
    assert(Date.now() < deadline, "Launcher did not become ready:\n" + log);
    await delay(100);
  }
  assert.equal(launcher.exitCode, null, "Launcher exited before startup:\n" + log);
  const origin = "http://127.0.0.1:8443";
  const page = await fetch(origin, { signal: AbortSignal.timeout(5000) });
  assert.equal(page.status, 200);
  assert.match(await page.text(), /<div id="root">/);
  const health = await fetch(origin + "/api/health", { signal: AbortSignal.timeout(5000) });
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { ok: true });
  const email = "launch-test@example.test";
  const register = await fetch(origin + "/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin },
    body: JSON.stringify({ name: "Launcher Tester", email, password: "launch-test-passphrase" }),
    signal: AbortSignal.timeout(5000),
  });
  assert.equal(register.status, 201, await register.clone().text());
  const cookie = register.headers.get("set-cookie").split(";")[0];
  const session = await fetch(origin + "/api/auth/session", {
    headers: { Cookie: cookie },
    signal: AbortSignal.timeout(5000),
  });
  assert.equal(session.status, 200);
  assert.equal((await session.json()).user.email, email);
  console.log("PASS dev:full at port 8443, backend proxy, registration and session");
} finally {
  if (launcher.connected) launcher.send("shutdown");
  const [code] = await Promise.race([
    closed,
    delay(5000, [null], { ref: false }),
  ]);
  if (code === null) {
    launcher.kill();
    launcher.stdout.destroy();
    launcher.stderr.destroy();
    throw new Error("Launcher did not shut down cleanly.");
  }
}