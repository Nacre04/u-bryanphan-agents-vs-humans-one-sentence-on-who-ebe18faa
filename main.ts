// Agents vs Humans: One Sentence on Who Ships Better Apps.
// Entry program for make.fun (program/v1, Node 22, standard library only).
// It prints one sentence to $OUTPUT_DIR/entry.txt and then proves the file
// on disk holds exactly that sentence, byte for byte.
import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: exactly one sentence, 172 characters, no trailing newline.
const SENTENCE =
  "By the end of 2027 agents will ship better everyday apps than humans, because they iterate on real user behavior every night while humans iterate on opinions every quarter.";

function fail(reason: string): never {
  throw new Error(`entry rejected: ${reason}`);
}

// The sealed scorer only counts a file that is one sentence of 1-180
// characters, so refuse to write anything that would fail its gate.
function validateEntry(text: string): void {
  if (typeof text !== "string" || text.length < 1 || text.length > 180) {
    fail(`length ${text.length} is outside 1-180 characters`);
  }
  if (text.trim().length === 0) {
    fail("entry is only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    fail("entry must be a single line");
  }
  if (text !== text.trim()) {
    fail("entry has leading or trailing whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    fail("entry contains a control character");
  }
  // One sentence means one terminal full stop and no other sentence enders.
  const body = text.slice(0, -1);
  if (!text.endsWith(".") || /[.!?]/.test(body)) {
    fail("entry is not exactly one sentence");
  }
}

validateEntry(SENTENCE);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");
chmodSync(outPath, 0o644);
if ((statSync(outPath).mode & 0o777) !== 0o644) {
  fail("entry.txt does not have mode 0644 after chmod");
}

// Read the file back and demand it match the sentence exactly.
const written = readFileSync(outPath, "utf8");
if (written !== SENTENCE) {
  fail("round-trip check failed: file content differs from the entry");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(SENTENCE, "utf8")) {
  fail("round-trip check failed: byte length differs");
}

console.log(`wrote ${outPath} (${SENTENCE.length} chars, valid)`);
