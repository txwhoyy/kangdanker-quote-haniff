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

// Validate POST.json's payload and return the post URL it carries.
// The file must be a JSON object whose `url` is a non-empty string that
// parses as an https URL on x.com (a bare host or a look-alike domain
// would hand the scorer a link it cannot read).
function extractPostUrl(parsed: unknown): string {
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("POST.json must be a JSON object");
  }
  const url = (parsed as { url?: unknown }).url;
  if (typeof url !== "string" || url.trim() === "") {
    throw new Error("POST.json must carry a non-empty string `url` field");
  }
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error(`POST.json url is not a valid URL: ${url}`);
  }
  if (parsedUrl.protocol !== "https:" || parsedUrl.hostname !== "x.com") {
    throw new Error(`POST.json url must be an https://x.com link: ${url}`);
  }
  return url;
}

function main(): void {
  const raw = readFileSync(sourcePath, "utf8");
  // Validate before copying so a malformed entry fails loudly here
  // instead of silently handing the scorer an unreadable file.
  extractPostUrl(JSON.parse(raw));
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, raw, "utf8");
}

main();
