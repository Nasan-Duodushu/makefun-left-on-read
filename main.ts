import { mkdirSync, writeFileSync } from "node:fs";

// Two batteries, one household, only one of them plugged in.
const chargers = [
  { who: "my phone", where: "charging in the kitchen" },
  { who: "I", where: "emotionally charging on the sofa" },
] as const;

const excuse =
  `I left you on read because ${chargers[0].who} was ${chargers[0].where} ` +
  `and ${chargers[1].who} was ${chargers[1].where}, and only one of us ever reached 100%.`;

if (excuse.length > 200 || excuse.includes("\n")) {
  throw new Error(`excuse out of bounds: ${excuse.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`${excuse.length} chars: ${excuse}`);
