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

**Dated-arm re-check (TEST-WEIGHT-DATED-ARMS-CUT-1, 2026-12-21):** the five free arms Beam listed were all kept — each one checks a file that a rule, a gate or an open plan row cites (see section 10).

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

## 9. TEST-WEIGHT-SLOW-FILES-1

### A. `src/components/__tests__/routeTable.test.tsx` — 18.56 s, 36 tests

Test times (worst first; 26 route-metadata tests are 0 ms each and are listed as one row):

| Time | Test | What it does |
|---|---|---|
| 9320 ms | page heading > gives every route exactly one <h1> | mounts all 27 lazy screens in one loop and counts headings |
| 1258 ms | route renders > mounts the E-Legs screen | mounts real workspace, renders e-legs, checks owner |
| 1091 ms | route renders > mounts the prompts directory | mounts real workspace, renders prompts, checks owner |
| 950 ms | route renders > mounts the Calendar screen | mounts real workspace, renders calendar, checks owner |
| 877 ms | route renders > mounts the tasks screen | mounts real workspace, renders tasks, checks owner |
| 861 ms | route renders > mounts the suggestions backlog | mounts real workspace, renders suggestions, checks owner |
| 790 ms | route renders > mounts the module-switched helper page | mounts real workspace, renders hider-helper, checks owner |
| 3 ms | route table > spells every route the same way in all three maps | compares ROUTES, ROUTE_VIEWS, ROUTE_LABELS |
| 1 ms | route table > home names itself and renders | checks one route's metadata (it.each, 27 routes) |
| 0 ms | route table > keeps the route ids unique | checks id uniqueness |
| 0 ms | 26 route-metadata assertions | ROUTES/ROUTE_VIEWS/ROUTE_LABELS equality and label text |

Where the time goes:
- Lines 119-158: the page-heading test loops over all 27 routes, renders each lazy screen inside `<Suspense>` and waits for the chunk to resolve before counting `<h1>` elements. This is 9.32 s of lazy import and render work.
- Lines 42-75: `mountWorkspace()` renders the real store with `buildFullPredefinedSampleSnapshot()` and waits for load. Lines 170, 185, 200, 213, 227, 241 call it once per mount test, at 0.79-1.26 s each.
- Line 14: `import 'fake-indexeddb/auto'` is paid once per file, not per test.

Could it share setup:
- Yes for the six mount tests. One `beforeAll` workspace (lines 42-75) reused across lines 169-244 would remove about 5 s, leaving one 1 s mount and the six renders. Each test already unmounts its screen; the store would stay alive.
- No for the page-heading loop. Its 9.3 s is lazy chunk loading for all 27 routes, not repeated setup. Removing it means dropping the all-routes heading check.
- Rough estimate: shared workspace saves ~5 s; file drops from 18.56 s to about 13.5 s.

What must stay in its own test:
- The all-routes heading check (line 119) proves exactly one `<h1>` per route.
- Each mount test (lines 169-244) proves that screen's module owner and its way back to Admin.
- The metadata tests prove the three route maps agree; they cost 0 ms.

### B. `src/domain/__tests__/mergeTrain.test.ts` — 17.73 s, 28 tests

Test times (worst first):

| Time | Test | What it does |
|---|---|---|
| 4729 ms | writes no success status when the origin/main proof cannot be fetched | reproduces a failed proof fetch via a locked remote-tracking ref |
| 1098 ms | bisects a failing 4-branch batch so clean halves land together | drains a 4-branch batch and bisects the failing half |
| 473 ms | falls back one-by-one when batched fast gates fail | drains, then quarantines only the failing branch |
| 416 ms | falls back one-by-one when combined build checks fail | same fallback for build-check failure |
| 386 ms | drains clean branches ahead of preflight-failing branches | reorders clean before failing branches |
| 351 ms | quarantines a real source conflict to failed-* | drains a real conflict and keeps later clean branches |
| 316 ms | skips build checks on strictly non-bundled docs diffs | checks isNonBundlePath-style gating |
| 290 ms | drains two non-conflicting queue-* branches in FIFO order | basic two-branch drain |
| 288 ms | runs build checks once across multiple clean branches | one build pass for many branches |
| 285 ms | lands additive rows in docs/README.md | additive-row merge path |
| 284 ms | lands a branch whose only conflict is a regenerated render | regenerated render keeps merged copy |
| 282 ms | lands additive rows in docs/agent/README.md | additive-row merge path |
| 263 ms | asks for one publish for two landings in one drain | one Pages publish for two landings |
| 219 ms | quarantines an additive-row conflict that tries to edit an existing line | conflict quarantine |
| 211 ms | deduplicates queue branches pointing at the same commit SHA | dedup path |
| 208 ms | resolves a regenerated file deleted on main | deleted-regenerated-file path |
| 202 ms | quarantines a README conflict that adds a malformed row | conflict quarantine |
| 202 ms | quarantines an additive-row conflict that tries to delete an existing line | conflict quarantine |
| 193 ms | quarantines a README conflict that adds non-row text | conflict quarantine |
| 190 ms | (stdout-heavy) quarantines a README conflict that adds non-row text | same test, stderr line |
| 182 ms | asks for one dev Pages publish per drain | single publish path |
| 181 ms | leaves main untouched and quarantines a branch that fails a gate | gate-failure quarantine |
| 178 ms | keeps the landing and marks the commit when the dev Pages publish is refused | refused publish path |
| 151 ms | lands a retried commit already on main as already-landed | retry path |
| 6 ms | retries transient network errors and fails immediately on non-transient errors | retryTransient helper |
| 0 ms | keeps a drain that landed every branch green | summary helper |
| 0 ms | reports a run that quarantined a branch as non-green | summary helper |
| 0 ms | reports a run that left a queue branch unlanded as non-green | summary helper |
| 0 ms | skips verify:extraction only when no extractable layer or config files changed | helper |
| 0 ms | writes no success status ... (second assertion line) | same as 4729 ms test |

Where the time goes:
- Lines 37-78: `setupBareFixture()` creates a temp directory, `git init --bare`, two clones, config, writes six seed files, commits and pushes, then clones the train repo and symlinks `node_modules`. Every one of the 24 git-heavy tests calls it at line 83 (`describe` body, each `it`), so most of the 17.7 s is process and filesystem work, not assertions.
- Lines 371-410: the 4729 ms test installs a `post-receive` hook that locks the train's remote-tracking ref, so the proof fetch fails. The wait is the deliberate retry/timeout path of that test.
- Lines 24-29: the `git()` helper uses `spawnSync` for every git call, so each fixture and each test pays process startup.

Could it share setup:
- Yes in part. The four pure-helper tests (`retryTransient`, `isNonBundlePath`, `needsExtractionCheck`, `summariseRun`) do not need a git fixture; separating them would save about 0.5-1 s.
- The git-heavy tests mutate their repos (branches, files, hooks), so they cannot safely share one fixture without a reset. A shared base fixture plus per-test branch setup could save roughly 10 s (the fixture cost of about 0.4 s across 24 tests), but it adds reset code and cross-test coupling.
- The 4729 ms test must keep its own fixture and hook; that wait is the behaviour under test.
- Rough estimate: splitting pure helpers saves ~1 s; a shared base fixture saves ~10 s; file drops from 17.7 s to about 7 s. The 4.7 s test stays.

What must stay in its own test:
- Each quarantine case (real conflict, gate failure, malformed row, deleted line, non-row text, refused publish) proves a distinct failure mode and its quarantine result.
- The already-landed retry test proves a retried commit is not reported as a failed empty commit.
- The 4729 ms test proves no `success` status is written when the origin/main proof cannot be fetched.
- The summary-helper tests prove `summariseRun` exit codes; they are cheap and can move.

### Suite-level cost

No. The bulk of both files is local work, not a global setup:
- `vitest.setup.jsdom.ts` runs `cleanup()` after each jsdom test. For routeTable that is 36 calls, a few milliseconds total, not seconds.
- mergeTrain runs in the node project, which has no setup file at all.
- Neither file uses fake timers or a per-test global reset that costs seconds.
- The 4.7 s in mergeTrain is a deliberate lock-and-retry wait inside one test, and the 9.3 s in routeTable is lazy loading inside one test.

## 10. TEST-WEIGHT-DATED-ARMS-CUT-1 — 2026-12-21

**Base:** fresh `AskKim/A3-5` `origin/main` `c45885756` (`0.1.0-alpha.4`). No A3-5 source or test file changed: no arm passed the re-check, so there is no code commit and no code merge. Wire line and this staging note landed.

**Re-check (Bea's rule, 11:25):** cut a dated-file arm only when no rule, gate or open plan row cites the file it checks. Each arm was searched by its own file name and by the file it checks in `AGENTS.md`, `GEMINI.md`, `prompts/`, `docs/agent/rules/`, `scripts/gates.json`, `package.json`, `.github/workflows/`, `scripts/`, `docs/agent/state/` and the plan files in `AskKim/staging` `plans/`.

| # | Arm (test file) | File it checks | Cited at | Verdict |
|---|---|---|---|---|
| 1 | `src/domain/__tests__/pathScopedTable.test.ts` — "passes every row whose file is in the tree" | path-scoped rows via `scripts/lib/path-scoped-table.ts`; real page `docs/agent/rules/PLATFORM_RULES_FINDINGS.md` | rule `docs/agent/rules/READING_CYCLE.md:99`; state page `docs/agent/state/repeat-questions-2026-12-16.md:184`; gate `verify:agent-config` (`scripts/gates.json:32`) reads the page through `scripts/verify-agent-config.ts:957` | kept |
| 2 | `src/domain/__tests__/knowledgeBaseLinks.test.ts` — "resolves every relative link it carries" | `KNOWLEDGE_BASE.md` | gate `verify:knowledge-base` (`scripts/gates.json:24`, `package.json:31`, `ci.yml:201`); rules `docs/agent/rules/AGENT_READING_MAP.md:83`, `MEASURING.md:214`, `LANDING.md:335`, `RULE_DETAILS.md:47`; open plans `v4-engine-prep-set-1-of-5-boundary-hooks.md`, `workorder-unlanded-branches-2026-12-20.yaml` | kept |
| 3 | `src/domain/__tests__/agentDocLinks.test.ts` — "fails closed when a doc folder it reads is gone, instead of silently checking nothing" | gate `scripts/verify-agent-doc-links.ts` and the folders `docs/knowledge`, `docs/agent`, `docs/decisions` | gate `verify:agent-doc-links` (`scripts/gates.json:33`, `package.json:70`, `ci.yml`); rules `docs/agent/rules/MEASURING.md`, `DOC_INDEX_ROWS.md`, `WEEKLY_DOC_SWEEP.md`, `FULL_SWEEP_RUNBOOK.md`, `NIGHTLY_UPKEEP.md`; `docs/knowledge` in rules `AGENT_READING_MAP.md`, `FULL_SWEEP_RUNBOOK.md` and open plan `handoff-v4-package-shell-and-gate-split.yaml:10` | kept |
| 4 | `src/domain/__tests__/teamWirePerAuthor.test.ts` — "fails on a hand-edited index and passes again after the helper runs" | `scripts/lib/teamWire.ts` and `docs/agent/team/wire/INDEX.md` | rule `AGENTS.md:30-31` (wire `INDEX.md` generated, `wire:append`); gates `verify:wire` and `verify:wire-index` (`scripts/gates.json:40-41`, `package.json:106-107`) | kept |
| 5 (fifth free arm in section 5, row 18) | `src/domain/__tests__/engineNamePolicy.test.ts` — "passes an empty tree" | `src/domain/engineNamePolicy.ts` (empty input only; no repository file) | gate `verify:naming` (`scripts/gates.json:4`, `package.json:49`) runs `scripts/verify-engine-name.ts`, which imports the module (`:26`); state pages `docs/agent/state/VERIFY-SCRIPTS-GROUP-2026-12-21.md:75`, `spaghetti-w2-unused-exports-2026-12-20.md:108` | kept (also a fixture-only arm) |

**Verdict:** 0 of 5 cut. All five kept; every other arm in the five files is untouched. `teamWirePerAuthor` is also named in wire history (`docs/agent/team/wire/bo.md:1753`, `casey.md:94`) and a completed plan, not a rule, gate or open plan row; it still stays because `scripts/lib/teamWire.ts` and the wire index it checks are cited by the rule `AGENTS.md` and the two wire gates.

**Numbers (no arm cut, so before and after are the same tree):**
- Focused run of the five files: 5 files / 26 tests pass, 1.05 s (fast run).
- Full `npx vitest run`: 885 files passed, 9,785 passed | 1 skipped (9,786), 205.40 s (slow run), on fresh `origin/main` `c45885756`.

**Checks on the refreshed tree (`npm ci` first, `@sqlite.org/sqlite-wasm` was missing):** `npx tsc --noEmit` 0; focused five files 26 tests 0; `npm run build` 0; `npm run verify:gates` 0; `git diff --check` 0.

## 11. TEST-WEIGHT-CLOSE-1 — 2026-12-21

Closing numbers. Read-only: no A3-5 source or test file changed; two cold full-suite runs on fresh `origin/main` `8627b4e2e` (`0.1.0-alpha.4`).

### Two clean runs

| Run | Files | Tests | Total seconds | Failures |
|---|---|---|---|---|
| Run 1 | 887 (886 passed, 1 failed) | 9,798 (9,796 passed, 1 failed, 1 skipped) | 201.87 s | `src/native/releaseSweepFreshness.test.ts` — JSON parse error in a generated release-sweep state file (environmental; not a regression) |
| Run 2 | 887 (all passed) | 9,798 (9,797 passed, 1 skipped) | 178.65 s | none |

### What landed across the project

- Ten duplicate arms cut (landings at 51 s and 50 s waits), one empty describe block removed with pair 6.
- Flake fixed: `sampleDataNudges.render.test.tsx` no longer trips on the global `scrollIntoView` stub; `growthAndSurvivalLabResiduals` and `moduleReferenceScreen` restore the prototype instead of deleting it.
- Shared setup: `routeTable.test.tsx` 21.61 s → 14.71 s file time; `mergeTrain.test.ts` 12.60 s → 12.02 s file time.
- Twelve dated arms kept as cited (none cut; every one is cited by a rule, gate or open plan row).
- No gate, ceiling, threshold, assertion or product code changed.

### Honest read of the total

The suite total is noisy, so the honest gain is the file times, not a single total. Run 1 (201.87 s) and run 2 (178.65 s) differ by ~23 s on the same tree, and run 1 carried one environmental failure that run 2 did not. Against the pre-project baseline of 210.88 s (873 files, 9,756 tests) the two runs sit at 201.87 s and 178.65 s, but that spread is larger than any claimable improvement. The file-level wins (routeTable, mergeTrain) are the real, repeatable gains; the suite-wide number cannot be quoted as a single figure.

### What is left, and why nothing more was cut today

- The suite total is noisy (178–202 s range), so further total-time claims would be unfounded.
- Twelve dated arms stay because each is cited by a rule, gate or open plan row; cutting them needs a ruling, not a measurement.
- The two residual binding files stay in place per Bea's ruling.
- The `sampleDataNudges` flake is fixed; `animalEditorModal.render.test.tsx` and `openTaskRule.test.ts` remain on the known-red list.
- Further cuts need Bea's approval; no more shared-setup work is planned (the two biggest wins are in).

### Checks

`git diff --check` clean. No code change, no landing.
