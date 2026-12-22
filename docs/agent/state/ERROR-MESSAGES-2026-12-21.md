# ERROR-MESSAGES-2026-12-21

Read: `AskKim/A3-5` at commit `f628e18bf284b56b14fd5172d717740bc1e9bff5` (origin/main), 2026-12-21. Look only, no code changed.

Look: error messages a keeper can reach in the running app — validation and save failures, import rejections, storage and quota errors, backup and restore refusals, photo size and type errors. Console-only messages, developer assertions and test fixtures excluded.

| Keeper's words (exact) | Screen | File and line | What is wrong |
|---|---|---|---|
| `Cloud Sync Paused (HTTP 403 Quota Exceeded)` | Cloud sync | src/storage/cloudAppFolderSync.ts:1316 | HTTP code and jargon in the title; no plain way out. |
| `Cloud sync HTTP 404 response.` | Cloud sync | src/domain/cloudAppFolderSync.ts:454 | Bare HTTP code; says nothing happened or what to do. |
| `Cloud storage or quota ceiling reached (HTTP 403). Automated cloud sync is paused.` | Cloud sync | src/domain/cloudAppFolderSync.ts:472 | Code plus jargon ("quota ceiling"); dead end. |
| `res.error` (raw provider string, e.g. `Google refused the token exchange (400).`) | Cloud sign-in | src/hooks/workspaceStore/useCloudOAuthCallbackEffect.ts:42 | Bare exception string from the provider shown to the keeper. |
| `result.error` (raw Google error string) | Google Calendar | src/hooks/workspaceStore/useWorkspaceShellEffects.ts:103 | Raw error string; no plain sentence, no way out. |
| `HTTP 404` (detail under "GitHub returned an answer this page could not read.") | Installer builds | src/app/installerBuilds.ts:531 | Bare HTTP code as the detail. |
| `HTTP 404` (thrown, not caught into a sentence) | Prompts directory | src/components/PromptsDirectoryScreen.tsx:109 | Bare code thrown; reaches the keeper as an exception string. |
| `Image "photo" (1200x900 px) exceeds the safe pixel resolution limit (…px / 100 MP).` | Photo import | src/storage/webImageOptimizer.ts:320 | Jargon (px, MP, "safe pixel resolution limit"); no way out. |
| `Local database size (… records) exceeds this … device's ~…-record comfort limit.` | Device / settings | src/engine/primitives/deviceCapabilityTiers.ts:577 | Jargon ("comfort limit", "Tier"); blames the keeper's device. |
| `… exceeds this Tier 2 device's 50 MB comfort ceiling.` | Hub import | src/components/hub/HubImportsPanel.tsx:362 | Jargon ("Tier", "comfort ceiling"); dead end. |
| `result.skipReason || result.error` (raw, e.g. `Cloud sync paused.`) | Cloud sync | src/hooks/workspaceStore/useSyncActions.ts:328 | Raw provider reason shown; no plain sentence. |
| `res.skipReason || res.error` (raw) | Cloud sync panel | src/components/CloudAppFolderSyncPanel.tsx:143 | Raw provider reason shown; no plain sentence. |

12 messages listed. About 10 more of the same kind were found in this pass (raw provider strings, HTTP codes, jargon limits, "not supported in this browser" with no next step).

Pattern seen most: a raw error from a provider or an HTTP code is shown to the keeper as-is, with no translation into plain words and no next step. The single message I would fix first: `Cloud Sync Paused (HTTP 403 Quota Exceeded)` (src/storage/cloudAppFolderSync.ts:1316) — it is the one a keeper meets on the main screen when storage is full, and it names a code, not the problem or the way out.

TO REPO: docs/agent/state/ERROR-MESSAGES-2026-12-21.md
