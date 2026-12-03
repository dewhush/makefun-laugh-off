import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I told my kid the wifi was down so he'd go outside, and now he's asking why the sky doesn't need a password.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log([...line].length);
