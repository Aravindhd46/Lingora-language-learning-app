import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const children = [
  spawn(process.execPath, ["--env-file-if-exists=.env", "server/index.mjs"], { cwd: root, stdio: "inherit" }),
  spawn(process.execPath, ["node_modules/vite/bin/vite.js", "--host", "127.0.0.1", "--port", "8443", "--strictPort"], { cwd: root, stdio: "inherit" }),
];
let terminating = false;
function stop(code) {
  if (terminating) return;
  terminating = true;
  process.exitCode = code;
  if (process.connected) process.disconnect();
  for (const child of children) if (child.exitCode === null) child.kill();
}
for (const child of children) {
  child.once("error", (error) => { console.error(error.message); stop(1); });
  child.once("exit", (code) => stop(code ?? 1));
}
process.once("SIGINT", () => stop(0));
process.once("SIGTERM", () => stop(0));

if (process.send) {
  process.on("message", (message) => {
    if (message === "shutdown") stop(0);
  });
  process.once("disconnect", () => stop(0));
}