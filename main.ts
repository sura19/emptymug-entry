// What Your Empty Mug Texts You at 3 PM
// One text message, first person, from the empty mug begging for a refill.
// The angle: left empty long enough, the mug has acquired a tenant.
// Polished after a first run: "3 PM" spelled as the brief words it,
// tiny curtains for the visual, and "now" so the begging has a deadline
// that pays off on the last word — the lease.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "3 PM. Your empty mug here. A spider moved in, hung tiny curtains, and is measuring for a couch. Refill me now, before he signs the lease.";

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
