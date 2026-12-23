// One-line excuse: the cat held the shoes hostage, and the ransom failed.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late, boss: my cat sat on both my warm shoes, ignored three treats and my 9 a.m. meeting, and only moved when I promised him the chair.";

// The gate allows 1-159 characters; a longer plea would void the chair bargain.
if (excuse.length < 1 || excuse.length > 159) {
  throw new Error(`shoe-hostage excuse is ${excuse.length} chars, outside 1-159`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
