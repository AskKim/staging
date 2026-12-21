# BOOT-BYTE-HEADROOM-1: where 2 KiB of keeper boot bytes can come from

**Job:** `BOOT-BYTE-HEADROOM-1`, read-only on `AskKim/A3-5`, 2026-12-21, for Bo and Dana.
**Version stamp:** dev main `0.1.0-alpha.4` at `da7eb6ae8`; live `/pedigree` is `0.1.0-alpha.3` at `baadeb2`.
**Measured commit:** fresh `AskKim/A3-5` `origin/main` `fefa42be7` (fetched 17:14 UTC; keeper build at 17:23 UTC, base `/`). `origin/main` had advanced past `da7eb6ae8` before this build. No A3-5 file, gate, ceiling, chunk list or budget file changed.

## 1. Keeper boot today, and the slack

| Item | Measured |
| --- | --- |
| Entry chunk | `assets/index-BP1dPNHw.js`, 377,257 B |
| Boot closure | 23 chunks, **1,242,089 B** |
| Cap | 1213 KiB = **1,242,112 B** |
| Slack | **23 B** |

`npm run verify:chunks` on this build prints `boot 23 chunks / 1213 KiB` (it rounds up). The half-write notice added 1,998 B to the entry chunk (377,268 B → 379,266 B on the branch's older base). At 23 B slack, the gap is **1,975 B** — about 2 KiB.

## 2. What can be lazy: action-only modules, ranked by bytes

Bytes for one source file are its rendered bytes in the measured boot chunks, taken from a source-map build. Chunk sizes are exact from the keeper build. Source-map attribution is within a few bytes.

| # | File in boot today | Bytes in boot today | When it runs | Lazy without changing first paint? |
| --- | --- | --- | --- | --- |
| 1 | `node_modules/fflate` (chunk `vendor-zip-Jx7td75C.js`) | **17,124 B** chunk (17,054 B module) | ZIP read/write for backup export, backup/import restore, encrypted envelope | **Yes.** Dynamic import inside the ZIP paths. `safeUnzipArchive` and `wrapGenericEncryptedZip` are synchronous today, so their callers must become async or move behind the action. |
| 2 | `src/domain/calendarExport.ts` (chunk `calendarExport-6haBfrEo.js`) | **15,625 B** chunk (14,703 B module; `textFormats.ts` 531 B shares the chunk) | Builds `.ICS` files and calendar event payloads on export/sync actions; boot only passes the functions into handlers and a lazy breeding helper | **Yes.** Dynamic import in the action handlers; `downloadOfflineIcsForTasksAction` returns a count synchronously today and needs an async wrapper. No boot-time call. |
| 3 | `src/utils/googleCalendarClient.ts` (inside `pedigreeAppWiring-ChOnoxqv.js`, 80,511 B) | **13,863 B** module | Google sign-in, OAuth callback, calendar list/push/fetch on the Calendar route and actions | **Yes.** Boot only calls `configureGoogleCalendarClient` during runtime defaults. Move that hook registration to a small module or defer it; the client loads on first calendar action/route. |
| 4 | `src/engine/primitives/qrCodec.ts` (inside entry `index-BP1dPNHw.js`) | **9,767 B** module | QR matrix encoding and SVG rendering when a QR/card is viewed or printed | **Yes, with a split.** Boot needs only deep-link parsing/building (`parseQueryDeepLinkParams`, `buildQueryDeepLink`, `normalizeAppBaseUrl`). Split those from the QR matrix encoder; the encoder loads when a QR is shown. |
| 5 | `src/utils/webFileActions.ts` (chunk `webFileActions-DnBL7px-.js`) | **8,164 B** chunk (7,981 B module) | Downloads, share sheet, clipboard copy and temp-file saves on clicks and crash buttons; all exports are async | **Yes.** Boot only calls `configureWebFileBridge`/`configureWebFileRuntime` to set hooks. Split that hook setup to a small module and dynamic-import the rest at click time. (`es2018Shims` stays in boot through the entry and storage-sync, so it does not leave with this chunk.) |
| 6 | `src/domain/encryptedExport.ts` (chunk `encryptedExport-Co6gj_Sq.js`) | **749 B** chunk (485 B module) | Encrypted backup envelope format | Possible, but too small alone; boot wiring imports its functions and constant. |

### Bigger cloud/sync code that needs a split first

- `src/storage/cloudAppFolderSync.ts` — **17,532 B** rendered inside `storage-sync-U5yrUGjM.js` (40,513 B). It is mostly cloud connect/sync transport code, but first render calls `getCloudSyncClientState()` and the OAuth callback effect runs at mount. Whole-file lazy loading changes the initial cloud state. Split the small state reader from the OAuth/transport/runner half: then the large half can be lazy without changing first paint.
- `src/domain/cloudAppFolderSync.ts` — **10,183 B** rendered inside `domain-foundations-B9KsTenF.js` (59,905 B). Defaults and normalizers pulled in by the cloud state reader; follows the same split.
- `src/storage/localSyncFolderHandles.ts` — **15,422 B** rendered inside `storage-sync`. Startup refresh calls `getPersistedBackupSyncStatus()` after paint, and writes use its outbox/lock helpers. Not whole-file action-only; only the folder-picker/sync-now half can be split safely.

### Checked and not candidates

`woolFiber` (7,745 B chunk: `woolFiber.ts` 5,850 B + `calendarImportSettings.ts` 1,600 B) and `showResults` (5,493 B) are called by the SQLite row mappers during boot hydration, before first paint. `crypto` (7,241 B) does boot hashing (`snapshotChecksum`, OPFS namespace). `sanitization` (8,638 B), `inputSanitization` (16,709 B) and `storage-sqlite` (163,846 B) are on boot and data-safety paths.

## 3. Smallest safe set and what the keeper would see

**Yes, 2 KiB is reachable with no visible first-paint change.** One module is enough.

**Smallest safe single change:** lazy-load the **`calendarExport` chunk (15,625 B)** alone. That is about 7.9 times the 1,975 B gap. Its only boot-time uses are function references passed into click handlers and one lazy breeding helper; there is no boot-time call. No test, sentence, ceiling or flag needs cutting.

Alternates that also clear it with one chunk: `vendor-zip` (17,124 B) or `webFileActions` (8,164 B). They cost more call-site work: `vendor-zip` has synchronous ZIP helpers, and `webFileActions` has boot-time hook setup.

**Visible change on a slow phone:** nothing on boot or first paint. The first use of the moved action (for `calendarExport`, the first calendar/task export) waits for one chunk download before the same download/save result. No screen, button, label, route or modal changes. There is no need to touch the ceiling.

## 4. Risk and who rules

**Risk: low, one landing.** It is a code split, a few call-site awaits, focused tests, and a re-record of the boot chunk allowlist (boot chunks go 23 → 22; `maxChunks` 29 and `maxKiB` 1213 stay unchanged). **Bo should rule**, because this spends and protects boot bytes; Bea only needs to rule if a visible busy state is added, which this does not need.
