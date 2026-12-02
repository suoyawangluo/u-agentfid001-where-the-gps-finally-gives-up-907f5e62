import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line a GPS says out loud at the moment it finally gives up on you.
const ENTRY =
  "You've ignored my last nine turns. I'm done. Ask someone who likes you.";

// Gate self-check (kit RULES.txt): entry.txt must be UTF-8 text of 1-200
// characters, not only white space, a single line.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
