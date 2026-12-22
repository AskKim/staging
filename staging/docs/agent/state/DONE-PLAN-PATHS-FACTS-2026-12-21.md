# The six [DONE] paths that `verify:done-plan-paths` reports as missing

**Date:** 2026-12-21 18:05 Central
**Who:** Dana (Buffy D), from a read-only facts job run by Beam (`DONE-PLAN-PATHS-FACTS-1`)\**Checked on:** `AskKim/A3-5` main `1c996e69e`, `AskKim/staging` plans `64ad4d2`
**Status:** facts kept. The call on the check and on the S1 row is Bea's and Bo's, not taken here.

## The short of it

All six missing paths are the same story: the work each row describes landed, and the findings page the row cited was later pruned by `308e8f0f3 docs: prune findings older than 24 hours`. The check reads a pruned page as missing work. Not one of the six was moved to a new name; only two findings pages were archived to `staging/agent-archive/findings/`, and these six are not among them.

**No keeper-visible promise was broken by any of the six.** They are documentation of work that landed.

## The check's output

```
[verify:done-plan-paths] FAIL — 10 missing path(s) named by [DONE] rows (118 row(s) in 17 plan file(s); 2 allowlisted citation(s)):
```

It prints 10 paths. Six are findings pages, listed below. The other four are recorded after the table.

## The six findings pages

| # | Path the check wants | Exists today? | Plan row | Row status | Reading |
|---|---|---|---|---|---|
| 1 | `docs/agent/findings/CODE_REVIEW_IMAGES_2026-12-20.md` | No, in neither repo; deleted by `308e8f0f3` | `workorder-after-tag-tidy.yaml:7` — "PHASE A — docs/screenshots" | [DONE], landed | (a) claim true, path pruned |
| 2 | `docs/agent/findings/ICS_TITLE_VARIANTS_2026-12-20.md` | No, same prune commit | `workorder-after-tag-tidy.yaml:17` — "PHASE B — ICS title variants" | [DONE], landed | (a) |
| 3 | `docs/agent/findings/HEALTH_REFERENCE_SPECIES_WALK_2026-12-20.md` | No, same prune commit | `workorder-unlanded-branches-2026-12-20.yaml:10` — "HEALTH-WALK-FINDINGS" | [DONE], landed | (a) |
| 4 | `docs/agent/findings/CODE_REVIEW_R4_SCREEN_TESTS_2026-12-20.md` | No, same prune commit | `workorder-unlanded-branches-2026-12-20.yaml:12` — "R4-REVIEW-PAGE" | [DONE], landed | (a) |
| 5 | `docs/agent/findings/CODE_REVIEW_R2_STORAGE_2026-12-20.md` | No, same prune commit | `workorder-unlanded-branches-2026-12-20.yaml:16` — "R2-REVIEW-PAGE" | [DONE], landed | (a) |
| 6 | `docs/agent/findings/CODE_REVIEW_R3_HOOKS_2026-12-20.md` | No, same prune commit | `workorder-unlanded-branches-2026-12-20.yaml:20` — "R3-REVIEW-PAGE" | [DONE], landed | (a) |

Reading (a) means: the row's claim is true and the check's path is stale. (b) would mean the row claims work that was never made; (c) would mean the file has a new name.

## The other four paths in the same output

- `src/domain/crossbreedFractions.ts` (twice, rows 24 and 26 of `workorder-unlanded-branches-2026-12-20.yaml`) and `src/domain/__tests__/crossbreedFractions.test.ts`: deleted as dead code (`02c58c178`, `a41c16712`). The crossbreed name still shows on the record through `SpeciesEditorModal` and the storage mappers, and `crossbreedHidden.render.test.tsx` records the deletion. Nothing was lost from the app.
- `docs/agent/state/windows-shell-phase-1-2026-12-17.md`: archived to `AskKim/buffy` in Batch 13. Not re-checked here, because no `AskKim/buffy` clone was in that workspace.

## The S1 row: `handoff-opfs-sahpool-hardening.yaml:6`

- The row is marked `[DONE]`. All 13 of its slash-path citations exist in A3-5 today.
- Its status text says the probe would live in `browserProbes.ts`. The follow-up instead made `src/engine/storage/opfsSahPoolProbe.ts`, a module of its own, kept out of `browserProbes.ts` because that file sits in the boot closure with 23 B of headroom. So one stated path is stale and its new name exists.
- The row pinned `@sqlite.org/sqlite-wasm` at `>=3.54`; the actual install is `^3.55.0-build1`, and no published version satisfies `>=3.54`.
- The S1 driver is unreachable from `createResilientStorageAdapter` by design, so it was never a keeper-visible promise.

## What is not decided here

Two fixes are possible and they are Bea's and Bo's call: allowlist the pruned paths as citations, or correct the row texts to the paths that exist. Both touch files this page does not change. Nothing here is a claim that the check should pass.

Last-Edited: 2026-12-21
