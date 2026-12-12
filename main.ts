// A dying laptop spends its last flicker on one final judgment.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 1%, my flickering screen gives your 47 tabs one last disappointed blink.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
