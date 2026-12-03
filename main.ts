// One-Line Laugh-Off entry: writes one 108-char joke to /output/entry.txt (gate: 1-200 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";
const LINE = "I told my kid the wifi was down so he'd go outside, and now he's asking why the sky doesn't need a password.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log([...LINE].length);
