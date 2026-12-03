import { isAbsolute, join, resolve } from "node:path";
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "My bank flagged my own card for fraud — even the bank doesn't believe I can afford my life.";

if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry must be 1–200 chars, got ${LINE.length}`);
}

const env = process.env.MAKEFUN_OUTPUT_DIR;
const out = env ? (isAbsolute(env) ? env : resolve(process.cwd(), env)) : join(process.cwd(), "out");

mkdirSync(out, { recursive: true });
for (const child of readdirSync(out)) {
  rmSync(join(out, child), { recursive: true, force: true });
}
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(out, "entry.txt")}`);
