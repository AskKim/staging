# ERROR-MESSAGES-ROOM-2026-12-22

Read-only measure. Read `AskKim/A3-5` origin/main at commit `938e48574fed1e9909b4de7f2250734c4a195bb5`, 2026-12-22. Engine paths read at submodule `packages/engine` commit `99f8df2cf727d8065fcbd942a5ea7be1649b47a1`. No code, test, gate or work order changed.

Keeper boot room from `ERROR-MESSAGES-ROOM-1`: 21 chunks / 1,216,965 B used, 25,147 B free under the 1,213 KiB (1,242,112 B) cap. Drafts checked on `ERROR-MESSAGES-DRAFTS-2026-12-22.md`.

State of the 22 rows from `ERROR-MESSAGES-2026-12-21.md`: 8 are already plain (rows 1, 2, 4, 5, 7, 13, 19, 20). Row 14 is partly plain: three of its four headlines are plain, and the Safe-Harbor headline is still there. 14 rows still contain the old words (the 13 rows below marked "still there" plus row 14).

| # | Old keeper message | On fresh main | Draft byte cost to keeper boot |
|---|---|---|---|
| 1 | `Cloud Sync Paused (HTTP 403 Quota Exceeded)` | Already plain. Old title is gone; the toast now reads "Cloud Sync is paused because your storage is full. Free up space, then try again." at src/storage/cloudAppFolderSync.ts:1316. | — |
| 2 | `Cloud sync HTTP 404 response.` | Already plain. Gone; src/domain/cloudAppFolderSync.ts:456 now says "The cloud folder was not found, so sync did not finish. Try sync again." | — |
| 3 | `Cloud storage or quota ceiling reached (HTTP 403). Automated cloud sync is paused.` | Still there: src/domain/cloudAppFolderSync.ts:475 (fallback when no reason is passed). | no draft |
| 4 | `res.error` raw provider string on cloud sign-in | Already plain. Gone; src/hooks/workspaceStore/useCloudOAuthCallbackEffect.ts:44 shows "Cloud sign-in did not finish. Try signing in again." (raw error logged at :43). | — |
| 5 | `result.error` raw Google error string | Already plain. Gone; src/hooks/workspaceStore/useWorkspaceShellEffects.ts:104 shows "Google Calendar did not connect. Try connecting again." (raw error logged at :103). | — |
| 6 | `HTTP 404` detail under "GitHub returned an answer this page could not read." | Still there: src/app/installerBuilds.ts:531 (detail line `HTTP ${response.status}`). | no draft |
| 7 | `HTTP 404` thrown on prompts directory | Already plain. Gone; src/components/PromptsDirectoryScreen.tsx:115 now says "The prompts folder could not be found. Check the folder path." | — |
| 8 | `Image "photo" (1200x900 px) exceeds the safe pixel resolution limit (…px / 100 MP).` | Still there: src/storage/webImageOptimizer.ts:320. | no draft |
| 9 | `Local database size (… records) exceeds this … device's ~…-record comfort limit.` | Old words still there: packages/engine/src/engine/primitives/deviceCapabilityTiers.ts:577. The same sentence now adds a next step (Compact media, fewer attachments, keep backups). | no draft |
| 10 | `… exceeds this Tier 2 device's 50 MB comfort ceiling.` | Old words still there: src/components/hub/HubImportsPanel.tsx:362-365. "Close other browser tabs first, or proceed anyway?" is now added after it. | no draft |
| 11 | `result.skipReason \|\| result.error` raw reason | Still there: src/hooks/workspaceStore/useSyncActions.ts:328 ("Cloud sync paused." is only the fallback when both are empty). | no draft |
| 12 | `res.skipReason \|\| res.error` raw reason | Still there: src/components/CloudAppFolderSyncPanel.tsx:143 ("Cloud sync could not run." is only the fallback when both are empty). | no draft |
| 13 | `${error.name}: ${error.message}` above the plain words | Already plain. Gone; src/components/CrashErrorBoundary.tsx:335 now says "This screen stopped. Reload the page to continue." Machine detail stays behind "Show technical details". | — |
| 14 | `Safe-Harbor Archive & Re-Import Required` (siblings: `Blocked Revoked Release`, `Verified Pre-Upgrade Backup Required`, `App Updates Temporarily Paused`) | Partly plain. Safe-Harbor headline still there at src/domain/upgradeGate.ts:207; siblings are plain at :151, :172 and :221. | no draft (for the Safe-Harbor headline) |
| 15 | `Persistent folder pointers (showDirectoryPicker) are not supported in this browser.` | Still there: src/storage/vetDocsFolder.ts:609. | no draft |
| 16 | `SQLite inspection is unavailable in this browser.` / `SQLite import is unavailable in this browser.` | Still there: src/hooks/workspaceStore/useBackupFileTransfers.ts:137 and :167 (the inspection throw is noted as mapped by the restore door in the keeper-failure test). | no draft |
| 17 | `Sync IndexedDB is unavailable in this browser context.` | Still there: src/storage/localSyncFolderHandles.ts:166. | no draft |
| 18 | `Blob binary reader is unavailable in this browser.` | Still there: src/utils/es2018Shims.ts:82 and packages/engine/src/engine/storage/opfsStream.ts:153. | no draft |
| 19 | `res.error \|\| Native export failed for "${filename}".` | Already plain. Gone from the keeper throw; src/utils/webFileActions.ts:126 shows "Export did not finish. Try saving again." Old text stays only in the support log at :123. | — |
| 20 | `sanitized.error` raw validation text | Already plain. Gone from the keeper throw; src/storage/capturedIdeasStore.ts:358 now says "This idea could not be saved. Check the text and try again." Raw text stays only in the log at :356. | — |
| 21 | `Cloud provider returned HTTP 403 Quota / Rate Limit Exceeded. Automated cloud sync paused immediately to protect local edits and prune old cloud backups.` | Still there: src/domain/cloudAppFolderSync.ts:433. Siblings at :391, :402 and :444 still carry HTTP or code wording. | no draft |
| 22 | `res.error \|\| res.skipReason \|\| 'Retry halted.'` | Still there: src/components/CloudAppFolderSyncPanel.tsx:156. | no draft |

All rows still there say "no draft": the drafts page holds no unlanded sentence for any of them. The five below are my proposed sentences, checked for word count and boot cost. Byte figures use the current keeper boot map (21 chunks) from the last build; a fresh build was not run.

## Next five that fit in the 25,147 B room, worst first

1. **Row 21** (`src/domain/cloudAppFolderSync.ts:433`, boot chunk `domain-foundations`). Today: "Cloud provider returned HTTP 403 Quota / Rate Limit Exceeded. Automated cloud sync paused immediately to protect local edits and prune old cloud backups." After: "Cloud storage is full, so automatic sync paused. Free up space, then sync again." 14 words, 80 B against 153 B, about **-73 B** keeper boot.
2. **Row 14, Safe-Harbor headline** (`src/domain/upgradeGate.ts:207`, boot chunk `pedigreeAppWiring`). Today: "Safe-Harbor Archive & Re-Import Required" on the boot update gate. After: "This update needs a fresh start. Make a backup, then update the app." 13 words, 68 B against 40 B, **+28 B** keeper boot.
3. **Row 3** (`src/domain/cloudAppFolderSync.ts:475`, boot chunk `domain-foundations`). Today: "Cloud storage or quota ceiling reached (HTTP 403). Automated cloud sync is paused." After: "Cloud storage is full, so automatic sync is paused. Free up space, then try again." 15 words, 82 B against a 99 B template, about **-17 B** keeper boot.
4. **Row 10** (`src/components/hub/HubImportsPanel.tsx:362-365`, lazy chunk `ImportExportHubScreen`). Today: `"<file>" exceeds this Tier 2 device's 50 MB comfort ceiling. Close other browser tabs first, or proceed anyway?` After: `"<file>" is large for this device. Close other browser tabs first, or continue anyway.` 13 words, 77 B against 104 B, **0 B** keeper boot (lazy chunk only).
5. **Row 8** (`src/storage/webImageOptimizer.ts:320`, lazy chunk `webImageOptimizer`). Today: `Image "photo" (1200x900 px) exceeds the safe pixel resolution limit (…px / 100 MP).` After: "This photo is too large to add. Choose a smaller photo, or resize it and try again." 17 words, 83 B against 88 B, **0 B** keeper boot (lazy chunk only).

Total boot change for these five: about **-62 B**. They fit inside the 25,147 B room with room to spare (about 25,209 B left), and no chunk move is needed.

## Settled by Dana, 2026-12-22

Dana picked five rows in this order: 21, 14, 3, 10, 8. They landed on `AskKim/A3-5` `main` in commit `0bdcc81fea9b2429c87b8f254246e0f53a280213` (merge `14df4ea40c7f866934f7079b41bbebed16ffcc24`) as ERROR-MESSAGES-FIX-3.

Landed rows:
- **Row 21** (`src/domain/cloudAppFolderSync.ts:433`): now "Cloud storage is full, so automatic sync is paused. Free up space, then sync again."
- **Row 14, Safe-Harbor headline** (`src/domain/upgradeGate.ts:207`): now "This update needs a fresh start. Make a backup, then update the app." The technical detail line was **cut** because it named internal state (the database schema version and the minimum direct upgrade floor), so the banner now shows the headline only. The siblings at :151, :172 and :221 are unchanged.
- **Row 3** (`src/domain/cloudAppFolderSync.ts:475`): now "Cloud storage is full, so automatic sync is paused. Free up space, then try again."
- **Row 10** (`src/components/hub/HubImportsPanel.tsx:361-365`): now `"<file>" is large for this device. Close other browser tabs first, or continue anyway.`
- **Row 8** (`src/storage/webImageOptimizer.ts:320`): now "This photo is too large to add. Choose a smaller photo, or resize it and try again." The photo gallery's pixel-limit check now matches the new words.

Test assertions for each changed string were updated in the existing test files. No gate, test path, control or screen changed.

Left open:
- **Row 9** waits: it needs an engine submodule change in `packages/engine` (`deviceCapabilityTiers.ts:577`), and the engine repo is Kim's call.
- Rows 6, 11, 12, 15, 16, 17, 18 and 22 were not picked and still hold their old words.

Byte result (keeper build, measured before and after on fresh main `2e1f2ed56`):
- Before: 21 boot chunks / 1,216,984 B.
- After: 21 boot chunks / 1,216,735 B.
- Change: **-249 B** keeper boot, no chunk move, under the 1,218 KiB boot ceiling. Keeper precache 126 entries / 4,633 KiB. Dev preview boot 21 chunks / 1,192 KiB.
- Checks: `tsc --noEmit` PASS, `verify:chunks` PASS, `verify:bundle-budget` PASS both directions, `verify:gates -- --skip-build` PASS, 5 focused test files / 95 tests PASS.
- 390 px: every changed string is shorter than the old one except the row 14 headline; that headline sits in the update-gate banner text block, which wraps text (no nowrap or truncate class). The screens were not viewed in a browser.

### ERROR-MESSAGES-FIX-4, landed 2026-12-22

The rest of the measured page landed on `AskKim/A3-5` `main` in commit `770c1140694b331783b52d8dd0c9b34b25ba2600` (merge `689d87f5c18e6ee3bfc65cbbbc20f056bae32f53`) as ERROR-MESSAGES-FIX-4.

Landed rows:
- **Row 6** (`src/app/installerBuilds.ts:531`): the `HTTP <status>` detail is cut; the screen keeps its plain message and the Check again button.
- **Row 11** (`src/hooks/workspaceStore/useSyncActions.ts:328`): now shows "Cloud sync did not run. Check your sign-in and connection, then try sync again." instead of the raw reason.
- **Row 12** (`src/components/CloudAppFolderSyncPanel.tsx:143`): same plain sentence instead of the raw reason.
- **Row 15** (`src/storage/vetDocsFolder.ts:609`): "This browser cannot keep a folder link for vet PDFs. Save a folder path note, or pick PDF files directly instead." The separate disabled note in `HealthReferencePanel.tsx:697` is not one of the 22 measured lines and is unchanged.
- **Row 16** (`src/hooks/workspaceStore/useBackupFileTransfers.ts:137,167`): "This browser cannot check this database backup before restore. Restore a JSON or ZIP backup instead." and "This browser cannot load this database backup. Restore a JSON or ZIP backup instead." These stay internal throws mapped by the restore door. The old `NOT_KEEPER_COPY` key in `keeperFailureSentences.test.ts` was removed because the new sentences name their next step.
- **Row 17** (`src/storage/localSyncFolderHandles.ts:166`): "This browser cannot keep sync data here. Try another browser, or keep exporting backups."
- **Row 18, app side** (`src/utils/es2018Shims.ts:82`): "This browser cannot read this file. Try again, or use another browser." The engine copy at `packages/engine/src/engine/storage/opfsStream.ts:153` is **not touched**: it needs an engine submodule change, and the engine repo is Kim's call, the same as row 9.
- **Row 22** (`src/components/CloudAppFolderSyncPanel.tsx:156`): "Retry did not finish. Check your sign-in and connection, then try again." instead of the raw reason.

Test assertions for each changed string were updated in the existing test files; one small case was added to `CloudAppFolderSyncPanel.test.tsx` for rows 12 and 22. No gate, test path, control or screen changed.

Left open:
- **Row 9** stays out and was not touched: it needs an engine submodule change (`packages/engine/src/engine/primitives/deviceCapabilityTiers.ts:577`), and the engine repo is Kim's call.
- **Row 18, engine copy** at `packages/engine/src/engine/storage/opfsStream.ts:153` waits for the same engine decision as row 9.

Byte result (keeper build, measured before and after on fresh main `b100868cf`):
- Before: 21 boot chunks / 1,216,735 B.
- After: 21 boot chunks / 1,216,917 B.
- Change: **+182 B** keeper boot, no chunk move, under the 1,218 KiB boot ceiling. Keeper precache 126 entries / 4,633 KiB.
- Wait: commit-ready 11:59:01 UTC, merged 12:01:29 UTC = **148 s** (100 s in the train after enqueue).
- Checks: `tsc --noEmit` PASS, `verify:chunks` PASS, `verify:bundle-budget` PASS both directions, `verify:gates -- --skip-build` PASS, 12 focused test files / 289 tests PASS.
- 390 px: the new sentences sit in wrapping alert and error text blocks (no nowrap or truncate class on them). The screens were not viewed in a browser.
