import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:04 a.m. update: your left slipper has been relocated to a location only I know. negotiations begin at breakfast.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
