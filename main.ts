import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "I came to Indonesia for a week and stayed a month \u2014 Ubud's rice terraces at dawn will do that to you, and so will the $2 nasi goreng.";

function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

writeEntry(ENTRY_LINE);
