# Preflight warts order — row status (kept by Nora)

Last edit: 2026-12-26T09:05Z. The claim notes in `claims/` are the live record; this page is the plain table.

| Row | State | Evidence |
| --- | --- | --- |
| R1 | done | commit `cdc37258c`, merge `9b318326a` |
| R2 | done | commit `97b189ff3`, resubmit merge `e0e8b3dc3` |
| R3 | waits on Bo | report refresh into a gitignored folder; needs Bo's word first |
| R4 | dropped | overtaken: the prune `78c9839bf` (merge `4e2a1580a`) deleted `scripts/verify-agent-config.ts` |
| R5 | done | docs-only page; commit `1f30b8104`, merge `f986c29d9` |
| R6 | done | commit `39132338e`, merge `be1142fb5` |
| R7 | done | commit `5a21a3473`, resubmit `58fd85134`, merge `2e24c5b85`. Option 2: no code changed; 9 of 9 visible routes |
| R8 | done | commit `79b3b032d`, merge `17278a046`; the file edits were already on main in `bf7c0c8f7` (Bo). `release.yml` held |
| R9 | done | commit `6323a8e32`, merge `4984604af`; `HUM-3` row `device-real-device-smoke` still covers all six |
| R10 | done | commit `8067e5e01`, merge `c19844ddf` |
| R11-A | done (Bo) | `bf7102ec8`, merge `8e430ed66`; a confirmation run changed nothing |
| R11-B | done (Bo) | `600104427`, `e71d2a9dc`, `23f127257`, merge `4e4b58866`; my chat `93f43ec9` stopped on the duplicate and changed nothing |
| R11-C | done, measured 2026-12-26 06:45Z | commit `6cce037f8` (2026-12-26 05:44Z), on `origin/main`. I checked all three pairs myself on main: `BreedingScreen.tsx:46` takes `BreedingScreenDeps` from `useBreedingBindings(props)`; `HerdScreen.tsx:1747` passes `<HerdOverlays deps={{...}}>` and the receiver reads `deps` at `HerdOverlays.tsx:149`; `HerdScreen.tsx:1255` passes `<AnimalProfileView deps={{...}}>` and `AnimalProfileView.tsx:173` takes `deps: AnimalProfileViewDeps`. No pair passes a long list twice, so no child order needed. `-c.yaml` stays closed |
| R11-D | done | chat `b4fe0cc3`; commit `45cedb617`, merge `ae41b64d4`, auto-claim `fb89d3d14`, all read back on `origin/main`. Candidates 77 before, 18 kept: 23 names deleted, 41 un-exported. `tsc --noEmit` PASS, `verify:test-baseline` PASS (7,414 tests), `verify:gates`, audit-budget and bundle-budget PASS. State page `docs/agent/state/PREFLIGHT-WARTS-R11-D-2026-12-26.md` |
| R11-E | built, not landed: waits on Kim | chat `89142388`. All 28 hooks above the audit threshold are split into concern units. Precache 4685 KiB (budget 4686) to 4691 KiB FAIL; boot 1216 KiB to 1219 KiB FAIL; main has only 1 to 2 KiB slack. The split work is kept on branch `freebuff/793a84fc0c75bce7c84e20f9`, commit `6982700a`, pushed. Budget not changed. Kim's call: re-record the budget and land, or keep the budget |
| R12 | done | commit `1c22b012d`, merge `02c7f4447`; INFO counts recorded, unverified against the absent reports. The Node choice waits on Kim |

## Held on Kim or Bo

The R11-E chunk and boot budget raise (split hooks add about 5 KiB), the `AGENTS.md` trim sign-off (R4 row), the `release.yml` `--legacy-peer-deps` removal (R8 row), the Node choice in R12, and the HIGH owner row `account-verification-strings` inside R6.

## New wart found 2026-12-26 04:27Z: the live-docs verifier is gone but still documented

`78c9839bf` deleted `scripts/verify-live-docs.ts` and its `package.json` entry, so `npm run verify:live-docs` cannot run. `scripts/README.md:162` still described it as a live check.
Landed: `b3ac3e168`, merge `c5c97b878` (row `LIVE-DOCS-1`, chat `b4fe0cc3`).
Premise correction from the run: the R6, R7 and R8 state pages on `origin/main` did not carry a false pass line; the R12 page already said the script does not exist. Only the README row was wrong, so no withdrawal note was needed. The earlier reply text in the R6 and R7 chats did name the check, which is what the order was written from.
All three stale mentions are fixed: `docs/agent/LIVE_DOCS.txt:17`, `docs/agent/rules/MEASURING.md:214`, `docs/agent/state/ARCHIVE.md:22`. Commit `1910a6f06`, merge `d9284bb76`; `npm run verify:docs` PASS. LIVE-DOCS-1 is closed.

## Carried out of R2

The R2 200% zoom probe found two clipped Settings header buttons at 390 wide. Child order: `plans/workorder-resize-200-header-clip-2026-12-26.yaml`, row `RESIZE-200-1`.
Done: commit `2dc63a709`, merge `78eaa2a80`. One file, `src/components/SettingsAndSyncScreen.tsx`, 23 lines added; the header row and back control wrap inside 390 wide. Manual proof at 200/150/100: both buttons inside, reading order kept, `scrollWidth` = `clientWidth` = 390. State page `docs/agent/state/RESIZE-200-1-2026-12-26.md` with rows in `docs/README.md` and `docs/agent/LIVE_DOCS.txt` in the same commit. `verify:live-docs` not run or claimed.
