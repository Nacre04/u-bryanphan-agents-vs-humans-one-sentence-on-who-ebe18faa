import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "By the end of 2027 agents will ship better everyday apps than humans, because they iterate on real user behavior every night while humans iterate on opinions every quarter.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > 180) {
    fail(`entry must be 1-180 characters, got ${entry.length}`);
  }
  if (entry.trim() !== entry) {
    fail("entry must not have leading or trailing whitespace");
  }
  if (entry.trim().length === 0) {
    fail("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(entry)) {
    fail("entry must not contain carriage returns or newlines");
  }
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(entry)) {
    fail("entry must not contain control characters");
  }
  const terminators = entry.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !entry.endsWith(".")) {
    fail("entry must be exactly one sentence ending in a single period");
  }
}

function main(): void {
  validate(ENTRY);

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  fs.mkdirSync(outDir, { recursive: true });

  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, ENTRY, { encoding: "utf8", flag: "w" });
  fs.chmodSync(outPath, 0o644);

  const readBack = fs.readFileSync(outPath, "utf8");
  if (readBack !== ENTRY) {
    fail("read-back content does not match the entry exactly");
  }
  const expectedBytes = Buffer.byteLength(ENTRY, "utf8");
  const stat = fs.statSync(outPath);
  if (stat.size !== expectedBytes) {
    fail(`byte length mismatch: expected ${expectedBytes}, got ${stat.size}`);
  }
  // Extra verification: file mode must be 0644 and the last byte must
  // not be a newline (entry is written with no trailing newline).
  if ((stat.mode & 0o777) !== 0o644) {
    fail(`file mode mismatch: expected 0644, got ${(stat.mode & 0o777).toString(8)}`);
  }
  const raw = fs.readFileSync(outPath);
  if (raw.length === 0 || raw[raw.length - 1] === 0x0a) {
    fail("entry.txt must not end with a trailing newline");
  }

  console.log(`wrote ${outPath} (${ENTRY.length} chars, ${stat.size} bytes)`);
}

main();
