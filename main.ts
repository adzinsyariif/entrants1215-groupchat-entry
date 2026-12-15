// Entrants entry: hand BOUNTY.json to the grader output folder.
// The named bounty is where people gather; this program only
// validates the manifest and copies it byte for byte.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifestPath = join(here, "BOUNTY.json");

function fail(reason: string): never {
  console.error(`entrants1215: ${reason}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(manifestPath, "utf8");
} catch (err) {
  fail(`cannot read BOUNTY.json beside main.ts: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch (err) {
  fail(`BOUNTY.json is not valid JSON: ${(err as Error).message}`);
}

const bounties = (parsed as { bounties?: unknown })?.bounties;
if (!Array.isArray(bounties) || bounties.length === 0) {
  fail("BOUNTY.json must hold a non-empty bounties array");
}
for (const item of bounties) {
  if (typeof item !== "string" || item.trim() === "") {
    fail("every entry in bounties must be a non-empty string");
  }
}

// A bounty named twice would only count once, so refuse duplicates
// here instead of letting the manifest look larger than it is.
const seen = new Set<string>();
for (const item of bounties as string[]) {
  const key = item.trim().toLowerCase().replace(/\/+$/, "");
  if (seen.has(key)) fail(`duplicate bounty named: ${item}`);
  seen.add(key);
  if (key.includes("://") && !key.includes("make.fun/")) {
    fail(`bounty address is not on make.fun: ${item}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "BOUNTY.json"), raw!);
} catch (err) {
  fail(`cannot write BOUNTY.json to output: ${(err as Error).message}`);
}
