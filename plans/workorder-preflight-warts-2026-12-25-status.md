# Preflight warts order — row status (kept by Nora)

Last edit: 2026-12-26T03:50Z. The claim notes in `claims/` are the live record; this page is the plain table.

| Row | State | Evidence |
| --- | --- | --- |
| R1 | done | commit `cdc37258c`, merge `9b318326a` |
| R2 | done | commit `97b189ff3`, resubmit merge `e0e8b3dc3` |
| R3 | waits on Bo | report refresh into a gitignored folder; needs Bo's word first |
| R4 | dropped | overtaken: the prune `78c9839bf` (merge `4e2a1580a`) deleted `scripts/verify-agent-config.ts` |
| R5 | done | docs-only page; commit `1f30b8104`, merge `f986c29d9` |
| R6 | done | commit `39132338e`, merge `be1142fb5`; sitemap comment rewriteable again |
| R7 | done | commit `5a21a3473`, resubmit `58fd85134`, merge `2e24c5b85`. Option 2: the check already matched the published set (`cc2788d84`), so no code changed. Result 9 of 9 visible routes, not 16 of 16: the 7 named routes are hidden modules and are not published |
| R8 | claimed | chat `1ee336dd`: `.gitignore` key patterns and the `SECURITY.md` rotation line. `release.yml` held, no workflow touch |
| R9 | ready | confirm HUM-3 only, no code |
| R10 | done | commit `8067e5e01`, merge `c19844ddf` |
| R11 | ready | five child orders, each its own order |
| R12 | ready | see the order |

Held on Kim or Bo: the `AGENTS.md` trim sign-off (R4 row), the `release.yml` `--legacy-peer-deps` removal (R8 row, Kim's yes), and the HIGH owner row `account-verification-strings` inside R6.

## Carried out of R2

The R2 200% zoom probe found two clipped Settings header buttons (`Settings`, `Back to All Species`) at 390 wide. That finding now has its own child order, `plans/workorder-resize-200-header-clip-2026-12-26.yaml`, row `RESIZE-200-1`. It changes no parent row state.
