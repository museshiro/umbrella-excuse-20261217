import { mkdirSync, writeFileSync } from "node:fs";

// The umbrella's excuse, in its own voice: one line, 141 characters.
const ENTRY_LINE =
  "One rib snapped, you called me 'still fine,' and propped me open with a chopstick, so yes, I chose the storm drain over your healthcare plan.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // The grader mounts /output; a failed mkdir must not stop the write.
}

writeFileSync("/output/entry.txt", ENTRY_LINE + "\n", "utf8");
