// Bald Stump by the Sink — one line from a houseplant that has given up.
// Gate: /output/entry.txt, UTF-8, one line, 1-160 characters (this line is 145).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I quit. You sent my cuttings to 12 coworkers in silk ribbons and name tags, left my bald stump by the marble sink, and called it sharing the joy.";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(`wrote ${line.length} characters to ${outputDir}/entry.txt`);
