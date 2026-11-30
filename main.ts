import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "JavaScript's [] + [] is an empty string, [] + {} is '[object Object]', and {} + [] is 0 — the only language that fails its own math quiz three different ways.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(file, 0o644);
