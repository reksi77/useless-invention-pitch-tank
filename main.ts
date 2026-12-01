// The Useless Invention Pitch Tank — make.fun bounty
// u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7
//
// One line, 200 characters or fewer, selling a completely useless everyday
// invention to a sharp-tongued TV pitch-panel investor. The pitch below is
// the entry: a named made-up object (the RemoteRemote) with a plain everyday
// job (keeping track of your remotes) that it fails at in the worst possible
// way — by being a remote itself, it can be lost, and losing it loses them
// all. The joke lands on the payoff, the logic follows through, and it
// sounds spoken to the Sharks, confident and a little desperate.
//
// The program writes the pitch deterministically to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Sharks, the RemoteRemote controls all your other remotes, so you'll never lose a remote again \u2014 you'll just lose this one instead, and with it, every remote you own.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(PITCH);
console.log(`(${[...PITCH].length} characters)`);
