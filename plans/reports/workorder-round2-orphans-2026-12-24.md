# Round-2 report orphans — work order (2026-12-24)

**Written by:** Buffy (Freebuff), read-and-report sweep of the 2026-12-24 round-2 reports on `AskKim/A3-5` `origin/main` `4399680b0`.
**Claim:** none yet. A working chat writes a claim in `claims/` before the first edit (`plans/README.md`).
**Why:** Kim's rule of 2026-12-24: a report lists only findings that can be fixed, removes a finding when it is fixed, and gives each report one work order in `plans/reports/` plus one row in `plans/suggestions-backlog.md`. At sweep time `plans/reports/` held only its README and the backlog had 0 rows, so every open row below had no work order, backlog row or owner page.

**Goal:** close each open finding below, using the smallest honest fix, with no budget/ceiling raise, no skipped or weakened test or gate, and no screenshot unless a row asks for one. Remove a row from its report when it lands. Move this file to `plans/completed/` when every row is done.

**Scope rules:**
- Change only the files named in a row and their focused tests.
- `AGENTS.md` is protected. `AGENT-OPT-ROUND2-1` and `AGENT-OPT-ROUND2-2` need Kim's explicit permission before `AGENTS.md` is edited.
- `PLATFORM-ROUND2-1` needs an owner-supplied release tag or device with the last build. `PLATFORM-ROUND2-2` needs an Apple host in the tree (and a Mac/simulator). Do not claim these two rows until that input exists.
- `SPAGHETTI-ROUND2-7` is in `AskKim/offline-pwa-engine`; it cannot be changed from this repo.

## Rows

### click-through — report `prompts/preflight/uni/reports/click-through.md`
- [x] `CLICK-THROUGH-ROUND2-1` **[HIGH]** `first-run` journey fails: after setup the app stays on Home (`All Species`) while `scripts/click-through-browser.ts:142-144` requires `Species Hub`. `completeGettingStartedAction` (`src/hooks/workspaceStore/useSpeciesDataActions.ts:666`) sets route `home` when no pending route exists (commit `38eace21d`). Fix: choose one onboarding landing or one gate expectation and update the other side plus its test. Done when `npm run verify:click-through` passes 3/3 and this row is removed from the report.

### reusability-audit — report `prompts/preflight/uni/reports/reusability-audit.md`
- [ ] `REUSABILITY-ROUND2-1` **[LOW]** `formatUtcStamp` copy at `src/domain/calendarExport.ts:45` duplicates exported `packages/engine/src/engine/codecs/icsStamp.ts:11`. Fix: import `formatUtcStamp` from `@engine/codecs/icsStamp`.
- [ ] `REUSABILITY-ROUND2-2` **[LOW]** `sliceUtf16Safe` copy at `src/domain/backupArchive.ts:34` duplicates exported `packages/engine/src/engine/storage/opfsStream.ts:472`. Fix: import `sliceUtf16Safe` from `@engine/storage/opfsStream`.

### engine-hygiene — report `prompts/preflight/uni/reports/engine-hygiene.md`
- [ ] `ENGINE-HYGIENE-ROUND2-1` **[LOW]** real vendor mailbox `support@everbreed.com` at `src/app/adminDocs/team/STATE_OF_PLAY.md:55`. Fix: replace with `support@vendor.example`; keep the Everbreed record and contact date.
- [ ] `ENGINE-HYGIENE-ROUND2-2` **[LOW]** local-path fixture with an account name: `desktop-wrapper/src-tauri/src/shell_naming.rs:118` (`C:\\Users\\kim\\exports\\pedigree.htm`). Fix: use a neutral fixture account such as `C:\\Users\\tester\\exports\\pedigree.htm`.
- [ ] `ENGINE-HYGIENE-ROUND2-3` **[LOW]** real city names in test fixtures: `src/domain/__tests__/backupFieldRoundTrip.test.ts:508,661,822` (`Springfield, IL`) and `src/components/__tests__/componentsRoutesAndPanelsTailResiduals.test.tsx:46,173` (`location: 'Bangor'`). Fix: use synthetic placeholders such as `Springfield, ST` / `Sample City, ST` while keeping assertions valid.

### agent-optimization-audit — report `prompts/preflight/uni/reports/agent-optimization-audit.md`
- [ ] `AGENT-OPT-ROUND2-1` **[WARN / MED]** `AGENTS.md` is 21,212 B = 88.4% of the 24,000 B budget, above the 85% line. Fix: trim at least 812 B behind a pointer. **Needs Kim's permission** because `AGENTS.md` is protected.
- [ ] `AGENT-OPT-ROUND2-2` **[WARN / MED]** `AGENTS.md` header says `Last-Edited Timestamp: 2026-12-22`, but its last commit is 2026-12-24 (`af7e625be`). Fix: set the stamp to `2026-12-24`. **Needs Kim's permission.**
- [ ] `AGENT-OPT-ROUND2-3` **[WARN / MED]** `docs/agent/rules/PLATFORM_RULES_FINDINGS.md:35` says the repo pins two bullets (`claim`, `injection`), while the gate's `AGREED_BULLETS` carries one (`injection`). Fix: correct the count and names to one (`injection`).
- [ ] `AGENT-OPT-ROUND2-4` **[WARN / MED]** `prompts/preflight/uni/run/agent-optimization-audit.md:43,68` and `prompts/preflight/uni/run/read/agent-optimization-audit-readme.md:29` state `docs/decisions/decisions.json` is 139,276 B, while the file and reading-map skip row measure 139,647 B. Fix: update both figures or point at the skip row.

### a11y-check — report `prompts/preflight/uni/reports/a11y-check.md`
- [ ] `A11Y-ROUND2-1` **[INFO / KNOWN-OPEN]** no `aria-sort` on sortable tables. There are 0 tables on shipped routes; tables exist only in hidden modules. Fix: add `aria-sort` with the first hidden-module table fix, and keep the report row until then.
- [ ] `A11Y-ROUND2-2` **[INFO / UNVERIFIED]** 16 hidden module routes are not in the keeper build. Fix: audit them with the audit build (`build:audit`) or `REFLOW_AUDIT=1` and record the result or a fixable finding in the report.

### memory-audit — report `prompts/preflight/uni/reports/memory-audit.md`
- [ ] `MEMORY-ROUND2-1` **[WARN / MED]** `src/domain/backupArchive.ts:738-758,800-815` — `StreamingZipWriter.ad` buffers every chunk of a streamed entry in `chunks`, copies them into one `Uint8Array`, then calls `deflateSync(raw)`; peak memory is about 2x the uncompressed entry plus compressed output. This affects Complete Backup and Photos ZIP export. Fix: spool the deflate output to a temp/OPFS file, or use a two-pass temp-file approach, so the local header can still carry the real size and CRC. Add a focused test. Note: parked row `EXPORT-MEMORY-GUARD-1` in `plans/parked-rows-2026-12-22.md` covers the generic "backup ZIP built in memory" risk, but is in its "no home yet" section and names no file or entry; its slot order (`plans/workorder-mvp-transfer-importers-and-photos.yaml`) has no row for it.

### platform-audit — report `prompts/preflight/uni/reports/platform-audit.md`
- [ ] `PLATFORM-ROUND2-1` **[HIGH]** installed-client upgrade unverified: 0 release tags exist in the checkout or remote, and `check:worker-update` could not build its second copy here (ENOENT `dist/hidden-omitted.json`). Fix/owner action: fetch or tag a prior release build into a worktree, or use a device holding the last build, then run §4 and record `controllerchange`, the version string and precache ownership.
- [ ] `PLATFORM-ROUND2-2` **[HIGH]** iOS/WebKit native SQLite routing unverified: `apple-wrapper/` and `ios-wrapper/` contain contracts only; no Swift `WKWebView` host ships in this tree. Owner action: ship or point to the Apple host implementation, then run its routing row before an Apple release.
- [ ] `PLATFORM-ROUND2-3` **[INFO]** native bridge documentation gap: `android-wrapper/README.md:16` omits `ReminderScheduleBridge` and `IncomingFileBridge`, though both are wired in `MainActivity.kt`. Fix: add both bridges to that list.

### spaghetti-audit — report `prompts/preflight/uni/reports/spaghetti-audit.md`
- [ ] `SPAGHETTI-ROUND2-1` **[HIGH]** bloat: 92 files are over 1,000 lines (58 non-test) and 117 functions are at least 300 lines (65 at least 500). Top files: `src/domain/humanAttentionRegister.ts:1-2630`, `src/components/AnimalEditorModal.tsx:1-2126`, `src/components/GrowthAndSurvivalLab.tsx:1-2000`; top functions include `useWorkspaceStore` 1,459 lines (`src/hooks/useWorkspaceStore.ts:180-1638`), `useBreedingBindings` 985, `buildSampleDataForSpecies` 971 and `useSettingsSyncBindings` 927. Fix: split by section under its own gate run.
- [ ] `SPAGHETTI-ROUND2-2` **[HIGH]** hook bloat: 48 `.tsx` files have at least 6 `useState` hooks and 17 have at least 4 `useEffect` hooks. Worst: `HerdScreen` 44+14, `SpeciesDashboardScreen` 49+3, `useSettingsSyncBindings` 42+3, `useBreedingBindings` 41+5, `ImportExportHubScreen` 34+5. Fix: split state per section into hooks.
- [ ] `SPAGHETTI-ROUND2-3` **[HIGH]** duplicated 8-line windows: 1,681 cross-file families / 3,694 sites and 1,127 in-file families / 2,429 sites. Worst: workspaceStore action block 15 sites/15 files, feed-ledger boilerplate 9 files, empty-record fields 8 sites/6 files. Fix: extract shared helper or markup.
- [ ] `SPAGHETTI-ROUND2-4` **[MED]** dead exports: 142 exported declarations have no reader outside their own file (113 in engine); worst `qrScannerBrowser.ts` 15, `qrPayloadBudget.ts` 7, `crossTabSync.ts` 4, `contentCodec.interface.ts` 3, `archiveAndCsvUtils.ts` 3, `diagnosticSink.ts` 3, `crypto.ts` 3. Fix: delete after public-surface review and coverage check.
- [ ] `SPAGHETTI-ROUND2-5` **[MED]** import fan-out: 104 files import at least 10 distinct modules (44 at least 15). Worst: `useWorkspaceStore` 66, `HerdScreen` 43, `src/App.tsx` 38, `ImportExportHubScreen` 36, `AnimalEditorModal` 33. Fix: split by concern.
- [ ] `SPAGHETTI-ROUND2-6` **[LOW]** unused import bindings: 3 in 2 files — `src/domain/deviceCapability.ts:29-30` (`detectBrowserIdentity`, `getBrowserPlatformOptions`) and `src/hooks/workspaceStore/useBreeding.ts` (`Animal`). Fix: drop after a side-effect check.
- [ ] `SPAGHETTI-ROUND2-7` **[LOW]** divergent helper names residual: app-side pairs were fixed in `6566723ec` (merge `4399680b0`) per `docs/agent/state/DIVERGENT-HELPER-NAMES-2026-12-24.md`; three engine-only pairs (`escapeCsvCell`, `gfMultiply`, `shouldMaskFlip`) remain for `AskKim/offline-pwa-engine`. Fix: open an engine-repo work order or correct the three pairs there.

## Checks

- Focused vitest for each touched file; `npm run lint`; `npm run verify:gates`; `git diff --check`.
- `npm run verify:click-through` (3/3) for `CLICK-THROUGH-ROUND2-1`.
- `npm run verify:bundle-budget` if any output/precache byte changes; no ceiling raise.
- `npm run verify:knowledge-base` if a generated ledger changes.
- On each landing: remove the row from its report, and remove or update the report's backlog row when its rows are all closed.
