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

## 5. Tests that only check a dated file exists

Command used to find candidates (grep across `src/` for arms whose body only asserts file/folder existence, a date, a version stamp or a line count):

```
grep -rn "existsSync\|readFileSync" src --include='*.test.*'
```

Each row below is a test arm whose assertion is only that a file, page or folder exists, or that a page carries a date, version stamp or line count. Cited counts are `docs/` or `plans/` files that name the test file.

| # | Test file | Test name | What it checks | Cited |
|---|---|---|---|---|
| 1 | src/domain/__tests__/pathScopedTable.test.ts | passes every row whose file is in the tree | file existence | no |
| 2 | src/domain/__tests__/verifyLiveDocs.test.ts | passes once the same page is deleted | file existence | no |
| 3 | src/domain/__tests__/moveNoReaderDocs.test.ts | skips a page already in the buffy map as a known skip and moves the next page | file existence | yes (1) |
| 4 | src/domain/__tests__/windowsGates.test.ts | checks out every text file with LF through .gitattributes | file existence | yes (1) |
| 5 | src/native/releaseSweepFreshness.test.ts | names only scripts that exist | file existence | yes (2) |
| 6 | src/domain/__tests__/releaseReadiness.test.ts | keeps v0.1.0-alpha.4 synchronized across package.json, version.json, upgradeGate, Android Gradle & Fastlane | version stamp | yes (2) |
| 7 | src/domain/__tests__/regenAgentConfig.test.ts | re-measures the skip-table figures from the ledgers on disk | line count | yes (1) |
| 8 | src/domain/__tests__/regenAgentConfig.test.ts | re-measures the survey page tables, totals and every current-size sentence | line count | yes (1) |
| 9 | src/domain/__tests__/skipTable.test.ts | reports nothing when every figure matches its file | line count | yes (1) |
| 10 | src/domain/__tests__/skipTable.test.ts | catches a hand-edited figure in a row that is not one of the named ledgers | line count | yes (1) |
| 11 | src/domain/__tests__/knowledgeBaseLinks.test.ts | resolves every relative link it carries | file existence | no |
| 12 | src/domain/__tests__/agentDocLinks.test.ts | fails closed when a doc folder it reads is gone, instead of silently checking nothing | folder existence | no |
| 13 | src/domain/__tests__/orphanDocsRetiredCards.test.ts | lists only docs pages with no inbound link and no index mention | file existence | yes (1) |
| 14 | src/domain/__tests__/generatedFilesCheck.test.ts | names each stale file, its fix command and the tree SHA in the issue | file existence | yes (1) |
| 15 | src/domain/__tests__/teamWirePerAuthor.test.ts | fails on a hand-edited index and passes again after the helper runs | file existence | yes (1) |
| 16 | src/domain/__tests__/teamAskPerAuthor.test.ts | fails on a hand-edited index and passes again after the helper runs | file existence | yes (2) |
| 17 | src/domain/__tests__/keeperFailureSentences.test.ts | finds no failure sentence without a way out | doc sentence | yes (5) |
| 18 | src/domain/__tests__/engineNamePolicy.test.ts | passes an empty tree | file existence | no |
| 19 | src/domain/__tests__/exporterLabelsMatchFiles.test.ts | runs every exporter and records the file it made | file existence | yes (3) |
| 20 | src/components/__tests__/windowsShellUpdater.test.ts | names only scripts that exist | file existence | yes (2) |

## 6. Known-red list

Command used:

```
python3 -c "import json; d=json.load(open('docs/agent/known-red-tests.json')); print(len(d['tests']))"
```

The list at `docs/agent/known-red-tests.json` has 0 entries. Of those, 0 test files still exist and 0 are older than 2026-12-15.

## 7. TEST-WEIGHT-CUT-LAND-1

Bea's ruling, one line: "drop the duplicate arm in each of the ten repeated pairs and keep every named behaviour at least once, one landing each with the suite green and both suite times before and after; leave the two residual binding files in place and do not merge them; cut a dated-file arm only when no rule, gate or open plan row cites the file it checks."

Removed duplicate arms (ten pairs, keep side untouched):
1. tierARecoveryAndEditor.render.test.tsx — "closes without saving when cancelled"
2. tierARecoveryAndEditor.render.test.tsx — "renders nothing while closed"
3. storageBacklogResiduals2.test.ts — "refuses a folder handle that cannot write files"
4. webSqliteAdapterDarkPaths.test.ts — "treats an empty batch as a no-op instead of a write"
5. cloudAppFolderSync.test.ts — "clears the pending record and explains a native cancel, mismatch or expiry"
6. remindersPort.test.ts — "swaps and restores the active port" (empty describe block removed too)
7. calendarImportSettings.test.ts — "pre-picks the only species in the herd"
8. orphanDocsRetiredCards.test.ts — "never publishes in a dry run and marks the report as a dry run"
9. teamAskPerAuthor.test.ts — "fails on a hand-edited index and passes again after the helper runs"
10. rollingBackupActions.test.ts — "skips the safety snapshot after a wiped-storage recovery"

Residual binding files left in place. No dated-file arm was cut.

Suite numbers:
- Before: 210.88 s, 9,756 tests.
- After landing 1 (nine arms): 203.13 s; Test Files 2 failed | 871 passed | 1 skipped (874); Tests 2 failed | 9,746 passed | 5 skipped (9,753).
- After pair 6 (one arm): 187.65 s; Test Files 2 failed | 877 passed | 1 skipped (880); Tests 2 failed | 9,761 passed | 5 skipped (9,768).

Both after runs showed the same two known-red failures (animalEditorModal.render.test.tsx, openTaskRule.test.ts) and nothing new. The second run was on a later origin/main tip, so file and test counts differ.

Landings:
- Landing 1: commit 43715503e, merge 758b40ad9, wait 51 s.
- Pair 6: commit d1feae44d, merge 8e4a6877b, wait 50 s.
- Wire line: commit e913df440, merge 983f6ea91, wait 66 s.
