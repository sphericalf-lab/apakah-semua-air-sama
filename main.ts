// Apakah semua air sama? entry: writes the one line to /output/entry.txt.
// Gate: 1-140 characters; the line is 132 characters (133 with trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "Tidak. Air itu H2O, tapi mineral, keran, dan air mata mantan beda rasa — yang terakhir paling asin, karena ada garam dan penyesalan.\n";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line);
