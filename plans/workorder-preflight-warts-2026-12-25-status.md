# Preflight warts order — row status (kept by Nora)

Last edit: 2026-12-26T02:50Z. The claim notes in `claims/` are the live record; this page is the plain table.

| Row | State | Evidence |
| --- | --- | --- |
| R1 | done | commit `cdc37258c`, merge `9b318326a` |
| R2 | done | commit `97b189ff3`, resubmit merge `e0e8b3dc3` |
| R3 | waits on Bo | report refresh into a gitignored folder; needs Bo's word first |
| R4 | dropped | overtaken: the prune `78c9839bf` (merge `4e2a1580a`) deleted `scripts/verify-agent-config.ts` |
| R5 | done | docs-only page; commit `1f30b8104`, merge `f986c29d9`. All three items were already on main |
| R6 | done | commit `39132338e`, merge `be1142fb5`; sitemap comment rewriteable again (10 indexable URLs on the subpath build) |
| R7 | claimed | chat `6aeb8d67`, worker-update offline row 9 of 16, 7 routes |
| R8 | ready | gitignore key patterns, `SECURITY.md` rotation line; `release.yml` held |
| R9 | ready | confirm HUM-3 only, no code |
| R10 | done | commit `8067e5e01`, merge `c19844ddf` |
| R11 | ready | five child orders, each its own order |
| R12 | ready | see the order |

Held on Kim or Bo: the `AGENTS.md` trim sign-off (R4 row), the `release.yml` `--legacy-peer-deps` removal (R8 row), and the HIGH owner row `account-verification-strings` inside R6.

## Carried out of R2

The R2 200% zoom probe found two clipped Settings header buttons (`Settings`, `Back to All Species`) at 390 wide. That finding now has its own child order, `plans/workorder-resize-200-header-clip-2026-12-26.yaml`, row `RESIZE-200-1`. It changes no parent row state.
