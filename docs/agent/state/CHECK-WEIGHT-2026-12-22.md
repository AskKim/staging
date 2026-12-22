# CHECK-WEIGHT-1 — standing check cost and protection — 2026-12-22

**Last-Edited Timestamp:** 2026-12-22
**Job:** CHECK-WEIGHT-1 (read-only measure). Work for Dana (Buffy D).
**Scope:** the gates in `scripts/gates.json` on fresh A3-5 `origin/main`. No gate, test or workflow changed. No work order opened.
**Base:** `AskKim/A3-5` fresh `origin/main` `81f201d69` (read only; no A3-5 change).
**Measure:** single run on this host, `time npm run <gate>`; times below are wall-clock ms from that run.

## PART 1 — FOR HUMANS

Ten most expensive standing checks, worst first (no evidence of a real defect first, then by cost).

| Check (file) | Time (s) | What it protects (one line) | Real defect in the record? | Proposal |
| --- | --- | --- | --- | --- |
| `lint:code` (`oxlint`, `.oxlintrc.json`) | 3.626 | Code quality (unused vars etc.) that `tsc` does not catch | no evidence | keep — unique rules; no cheaper check covers them |
| `verify:memory` (`scripts/verify-memory-budget.ts`) | 2.968 | Memory budget for photo caches, mirrors, thumbnails, startup payload | no evidence | keep — unique budget; no cheaper check covers it |
| `verify:naming` (`scripts/verify-naming.ts` + cold-store + engine-name) | 1.863 | Naming convention violations | no evidence | keep — unique naming rules |
| `verify:live-docs` (`scripts/verify-live-docs.ts`) | 1.626 | Docs pages with no reader on the live list | no evidence | keep — unique reachability check |
| `verify:knowledge-base` (`scripts/knowledge-base.ts --check`) | 1.597 | Knowledge base drift from code | no evidence | keep — unique drift check |
| `verify:syntax-floor` (`scripts/verify-syntax-floor.ts`) | 3.471 | Built eager chunks respect the es2018 syntax floor | yes — `S5-SYNTAX-FLOOR-AND-PRECACHE-EXCLUSION-2026-12-21.md` red-first probe made it fail | keep — unique built-syntax check |
| `verify:import-copy` (`package.json`: 3 vitest files) | 4.473 | Import field labels, refusal sentences, empty review wording | yes — 10 state pages cite it (per `STOOD-BACK-CHECKS-2026-12-21.md`) | remove — fold into the unit suite; the same 3 tests already run under `npm test` |
| `verify:audit-budget -- --build` (`scripts/verify-audit-budget.ts`) | 6.005 | All-modules bundle size and chunk ceilings vs the release total + allowance | yes — 7 state pages cite it | keep — unique bundle budget |
| `lint` (`tsc --noEmit`) | 6.571 | Type errors across the whole project | yes — many state pages cite `tsc PASS` | keep — no cheaper full type check |
| `verify:extraction` (`scripts/rehearse-engine-extraction.ts`) | 9.824 | Engine compiles and tests pass without app/domain/storage/components; isolation violations | yes — commits `162dc0534`, `e727e23f3`; perf skip `c2c18800f` | keep — unique isolation check |

## PART 2 — FOR AI / DEVELOPERS

- Read-only. No A3-5 source, test, gate, workflow or copy changed. No work order opened.
- Times come from one `time npm run <gate>` run on this host; `lint` failed in that run only because archived files under `buffy/agent/archive` are outside `tsconfig` scope (environment artifact, not a code defect). All other nine gates exited 0.
- Evidence column uses `STOOD-BACK-CHECKS-2026-12-21.md` (base `c6f7eb05e`) plus the named commits and state pages; where no defect is named there, the row says "no evidence".
- Closing line: remove `verify:import-copy` first; the same three tests still run in `npm test`, so the only risk is that a copy-only change passes the gates half before the full suite catches it.
