import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your prompt was three words, two typos, and a vibe — and then you blamed me for reading your mind wrong.";

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/entry.txt`, LINE, "utf8");
