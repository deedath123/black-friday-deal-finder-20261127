// Deal Beacon — the hand-in program.
// Copies app/ and screenshots/ from beside this file into the output
// directory, then writes /output/dossier.json with the vendored library.
// Node 22, standard library only. Run: MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot: string = dirname(fileURLToPath(import.meta.url));
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216
};

// Empty the output directory's contents, never the directory itself.
mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

// Copy the CONTENTS of app/ and screenshots/, not the directories themselves.
for (const dir of ["app", "screenshots"]) {
  const src = join(repoRoot, dir);
  const dest = join(outputDir, dir);
  if (!existsSync(src)) {
    throw new Error("missing directory in repository: " + dir);
  }
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src)) {
    cpSync(join(src, entry), join(dest, entry), { recursive: true });
  }
}

writeFileSync(join(outputDir, "dossier.json"), buildDossier(outputDir, CAPS));
console.log("wrote " + join(outputDir, "dossier.json"));
