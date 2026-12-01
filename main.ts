import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Programmer horoscope: Mercury is in production, so every bug is retrograde's fault - you will merge at 5:59 PM, CI shows green like a lying friend, and by 6:04 you ship the same fix twice while Git blames a coworker who left the company in 2024.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + " (" + ENTRY_TEXT.length + " chars)");
