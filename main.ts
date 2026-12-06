// The 3AM Bounty Joke — one line, no explaining.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "At 3am my agent hunts $2 bounties, fully autonomous — until the Approve button, when it wakes me because it needs an adult.";

function emit(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, entry + "\n", "utf8");
}

emit("/output/entry.txt");
emit("./out/entry.txt");
console.log(entry);
console.log(`(${[...entry].length} characters)`);
