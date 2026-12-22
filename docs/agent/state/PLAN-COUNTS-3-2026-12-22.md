# PLAN-COUNTS-3 — round 3 plan claim check

**Corrected 2026-12-22:** PLAN-COUNTS-FIX-1 fixed the 7 wrong items in the three plans below in `AskKim/staging` commit `47a585e7ba472761a61ed47546c09e476b3d2ca1`.

**When:** 2026-12-22
**Checked against:** `AskKim/A3-5` `main` commit `971606555246217c4d558c2fa65adf12b7150982` (unless a row names another commit)
**Plans read from:** `AskKim/staging` `main`; the three files below are top-level under `plans/` and none is under `plans/completed/`.

**How the three files were picked:** I found no round 1 or round 2 page or note on `AskKim/staging` main, `AskKim/A3-5` main or GitHub code search. I took "untouched" to mean top-level plans not edited by the `PLAN-COUNTS-TO-JOBS-1` landing (`2decedb..6e86df1`), and assumed rounds 1 and 2 took the six oldest of those. These are the next three oldest:

1. `plans/workorder-post-tag-structural-deferred.yaml` (added 2026-12-21 01:26 -0600)
2. `plans/windows-installer-phase-1-checklist-2026-12-21.md` (added 2026-12-21 01:50 UTC)
3. `plans/workorder-v3-to-v4-migration-pathway.yaml` (added 2026-12-21 08:07 -0600)

**Tally:** 34 of 41 checked claims held; 7 did not. One block of build-artifact facts could not be checked on main and is marked "not checked".

## 1. `plans/workorder-post-tag-structural-deferred.yaml`

| # | Claim | Result |
|---|---|---|
| 1 | Tag `v0.1.0-alpha.3` is cut on `AskKim/Pedigree` at `baadeb2247f9` (tag commit `baadeb22`); release published 01:27 CST | Holds — GitHub API: tag `v0.1.0-alpha.3` is `baadeb2247f99d6446d030a4f772272e5c6ae3c7`, release published `2026-12-21T07:27:25Z` |
| 2 | Dev main is `0.1.0-alpha.4` | Holds — `package.json` version is `0.1.0-alpha.4` |
| 3 | `npm run land:batch -- <sha-or-ref>` exists; `MAX_BATCH_BRANCHES = 6` | Holds — `package.json:76` has `land:batch`; `scripts/land.ts:55` has `MAX_BATCH_BRANCHES = 6` |
| 4 | Batch commits `9cd96ad7c` (merge `32c86e1a9`), proof `745ca4d1f` (merge `e9fc58693`), final tip `fb4c003d2` are on main | Holds — all exist and are ancestors of `origin/main` |
| 5 | Proof runs `50779002582` (green batch), `50777756742` (one branch quarantined), `50779413464` (single branch green) | Holds — all three runs exist; conclusions success, failure, success |
| 6 | State pages `docs/agent/state/TRAIN-BATCH-QUEUE-2026-12-21.md` and `docs/agent/state/VERIFY-SCRIPTS-GROUP-2026-12-21.md` exist | Holds |
| 7 | `verify:*` scripts in `package.json` went 75 to 67 and all npm scripts 129 to 121 | Holds — counted at `0f1412ad4^` (75 / 129) and `0f1412ad4` (67 / 121) |
| 8 | Commits `0f1412ad4`, `2a6917077`, merge `dcab96a23` are on main | Holds — all exist and are ancestors of `origin/main` |
| 9 | Unit suite measured on main at `9c7d15eb4` and `3e6497aad` with `npm run test:shards` | **Does not hold** — see wrong wording below |
| 10 | Wire: dana `6ffa59848` | Holds — commit exists and is an ancestor of `origin/main` |
| 11 | Branch `freebuff/b03d8e80597057015e0b4d9c` (`9021e16fe`) is kept, not deleted | **Does not hold** — see wrong wording below |
| 12 | Wire: chats label `unit-suite-two-shard-1` | **Does not hold** — see wrong wording below |
| 13 | Tier 1 moved 45 no-reader pages on 2026-12-19; Tier 2 moved 438 state pages and 103 findings pages; the 2026-12-21 tidy batch moved the last stale pages to staging `agent-archive/` | Holds — `docs/agent/state/ARCHIVE.md` lines 10, 12, 21, 22 say exactly these counts and moves |
| 14 | Proof `docs/agent/state/ARCHIVE.md` (2026-12-20) and `AskKim/buffy` `agent/MOVED_FROM_A3_5.md` exist | Holds — `ARCHIVE.md` has Last-Edited Timestamp 2026-12-20; the buffy file exists |
| 15 | PER-CHAT-CLAIMS: merge `168ff21dc`, state page `docs/agent/state/PER-CHAT-CLAIMS-2026-12-21.md`, staging claims commit `c8be4ff`; `claims/README.md` keeps the 8-hour work-chat hold and 1-hour Buffy hold | Holds — merge is an ancestor of main, both files exist, claims commit `c8be4ff` exists, `claims/README.md:29-30` has both holds |

**Exact wording that is wrong:**

- "Measured on origin/main `9c7d15eb4` (2026-12-21): before `npm test` 184.953 s (872 files, 9747 tests, 2 failed, 1 skipped); after `npm run test:shards` 281.432 s (2 shards x `--maxWorkers=2`; same 2 failures, same pass/fail)." and "Second read the same day on origin/main `3e6497aad`: before `npm test` 246.269 s (4 workers, 868 files, 9727 tests, 7 failed, 5 skipped); after 375.309 s (2 shards x 1 worker, same totals, plus one order-sensitive test in jsdom-shared)".
  `test:shards` is not in `package.json` at `9c7d15eb4`, at `3e6497aad`, or on current main, so `npm run test:shards` could not have run on those main trees. Only the wire entry `docs/agent/team/wire/dana.md:208` names it.
- "Nothing landed; branch `freebuff/b03d8e80597057015e0b4d9c` (`9021e16fe`) is kept, not deleted, until the owner says so."
  The branch is not on `origin` (`git ls-remote origin refs/heads/freebuff/b03d8e80597057015e0b4d9c` is empty), commit `9021e16fe` is not in the repo (`git cat-file -e` fails), and GitHub returns 422 "No commit found for SHA: 9021e16fe".
- "Wire: chats label `unit-suite-two-shard-1`."
  There is no such label or entry in `docs/agent/team/wire/chats.md` on A3-5 main; only `docs/agent/team/wire/dana.md:208` records the measurement.

## 2. `plans/windows-installer-phase-1-checklist-2026-12-21.md`

| # | Claim | Result |
|---|---|---|
| 1 | Built from A3-5 main `5250ac88e`; run 18 is Actions run `50705710325`, built on `windows-latest`, and succeeded | Holds — commit is on main and `package.json` there is `0.1.0-alpha.3`; API run 50705710325 is completed/success with jobs labelled `windows-latest` |
| 2 | Ships x64 Fixed Version WebView2 Runtime pinned at `159.0.4402.55` | Holds — `.github/workflows/reusable-windows-installer.yml:86-90` pins `WEBVIEW2_RUNTIME_VERSION: 159.0.4402.55` and the x64 cab |
| 3 | `portable.marker` text is `portable` | Holds — workflow line 147 writes `"portable"`; `.github/workflows/reusable-windows-installer.yml` is the shared source |
| 4 | Tray menu items in order are `Show App`, `Back`, `Quit` | Holds — `desktop-wrapper/src-tauri/src/lib.rs:1626-1628` |
| 5 | UI path labels: `Connect Google Calendar`, `Project releases and app updates`, `Timestamped Full Backup (.JSON)`, `Export .HTM / Print PDF`, `Print task list`, `Birth Cert`, `Connect Backup Folder`, `01 · System Backup`, `02 · Imports`, `Beside the app (portable)` | Holds — each string is in `src/` or `desktop-wrapper/` on main |
| 6 | Loopback redirect URI `http://127.0.0.1:45871/oauth/callback`; browser page words `Sign-in complete` / `Sign-in not completed`; releases URL `https://github.com/AskKim/Pedigree/releases` | Holds — `desktop-wrapper/README.md:36`, `oauth_loopback.rs`, `src/components/AboutModal.tsx:34` |
| 7 | Update sentence `Windows app updates are checked on launch. A signed update shows an update line in the app.`; button `Install Update & Restart`; line `Update 0.1.0-alpha.4 is ready` | Holds — sentence in `src/components/AdminBuildStamp.tsx:427`, button in `desktop_update.js:305`, both lines in `desktop-wrapper/UPDATER_RELEASE.md:104,113` |
| 8 | `desktop-wrapper/UPDATER_RELEASE.md` has a "Real-Windows checklist" | Holds — line 92 |
| 9 | Line counts: A1–A14 (14), B1–B7 (7), C1–C5 (5), U1–U9 (9) | Holds — bullet counts in the checklist are 14 / 7 / 5 / 9 |
| 10 | Archive page `AskKim/buffy` `agent/archive/state/windows-installer-phase-1-2026-12-15.md` exists | Holds — the file exists in the buffy clone |
| 11 | Tick plan row 14 (`PHASE 1 — prove the shell on a real Windows run`) | **Does not hold** — see wrong wording below |
| 12 | Tick plan row 20 (`PHASE 3 — the shell's own updater (WIN-SHELL-UPDATER-1)`) | **Does not hold** — see wrong wording below |

**Not checked:** the Linux inspection facts about run 18 artifacts (portable zip 260 entries, 258 `webview2-fixed-runtime/` files, NSIS payload 264 files with 5 `$PLUGINSDIR` files, MSI 445,867,540 B with ProductVersion `0.1.0.3` and WiX `3.14.1.8722`, `app.cab` 259 files / 1,003,414,971 B, `pedigree-desktop.exe` 17,995,264 B and SHA-256 `3d48c56e…`, embedded `index-C6zw20Hc.js` and `desktop-print.html`, manifest `webview2-fixed-runtime/159.0.4402.55.manifest`). Those are contents of build artifacts that are not stored in `AskKim/A3-5` main; I did not download the artifacts.

**Exact wording that is wrong:**

- "Tick plan row 14 (`PHASE 1 — prove the shell on a real Windows run`) against A1–A14, B1–B7 and C1–C5."
  Current `plans/workorder-windows-installer.yaml` has six status rows, no row 14, and no row titled `PHASE 1 — prove the shell on a real Windows run`; its PHASE 1 row is titled `[DONE] PHASE 1 — built, fixed, and real Windows run proved`.
- "Tick plan row 20 (`PHASE 3 — the shell's own updater (WIN-SHELL-UPDATER-1)`) against U1–U9."
  There is no row 20; that work is the sixth of the six rows, titled `[DONE] PHASE 3 — the shell's own updater (WIN-SHELL-UPDATER-1)`.

## 3. `plans/workorder-v3-to-v4-migration-pathway.yaml`

| # | Claim | Result |
|---|---|---|
| 1 | V3 stamps SQLite with `PRAGMA user_version = 19`; `SQLITE_SCHEMA_VERSION` is at `src/storage/webSqliteSchema.ts:17` | Holds — line 17 is `export const SQLITE_SCHEMA_VERSION = 19;` and the migration sets `PRAGMA user_version` from it |
| 2 | Backup schema is 6; the constant is `CURRENT_BACKUP_SCHEMA_VERSION` in `src/domain/models/helpers.ts:1204` | **Does not hold** — see wrong wording below |
| 3 | `public/version.json` on V4 keeps `minDirectUpgradeSchema` at 6 or lower | Holds — `public/version.json` has `"minDirectUpgradeSchema": 4` |
| 4 | `applySchemaMigrations` (`src/storage/webSqliteSchema.ts`) adds every missing column with its default in one transaction after checking the column is absent; the ladder is forward-only and additive | Holds — the transaction, `ALTER_STATEMENTS` existence check and `PRAGMA user_version` write are in `webSqliteSchema.ts` |
| 5 | Two renames and one settings-id move are hand-written above the ladder: table renames from v10 (`barn_settings`→`workspace_settings`, `barn_tasks`→`workspace_tasks`), offloaded key rename from v14, settings-id move | Holds — `webSqliteSchema.ts:180-228` |
| 6 | `assertDatabaseIsAppBackup` and `assertDatabaseNotFromFuture` guard what SQLite backup restores may open | Holds — both functions exist in `src/storage/webSqliteSchema.ts` / `webSqliteAdapter.ts` |
| 7 | `parseWorkspaceBackupJson` fills missing fields, so an older snapshot restores | Holds — function exists at `src/domain/syncAndExports.ts:905` (field defaults not separately checked) |
| 8 | `src/domain/upgradeGate.ts` allows a direct update from backup schema `minDirectUpgradeSchema` and up, and asks for a verified backup when the schema jump is 2 or more | Holds — `upgradeGate.ts:197` checks the floor and `:212` checks `schemaDelta >= 2`; `version.json` has 4 |
| 9 | The engine migration runner is at `src/engine/storage/schemaMigrator.interface.ts` | **Does not hold** — see wrong wording below |
| 10 | The runner (`runSafeSchemaMigration`) has ordered steps, a newest-build guard and a lowest direct version | Holds — in the engine file: sorted chain check, status `newer-build-required`, status `too-old-for-direct-upgrade`, `minDirectUpgradeVersion` |
| 11 | The app's own SQLite path does not call `runSafeSchemaMigration` yet | Holds — no call under `src/` on main |
| 12 | Recent v15 to v19 additions: carrier lists, one soft cull and one hard cull, deleted animal, care log with a body condition score | Holds — schema has `suspected/confirmed/cleared_carrier_of_json`, `culled`, `cull_kind`, `cull_date_iso`, `cull_reason`, `deleted_at_iso`, `body_condition_score`, `body_condition_scale` |
| 13 | A V4 database opened by V3 is still refused intact, with the plain newer-database sentence | Holds — `NEWER_DATABASE_RELOAD_SENTENCE` is in `src/domain/models/helpers.ts:1202-1204` |
| 14 | M1 to M6 are six rows; proof is one page under `docs/agent/` | Holds — six `[TODO]` status rows M1–M6; `docs/agent/` exists |

**Exact wording that is wrong:**

- "The backup files: the ZIP or JSON snapshot backup, and a SQLite database backup. V3 stamps the backup envelope with backup schema 6; the constant is `CURRENT_BACKUP_SCHEMA_VERSION` in `src/domain/models/helpers.ts:1204`." (the plan text uses forward slashes: `src/domain/models/helpers.ts:1204`).
  The constant is at line **1201** of `src/domain/models/helpers.ts`, not 1204; line 1204 is part of `NEWER_DATABASE_RELOAD_SENTENCE`. The value 6 holds. (At `5250ac88e` on 2026-12-21 it was at line 1203.)
- "The engine has a general migration runner (`src/engine/storage/schemaMigrator.interface.ts`, `runSafeSchemaMigration`) with ordered steps, a newest-build guard and a lowest direct version."
  `src/engine/storage/schemaMigrator.interface.ts` does not exist on A3-5 main. The file moved with the engine extraction to `packages/engine/src/engine/storage/schemaMigrator.interface.ts` (engine submodule commit `84b4146bc0b38aa7d915c8cf0c8243e51c1bf3b8`); the runner and its guards are there. (The old path still existed at `5250ac88e`.)

**Summary of wrong wording across the three files:** 7 claims do not hold — unit-suite `npm run test:shards` command on main (file 1), deleted branch `freebuff/b03d8e80597057015e0b4d9c` / `9021e16fe` (file 1), missing chats wire label `unit-suite-two-shard-1` (file 1), plan row 14 (file 2), plan row 20 (file 2), `helpers.ts:1204` line number (file 3), and the moved `src/engine/storage/schemaMigrator.interface.ts` path (file 3).
