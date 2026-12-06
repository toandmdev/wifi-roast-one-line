// One Line, No Mercy: Roast Your Wi-Fi. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My Wi-Fi has five bars in the bathroom and none at my desk, so the router clearly believes all my work should be done sitting down.";

// The gate: UTF-8 text of 1 to 180 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 180 || line.trim() === "") {
  throw new Error(`entry must be 1-180 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
