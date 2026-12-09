// One line, one whole story: a character, a turn, and an ending that lands.
// Grandma's hidden hundred-dollar bills turn a birthday ritual into a
// mourning ritual; "crying twice" reframes every word before it — grief
// for her, and gratitude for the love she kept mailing.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Grandma hid a hundred dollars in every birthday card, so when she died, we spent a week opening envelopes and crying twice.";

// The gate allows 1 to 240 characters; this line is 123.
if (line.length < 1 || line.length > 240) {
  throw new Error(`entry is ${line.length} characters, outside the 1-240 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
