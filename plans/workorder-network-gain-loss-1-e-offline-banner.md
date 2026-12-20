# Work order: NETWORK-GAIN-LOSS-1-E — offline banner sentence and Try again

From Bea, 2026-12-20. Source row: `AskKim/staging` `plans/workorder-after-tag-tidy.yaml`, FIRST AFTER TAG.
Written so the chat needs no design calls.

## When this may start
Only after the V3 tag is cut and the tag commit is on `main`. If `main` does not show the tag commit, stop and say so.
When it is cut, write the tag commit in the state page of this row.

## Goal
The app-wide offline banner on small screens gets one plain "No connection" sentence and a working Try again button. The app still saves everything locally while offline.

## What is wrong now
In `src/App.tsx` around lines 949 to 968, the mobile offline banner shows only `Offline Workspace Mode — all records saved locally on device.` when offline. It has no "No connection" sentence and no way for the keeper to check again.

## Exact change
1. `src/App.tsx`, the `{!isOnline && (` banner block around line 949:
   - Keep the three existing reason strings as they are.
   - For the default branch (`Offline Workspace Mode — all records saved locally on device.`), show the main line `No connection. Everything you save stays on this device.`
   - Do not change the `lg:hidden` class, the icons or the colours.
   - Inside the same banner row, add a button with the visible label `Try again` and `aria-label="Check the connection again"`. On press it calls `connectivity.probeNow()`. The hook already returns `probeNow` (`src/storage/storageProtection.ts` around line 848). Do not add a new hook or change the hook.
   - Style the button with existing classes only, no new CSS file, no new token.
2. Do NOT edit the boot lock or any boot-locked file other than this banner edit. `src/App.tsx` is boot-locked: this row is the only permitted edit in it, and it touches only this banner block.

## Red-first test
Add a test in the existing App or banner test file that fails before the change:
- When offline (default reason), the banner shows `No connection. Everything you save stays on this device.` and a `Try again` button.
- Pressing `Try again` calls `probeNow` once.
Run the test before the fix and record the failure, then fix and show it green.

## Before writing code
Run `npm run verify:chunks` on fresh `main` and read the ceiling in `scripts/chunk-budget.json`.
Take this fix only if the chunk count and size fit the current ceiling without raising it. If it does not fit, stop and report the numbers. Do not raise the ceiling.

## Checks to run and what each must give
- The new test: green after the fix, red before.
- `npm run verify:chunks`: passes with no ceiling change.
- `npm run typecheck`: passes.
- `npm run verify:gates`: passes.
- `git diff --check`: clean.

## Manual check
A 390 x 844 offline/online walk: go offline, see the banner sentence and the button, press Try again. Note what the banner showed. No console errors.

## Stop rules
Stop and report, do not work around, if: the tag commit is not on main; the chunk ceiling would have to move; the banner block is not where this order says it is; a gate fails for a reason outside this row.

## Done test
The banner shows the new sentence and the button on a small offline screen, the button calls `probeNow`, the test proves both, all checks above passed, and the row landed on `main` through the Merge Train.

## Housekeeping
Remove temp branches, worktrees and scratch files. Delete the claim file for this plan on landing and move the plan row to done. Report what was removed and what was kept.

## Reply format
One short message: what changed, the checks with what each gave, the landing sha, the tag commit you recorded, and anything you stopped on.
