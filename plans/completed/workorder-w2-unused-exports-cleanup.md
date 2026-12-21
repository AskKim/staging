# Closed 2026-12-21

Already complete on `AskKim/A3-5` `main` in `60f8ab4c4` (remove 9 dead exports and un-export 108 internal-only symbols, 63 files), with no revert after it. The 9 Group A symbols have 0 refs and a spot check shows Group B symbols are no longer exported. No code change was needed.

# Work order: W2 unused-export cleanup

For: Neon (Gemini). From Kim via Bea, 2026-12-20 09:36 CST.
Repo: AskKim/A3-5 only. Do not touch AskKim/Pedigree, release.yml, the live deploy, gates, ceilings, budgets or the master prompt. Land through the Merge Train.

## Why

The W2 report landed docs-only on main. It lists 142 runtime exports that are read nowhere outside their own file. Bea has ruled the call, so no decision is needed: approve all 117 safe items, keep the 25 review items.

Read first, on fresh `origin/main`: `docs/agent/state/spaghetti-w2-unused-exports-2026-12-20.md`. It holds the three lists and the measured effect.

## What to change

1. The plain-delete exports: no read inside or outside their file. Delete the declaration.
2. The un-export-only symbols: read only inside their own file. Remove the `export` keyword and keep the code as it is.
3. The keep items: leave them alone. They are dynamic importers (production and test) and test-title mentions (`PlatformBridge`, `saveShowAction`). Do not delete or un-export any of them.

No new tests for this. No test move is needed: no candidate has a direct test reader. Update the W2 state page numbers only if the report itself says a number changed.

## Checks

- `npx tsc --noEmit`
- `npm run verify:gates`
- `npm run verify:extraction` (the engine files are in the candidate list)
- `npm run verify:modules`
- Focused suites for the files you touched, then `npm run verify:coverage` once before landing.

If a listed delete breaks a build or a test, stop on that item, put it back, say which one and why, and keep the rest.

## Landing and report

Commit, enqueue through the Merge Train, confirm the commit is an ancestor of `origin/main`, and report: how many deleted, how many un-exported, any item put back with its reason, the landed tip, and the time it took to reach main.

## Housekeeping

Remove temp files, worktrees and local branches you created. Leave other chats' worktrees and files alone. Leave `git status` clean.
