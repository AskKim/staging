# Parked rows - 2026-12-22, Dana (Buffy D)

Rows named in today's state pages that are real but must not go into the alpha.4 run-up. Each waits for a reason, and the reason is here so nobody has to re-argue it.

## A11Y-NAMES-1

- **What:** screen-reader names only, no layout and no new control. The pedigree and print preview zoom buttons announce `96%` and `100%`; the three `Dismiss` buttons share one name; the device capability `Details` button and the pedigree `Fit` button say nothing about what they do.
- **Page:** `docs/agent/state/SCREEN-READER-2026-12-22.md`.
- **Waits for:** Bea's P2 a11y order (`A11Y-DEEP-AUDIT-1` section 10) and the byte freeze. These are copy changes in the same files as that order, so they ride with it.
- **Not in the order:** short visible words beside good names (for example `Fit chart to screen`), which are not defects.

## SAMPLE-CLEAR-NOTE-1

- **What:** one sentence on the herd list or in the receipt that says the sample animals were removed when the first real animal was saved. A keeper who skips the `Sample rabbit data is still here` prompt sees Active 11 become Active 1 with nothing on screen that explains it.
- **Page:** `docs/agent/state/OFFLINE-BOOT-2026-12-22.md`.
- **Waits for:** the byte freeze. One new keeper-facing sentence.

## TWO-TABS-LAG-1

- **What:** refresh an open animal detail view and the side counts when workspace storage changes, so a second tab never shows a stale weight or an old count. One test: open two tabs, save in one, read the other.
- **Page:** `docs/agent/state/TWO-TABS-2026-12-22.md`.
- **Waits for:** after the V4 tag. Nothing was lost in the measurement, and a reload clears it.

## RESTORE-NAME-EAR-DIFF-1

- **What:** the restore confirmation diff names local animals that are missing from the backup, but not local animals that an incoming record replaces. When a local animal and an incoming animal share a name and ear number but are different records, the local one disappears and the diff says nothing. Add one line to the diff: `N animals in this backup share a name and ear number with a local animal and will replace it: <names>`. One test: restore a file whose animal has the same name and ear as a local animal and a different tattoo.
- **Page:** `docs/agent/state/RESTORE-ONTO-WORKSPACE-2026-12-22.md`.
- **Waits for:** the byte freeze. Copy only, no layout and no new control.

## What is not parked

DOUBLE-SAVE-1 and OFFLINE-BOOT-1 found nothing to fix and are closed. TAB-ORDER-1 found one clipped focus ring at 390, which belongs to Bea's P2 order and is already in her wake file. RESTORE-ONTO-WORKSPACE-1 found no door that writes before it warns, and it is closed; its one gap is RESTORE-NAME-EAR-DIFF-1 above.
