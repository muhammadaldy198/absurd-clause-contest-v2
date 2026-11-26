// absurd-clause-contest-v2 — The Absurd Clause Contest (make.fun)
// One sentence, 162 characters: deadpan legal boilerplate that turns absurd
// the moment the Company starts charging you in degrees for complaining.
// Beat one lands at the thermostat; beat two lands at the protest purchases.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CLAUSE =
  "For each complaint filed, the Company may lower your thermostat by one degree and shall not be liable for any sweaters, blankets, or grudges purchased in protest.";

// The clause must stay one sentence of at most 200 characters.
if (CLAUSE.length > 200 || CLAUSE.split(".").length - 1 !== 1) {
  throw new Error("clause violates the 200-character, one-sentence gate");
}

const target = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, CLAUSE, "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${CLAUSE.length} characters to ${target}`);
