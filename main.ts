import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't vanish, I quit. You only hold me when you're wet, cram me in a closet till my ribs ache, and the wind flips me inside out in public and still makes me feel more wanted.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
