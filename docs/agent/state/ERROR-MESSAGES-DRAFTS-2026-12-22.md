# ERROR-MESSAGES-DRAFTS-2026-12-22

Rows 1, 3 and 9 wait on code room: about 8 B left in the boot chunk, parked by Dana until a chunk change is worth making. No decision needed from anyone.

**Landed 2026-12-22:** ERROR-MESSAGES-FIX-1 landed rows 2, 4, 5, 6, 7, 8 and 10 in A3-5 commit `4241b74fcb12378c582eb3f318c68264966a35e6` (merge `413e930bc`, wait 38 s). Rows 1, 3 and 9 wait: the 200-byte boot limit is spent (192 B used).

Rule: on every row the technical detail stays off the main line but must still be reachable, as a "Details" line the keeper can copy or in the support log.

Source: `docs/agent/state/ERROR-MESSAGES-2026-12-21.md` (22 rows). 8 picked: the ones where a keeper has the least idea what happened or what to do next (raw provider strings, bare HTTP codes, machine phrases on crash and on boot). Proposed words follow Bea's plain-language rules: short sentences, common words, active voice, one idea per sentence, what happened then what to do, no codes, no HTTP numbers, no file words, no "error occurred", about 20 words or fewer. Drafts only; no code changed.

| File and line | Words today (exact) | Words I propose | Way out (button or instruction) | What a keeper will understand |
|---|---|---|---|---|
| src/domain/cloudAppFolderSync.ts:454 | `Cloud sync HTTP 404 response.` | "The cloud folder was not found, so sync did not finish. Try sync again." | Press "Sync Cloud App-Folder Now" to retry. | Sync stopped because the cloud folder could not be found; retrying may finish it. |
| src/hooks/workspaceStore/useCloudOAuthCallbackEffect.ts:43 | `res.error` (raw provider string, e.g. `Google refused the token exchange (400).`) | "Cloud sign-in did not finish. Try signing in again." | Try signing in to the cloud again. | Sign-in stopped; retrying sign-in may finish it. |
| src/hooks/workspaceStore/useWorkspaceShellEffects.ts:103 | `result.error` (raw Google error string) | "Google Calendar did not connect. Try connecting again." | Open Settings, then Google Calendar, and press Connect again. | Calendar connection stopped; retrying may connect it. |
| src/components/PromptsDirectoryScreen.tsx:106 | `HTTP 404` (thrown, not caught into a sentence) | "The prompts folder could not be found. Check the folder path." | Open Settings, then Prompts folder, and check the path. | Prompts did not load because the folder could not be found. |
| src/components/CrashErrorBoundary.tsx:335 | `${error.name}: ${error.message}` (machine error shown above the plain words) | "This screen stopped. Reload the page to continue." | Press "Reload", or refresh the page. | The screen stopped unexpectedly; reloading starts it again. |
| src/domain/upgradeGate.ts:207 | `Verified Pre-Upgrade Backup Required` | "This update needs a backup first. Make a backup, then update the app." | Export a backup, then press Update. | The update waits for a backup; making one unblocks it. |
| src/domain/upgradeGate.ts:207 | `Blocked Revoked Release` | "This update was stopped for safety. Wait for the next update." | Wait for the next update; no action now. | The update is blocked; waiting is the only step. |
| src/domain/upgradeGate.ts:207 | `App Updates Temporarily Paused` | "Updates are paused right now. Try again later." | Try again later. | Updates are paused; retrying later may work. |
| src/utils/webFileActions.ts:315 | `res.error \|\| Native export failed for "${filename}".` (thrown) | "Export did not finish. Try saving again." | Press Export again. | Export stopped; retrying may finish it. |
| src/storage/capturedIdeasStore.ts:353 | `sanitized.error` (raw) | "This idea could not be saved. Check the text and try again." | Fix the problem text, then press Save. | The idea did not save because of a problem in the text; fixing it may save. |

The fix pass must keep each new message at most 20 words and must not grow the boot size by more than 200 bytes in total.
