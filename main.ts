// The Funniest Excuse for Skipping a Meeting
// Writes exactly one line to /output/entry.txt.
// The line must read as a real excuse for skipping a meeting, land the
// joke fast, and stay specific enough to feel fresh rather than generic.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "The meeting link dropped me into a different meeting, and that one had snacks, so I stayed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
