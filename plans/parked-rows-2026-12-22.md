# Parked rows - 2026-12-22, Dana (Buffy D)

Rows named in today's state pages that are real but must not go into the alpha.4 run-up. Each waits for a reason, and the reason is here so nobody has to re-argue it.

**Wait words (Kim, 2026-12-22 17:54):** "the byte freeze" and "after the V4 tag" both mean now, while the V4 work is going on. Very little comes after the V4 tag; a row that says it waits for the byte freeze or the V4 tag is ready for a free slot now. Rows that wait for a ruling, a budget word or Bea's order still wait for that.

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

## WEIGHT-ENTRY-SHOW-1

- **What:** the Edit form shows `6.08` where every other screen shows `6 lb 8 oz`, so a keeper who edits a memo and saves can read the weight as 6.08 lb. The form should show `6 lb 8 oz` and the field keeps taking `10.5` and `10#5` as input.
- **Page:** `docs/agent/state/ONE-RECORD-2026-12-22.md`, Dana's call.
- **Waits for:** the byte freeze.

## PEDIGREE-GEN-COUNT-1

- **What:** two buttons on one rabbit print different certificates: one says it holds 4 generations and the other says it holds 5, so a keeper can print the wrong one for a registry. One subject should give one generation count, or each button should say its own depth.
- **Page:** `docs/agent/state/ONE-RECORD-2026-12-22.md`, Dana's call.
- **Waits for:** the byte freeze.

## CERT-OWNER-1

- **What:** the Breeding Certificate names the parents' owner `The Free Pedigree Project` while the profile and the CSV say `My Workspace`. The certificate should take the owner from the same place the profile does.
- **Page:** `docs/agent/state/ONE-RECORD-2026-12-22.md`, Dana's call.
- **Waits for:** the byte freeze.

## PRINT-FIELDS-1

- **What:** herd status and registration are dropped on both pedigree print previews and the Birth Certificate, while the screen and the CSV carry them.
- **Page:** `docs/agent/state/ONE-RECORD-2026-12-22.md`, Dana's call.
- **Waits for:** the byte freeze, after the three defects above.

## LITTER-LINK-1

- **What:** a rabbit's own page says `No breeding recorded` while the completed litter names her, and no screen of hers links to that litter.
- **Page:** `docs/agent/state/ONE-RECORD-2026-12-22.md`, Dana's call.
- **Waits for:** the byte freeze, after the three defects above.

## SEX-ORDER-1

- **What:** sire and dam swap order between screens and inside one breeding card; the card title puts the dam first while its own note puts the sire first.
- **Page:** `docs/agent/state/ONE-RECORD-2026-12-22.md`, Dana's call.
- **Waits for:** the byte freeze, after the three defects above.

## LABEL-UNITY-1

- **What:** one field carries several labels: ear number appears as `Ear Number`, `ID`, `EAR ID` and `Tattoo_ID`; birth date as `Birth Date`, `DOB` and `Birth_Date`; breed and colour are joined, split and reordered.
- **Page:** `docs/agent/state/ONE-RECORD-2026-12-22.md`, Dana's call.
- **Waits for:** the byte freeze, after the three defects above.

## CHART-FIELDS-1

- **What:** the pedigree chart card drops the breed and prints no registration for the subject, while the dam's card on the same chart prints one.
- **Page:** `docs/agent/state/ONE-RECORD-2026-12-22.md`, Dana's call.
- **Waits for:** the byte freeze, after the three defects above.

## CORRUPT-STRING-ACCEPTED-1

- **What:** a JSON backup with one byte cut inside a string value is accepted with no message on both the Merge door and the recovery door, and it writes the altered name. The backup format has no checksum, so a cut is read as an edit. Merge path `src/components/hub/useHubBackupActions.ts:533` to `:706` to `src/hooks/workspaceStore/collectionBackupImportActions.ts:76`; recovery path `src/components/WipedStorageRecoveryModal.tsx:194` to `:211`.
- **Page:** `docs/agent/state/CORRUPT-BACKUP-OTHER-DOORS-2026-12-22.md`.
- **Waits for:** Bo's budget word, because a checksum or a size check is a new app behaviour. Medium-high: it can change a keeper's record words without a message. ZIP-INTEGRITY-1 does not reproduce on either door, so that row shrinks to the one-byte .ZIP case Beam saw at the restore door only.

## Robustness rows from Dana's brainstorm, 2026-12-22 17:54 (no home yet)

None of these changes a keeper word or adds a screen. Each waits for a free slot in the V4 build, or for the order named in its slot line.

### STORED-JSON-GUARD-1

- **What:** 55 plain `JSON.parse` reads of stored data in `src/`. One corrupt value can crash a screen on open. One small helper reads stored JSON and returns a default when the text is bad, and says so once in the console or crash log. Start with the reads in `src/storage/` and `src/hooks/workspaceStore/`.
- **Waits for:** a free slot, or a child row of a storage order.

### DATE-DST-TESTS-1

- **What:** over 100 date constructions in `src/`. Add tests only (no app change) for date-only fields and breeding due dates across a daylight saving change, which is the classic off-by-one-day bug. If a test finds a real bug, stop and report it with the record.
- **Waits for:** a free slot.

### ORPHAN-PHOTO-CLEANUP-1

- **What:** the pruner that finds photos no animal uses exists today only on the Diagnostics screen (`src/domain/photoMaintenance.ts`, `src/components/diagnostics/DiagnosticsPhotoPrunerCard.tsx`). Run a safe pass after an animal delete and show the bytes freed in plain words. Slot: the photo and storage work of `workorder-mvp-transfer-importers-and-photos.yaml`.
- **Waits for:** a free slot beside the photo work.

### EXPORT-MEMORY-GUARD-1 (closed)

- **What:** the backup ZIP is built in memory. Measure one big photo herd, then stream the ZIP or warn before memory spikes. Slot: the round trip row of `workorder-mvp-transfer-importers-and-photos.yaml`.
- **Closed by:** MEMORY-ROUND2-1 (`StreamingZipWriter.ad` peak-memory fix in `src/domain/backupArchive.ts`).

### SYNC-RETRY-1

- **What:** a failed device sync sits in the outbox with no retry backoff (`src/domain/syncOutbox/`). Add a retry with a plain `saved here, not sent yet` state.
- **Waits for:** a free slot.

### LIST-SPEED-5000-1

- **What:** no virtual or chunked list was found in the source. Measure the herd list at 5,000 animals first; chunk it only if the measurement is slow. Measure-first row.
- **Waits for:** a free slot.

### ERROR-TOAST-NEXT-STEP-1

- **What:** 14 places in `src/` log to the console only. One review so every failure toast names the next step in plain words. Copy, so it needs Bea's read.
- **Waits for:** Bea's read and a free slot.

### TWO-TAB-GAP-AUDIT-1

- **What:** a list of two-tab cases not yet walked, then fix only real gaps. Slot: beside `TWO-TABS-LAG-1` above.
- **Waits for:** a free slot.

### PERSIST-AT-FIRST-SAVE-1

- **What:** ask the browser to keep storage (`navigator.storage.persist()`) after the keeper's first real save, not at first run. Chrome grants it silently, Firefox asks in a small bar. Show the answer on the storage card, which already reads it.
- **Waits for:** a free slot.

### NETWORK-TIMEOUT-1

- **What:** only 9 timeouts exist in all of `src/`. Put a short timeout on every network call (weather, update checks) so a slow or dead connection cannot hang a screen.
- **Waits for:** a free slot.

### CRASH-LINE-ON-OPEN-1

- **What:** show one line from the crash log on the next open when the last session ended badly.
- **Waits for:** a free slot.

### DOC-SIZE-CEILINGS-1

- **What:** size ceilings, like the bundle budgets, on the agent-facing files read every poll (jogger, start-here, state of play), with a prune pass when one grows. Token weight is the costliest budget.
- **Waits for:** a free slot.
