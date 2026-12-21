# Test weight audit — 2026-12-21

Version stamp: dev main `0.1.0-alpha.4`; live `/pedigree` `0.1.0-alpha.3` at `baadeb2`.

Scope: read-only. No test changed, no gate, budget or ceiling touched.

## 1. Timing run

Command used for per-file times:

```
npx vitest run --reporter=default
```

`npm test -- --reporter=verbose` and `npx vitest run --reporter=verbose` printed per-test times only, not per-file times, so the default reporter run above is the one used for the table.

Result of that run: 873 test files (870 passed, 2 failed, 1 skipped), 9756 tests (9749 passed, 2 failed, 5 skipped), duration 210.88 s.

## 2. Ten slowest test files

| # | Test file | Time (ms) | Tests |
|---|---|---:|---:|
| 1 | src/components/__tests__/routeTable.test.tsx | 18561 | 36 |
| 2 | src/domain/__tests__/mergeTrain.test.ts | 17726 | 28 |
| 3 | src/components/__tests__/moduleGating.render.test.tsx | 8733 | 43 |
| 4 | src/components/__tests__/importExportHubModes.render.test.tsx | 8430 | 36 |
| 5 | src/storage/__tests__/sqliteIdbPersistenceDumps.test.ts | 8032 | 9 |
| 6 | src/components/__tests__/storePropsContracts.render.test.tsx | 7739 | 6 |
| 7 | src/components/__tests__/speciesDashboardHub.render.test.tsx | 6919 | 27 |
| 8 | src/components/__tests__/componentsScreenResiduals.test.tsx | 6770 | 49 |
| 9 | src/hooks/__tests__/workspaceStoreFacadeResiduals2.test.tsx | 6279 | 12 |
| 10 | src/components/__tests__/componentsScreenPanelsResiduals.test.tsx | 6274 | 66 |

## 3. Ten largest test files by lines

| # | Test file | Lines | Tests | Covers |
|---|---|---:|---:|---|
| 1 | src/components/__tests__/componentsBindingBacklogResiduals.test.tsx | 2120 | 85 | residual bindings for breeding breakdown and species pulse strip |
| 2 | src/components/__tests__/componentsBindingResiduals.test.tsx | 2006 | 76 | residual component bindings |
| 3 | src/hooks/__tests__/utilsFeaturesAppResiduals.test.tsx | 1933 | 115 | residual utils, features and app bindings |
| 4 | src/components/__tests__/componentsScreenPanelsResiduals.test.tsx | 1709 | 66 | residual screen panels |
| 5 | src/storage/__tests__/sqliteRowWritersCoverage.test.ts | 1663 | 31 | SQLite row writer coverage |
| 6 | src/storage/__tests__/storageBacklogResiduals.test.ts | 1588 | 79 | storage backlog residuals |
| 7 | src/engine/__tests__/engineBacklogResiduals2.test.ts | 1580 | 75 | engine backlog residuals |
| 8 | src/storage/__tests__/sqliteRowMappersCoverage.test.ts | 1546 | 30 | SQLite row mapper coverage |
| 9 | src/components/__tests__/importExportHubBackupRestore.render.test.tsx | 1483 | 48 | import/export hub backup restore render |
| 10 | src/components/__tests__/herdRegistry.render.test.tsx | 1423 | 53 | herd registry render |

## 4. Repeated tests (at most ten pairs)

| # | Test name | File A (keep) | File B (drop candidate) | Why keep A |
|---|---|---|---|---|
| 1 | closes without saving when cancelled | animalEditor.render.test.tsx | tierARecoveryAndEditor.render.test.tsx | core editor path; tier file is a recovery variant |
| 2 | renders nothing while closed | aboutModal.render.test.tsx | tierARecoveryAndEditor.render.test.tsx | component-level check; tier file repeats it |
| 3 | refuses a folder handle that cannot write files | localSyncChannelsBranches.test.ts | storageBacklogResiduals2.test.ts | named channel seam; residual is a duplicate arm |
| 4 | treats an empty batch as a no-op instead of a write | webSqliteAdapterJsonFallback.test.ts | webSqliteAdapterDarkPaths.test.ts | focused fallback seam; dark-paths arm repeats it |
| 5 | clears the pending record and explains a native cancel, mismatch or expiry | googleCalendarOAuth.test.ts | cloudAppFolderSync.test.ts | OAuth seam is the owner of this behaviour |
| 6 | swaps and restores the active port | incomingFilePort.test.ts | remindersPort.test.ts | incoming file port is the subject; other ports mirror it |
| 7 | pre-picks the only species in the herd | calendarImportMatching.test.ts | calendarImportSettings.test.ts | matching logic is the core; settings file repeats setup |
| 8 | never publishes in a dry run and marks the report as a dry run | weeklyDocSweep.test.ts | orphanDocsRetiredCards.test.ts | weekly sweep is the main owner of the dry-run path |
| 9 | fails on a hand-edited index and passes again after the helper runs | teamWirePerAuthor.test.ts | teamAskPerAuthor.test.ts | wire authoring is the primary case; ask mirrors it |
| 10 | skips the safety snapshot after a wiped-storage recovery | restoreOrchestrator.test.ts | rollingBackupActions.test.ts | restore orchestrator owns recovery; backup actions repeat it |

No test was changed by this audit.
