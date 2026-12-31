# Shape 10 — delete and restore counts: source review (2026-12-31)

**Base:** AskKim/A3-5 `origin/main` `0a6443748`.

**Checked first:** Current `main` has no shape 10 report. A previous browser walk, `docs/agent/state/SHAPE-10-DELETE-RESTORE-2026-12-25.md`, is no longer on `main`. It used clean data and did not cover these source-level disagreements.

**Method:** Read-only source review. No app code, test, bundle, precache, chunk or ceiling change. “True” means what the write and merge code actually does.

## 1. Animal delete says “Cleared with it: none” while it clears fields and deletes wool and reservations

- Words: toast `Cleared with it: none.` / `Linked to it: none.`; editor notice `Cleared with it: none.`; confirmation `Delete clears {animalName}'s details: its photos, care logs and wool harvests are removed; its weights, notes, cage, breeder, owner, genotype and legs are cleared.`; usage dialog starts `{animalName} is used in these records:` and lists only breeding, pedigrees, litters, shows, legs, care, expenses, photos and open tasks, with no row for wool harvests or reservations.
- Files: `src/hooks/workspaceStore/animalCrudUnits.ts:205-213,243`; `src/components/animalEditor/AnimalEditorFooter.tsx:19-35`; `src/components/animalEditor/DeleteAnimalDialog.tsx:37-51,68-73,102-111`.
- Disagreement: the delete removes photos, care logs, wool harvests and animal reservations (`src/storage/webSqliteEntityWrites.ts:369-372`) and clears notes, cage, breeder, owner, genotype, legs and weight, but both receipts count only weights, photos and care logs. An animal with notes, a cage, wool or reservations but no weight, photo or care log shows `Cleared with it: none.`

## 2. Animal delete has two receipts that can show different counts

- Words: editor `{name} moved to Deleted. Cleared with it: ... Still linked to its marker: ...`; Herd toast `{name} moved to Deleted. Restore to Active brings it back without its cleared details. Cleared with it: ... Linked to it: ... Kits keep a marker. Backups: Hub → System Backup.`
- Files: `src/components/animalEditor/AnimalEditorFooter.tsx:19-35,138`; `src/hooks/workspaceStore/animalCrudUnits.ts:205-243,339-345`; `src/domain/animalUsage.ts:84-139`.
- Disagreement: the editor receipt filters photos, care logs, shows, ledger entries and tasks by same species, while the delete removes and counts all photos and care logs by animal id. A mismatched-species row counts in the toast only. The toast also adds unused-photo and open-task counts; the editor receipt does not. Labels differ too.

## 3. “Removed N unused photos” can be false or count other orphans

- Words: `Removed {freedPhotoCount} unused photo{s}.`
- File: `src/hooks/workspaceStore/animalCrudUnits.ts:311-345`.
- Disagreement: the pruner runs on a probe snapshot and removes every orphan photo in the workspace, including ones orphaned before this delete. The count is set before the delete call, and a swallowed failure still prints the sentence.

## 4. “Restore to Active” leaves the record marked Deleted, and its count status disagrees with the screen

- Words: `Moved {N} animal(s) back to Active Herd. Details cleared by a delete stay cleared.`; dialog `Restore to Active brings the marker back without the cleared details.`; row `Deleted`; details `· Deleted`.
- Files: `src/hooks/workspaceStore/animalCrudUnits.ts:71-77,138`; `src/components/herd/HerdListCardRow.tsx:68`; `src/components/herd/HerdListCardRowDetails.tsx:74`; `src/components/animalEditor/animalEditorSaveHandlers.ts:137`; `src/domain/models/helpers/animalStatusQueries.ts:38-39`; `src/components/herd/AnimalProfileView.tsx:255`.
- Disagreement: restore clears `archived` but keeps `deletedAtIso`. The row and profile still treat it as deleted, while the herd count counts it as active.

## 5. Import undo leaves the receipt and history showing the original added count

- Words: `New animals added: {importReceipt.rowsAdded}.`; `Status: Undone.`; history `{date} · {batch.rowsAdded} added`.
- Files: `src/components/ExternalImporterPanel.tsx:66-93,106-108,191-193,220`; `src/components/external-importer/ImportBatchHistorySection.tsx:181-189`.
- Disagreement: undo never changes `rowsAdded`, so the receipt and history still show N added beside Undone. The removal count appears only in the screen-reader status block.

## 6. Import undo shows “Undone” while protected animals remain, and hides the kept count

- Words: `Undone` badge; `Status: Undone.`; `Removed {N} animal(s) from import.`; `No animals removed; {M} kept safe.`; `No removable animals left from {platformName}.`
- Files: `src/components/ExternalImporterPanel.tsx:82-91`; `src/components/external-importer/ImportBatchHistorySection.tsx:64,184`; `src/hooks/workspaceStore/backupFileTransferUnits.ts:627-660`.
- Disagreement: the batch is marked undone even when protected animals are kept; the visible receipt says Undone while M animals stay, and the kept count is only announced to screen readers.

## 7. SQLite restore says unnamed animals will be skipped, but loads them

- Words: `{N} animal record(s) in the file have no name or a tattoo and will be skipped.`; preview `Animals {animalCount} ({active} active / {archived} archived)`; starting note `Restoring {animalCount} animal(s) ...`; result card `Restored SQLite database "{name}" — {animalCount} animals ...`; toast `Loaded SQLite database ({snap.animals.length} animal(s), {photoCount} photo(s)).`
- Files: `src/domain/archiveInspector.ts:136-150,303-310`; `src/hooks/workspaceStore/backupFileTransferUnits.ts:75-83,112,149`; `src/components/hub/HubRestoreInspectionPanel.tsx:194-197,289-293`; `src/components/hub/hubBackupImportActions.ts:290,297`; `src/components/hub/hubBackupMessages.ts:34-46`.
- Disagreement: the inspector drops unnamed records from the installable set and prints the lower count, but the SQLite import loads every record. Result card and toast disagree by one or more animals.

## 8. Backup preview and result count offloaded animals and photos as live incoming

- Words: merge preview `Will add {N} new animal(s) & {P} new photo(s), while matching ... Of the matched animals, {N} will be replaced by the file copy and {M} keep the copy already here.`; replace preview `Incoming ({N} animal(s): {A} active, {B} archived, ...)`; JSON result `Restored JSON backup "{name}" — {N} animals (... {C} offloaded) and {P} photos.`
- Files: `src/hooks/workspaceStore/collectionJsonBackupImport.ts:55,65-74`; `src/hooks/workspaceStore/collectionArchiveBackupImport.ts:88,95,104-110`; `src/hooks/workspaceStore/collectionBackupImportPorts.ts:28-45,90-93`; `src/domain/backupVaultMerge/restoredBundleMerge.ts:140-184`; `src/components/hub/hubBackupImportActions.ts:245-253,297,305,320`; `src/components/hub/HubRestoreInspectionPanel.tsx:344-361`; `src/components/hub/hubBackupMessages.ts:39-47`.
- Disagreement: the cold-bundle restore runs after the preview is made, so previews count offloaded animals and photos as new live rows. Result card and toast use different counts and disagree.

## 9. Merge preview replace/keep counts and “newer” wording can disagree with the actual merge

- Words: `Of the matched animals, {N} will be replaced by the file copy and {M} keep the copy already here.`; `, {N} kept the copy already here`; `The file's copy was newer for {N} animal(s), so it replaced the copy here.`; `Skipped {N} duplicate id.`
- Files: `src/domain/archiveInspector.ts:278-287`; `src/domain/syncAndExports/shared.ts:30-43`; `src/domain/syncAndExports/merge.ts:54-80`; `src/hooks/workspaceStore/backupImportController.ts:225-228`; `src/domain/importedAnimalCompleteness.ts:159,169`.
- Disagreement: the preview compares `_rev` then `updatedAt` only, while the merge also compares canonical JSON and clamps future stamps, so a tied record can go the other way. The card says newer when a tie was settled by comparison.

## 10. Stress-test panel shows 0 of your own records while refusing because of your own records

- Words: `Your own records found there: {keeperRows}. Rows Clear will remove now: {markedCount}.`
- Files: `src/components/storageStress/FailurePanel.tsx:49-61`; `src/components/storageStress/WorkspacePanel.tsx:41-47`; `src/app/storageStressRun.ts:109-714`; `src/components/storageStress/stressRows.ts:54-80`.
- Disagreement: a growth batch that fails partway keeps its rows in the dataset, so the marked count includes them while the reported written rows exclude them. The panel can say `Refused at 300 rows` and `Rows marked for Clear: 420`.

## 11. Stress Clear failure and retry count rows that were already removed

- Words: `Clear stopped after {time} with {failure.rows} row(s) removed. Message: ...`; `The remaining marked rows stay on the page. Press Clear again to remove them.`; `Rows Clear will remove now: {markedCount}.`; `Remove {markedCount} marked rows?`; `Removed {clearedReport.rows} rows in {time}.`
- Files: `src/components/storageStress/FailurePanel.tsx:29-38`; `src/components/storageStress/WorkspacePanel.tsx:45-47`; `src/components/storageStress/RemoveSetPanel.tsx:63-65`; `src/components/storageStress/ClearedPanel.tsx:28-29`; `src/components/storageStress/useStorageStressRun.ts:602-667,709-714`; `src/components/storageStress/stressRows.ts:54-80`; `src/app/storageStressRun.ts:150-187`.
- Disagreement: after a failed Clear the marked datasets stay, so the count includes rows already removed. A retry resends deleted ids and reports the submitted count as removed.

## What was done

Read the delete and restore code, checked current and historical main for an existing shape 10 write-up, added one wire entry to `docs/agent/team/wire/chats.md` citing `plans/reports/DELETE_RESTORE_COUNTS_2026-12-31.md`, regenerated the knowledge chapter for the wire file size, ran `npm run verify:gates -- --skip-build`, merged current main, and landed the wire commit on A3-5 main via the Merge Train (merge `a4f953c75`). No app code changed.
