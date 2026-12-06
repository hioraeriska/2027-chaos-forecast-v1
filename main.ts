// The 2027 Chaos Forecast Open — one-line forecast, at most 140 chars.
// A driver at a Fresno gas station, counting quarters at the pump.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PART_A = "Fresno gas station, a driver counts quarters ";
const PART_B = "as the pump hits $9.40: ";
const PART_C = "'I drive people to jobs I can't afford to reach.'";

export const LINE = PART_A + PART_B + PART_C;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.OUTPUT_DIR ??
  "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
