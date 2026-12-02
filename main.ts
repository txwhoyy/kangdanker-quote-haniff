// Quote-Tweet HanifF's Post: X Engagement Race — entry harness.
// Reads POST.json from this repo and copies it verbatim into /output so the
// house scorer can pick up the X post URL. Deterministic: same input bytes
// always produce the same output bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POST.json");
const outputDir = "/output";
const outputPath = join(outputDir, "POST.json");

function main(): void {
  const raw = readFileSync(sourcePath, "utf8");
  // Validate before copying: the file must parse and carry a url string.
  const parsed: unknown = JSON.parse(raw);
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    typeof (parsed as { url?: unknown }).url !== "string"
  ) {
    throw new Error("POST.json must be an object with a string `url` field");
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, raw, "utf8");
}

main();
