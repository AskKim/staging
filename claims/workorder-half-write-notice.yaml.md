who: buffy
chat: freebuff/7b58b49298be6d4a6d5801cc
claimed: 2026-12-21T10:00:07Z
heartbeat: 2026-12-21T10:00:07Z
holds:
  - plan: workorder-half-write-notice.yaml
    row: HALF-WRITE-NOTICE-1
note: BUILT, NOT LANDED. The work exists on branch `freebuff/half-write-notice-1` at commit `902985778` (`feat(store): add cut-off save, import and backup notices`, 15 files, 782 insertions). It adds `src/domain/interruptedActionNotice.ts`, `src/hooks/workspaceStore/pendingKeeperAction.ts` and the tests the plan names. It waits only on Kim's size call (2026-12-21): raise the dev preview largest chunk 371 to 372 KiB and the keeper boot 1213 to 1214 KiB, or drop the notice. Do not rebuild it. When Kim rules, read the branch, land it through the Merge Train or drop it, then delete this file and move the plan to `plans/completed/`.
