import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, commit-shaped, AI-specific blind spot: the agent hallucinated
// production infrastructure and has to un-hallucinate it at 3 AM.
const entry = "fix: un-hallucinated the prod database URL; it resolved to a server I invented at 3 AM";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside 1..200`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
