# CHECK-WEIGHT-2 — the rest of the gates — 2026-12-22

**Last-Edited Timestamp:** 2026-12-22
**Job:** CHECK-WEIGHT-2 (read-only measure). Work for Dana (Buffy D).
**Base:** `AskKim/A3-5` fresh `origin/main` `938e48574` (`0.1.0-alpha.4`). No A3-5 change.
**Scope:** every gate in `scripts/gates.json` not covered by `CHECK-WEIGHT-2026-12-22.md` (the ten most expensive). No code, test, gate or config changed.

## Covered already (CHECK-WEIGHT-1)

`verify:extraction` 9.824 s, `lint` 6.571 s, `verify:audit-budget` 6.005 s, `lint:code` 3.626 s, `verify:syntax-floor` 3.471 s, `verify:memory` 2.968 s, `verify:naming` 1.863 s, `verify:live-docs` 1.626 s, `verify:knowledge-base` 1.597 s. (`verify:import-copy` removed in GATE-WEIGHT-1.)

## Remaining 44 gates (one timed run each; none under 200 ms)

| Gate | Time | Protects | Evidence | Call |
|---|---:|---|---|---|
| verify:modules | 0.413 s | module list and homes | no evidence | keep |
| verify:module-hidability | 0.331 s | hidden modules stay removable | no evidence | keep |
| verify:keep-off | 0.245 s | modules marked keep-off stay off | no evidence | keep |
| verify:fixtures | 0.254 s | fixture files match schema | no evidence | keep |
| verify:active-adapter | 0.376 s | active storage adapter contract | no evidence | keep |
| audit:docs -- --check | 1.053 s | docs match code (headers, links, README rows) | evidence (audit:docs findings) | keep |
| verify:inventory | 0.323 s | extraction inventory in sync | no evidence | keep |
| verify:readmes | 0.365 s | README row shape | no evidence | keep |
| verify:docs | 0.732 s | structure, licence, rule duplication | no evidence | keep |
| verify:layers | 0.611 s | three-layer import boundary | no evidence | keep |
| verify:engine | 0.446 s | engine has no domain terms | no evidence | keep |
| verify:boot-shims | 0.277 s | boot shims present | no evidence | keep |
| verify:framework-manifest | 0.450 s | framework manifest valid | no evidence | keep |
| verify:android | 0.335 s | android wrapper contract | no evidence | keep |
| verify:windows-installer | 0.296 s | windows installer assets | no evidence | keep |
| verify:versions | 0.324 s | version strings in sync | no evidence | keep |
| verify:changelog-modules | 0.315 s | changelog module list | no evidence | keep |
| verify:dual-audience | 0.324 s | PART 1 / PART 2 doc blocks | no evidence | keep |
| verify:static | 0.607 s | contrast and facades | no evidence | keep |
| verify:contract | 0.295 s | storage contract | no evidence | keep |
| verify:a11y-keyboard | 0.346 s | keyboard access | no evidence | keep |
| verify:a11y-targets | 0.576 s | 44 px tap targets | evidence (TAP-TARGETS-44) | keep |
| verify:browser-floor | 0.297 s | browser support floor | no evidence | keep |
| verify:reflow | 0.335 s | reflow at 320 px | evidence (ZOOM-CLIP-320) | keep |
| verify:human-register | 0.303 s | owner attention register current | no evidence | keep |
| verify:agent-config | 0.278 s | agent config receipt | no evidence | keep |
| verify:agent-doc-links | 0.419 s | agent doc links resolve | no evidence | keep |
| verify:poll-list | 0.238 s | poll read list names all 11 reads | evidence (POLL-LIST-GATE-GAP) | keep |
| verify:silent-catches | 0.776 s | silent catch sites | no evidence | keep |
| verify:landing-merge | 0.453 s | landing merge kept all files | no evidence | keep |
| verify:team-copy-drift | 0.504 s | team copy drift | no evidence | keep |
| verify:wire | 0.449 s | wire index generated | no evidence | keep |
| verify:wire-index | 0.375 s | wire index shape | no evidence | keep |
| verify:ask | 0.293 s | ask index generated | no evidence | keep |
| verify:ask-index | 0.306 s | ask index shape | no evidence | keep |
| verify:agent-index | 1.031 s | agent index doc rows | no evidence | keep |
| verify:workflows-catalog | 0.283 s | workflows catalog current | no evidence | keep |
| verify:wake-cards | 0.368 s | wake cards current | no evidence | keep |
| verify:field-owners | 0.476 s | field owner map | no evidence | keep |
| verify:landing-tree | 0.425 s | no test-made file in landing | no evidence | keep |
| verify:sweep-parity | 0.295 s | chain, CI and sweep table agree | no evidence | keep |
| verify:sweep-hygiene | 0.315 s | sweep doc hygiene | no evidence | keep |
| verify:pages-publication | 0.263 s | Pages build trigger | no evidence | keep |
| verify:decisions | 0.307 s | decision ledger valid | no evidence | keep |

## Closing

Total run cost of the 44 gates timed: 18.08 s. Adding the nine already covered (37.55 s) gives 55.63 s for the whole gate set. Largest single saving available: `verify:agent-index` at 1.031 s is the slowest of the new 44; among all gates, `verify:extraction` at 9.824 s remains the largest single cost. No gate is recommended for removal here: none of the 44 duplicated coverage the way `verify:import-copy` did, and each protects a distinct invariant. The audit:docs run (1.053 s) reported 9 findings, all environmental (code files under the nested `staging/` repo without doc headers).