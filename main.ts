import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the setup and punchline separate without adding whitespace.
const setup = "Sorry, I spent 6:59 rehearsing the perfect beep, panicked at 7:00, and played dead";
const kicker = " — even alarms get stage fright before your boss does.";
const entry = setup + kicker;

if (!entry.trim()) throw new Error("Entry must not be blank");
// Reject newline injection, including CR and Unicode line separators.
if (/[\r\n\u2028\u2029]/u.test(entry)) throw new Error("Entry must be a single line");
if ([...entry].length > 200) throw new Error("Entry must be at most 200 characters");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
