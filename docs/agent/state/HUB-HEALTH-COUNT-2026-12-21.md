# Health count facts: what the `Health issues: N` line counts

**Last-Edited:** 2026-12-21

**Status:** facts kept, wording open

**Job:** `T1-PREVIEW-HEALTH-FACTS-1`, read-only, 2026-12-21, for Bea's wording on the Record checks card. No A3-5 file changed. Status: facts kept, wording open.

The `Health issues: N` line on the Record checks card counts structural health issues in the backup file being previewed. Today it names nothing, links nowhere, and is only a number. The count is data-dependent, not a constant.

## 1. The count path

`analyzeWorkspaceDataHealth` in `src/domain/dataHealthCheck.ts` returns `totalIssueCount` (`src/domain/dataHealthCheck.ts:606`). `inspectSnapshotBeforeRestorePure` calls it at `src/domain/archiveInspector.ts:176` and stores `healthIssueCount: healthReport.totalIssueCount` (`src/domain/archiveInspector.ts:265`). The keeper-facing surface is `src/components/hub/HubImportsPanel.tsx:748`: `` `Health issues: ${restoreInspection.healthIssueCount}` ``.

## 2. The two issues on the transfer file

Two dangling parent links: the transfer file's animal carries `sireId` and `damId` pointing to parents that are not in the file. In `analyzeWorkspaceDataHealth`, for each animal it loops `[animal.sireId, animal.damId]` and increments `danglingCount` when `allById.get(parentId)` is missing; it then pushes one `DANGLING_PARENT_LINK` issue with `count: danglingCount` (`src/domain/dataHealthCheck.ts:268`). The file omits the parent records: `buildSingleAnimalTransferJson` in `src/domain/syncAndExports.ts:994-1040` writes `sireId`/`damId` without parent records. So the number is 2.

## 3. What a keeper sees after the merge

The profile shows "No sire is recorded yet…" and "No dam is recorded yet…". The animal's notes gain `[Health Repair: unlinked missing sire ID …]` and `[Health Repair: unlinked missing dam ID …]` (`src/domain/dataHealthCheck.ts:723`). The preview line itself names neither parent.

## 4. Why the number is not a constant

The number is computed at runtime on the incoming snapshot. A file whose parents were present would give 0. It is not a build flag or constant: no hardcoded 2 exists in `archiveInspector.ts` or `HubImportsPanel.tsx`, and the photos-only path sets `healthIssueCount: 0` (`src/domain/archiveInspector.ts:368`). `totalIssueCount` is `issues.reduce((acc, i) => acc + i.count, 0)` (`src/domain/dataHealthCheck.ts:606`).

The keeper-facing wording is Bea's call and is not yet made, so nothing on this page reads as a decision.
