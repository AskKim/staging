# HANDOFF-8 facts: the species memo in an Animal Transfer File

**Job:** `T1-HANDOFF-8-PREP-1`, read-only, 2026-12-21, for Bo's ruling before the HANDOFF-8 slice.
**Base:** fresh `AskKim/A3-5` `origin/main` `da7eb6ae8` (`0.1.0-alpha.4`). No A3-5 file changed. Live `/pedigree` is `0.1.0-alpha.3` at `baadeb2`.
**Question for Bo:** on an import into a buyer's workspace, should the seller's species memo land at all, or should it be held back?
**Ruling (Bo, 2026-12-21 2:22pm) and slice `T1-HANDOFF-8-SLICE-1`:** the memo must not write into a buyer's Memo Pad; it lands as a labelled note on the imported animal's record, labelled by where it came from, and both notes stay when the record already has its own, each labelled. Delivered in code `a0b276281`, merge `0e8942aaa` (2026-12-21): the species Memo Pad is left untouched by a transfer file; the memo text goes to the imported animal's notes under the line `Species memo from the transfer file:`, with the animal's own notes kept and labelled `Animal notes:` when present.

## 1. Where the species memo lives today

- Field names: `memoText` (the words) and `memoUpdatedAt` (the edit stamp). Both are optional strings on the **species profile**, not on the animal record: `SpeciesProfile` in `src/domain/models/settingsAndSpecies.ts:592-593`.
- Stored in the workspace snapshot's `speciesProfiles[]` array, one profile per species (`src/domain/models/settingsAndSpecies.ts:580-614`). It is **separate from the animal**: `Animal` has no memo field; the animal profile only shows the species pad through the species.
- The "All species" pad is separate again: `settings.allSpeciesMemoText` and `settings.allSpeciesMemoUpdatedAt` (`src/domain/models/settingsAndSpecies.ts:311-312`). The transfer file does not carry those: `buildSingleAnimalTransferJson` writes only `workspaceName`, `breederName` and `updatedAt` in settings (`src/domain/syncAndExports.ts:1003-1008`).

## 2. What happens when an Animal Transfer File arrives now

1. **Export.** `buildSingleAnimalTransferJson` (`src/domain/syncAndExports.ts:999-1036`) writes the animal, its photos, tasks and care logs, and **the animal's whole species profile**: `speciesProfiles: snapshot.speciesProfiles.filter((sp) => isSameSpecies(sp.name, animal.species))` (lines 1009-1011). That profile carries `memoText` and `memoUpdatedAt` (`src/domain/syncAndExports.ts:594-598`, written into the JSON at line 744). The file marks itself `transferShape: "single-animal"` (`src/domain/syncAndExports.ts:608, 733, 1035`).
2. **Read.** `parseWorkspaceBackupJsonWithStamp` reads the memo with `sanitizeSpeciesMemo(item.memoText)` and `memoUpdatedAt` (`src/domain/workspaceBackupParsing.ts:424-425`) and returns `transferShape` (`src/domain/syncAndExports.ts:946`).
3. **Merge.** `importJsonBackup` (`src/hooks/workspaceStore/collectionBackupImportActions.ts:78-108`) parses the file and calls `installImportedSnapshot` with the snapshot (lines 87-96). The merge branch of `installImportedSnapshot` (`src/hooks/workspaceStore/backupImportController.ts:167-176`) calls `mergeWorkspaceSnapshots(currentSnapshot, incomingForMerge)`.
4. **Memo winner.** `mergeWorkspaceSnapshots` (`src/domain/syncAndExports.ts:152-225`) matches species profiles by lower-case name. If the buyer has no profile for that species, the seller's whole profile is added, memo included (lines 181-189). If the buyer has one, the winner is chosen at lines 194-200:

   ```
   const pickIncomingMemo =
     (cleanIncMemoTs && (!prevMemoTs || cleanIncMemoTs > prevMemoTs)) ||
     (!prevMemoTs && !cleanIncMemoTs && !prevText && Boolean(cleanIncText));
   ```

   In the walked HANDOFF-8 case the buyer had no Rabbit memo, so the seller's text landed in the buyer's Rabbit pad (`Willow Farm memo: breed Mini Rex, check nest boxes on day 28.`, 61 chars).
5. The import preview already knows the shape: the Backup check card shows the `Animal Transfer File:` sentence when `restoreInspection.transferShape === 'single-animal'` (`src/components/hub/HubImportsPanel.tsx:656-658`). The preview counts do not name the memo.

## 3. What the repair pass does to the memo when it unlinks a parent

- The repair pass is `repairWorkspaceDataHealth` in `src/domain/dataHealthCheck.ts:626` (sire branch 718-727, dam branch 748-757). It does **not read or write `memoText` or `memoUpdatedAt`**: a search for `memo` in `dataHealthCheck.ts` finds no hits.
- For a missing sire it runs: `animal.notes = appendRepairNote(animal.notes, "[Health Repair: unlinked missing sire ID ${animal.sireId}]")`, then `animal.sireId = ''` (lines 721-725; dam lines 751-755). `appendRepairNote` (`src/domain/dataHealthCheck.ts:617-620`) appends the line to the animal's **Notes** and skips it if already there.
- The repair log line says `Unlinked missing sire ID on "…" (saved ID in Memo Pad).` (line 727, dam line 757). That phrase is wrong today: the ID is kept in the animal's **Notes**, not in the Memo Pad. The HANDOFF-7 profile sentence says the same true thing: `the old ID is kept in Notes`.
- **Timing:** the repair pass is not called inside `installImportedSnapshot`. It runs at app startup (`src/hooks/workspaceStore/useStartupHydration.ts:394-410`, when `analyzeWorkspaceDataHealth(...).autoRepairableCount > 0`) or from the manual repair action (`src/hooks/workspaceStore/useDiagnosticsMaintenance.ts:257-258`). The memo is merged before any repair runs.
- So on the same record, when a parent is unlinked, the memo is untouched by the repair itself; whether the seller's memo is there is already decided in step 2 above. "The repair note holds the memo back" is not a behaviour that exists now, and the repair pass runs too late and too far away to do it without a new marker or moving the decision into the import step.

## 4. What the buyer sees if the memo lands

- **Memo Pad screen** (`src/components/routes/memo.tsx:20-36`; `src/components/SpeciesMemoScreen.tsx`): the page heading is `{species} Memo Pad` (line 279), the subtitle is `Permanent local scratch pad for {species} notes, feed ratios, show reminders, and quick checklists. Saved automatically on this device.` (lines 281-285), and the seller's words sit in the editable pad, saved as the buyer's own.
- **Home:** the species card shows a `Memo Pad` reminder with the first non-empty line of the memo as a preview and an `Open Memo Pad` button (`src/components/HomeSpeciesScreen.tsx:1203-1227`; preview built in `src/domain/alerts.ts:223-237, 246-279`). The buyer can dismiss it, but it returns whenever the memo changes.
- **Doors:** species dashboard `Open {species} Memo Pad` (`src/components/SpeciesDashboardScreen.tsx:799-803`) and the pulse strip card `{species} Memo Pad — Open the permanent Memo Pad` (`src/components/speciesDashboard/SpeciesPulseStrip.tsx:196-203, 508-515`).
- **Route to the original file?** No. After Confirm the inspection is cleared (`src/components/hub/useHubImportActions.ts:708`); the app does not keep the picked file and shows no memo text or original file view anywhere. To check the seller's exact words, the buyer must open the transfer JSON file outside the app. The merge toast only says `+1 added, 0 updated, 1 photos merged` and the summary card only lists record counts.

## 5. What the buyer sees if it is held back

- **Yes, there is an existing place.** The Backup check card already shows a one-sentence note for this file shape, before the keeper confirms, at `src/components/hub/HubImportsPanel.tsx:656-658`:

  `Animal Transfer File: one animal with its photos, tasks and care log, not a full backup; parents not in the file are not linked.`

  A second sentence there, inside the same `transferShape === 'single-animal'` block, can say the seller's species memo is not imported. No new button, route, modal or screen. The wording needs Bea's read.
- **After the merge** the import summary card (`importMergeSummaryLines`, `src/domain/importedAnimalCompleteness.ts:81+`) and the hub import feedback can carry a line too, but that is a second edit; the preview sentence is the one place that tells the buyer before the merge.
- The buyer's own memo pad stays as it was: empty for a new buyer, or the buyer's text when one already exists.

## 6. Data risk either way

- **Overwrite of an existing buyer memo (if it lands):** yes. If the seller's `memoUpdatedAt` is newer than the buyer's, or the buyer's memo has no stamp, the rule at `src/domain/syncAndExports.ts:194-196` picks the seller's text even when the buyer's pad has words. The buyer's words are replaced. The merge path takes no safety rolling backup (only `replace` does, `src/hooks/workspaceStore/backupImportController.ts:140-146`).
- **Duplicate:** no duplicate species row or second pad; profiles merge by lower-case species name and keep the buyer's profile `id` (`src/domain/syncAndExports.ts:202-207`). If the buyer has no profile for that species, the seller's profile is added whole (lines 181-189).
- **Loss of the seller's exact words:** `sanitizeSpeciesMemo` normalises CRLF and strips control characters (and caps at 50,000 chars) on read and merge (`src/domain/workspaceBackupParsing.ts:424`, `src/domain/syncAndExports.ts:176, 192`); normal text is unchanged. If the buyer's memo wins, the seller's memo is not copied anywhere in the buyer's workspace. If held back, the seller's words exist only in the original transfer file (outside the app).
- **Neighbouring risk seen while reading (not HANDOFF-8):** when the incoming species profile's `updatedAt` is newer, its other profile fields replace the buyer's (`src/domain/syncAndExports.ts:202-218`), and the single-animal file carries the sender's `settings.updatedAt`, `workspaceName` and `breederName` (lines 1003-1008), so an older buyer workspace can also take the sender's settings (merge lines 156-159; the HANDOFF two-devices findings already note this was not walked).

## 7. Recommendation and smallest change for each option

- **Recommendation (one line):** hold the seller's species memo back on an Animal Transfer File merge; the animal's new home should not import the seller's private species scratch pad, and the buyer's pad should not be overwritten by it.
- **If Bea/Bo pick "hold back" (smallest change, one landing):**
  1. In `importJsonBackup` (`src/hooks/workspaceStore/collectionBackupImportActions.ts:86-96`), when `parsed.transferShape === 'single-animal'` and `mode === 'merge'`, pass a copy of `parsed.snapshot` whose `speciesProfiles` have `memoText: ''` and `memoUpdatedAt: ''` (or add one option to `installImportedSnapshot`/`mergeWorkspaceSnapshots` to skip the incoming memo). The buyer's existing profile and memo stay as they are; a transfer file never writes a memo.
  2. Add one plain sentence to the existing `Animal Transfer File:` note at `src/components/hub/HubImportsPanel.tsx:656-658` (wording for Bea).
  3. Small tests in `src/domain/__tests__/singleAnimalTransfer.test.ts` and `src/components/__tests__/importExportHubInspectionWords.render.test.tsx`.
  4. Checks: focused tests, `npx tsc --noEmit`, `npm run verify:gates`, `npm run verify:bundle-budget`, `npm run build`, `git diff --check`, plus one import walk at 390 and 1280.
- **If Bea/Bo pick "let it land" (no change):** the memo arrives under the rule in section 2; the only smaller guard worth naming is to stop the overwrite of a non-empty buyer memo on a transfer merge (change the `pickIncomingMemo` rule in `mergeWorkspaceSnapshots` for transfer files), which is a second behaviour and a larger change than holding it back.
