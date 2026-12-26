# Preflight warts order — row status (kept by Nora)

Last edit: 2026-12-26T04:30Z. The claim notes in `claims/` are the live record; this page is the plain table.

| Row | State | Evidence |
| --- | --- | --- |
| R1 | done | commit `cdc37258c`, merge `9b318326a` |
| R2 | done | commit `97b189ff3`, resubmit merge `e0e8b3dc3` |
| R3 | waits on Bo | report refresh into a gitignored folder; needs Bo's word first |
| R4 | dropped | overtaken: the prune `78c9839bf` (merge `4e2a1580a`) deleted `scripts/verify-agent-config.ts` |
| R5 | done | docs-only page; commit `1f30b8104`, merge `f986c29d9` |
| R6 | done | commit `39132338e`, merge `be1142fb5`; sitemap comment rewriteable again |
| R7 | done | commit `5a21a3473`, resubmit `58fd85134`, merge `2e24c5b85`. Option 2: no code changed. Result 9 of 9 visible routes; the 7 named routes are hidden modules |
| R8 | done | `.gitignore` patterns and the `SECURITY.md` rotation line were already on main in `bf7c0c8f7` (Bo); this run added the state page. Commit `79b3b032d`, merge `17278a046`. Probes ignored and removed. `release.yml` held |
| R9 | claimed | chat `a5ed93e3` (confirmation only: the six backup and data-lifecycle rows stay under `HUM-3`) |
| R10 | done | commit `8067e5e01`, merge `c19844ddf` |
| R11 | ready | five child orders, each its own order |
| R12 | ready | see the order |

## Held on Kim or Bo

The `AGENTS.md` trim sign-off (R4 row), the `release.yml` `--legacy-peer-deps` removal (R8 row, Kim's yes), and the HIGH owner row `account-verification-strings` inside R6.

## New wart found 2026-12-26 04:27Z: the live-docs verifier is gone but still documented

`78c9839bf` deleted `scripts/verify-live-docs.ts` and its `package.json` entry, so `npm run verify:live-docs` cannot run. `scripts/README.md:162` still describes it as a live check. The R6, R7 and R8 state pages each say `verify:live-docs` passed, and that cannot be true on main: R8's own chat noticed the script was absent, the earlier two did not. The index lines in `docs/agent/LIVE_DOCS.txt` are still worth writing by hand, and `move-no-reader-docs.ts` and `cleanup-failed-branches.ts` still read the file, but nothing verifies them now. Child order: `plans/workorder-live-docs-verifier-gap-2026-12-26.yaml`, row `LIVE-DOCS-1`, ready.

## Carried out of R2

The R2 200% zoom probe found two clipped Settings header buttons (`Settings`, `Back to All Species`) at 390 wide. That finding has its own child order, `plans/workorder-resize-200-header-clip-2026-12-26.yaml`, row `RESIZE-200-1`. It changes no parent row state.
