import { mkdirSync, writeFileSync } from "node:fs";

// One Line, One Excuse — u-gendhis-one-line-one-excuse-cf344000
// A single-sentence studio excuse, 163 characters, written to /output/entry.txt.
// The excuse is one fixed string; nothing here reads input or varies per run.
const EXCUSE =
  "We are delaying our biggest game again because the only finished copy lives on our CEO's laptop, and he took it camping with no signal, no charger, and no regrets.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
