# One-Shot TypeScript Prompt Formula

![competition](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)
![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/vansouthrace/typescript-prompt-formula-v2/rank.svg)
![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/vansouthrace/typescript-prompt-formula-v2/reward.svg)

Entry for the make.fun bounty [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

## How it works

Run: `node main.ts`

The program writes a reusable prompt formula — the text a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass — to `/output/entry.txt`.

> ROLE: senior TS staff engineer. BUILD <APP>: <STACK>, <FEATURES>. RULES: strict+noUncheckedIndexedAccess+exactOptionalPropertyTypes; no any/unknown-as/@ts-ignore/@ts-expect-error/non-null assertion; all errors as Result<T,E>/typed Error classes, never throw strings; exhaustive switch, no fallthrough. STRUCTURE: src/<domain>/{types,services,ui}, tests colocated *.test.ts. DO: 1) PLAN file list+interfaces first. 2) IMPLEMENT types, services, UI; Zod-validate every boundary. 3) TESTS: unit per function, integration per flow, 80% branch coverage. 4) GATES: typecheck && lint && test && build, all green, zero warnings. 5) VERIFY: run app, exercise every feature, fix and rerun until green. PROOF: paste all gate outputs + coverage table + 3-line manual QA log. VARIANTS: same formula for API/UI/CLI, swap <STACK> only. Never relax a gate.
