# Work order drift report — batch 3 — 2026-12-20

Open rows checked: 42 (across 8 files)

Base commit: `AskKim/A3-5` `origin/main` `feff9585d37e4ea269d90113e8e2fa4c3757f70f` (2026-12-20 15:30 UTC). Plans read from `AskKim/staging` `main` `f7daeb415ee80de121439824bb6125e38b5c5991` (2026-12-20 15:47 UTC).

Stale rows: 26 of 42 (after-tag-tidy rows 2, 3, 4, 5, 7, 11, 14–29; browser-libs J3; spaghetti W1; windows-installer PHASE 1 real-Windows run and PHASE 3 updater). Open rows are those marked `[TODO]` or `[OWNER]`; `[DONE]` rows were skipped.

Commit hashes named in open rows: `10664298f`, `ea885b4aa`, `68a48a74c` — all three are on `main`.

Commands named in open rows: `npm run verify:plan-freshness` is not in `package.json` on `main`. Every other named command and script exists (`verify:chunks`, `verify:bundle-budget`, `audit:docs`, `verify:agent-doc-links`, `check:doc-claims`, `verify:naming`, `audit:long-functions`, `verify:gates`, `build`, `verify:boot-shims`, `scripts/orphan-docs-retired-cards.ts`, `scripts/verify-boot-shims.ts`).

Many findings pages and state pages named below were moved out of A3-5 on 2026-12-19: findings pages in commit `ea6be1259` (batch 6) and state pages in commits `4e118495a` (batch 11) and `16df4f7df` (batch 15), with the map in `AskKim/buffy` `agent/MOVED_FROM_A3_5.md`. Screenshots were removed in `06946595f` and `9ee721d12` (2026-12-20).

## `plans/workorder-after-tag-tidy.yaml` — 29 open rows

| Open row (first words) | What it names | What I found |
| --- | --- | --- |
| `[TODO] START GATE — V3 tag` | No file path, file name, command, commit hash or count. | Holds: nothing named is missing. |
| `[TODO] FIRST AFTER TAG — NETWORK-GAIN-LOSS-1-E offline banner sentence and Retry` | Paths `src/App.tsx`, `scripts/chunk-budget.json`; commands `npm run verify:chunks`, `npm run verify:plan-freshness`; counts 29 boot chunks / 1,213 KiB = 1,242,112 B, maxChunks 29, maxKiB 1213, measured boot 29 / 1213 KiB. | **Command gone:** `npm run verify:plan-freshness` is not in `package.json` on `main`. Both files and all three counts hold (`scripts/chunk-budget.json` is 29 / 1213). |
| `[TODO] PHASE A — docs/screenshots` | Folder `docs/screenshots`; commit `10664298f`; counts 481 files, 78 cited; commands `npm run audit:docs -- --check`, `npm run verify:agent-doc-links`, `npm run check:doc-claims`. | **Path gone and count changed:** `docs/screenshots` is not on `main` (0 tracked files). Commit `10664298f` is on `main`; all three commands exist. |
| `[TODO] PHASE A — docs/agent/state` | Folder `docs/agent/state`; count 1,647 files; subcounts rules 39, team 23, memory-map 15, platforms 8, reports 2, proof 6, top-level 8; `docs/agent/rules/AGENT_READING_MAP.md`; gates `audit:docs`, `verify:agent-doc-links`, `check:doc-claims`, `verify:wake-cards`, `verify:decisions`; target `AskKim/staging` `agent-archive/state/`. | **Count changed:** `docs/agent/state` is now 153 files (15 `.md`); rules 41, team 24, memory-map 13, platforms 8, reports 2, proof 5, top-level pages 6. The folder, reading map and commands exist. Old pages went to `AskKim/buffy` `agent/archive/state/`, not staging; staging has no `agent-archive/` folder. |
| `[TODO] PHASE A — docs/agent/findings` | Folder `docs/agent/findings`; target `AskKim/staging` `agent-archive/findings/`; same gates as the state move. | **Count changed:** `docs/agent/findings` is now 50 files (11 `.md`; the goal says 177). Old findings pages went to `AskKim/buffy` `agent/archive/findings/` in `ea6be1259`; staging has no `agent-archive/` folder. |
| `[TODO] PHASE A — docs/agent/MEMORY_JOGGER.md` | File `docs/agent/MEMORY_JOGGER.md`; commands `npm run verify:agent-doc-links`, `npm run audit:docs -- --check`. | Holds: the file and both commands exist. |
| `[TODO] PHASE B — Evans name-only mentions` | Paths `docs/agent/state/EVANS_XPEDX_FORMAT.md`, `docs/agent/state/findings-retirement-landed-2026-12-18.md`; commit `ea885b4aa`; count 499 mentions; command `verify:naming`. | **Path gone:** both named state pages are not on `main` (`EVANS_XPEDX_FORMAT.md` moved in `16df4f7df`). Commit `ea885b4aa` is on `main`; `verify:naming` exists. The 499 count was not re-counted. |
| `[TODO] PHASE B — ICS title variants` | No file path, file name, command, commit hash or count; names finding id `ICS-TITLE-VARIANTS-1`. | Holds: nothing named is missing. |
| `[TODO] PHASE B — src (import receipt)` | No file path, file name, command, commit hash or count; the two quoted counts are example receipt output. | Holds: nothing named is missing. |
| `[TODO] PHASE B — keeper tidy step (DB-TIDY-1)` | No file path, file name, command, commit hash or count. | Holds: nothing named is missing. |
| `[TODO] PHASE B — WebKit real-device recheck (...)` | File `TAG_READINESS_2026-12-14.md`; file `index.html`; boot lock mention. | **Path gone:** no file named `TAG_READINESS_2026-12-14.md` is on `main`. `index.html` exists. |
| `[TODO] PHASE B — record photo gallery pixel-limit message (PHOTO-GALLERY-DIM-1)` | Path `src/components/AnimalPhotoGallery.tsx`; pixel scenario figures 20,000 × 300 px and 16,384 px / 100 MP. | Holds: the file exists; the numbers are test scenarios, not repo counts. |
| `[TODO] PHASE B — Admin Quick Add open nits (QADD-NIT-1, QADD-NIT-2)` | Commit `68a48a74c`; commands `verify:chunks`, `verify:bundle-budget`; measured pixel sizes. | Holds: `68a48a74c` is on `main`; both commands exist. |
| `[TODO] PHASE B — Keeper copy in Import / Export hub (IMPORT-EXPORT-HUB-WORDS-1)` | Findings page `docs/agent/findings/KEEPER_WALK_IMPORT_EXPORT_FLOWS_2026-12-14.md`; five source files with line refs (`HubImportsPanel.tsx`, `ExportersSection.tsx`, `HubHeader.tsx`, `collectionBackupImportActions.ts`, `importedAnimalCompleteness.ts`). | **Path gone:** the findings page moved out in `ea6be1259`. All five source files and their cited lines exist. |
| `[TODO] PHASE B — Empty states and dead copy (EMPTY-STATES-1)` | Findings page `docs/agent/findings/EMPTY_STATES_2026-12-15.md`; five source files with line refs (`LedgerTab.tsx`, `MileageTaxPanel.tsx`, `CalendarSection.tsx`, `PairingLoggerSection.tsx`, `ShowsScreen.tsx`). | **Path gone:** the findings page moved out in `ea6be1259`. All source files and cited lines exist. |
| `[TODO] PHASE B — Error message words (ERROR-WORDS-1)` | Findings page `docs/agent/findings/ERROR_MESSAGES_2026-12-15.md`; count 28 FAIL messages; 18 source files (including `src/App.tsx` and the two moved files). | **Path gone:** the findings page moved out in `ea6be1259`. All 18 source files exist. The 28 count was not re-counted. |
| `[TODO] PHASE B — First-import copy (FIRST-IMPORT-COPY-1)` | Findings page `docs/agent/findings/NEW_KEEPER_FIRST_TEN_MINUTES_2026-12-15.md`; five source files with line refs. | **Path gone:** the findings page moved out in `ea6be1259`. All five source files and their cited lines exist. |
| `[TODO] PHASE B — Phone-width Pedigree and certificate defects (PHONE-WIDTH-PEDIGREE-1)` | Findings page `docs/agent/findings/PHONE_WIDTH_PEDIGREE_CERTIFICATE_PRINT_2026-12-15.md`; three source files (`PedigreeControlsPanel.tsx`, `PreviewToolbar.tsx`, `PrintPreviewModal.tsx`). | **Path gone:** the findings page moved out in `ea6be1259`. All three source files exist. |
| `[TODO] PHASE B — Tap targets under 44 px (TAP-TARGETS-44-1)` | Findings page `docs/agent/findings/TAP_TARGETS_AND_CONTRAST_2026-12-15.md`; count 246 controls; paths `src/index.css`, `src/components/`, `scripts/verify-a11y-targets.ts`. | **Path gone:** the findings page moved out in `ea6be1259`. All three named paths exist. The 246 count was not re-counted. |
| `[TODO] PHASE B — Pedigree 200% reflow and remaining zoom rows (ZOOM-REFLOW-390-1)` | Findings page `docs/agent/findings/ZOOM_REFLOW_2026-12-15.md`; count 32 breaks; four source files. | **Path gone:** the findings page moved out in `ea6be1259`. All four source files exist. The 32 count was not re-counted. |
| `[TODO] PHASE B — CSV import click and conflict wording (CSV-IMPORT-CLICKS-1)` | Findings page `docs/agent/findings/CSV_IMPORT_CLICKS_2026-12-16.md`; two source files (`HubImportsPanel.tsx`, `ImportCommitSection.tsx`). | **Path gone:** the findings page moved out in `ea6be1259`. Both source files exist. |
| `[TODO] PHASE B — Orphan doc links (DOC-REACHABILITY-1)` | Findings page `docs/agent/findings/DOC_REACHABILITY_2026-12-16.md`; five plans `docs/plans/v4-engine-prep-set-*-of-5-*.md`; `docs/agent/state/REMAINING_WORK.md`, `docs/README.md`, `scripts/orphan-docs-retired-cards.ts`; command `npx tsx scripts/orphan-docs-retired-cards.ts --dry-run`; target 0 orphans. | **Path gone:** the findings page moved out in `ea6be1259`; all five `docs/plans/v4-engine-prep-set-*-of-5-*.md` plans are gone (`docs/plans` now holds only `suggestions-backlog.md`; the plans moved in `1d812481e`). The two docs pages and the script exist. |
| `[TODO] PHASE B — Offline recovery guard copy (OFFLINE-2-GUARD-WORDS-1)` | Findings page `docs/agent/findings/OFFLINE_INVENTORY_2026-12-16.md`; file `public/boot/guard.js`. | **Path gone:** the findings page moved out in `ea6be1259`. `public/boot/guard.js` exists. |
| `[TODO] PHASE B — Breed combobox one field (BREED-PICKER-SR-1)` | Findings page `docs/agent/findings/SCREEN_READER_FLOW_2026-12-16.md`; file `src/components/BreedPicker.tsx`; count 57 options. | **Path gone:** the findings page moved out in `ea6be1259`. `src/components/BreedPicker.tsx` exists. The 57 count was not re-counted. |
| `[TODO] PHASE B — Asleep-tab catch-up test (TWO-TABS-ASLEEP-1)` | Findings page `docs/agent/findings/TWO_TABS.md`; file `src/hooks/workspaceStore/useSnapshotReload.ts`. | **Path gone:** `docs/agent/findings/TWO_TABS.md` moved out in `ea6be1259`. The hook exists. |
| `[TODO] PHASE B — Pedigree and clipped-line fixes (EVERY-SCREEN-CLIPS-1)` | Findings page `docs/agent/findings/EVERY_SCREEN_390_1280_2026-12-17.md`; two source files (`PedigreeCanvas.tsx`, `PedigreeControlsPanel.tsx`); counts 14 clipped lines, 30 elements, 4/2/1 subtitles, 339 px viewport. | **Path gone:** the findings page moved out in `ea6be1259`. Both source files exist. The counts were not re-counted. |
| `[TODO] PHASE B — Calendar-import fixes (ICS-IMPORT-FIXES-1)` | Findings page `docs/agent/findings/ICS_AUTO_ADD_CSV_ROUNDTRIP_2026-12-17.md`; five source files (`CalendarImportModal.tsx`, `SpeciesEditorModal.tsx`, `TasksScreen.tsx`, `calendarImportApply.ts`, `conflictResolver.ts`). | **Path gone:** the findings page moved out in `ea6be1259`. All five source files exist. |
| `[TODO] PHASE B — New-keeper copy and layout fixes 2026-12-17 (NEW-KEEPER-WALK-12-17-1)` | Findings page `docs/agent/findings/NEW_KEEPER_FIRST_TEN_MINUTES_2026-12-17.md:35-120`; eight source files. | **Path gone:** the findings page moved out in `ea6be1259`. All eight source files exist. |
| `[TODO] PHASE B — Zoom 200% and 400% clipped controls (ZOOM-REFLOW-200-400-1)` | Findings page `docs/agent/findings/ZOOM_REFLOW_200_400_2026-12-17.md`; counts 30 controls at 200%, 55 at 400%, and per-section counts; eleven source files. | **Path gone:** the findings page moved out in `ea6be1259`. All eleven source files exist. The counts were not re-counted. |

## `plans/workorder-agent-struggle-ledger.yaml` — 1 open row

| Open row (first words) | What it names | What I found |
| --- | --- | --- |
| `[TODO] scripts/gates.json, docs/agent/rules/MEASURING.md \| C2` | Paths `scripts/gates.json`, `docs/agent/rules/MEASURING.md`; command `npm run verify:gates`. | Holds: both files and the command exist. |

## `plans/workorder-android-sign-in-return.yaml` — 1 open row

| Open row (first words) | What it names | What I found |
| --- | --- | --- |
| `[TODO] prove on the A16` | No file path, file name, command, commit hash or count. | Holds: nothing named is missing. |

## `plans/workorder-browser-libs-audit-size-and-c4.yaml` — 1 open row

| Open row (first words) | What it names | What I found |
| --- | --- | --- |
| `[TODO] docs/plans/handoff-v4-boot-lock-shims-and-cutover.yaml \| J3` | Plan `docs/plans/handoff-v4-boot-lock-shims-and-cutover.yaml`; `scripts/verify-boot-shims.ts`; commands `npx tsx scripts/verify-boot-shims.ts`, `npm run verify:gates`, `npm run build`, `npm run verify:chunks`; checks no `.gitmodules` and no `packages/`. | **Path gone:** the plan path is not on A3-5 `main` (the plan is in `AskKim/staging` `plans/`). The script and all four commands exist; `.gitmodules` and `packages/` are still absent. |

## `plans/workorder-durable-backup-now-1.yaml` — 1 open row

| Open row (first words) | What it names | What I found |
| --- | --- | --- |
| `[TODO] src/components/AdminScreen.tsx, src/domain/ \| D2` | Paths `src/components/AdminScreen.tsx`, `src/domain/`. | Holds: both exist. |

## `plans/workorder-network-gain-loss-1.yaml` — 1 open row

| Open row (first words) | What it names | What I found |
| --- | --- | --- |
| `[TODO] physical Chrome on Android recheck` | Code name `navigator.onLine`; cases 16 and 17; no repo path, command, commit hash or count. | Holds: nothing named is missing. |

## `plans/workorder-spaghetti-shape-residuals.yaml` — 1 open row

| Open row (first words) | What it names | What I found |
| --- | --- | --- |
| `[TODO] src/hooks/useWorkspaceStore.ts, src/domain/sampleData.ts, src/components/breeding/LitterOutcomeModal.tsx \| W1` | Three source files; command `npm run audit:long-functions`; counts 1,426 lines, 1,050 and 875; "51 files over 1,000 lines"; `src/domain/humanAttentionRegister.ts` and queue row `decision-w1-store-split`. | **Count changed:** `npm run audit:long-functions` now prints 1,474 lines for `useWorkspaceStore`, 1,051 for `buildSampleDataForSpecies`, and 951 for `LitterOutcomeModal`. All three files, the command and the decision row exist. |

## `plans/workorder-windows-installer.yaml` — 7 open rows

| Open row (first words) | What it names | What I found |
| --- | --- | --- |
| `[TODO] PHASE 1 — prove the shell on a real Windows run` | State page `docs/agent/state/windows-installer-phase-1-2026-12-15.md`; workflows `build-windows-installer.yml`, `build-windows-admin-test.yml`; files `desktopBridgeAdapter.ts`, `vetDocsFolder.ts`, `localSyncFolderHandles.ts`; counts five bridge commands and both events (`app://back-press`, `app://oauth-callback`). | **Path gone:** the state page moved out in `4e118495a`. Both workflows and the three source files exist (`src/engine/bridge/desktopBridgeAdapter.ts`, `src/app/ports/vetDocsFolder.ts` and `src/storage/vetDocsFolder.ts`, `src/storage/localSyncFolderHandles.ts`). |
| `[OWNER] PHASE 1 — Google Cloud OAuth client, and the Microsoft/OneDrive app registration that shares the URI` | No repo file path, command, commit hash or count; names redirect URI `http://127.0.0.1:45871/oauth/callback`. | Holds: nothing named is missing. |
| `[TODO] PHASE 2 — Windows extras, first group (on Kim's word only)` | No file path, file name, command, commit hash or count. | Holds: nothing named is missing. |
| `[TODO] PHASE 2 — Windows extras, second group (on Kim's word only)` | No file path, file name, command, commit hash or count. | Holds: nothing named is missing. |
| `[TODO] PHASE 2 — multi-window print preview (on Kim's word only)` | No file path, file name, command, commit hash or count. | Holds: nothing named is missing. |
| `[TODO] PHASE 3 — network and hardware extras (on Kim's word only)` | No file path, file name, command, commit hash or count. | Holds: nothing named is missing. |
| `[TODO] PHASE 3 — the shell's own updater (WIN-SHELL-UPDATER-1)` | Paths `desktop-wrapper/src-tauri/src/desktop_update.js`, `desktop-wrapper/UPDATER_RELEASE.md`; files `tauri.conf.json`, `windowsShellUpdater.test.ts`, `adminBuildStamp.render.test.tsx`, `update_gate.rs`; test counts 20, 17 and 4. | **Count changed:** `src/domain/__tests__/windowsShellUpdater.test.ts` now has 19 tests, not 20. `adminBuildStamp.render.test.tsx` has 17 and `update_gate.rs` has 4 tests. All six files exist. |
