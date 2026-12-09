import { mkdir, writeFile } from "node:fs/promises";

// Draft candidates considered for believability plus a second turn:
// - A GPS reroute past an ex is sharp, but the detour feels staged.
// - An elevator collecting passengers is visual, yet less personal.
// - A cat asleep on the keys is ordinary, sayable, and specific.
// The landlord turn reframes a small delay as an unfair eviction.
const excuse =
  "Sorry I'm late — I left on time, but my cat was asleep on my keys, and moving her felt like evicting a tiny landlord who pays no rent.";

if (excuse.length >= 140) {
  throw new Error(`excuse is ${excuse.length} characters`);
}

let written = false;
for (const target of ["/output/entry.txt", "entry.txt"]) {
  try {
    if (target.startsWith("/output/")) {
      await mkdir("/output", { recursive: true });
    }
    await writeFile(target, excuse, "utf8");
    written = true;
    break;
  } catch {
    // Fall through to the working-directory copy when /output is absent.
  }
}

if (!written) {
  throw new Error("could not write the entry");
}

console.log(`${excuse.length} characters`);
