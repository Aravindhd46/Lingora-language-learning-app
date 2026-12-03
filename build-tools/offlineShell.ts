import fs from "node:fs";
import { createHash } from "node:crypto";
import type { Plugin } from "vite";

export function offlineShell(): Plugin {
  return {
    name: "lingora-offline-shell",
    apply: "build",
    enforce: "post",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const worker = fs.readFileSync(new URL("./service-worker.js", import.meta.url), "utf8");
        const files = [...Object.keys(bundle), "favicon.png", "manifest.webmanifest",
          "assets/lingora-companion.png", "assets/lingora-192.png", "assets/lingora-512.png"];
        const hash = createHash("sha256").update(worker);
        for (const [name, entry] of Object.entries(bundle)) {
          hash.update(name).update(entry.type === "chunk" ? entry.code : entry.source);
        }
        for (const name of files.filter((name) => !bundle[name])) {
          hash.update(fs.readFileSync(new URL("../public/" + name, import.meta.url)));
        }
        this.emitFile({
          type: "asset",
          fileName: "sw.js",
          source: `const CACHE_NAME = "lingora-shell-${hash.digest("hex").slice(0, 16)}";\nconst SHELL = ${JSON.stringify(files)};\n${worker}`,
        });
      },
    },
  };
}
