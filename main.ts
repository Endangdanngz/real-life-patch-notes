// Real-life patch notes (comedy changelog) — one line, written to output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";

const version = "v32.1";
const fixed =
  "Fixed a bug where saying \"one more episode\" at 11 p.m. fast-forwarded my life to 3 a.m.";
const knownIssue =
  "Known issue: willpower.exe has stopped working and refuses to restart before Monday.";

const line = `${version} — ${fixed} ${knownIssue}`;

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
