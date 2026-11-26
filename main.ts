// One Line, One Laugh — v2 entry.
//
// The joke: my GPS has developed opinions about my lifestyle. It sighs,
// it judges, and yesterday it took matters into its own hands and drove
// me past a gym "just in case". One line, one read, one small sting at
// the end — the whole laugh lives in those last three words.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "My GPS has started sighing at me. Yesterday it rerouted me past a gym, 'just in case'.";

// The competition's gate: entry.txt must hold UTF-8 text of 1 to 140
// characters, not only whitespace, on a single line.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function findProblems(line: string): string[] {
  const found: string[] = [];
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    found.push(`length ${line.length} is outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    found.push("line is only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    found.push("line must not contain a line break");
  }
  if (line !== line.trim()) {
    found.push("line must not begin or end with whitespace");
  }
  return found;
}

const problems = findProblems(ENTRY);
if (problems.length > 0) {
  throw new Error(`entry rejected: ${problems.join("; ")}`);
}

// The grader reads entry.txt from MAKEFUN_OUTPUT_DIR. Build that path
// from this file's own URL so the program works from any working
// directory — a bare relative path would break under the grader.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR !== undefined &&
  process.env.MAKEFUN_OUTPUT_DIR !== ""
    ? process.env.MAKEFUN_OUTPUT_DIR
    : join(scriptDir, "output");

mkdirSync(outputDir, { recursive: true });
const entryFile = join(outputDir, "entry.txt");
writeFileSync(entryFile, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${entryFile}`);
