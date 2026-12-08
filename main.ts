import { mkdirSync, writeFileSync } from "node:fs";

// One-shot TypeScript prompt formula: the reusable prompt a developer pastes
// to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot.
// Revised to close the gaps a staff engineer would probe: explicit project
// structure, exhaustive switches, no string throws, a manual QA log in the
// proof, and API/UI/CLI variants so the formula adapts without rewriting.
const entry =
  "ROLE: senior TS staff engineer. BUILD <APP>: <STACK>, <FEATURES>. RULES: strict+noUncheckedIndexedAccess+exactOptionalPropertyTypes; no any/unknown-as/@ts-ignore/@ts-expect-error/non-null assertion; all errors as Result<T,E>/typed Error classes, never throw strings; exhaustive switch, no fallthrough. STRUCTURE: src/<domain>/{types,services,ui}, tests colocated *.test.ts. DO: 1) PLAN file list+interfaces first. 2) IMPLEMENT types, services, UI; Zod-validate every boundary. 3) TESTS: unit per function, integration per flow, 80% branch coverage. 4) GATES: typecheck && lint && test && build, all green, zero warnings. 5) VERIFY: run app, exercise every feature, fix and rerun until green. PROOF: paste all gate outputs + coverage table + 3-line manual QA log. VARIANTS: same formula for API/UI/CLI, swap <STACK> only. Never relax a gate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
