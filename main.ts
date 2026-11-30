import { mkdirSync, writeFileSync } from "node:fs";

const entry = "My last commit fixed the flaky test so well it now fails punctually at midnight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
