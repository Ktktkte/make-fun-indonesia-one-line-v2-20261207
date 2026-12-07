import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One vivid line promoting Indonesia: a concrete Bromo dawn scene,
// one place + one sensory detail + the booking urge.
function buildLine(): string {
  const place = "Bromo's rim at 4 a.m.";
  const sensory =
    "the sea of mist burns off and a warung owner hands you sweet hot coffee";
  const urge = "one sip and you'll be pricing flights back before you've even left";
  return `Stand on ${place} as ${sensory} — ${urge}.`;
}

const LINE = buildLine();

// The entry must be exactly one line, 1–280 UTF-8 chars.
if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error(`entry line invalid: ${LINE.length} chars`);
}

const HERE = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(HERE, "output");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
