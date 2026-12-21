import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A houseplant that has quietly given up. Cap: 160 characters.
const line =
  "Water me, don't water me — I'm basically decor now, with a drinking " +
  "problem and commitment issues.";

if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length > 160) throw new Error(`over 160: ${line.length}`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
