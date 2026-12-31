# STRESS_COUNTS_2026-12-31

Base: `AskKim/A3-5` main `4f3c61198`. Method: code read plus focused tests (37 passed). No browser walk. All numbers are for Storage Stress Small: 300 animals + 30 breedings + 30 photos + 1 species profile = 361 rows; all 300 stress animals are Active.

## Findings — reader disagreements

### 1. Clear also removes keeper rows attached to stress or Quick Add rows
- Screen: Storage Stress, Remove the set / Cleared; Herd, Add Rabbit, Admin Quick Add, Clear.
- Shows: `Rows now marked: 361`, `Removed 361 rows`, `Only rows this tool made were touched.` Admin Quick Add `Clear quick-add rabbits (42)` for 25 rabbits + 17 photos.
- True: a keeper care log, photo, wool harvest or reservation on a generated stress animal, or a keeper task on a stress breeding, is deleted too (362 rows for one extra) while the screen says 361. The same cascade applies to a Quick Add rabbit carrying a keeper photo or care log (43 deleted for a 42 count).
- Why: `deleteAnimalsBatch` deletes animal photos, care logs, wool harvests and reservations for every deleted animal id; `deleteBreedingsBatch` deletes tasks and reservations linked to deleted breedings. Clear and Quick Add call those batch methods directly and their marked lists do not include the attached keeper rows.
- Files: `src/storage/webSqliteEntityWrites.ts:330-358` (cascade at 335-341), `:522-544` (cascade at 527-531); `src/app/storageStressRun.ts:150-190`; `src/components/storageStress/useStorageStressRun.ts:601-655`; `src/components/storageStress/ClearedPanel.tsx:28-32`; `src/app/ports/adminQuickAddRun.ts:35-46`; `src/components/AdminQuickAddPanel.tsx:100,140-156`. Admin Quick Add is hidden from the keeper build.

### 2. Find the edge reports fewer refused rows than are on disk
- Shows: `Refused at 5 rows, in the 3-animal batch.` On the same panel `Rows marked for Clear: 9`; the Remove panel also says 9.
- True: 9 rows are on disk. Batch 1 wrote 5. Batch 2 wrote 3 animals + 1 breeding before its photo write failed. The report uses only completed batches and omits the 4 rows kept from the failed batch.
- Files: `src/components/storageStress/useStorageStressRun.ts:511-529,552-561`; `src/components/storageStress/EdgeReportPanel.tsx:46-55,82-86`; `src/app/storageStressRun.ts:130-144`; `src/components/storageStress/types.ts:91-100`. Existing test pins 5 shown and 9 marked: `src/components/__tests__/storageStressPage.markedCount.test.tsx:191-195`.

### 3. Failed Clear keeps already-removed rows in its marked and retry counts
- Shows after the photos table deletes 30 rows and the animals table then fails: `Clear stopped ... with 30 rows removed.`; Remove panel still `Rows now marked: 361`; question `Remove 361 marked rows?`; after retry `Removed 361 rows`.
- True: 331 rows remain and the retry removes 331. `removeStressRun` adds each submitted id-list length after a table step without checking how many rows existed; `handleClear` never trims deleted rows from the snapshot or refs; `markedCount` only becomes 0 after full success.
- Files: `src/components/storageStress/useStorageStressRun.ts:601-655,662-668,709-714`; `src/app/storageStressRun.ts:150-190`; `src/components/storageStress/RemoveSetPanel.tsx:46-47,61-65`; `src/components/storageStress/FailurePanel.tsx:29-38`; `src/components/storageStress/ClearedPanel.tsx:28-32`.

### 4. Last numbers “already on disk” reads a stale snapshot
- Shows after one Small success, press Small again without reload: `0 already on disk`; actual 361. After Clear without reload, start Small again: `361 already on disk`; actual 0.
- Why: `rowsBeforeRun` is only the store snapshot's marked count, which Admin writes and Clear do not refresh; it ignores `lastDatasetRef` and `edgeDatasetsRef`.
- Files: `src/components/storageStress/useStorageStressRun.ts:158-161,322,371,467,707-714`; `src/components/storageStress/LastNumbersPanel.tsx:53-60`; `src/components/storageStress/ProgressPanel.tsx:58-61`.

### 5. Admin Quick Add Clear count includes photos under a rabbit label
- Shows `Clear quick-add rabbits (42)` for 25 quick-add rabbits + 17 quick-add photos; true 25 rabbits. `clearableCount = animalIds.length + photoIds.length`.
- Files: `src/components/AdminQuickAddPanel.tsx:100,248`; `src/domain/adminQuickAdd.ts:114-119`. Hidden from the keeper build. Already reported on 2026-12-24 and still present.

### 6. Own-records count says 0 while the blocking refusal says 1 for a keeper species profile
- Shows `Your own records found there: 0.` and `Refused: 1 your own records block this tool ...`. True: 1 keeper row (the species profile) blocks. `countKeeperRowsInStressWorkspace` counts only animals, breedings and photos; `countKeeperRowsBlockingStorageStress` also counts species profiles.
- Files: `src/components/storageStress/WorkspacePanel.tsx:43-53`; `src/components/storageStress/useStorageStressRun.ts:148-156`; `src/domain/storageStress.ts:609-621,629-648`.

## Clear ownership check

| Control | Own rows only? | Count agrees? |
| --- | --- | --- |
| Storage Stress Clear | Yes on selection, but adapter cascade deletes keeper attachments (#1) | No on partial failure (#3) and cascade (#1); clean run 361 = 361 = 361 |
| Admin Quick Add Clear | Yes on selection, but cascade applies (#1) | No: label counts photos as rabbits (#5); cascade can delete extra (#1) |
| Tasks Clear outdated and overdue | Yes, no cascade | Yes |
| Species Hub Clear Non-Testing Data | Removes the stress set by design, keeps seed and sample-managed rows, adds one safety Backup Copy | Yes: 360 = 360 |

## What agrees after a clean Small run and reload

Storage Stress finished report `361 rows`, Last numbers `361 of 361`, Workspace `Rows Clear will remove now: 361`, Remove panel `Rows now marked: 361`, Clear question `Remove 361 marked rows?`, Cleared `Removed 361 rows`. Herd 300 active, Breeding 30, photos 30, tasks 0; Home, Hub, Settings and calendar counts agree. Species Hub `Delete All Storage Stress Records (360)` counts records only, a scope difference not a wrong count. Device Capability saved records is 360 under its seven listed kinds. Old Home due-soon `+N more` bug is fixed (`HomeSpeciesScreen.tsx:818-820`, test at `homeSpeciesScreenFlows.render.test.tsx:649`).

## Limits

Code-only review, no browser walk. The Quick Add bug sits in an Admin-only panel and is not in the keeper build. Clear failure and cascade findings came from code and existing tests, not live runs.
