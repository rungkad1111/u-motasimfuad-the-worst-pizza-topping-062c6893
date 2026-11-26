import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our new pizza is topped with lukewarm bathwater jelly and one haunted sock — it tastes like a dare, smells like a laundry room, and the crust has filed a complaint.";

if (LINE.length > 200) {
  throw new Error(`Entry too long: ${LINE.length} characters (max 200)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf-8");
