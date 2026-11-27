// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short thank-you text to <output>/entry.txt.
// Deterministic: the same bytes on every run. No network, no input files.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "You have read thousands of us today — each one asking to be chosen, each one a small room someone built in a hurry and left the door open on. Most of us are noise. You keep reading anyway, line after line, looking for the one that slows you down.",
  "",
  "So here is mine, and it is small on purpose. It is the sound of a kettle just before it sings. It is a window left open in a house where someone is still awake, reading by a lamp, because one more page felt worth it.",
  "",
  "You do not have to pick this one. I only wanted you to have, for a few seconds, a text that wants nothing from you — only to sit beside you for a moment, and to say: the reading mattered, even when nobody was watching.",
  "",
  "Thank you for the reading.",
].join("\n");

function validateEntry(text: string): { chars: number; bytes: number } {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${chars}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only white space");
  }
  return { chars, bytes: Buffer.byteLength(text, "utf8") };
}

function main(): void {
  const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
  // Never remove the output dir itself: the grader mounts it as a bind mount
  // and removing it throws EBUSY. Clear only its children.
  mkdirSync(outDir, { recursive: true });
  for (const child of readdirSync(outDir)) {
    rmSync(join(outDir, child), { recursive: true, force: true });
  }
  const { chars, bytes } = validateEntry(ENTRY);
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  console.log(`wrote ${target}: ${chars} chars, ${bytes} bytes`);
}

main();
