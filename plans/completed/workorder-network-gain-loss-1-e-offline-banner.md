# Work order: NETWORK-GAIN-LOSS-1-E — offline banner sentence and Try again

From Bea, 2026-12-20. Source row: `AskKim/staging` `plans/workorder-after-tag-tidy.yaml`, FIRST AFTER TAG.
Written so the chat needs no design calls.

## Status: DONE 2026-12-20
- Kim waived the tag gate at 14:56 CST, so it started before the tag.
- Landed on `AskKim/A3-5` `main` as `b20e7a727` (commit `bed0d2fd6`), 37 minutes from dispatch to main.
- Boot stayed at 1213 KiB, 47 bytes under the ceiling; the ceiling was not raised. The trim shared the offline reason check between the mobile banner and the desktop pill.
- Mobile banner now reads `No connection. Everything you save stays on this device.` with a `Try again` button calling `connectivity.probeNow()`. New test `src/components/__tests__/offlineBanner.render.test.tsx`.
- Left for Kim: look at it once on a phone build offline.

## When this may start
Only after the V3 tag is cut and the tag commit is on `main`. If `main` does not show the tag commit, stop and say so.
When it is cut, write the tag commit in the state page of this row.

## Goal
The app-wide offline banner on small screens gets one plain "No connection" sentence and a working Try again button. The app still saves everything locally while offline.

## Exact change
1. `src/App.tsx`, the `{!isOnline && (` banner block around line 949: default line `No connection. Everything you save stays on this device.`, plus a `Try again` button with `aria-label="Check the connection again"` calling `connectivity.probeNow()`.
2. Do not edit the boot lock or any boot-locked file other than this banner block.

## Checks to run and what each must give
- New test red before, green after.
- `npm run verify:chunks`: passes with no ceiling change.
- `npm run lint` (`tsc --noEmit`): passes.
- `npm run verify:gates`: passes.
- `git diff --check`: clean.

## Done test
The banner shows the new sentence and the button on a small offline screen, the button calls `probeNow`, the test proves both, all checks passed, and the row landed on `main` through the Merge Train.
