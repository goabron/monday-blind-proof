// Monday blind proof: one small skill, one real receipt.
// The entry text is the receipt runbynobody.com returned for this add-on,
// word for word: a name, a sentence, a score out of 100 and a number.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECEIPT = `RECEIPT_PENDING`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECEIPT + "\n", "utf8");
console.log(RECEIPT);
