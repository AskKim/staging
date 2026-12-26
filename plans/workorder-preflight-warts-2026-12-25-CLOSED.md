# Preflight warts order: CLOSED

Order: `plans/workorder-preflight-warts-2026-12-25.yaml`, rows R1 to R12. Given by Kim 2026-12-25. Closed 2026-12-26 02:12 CST by Bo.
Every row is done. Each landing is on A3-5 main and passed the Merge Train.

| Row | What | Merge on main |
| --- | --- | --- |
| R1 | preflight rows (also 9b318326a) | 9e3907b83 |
| R2 | preflight rows (also e0e8b3dc3) | 9e3907b83 |
| R3 | no code change: preflight:lint already PREFLIGHT_LINT_OK | none |
| R4 | preflight rows | 9e3907b83 |
| R5 | row (also 9e3907b83) | f986c29d9 |
| R6 | row (also 9e3907b83) | be1142fb5 |
| R7 | row (also 9e3907b83) | 2e24c5b85 |
| R8 | row (also 9e3907b83) | 17278a046 |
| R9 | row (also 9e3907b83) | 4984604af |
| R10 | row (also 9e3907b83) | c19844ddf |
| R11-A | handler tables and hooks | 8e430ed66 |
| R11-B | dispatch tables and behaviour tests | 4e4b58866 |
| R11-C | typed deps objects for prop plumbing | 2cc7a80dd |
| R11-D | dead exports | dd4b375f6 |
| R11-E | import fan-out hooks | 91647e2e3 |
| R12 | no code change | 02c7f4447 |

## Checks at close

- tsc, touched tests, verify:test-baseline, verify:gates, verify:chunks and build passed on every landing.
- Cluster E left keeper precache inside its budget; it trimmed 1.29 KiB of split overhead to do it.
- No row touched the master prompt, AGENTS.md, deploy files, budgets, the keep-off list, AskKim/Pedigree, the scorecard or packages/engine.

## What still waits on Kim

- The 9-blocker wart gate is a separate list from this order; its high and medium rows are still open.
- Hidden-module owner calls (Growth and Calendar in the all-modules build, the printable Binder pages checkbox in the keeper build).
