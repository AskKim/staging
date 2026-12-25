# Adversarial Audit Tracker

Small, resumable checklist for read-only adversarial audits of this slimmed-down repo.
Each round tackles one topic, adds **fixable findings only** under **Findings** (with severity, file:line, attack path, and smallest fix), and updates **Resume Here**.

- **Resume Here:** Complete (all 10 topics audited — ready for fix prioritization)
- **Mode:** Read-only audit (no source edits unless requested)
- **Status Legend:** `[ ]` todo · `[~]` in progress · `[x]` audited

---

## Topics

### 1. `[x]` Security & Untrusted Input
- **Attack focus:** XSS, HTML/CSS/PDF injection, CSV formula injection, open redirects, unsafe URL/share-target handling, CSP gaps.
- **Files:** `src/domain/inputSanitization.ts`, `src/domain/csvExport.ts`, `src/domain/pdf/htmlDocumentPdf.ts`, `src/domain/pdf/pdfPrimitives.ts`, `src/components/MarkdownLite.tsx`, `src/domain/shareTargetIntake.ts`, `src/sw.ts`, `src/utils/loopbackOAuthRedirect.ts`, `src/app/ports/oauthRedirect.ts`, `scripts/vite-plugin-csp.ts`

### 2. `[x]` Crypto, Passphrase & Backup Integrity
- **Attack focus:** Weak KDF/salt/IV reuse, nonce bugs, unauthenticated encryption, timing/downgrade issues, checksum bypasses, misleading integrity checks.
- **Files:** `src/storage/passphraseCrypto.ts`, `src/domain/encryptedExport.ts`, `src/domain/snapshotChecksum.ts`, `src/domain/backupIntegrity.ts`

### 3. `[x]` Storage & Data-Loss Paths (SQLite / IndexedDB / OPFS)
- **Attack focus:** Partial writes, corrupt migrations, `VersionError` lockouts, `QuotaExceededError` data loss, unclosed handles, namespace collisions, accidental wipe paths.
- **Files:** `src/storage/webSqliteAdapter.ts`, `src/storage/webSqliteRuntime.ts`, `src/storage/webSqliteSchema.ts`, `src/storage/sqliteIdbPersistence.ts`, `src/storage/sqliteRowWriters.ts`, `src/storage/sqliteMutationHelpers.ts`, `src/storage/opfsStorage.ts`, `src/storage/opfsNamespaceAndCanary.ts`, `src/storage/coldStoreMigration.ts`, `src/storage/factoryWipe.ts`, `src/storage/writeAccounting.ts`, `src/storage/databaseChange.ts`

### 4. `[x]` Backup, Restore & Archive Handling
- **Attack focus:** Zip bombs, path traversal/zip slip, oversized JSON/memory exhaustion, prototype pollution, malformed backup wiping live data before validation completes.
- **Files:** `src/domain/backupArchive.ts`, `src/domain/backupVault.ts`, `src/domain/backupVaultMerge.ts`, `src/domain/workspaceBackupParsing.ts`, `src/domain/archiveInspector.ts`, `src/hooks/workspaceStore/backupImportController.ts`, `src/hooks/workspaceStore/restoreOrchestrator.ts`, `src/storage/archiveAndImport.worker.ts`

### 5. `[x]` External Importers & OCR Parsing
- **Attack focus:** XML/XXE/entity expansion or ReDoS, malformed CSV edge cases, silent field truncation, duplicate/ID collisions, bad date parsing, oversized OCR/PDF payloads.
- **Files:** `src/domain/importers/csvPedigreeImporter.ts`, `src/domain/importers/csvColumnMapper.ts`, `src/domain/importers/kindlingCsvImport.ts`, `src/domain/importers/evans/evansReader.ts`, `src/domain/importers/evans/evansXml.ts`, `src/domain/importers/evans/evansImporter.ts`, `src/domain/importers/herdBossImporter.ts`, `src/domain/importers/universalPedigreeImporter.ts`, `src/domain/importers/pedigreeOcrParser.ts`, `src/domain/importers/pdfScanExtractor.ts`, `src/domain/importers/conflictResolver.ts`

### 6. `[x]` Sync, Cloud Folder, P2P & Conflict Resolution
- **Attack focus:** Lost updates, clock-skew corruption, `_rev` inversion, poisoned peer payloads, stale lock/token races, silent conflict expiry losing keeper edits.
- **Files:** `src/domain/syncOutbox.ts`, `src/domain/syncOutbox/diffing.ts`, `src/domain/syncOutbox/merge.ts`, `src/domain/syncConflictExpiry.ts`, `src/domain/syncRetention.ts`, `src/domain/p2pSyncProtocol.ts`, `src/storage/p2pLanChannel.ts`, `src/storage/cloudAppFolderSync.ts`, `src/storage/localSyncChannels.ts`, `src/hooks/workspaceStore/useSyncConflictResolution.ts`

### 7. `[x]` Service Worker, Offline Mode & Update Recovery
- **Attack focus:** Manual offline leaks, captive-portal cache poisoning, infinite reload loops, stuck stale workers, POST share-target bypasses, hidden-route exposure offline.
- **Files:** `src/sw.ts`, `src/domain/swNavigationPlan.ts`, `src/utils/staleShell.ts`, `src/utils/freshShellReload.ts`, `src/storage/pwaUpdateManager.ts`, `src/storage/backgroundFreezeCoordinator.ts`, `public/boot/guard.js`

### 8. `[x]` Domain Math: Pedigree, COI, Genetics & Dates
- **Attack focus:** Ancestor cycles / infinite recursion / stack overflow, wrong Wright COI on repeated/inbred paths, invalid genotype crashes, timezone/DST/leap-year drift, NaN/negative/unit-conversion bugs.
- **Files:** `src/domain/pedigreeCalculator.ts`, `src/domain/pedigreeAnalysis.ts`, `src/domain/pedigreeDepthRules.ts`, `src/domain/geneticsEngine.ts`, `src/domain/genetics/alleleInference.ts`, `src/domain/genetics/genotypeParsing.ts`, `src/domain/genetics/pairingSimulation.ts`, `src/domain/breedingCalendar.ts`, `src/domain/models/breedingDateRules.ts`, `src/domain/milestones.ts`, `src/domain/scheduler.ts`, `src/domain/models/weightInput.ts`, `src/domain/economicsLedger.ts`, `src/domain/feedInventory.ts`

### 9. `[x]` Species Isolation, Concurrency & Hidden Modules
- **Attack focus:** Cross-species record leaks, double-submit/stale-closure overwrites, wrong species active during async save, partial delete leaving dangling links, hidden-module bypasses.
- **Files:** `src/domain/speciesMigration.ts`, `src/domain/animalConflicts.ts`, `src/domain/animalUsage.ts`, `src/hooks/useWorkspaceStore.ts`, `src/hooks/workspaceStore/entityCrudController.ts`, `src/hooks/workspaceStore/useAnimalsCrud.ts`, `src/hooks/workspaceStore/pendingKeeperAction.ts`, `src/hooks/workspaceStore/useSpeciesSelection.ts`, `src/hooks/workspaceStore/useReservationSale.ts`, `src/app/ModuleHider.ts`, `src/app/moduleHiderIds.ts`

### 10. `[x]` Error Handling, Leaks & Deep Links
- **Attack focus:** Silent catch blocks hiding failures, unrevoked blob URLs, listener/timer leaks, worker message-spoofing/hangs, QR/deep-link parameter smuggling, crash-loop recovery holes.
- **Files:** `src/storage/photoHydration.ts`, `src/storage/webImageOptimizer.ts`, `src/storage/offThreadWorkerClient.ts`, `src/app/ports/pedigreeOcrScanner.ts`, `src/app/ports/feedTagOcr.ts`, `src/components/CrashErrorBoundary.tsx`, `src/storage/crashLogger.ts`, `src/domain/qrCode.ts`, `src/domain/deepLinkRoutes.ts`

---

## Findings

### Topic 1 — Security & Untrusted Input

1. **HIGH — Print-stage HTML sanitizer bypass before DOM scrub**
   - **Where:** `src/components/PrintPreviewModal.tsx:740-755` and `node_modules/@askkim/offline-pwa-engine/src/features/document-export/printStagePresenters.ts:154-218`
   - **Issue:** `stageEl.innerHTML = sanitizePrintStageHtml(bodyHtml)` runs *before* the DOM attribute scrubber, and the regex sanitizer has gaps:
     - Inline event regex (`/\s+on[a-z0-9_-]+\s*=/gi`) misses slash-separated attributes like `<img/onerror=... src=x>`.
     - `<svg>`, `<math>`, `<style>`, `<form>`, `<link>`, `<foreignObject>` are not removed.
     - `isUnsafePrintStageUrlAttribute` (line 183) allows `data:image/svg+xml` on `src`/`srcset` instead of restricting to safe raster types (`png`/`jpeg`/`webp`/`gif`/`avif`/`bmp`).
     - In production, CSP blocks inline scripts, which limits impact to defense-in-depth, dev builds, and standalone saved `.HTM` files.
   - **Smallest fix:** Parse into an inert document (`DOMParser` or `<template>`), scrub tags/attributes and restrict `data:` images to raster MIME types *before* mounting to `stageEl`, and strip `<svg>`/`<math>`/`<style>`/`<form>`/`<link>`/`<foreignObject>` from the print stage. (Also apply the same check if passing `htmlContent` to Android `printDocument` at line 721.)

2. **MEDIUM — Unbounded `String.fromCodePoint` crashes HTML-to-PDF export**
   - **Where:** `src/domain/pdf/htmlDocumentPdf.ts:64-65`
   - **Issue:** `decodeHtmlEntities` checks `Number.isFinite(codePoint) && codePoint > 0` without checking `codePoint <= 0x10ffff`. Any entity like `&#x110000;` or `&#99999999;` throws `RangeError: Invalid code point` and crashes PDF generation.
   - **Smallest fix:** Guard with `codePoint > 0 && codePoint <= 0x10ffff` before calling `String.fromCodePoint(codePoint)` (and skip UTF-16 surrogate range `0xd800–0xdfff` or rely on `toWinAnsi`).

3. **MEDIUM — Native bridge accepts missing or `'null'` origin**
   - **Where:** `src/native/pedigreeBridge.ts:727-735`
   - **Issue:** `if (origin && origin !== 'null' && origin !== this.getExpectedOrigin())` skips the origin check whenever `origin` is `undefined`, `''`, or `'null'` — contradicting the comment on `handleLegacyNativeMessage` (lines 745–746) saying opaque `'null'` origins are refused across both entry points.
   - **Smallest fix:** Fail closed when `!origin || origin === 'null' || origin !== this.getExpectedOrigin()` (confirm first whether any Android WebView callback actually sends `'null'` or empty origin).

4. **LOW — Spreadsheet formula guard misses leading BOM/zero-width chars and `|`**
   - **Where:** `node_modules/@askkim/offline-pwa-engine/src/engine/codecs/csvCells.ts:70-93`
   - **Issue:** A cell starting with `\uFEFF=`, `\u200B=`, or `|` is not prefixed with `'`, because `sanitizePlainText` does not strip `\uFEFF`/`\u200B` and `/^\s+/` does not match them.
   - **Smallest fix:** Strip leading `\uFEFF`/`\u200B` when checking `trimmedFirst`, and include `|` in the dangerous prefix check.

5. **LOW — `sanitizeSafeExternalHttpUrl` skips `new URL()` validation and allows `http:`**
   - **Where:** `node_modules/@askkim/offline-pwa-engine/src/engine/primitives/sanitization.ts:381-393`
   - **Issue:** Regex-only check lets through `http://`, URLs with embedded credentials (`https://user:pass@host`), and backslash confusion (`https://good.com\@evil.com`), whereas `pedigreeBridge.openExternalUrl` enforces `new URL()` and `https:`/`mailto:` only.
   - **Smallest fix:** Parse with `new URL()`, allow only `https:` (or confirm if `http:` links are intentionally supported), and reject `username`/`password` if not needed.

_Topic 1 checked and clean:_ `MarkdownLite.tsx` (React elements only, safe URL allowlist, `rel="noreferrer noopener"`), `breederShowcase.ts` (uses `escapeSafeHtml` + `encodeURIComponent`), `shareTargetIntake.ts` (bounded streaming reader + `Sec-Fetch-Site`/origin check), `cloudAppFolderSync.ts` (PKCE S256, one-time `sessionStorage` state, URL params stripped immediately), `scripts/vite-plugin-csp.ts` (`sha256-` hashes, no `'unsafe-inline'`/`'unsafe-eval'` in `script-src`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`).

### Topic 2 — Crypto, Passphrase & Backup Integrity

1. **MEDIUM — Encrypted envelope metadata is not authenticated (missing AES-GCM AAD)**
   - **Where:** `node_modules/@askkim/offline-pwa-engine/src/engine/primitives/crypto.ts:423-427,498-502`
   - **Issue:** `subtle.encrypt` / `subtle.decrypt` omit `additionalData`, so `payloadKind`, `format`, `originalFileName`, and `createdAtIso` can be altered inside an encrypted envelope without GCM rejecting it.
   - **Smallest fix:** Bind a canonical envelope header (`format`, `cipher`, `kdf`, `iterations`, `payloadKind`, `createdAtIso`, `originalFileName`) as `additionalData` for a v2 format (keeping v1 readable for existing backups).

2. **MEDIUM — Decryption decodes full base64 ciphertext before checking header limits**
   - **Where:** `node_modules/@askkim/offline-pwa-engine/src/engine/primitives/crypto.ts:478-495`
   - **Issue:** `base64ToBytesPure(envelope.ciphertextBase64)` allocates and decodes the entire ciphertext *before* validating `iterations` bounds (`assertIterationCountWithinLimit`) and before checking `salt`/`iv` lengths. Also `encryptBytesWithPassphraseGeneric` (line 409–412) lets `iterations: NaN` slip past `Math.min(MAX, Math.max(MIN, NaN))`.
   - **Smallest fix:** Validate `iterations` (finite integer in bounds) and encoded salt/IV lengths *before* decoding `ciphertextBase64`; guard `encrypt` against non-finite `options.iterations`.

3. **MEDIUM — `snapshotChecksum.ts` uses locale-dependent sorting and treats `0`/`false` as blank**
   - **Where:** `src/domain/snapshotChecksum.ts:121-123,171-178,196-206`
   - **Issue:**
     - `localeCompare()` sorts row IDs using device locale, so two locales can produce different checksums for identical snapshots.
     - `isBlank` treats `0` and `false` as identical to missing/`undefined`/`null`, so a restore that drops an explicit `0` or `false` field still passes checksum verification.
     - In `snapshotStatedValuesSurvived`, if `loaded` has duplicate row `id`s while `committed` has unique `id`s, `byId.size === a.length` can pass while silently dropping a duplicate row.
   - **Smallest fix:** Replace `localeCompare` with code-unit comparison (`a < b ? -1 : a > b ? 1 : 0`), distinguish missing from explicit `0`/`false` where needed, and verify IDs in `a` are unique before map matching.

4. **LOW — Passphrase minimum length allows whitespace-only passphrases**
   - **Where:** `node_modules/@askkim/offline-pwa-engine/src/engine/primitives/crypto.ts:360-362`
   - **Issue:** `passphrase.length < minPassphraseLength` accepts `"        "` (8 spaces).
   - **Smallest fix:** Check `passphrase.trim().length < minPassphraseLength` (or reject all-whitespace passphrases on encrypt only, so existing backups stay decryptable).

5. **LOW — `backupIntegrity.ts` depends on JSON key insertion order**
   - **Where:** `src/domain/backupIntegrity.ts:42,62`
   - **Issue:** `JSON.stringify(bodyWithoutIntegrity(parsed))` hashes raw key order, so any tool or re-serializer that reorders JSON keys makes a valid backup fail with `'mismatch'`.
   - **Smallest fix:** Canonicalize key order before hashing (with a versioned field or fallback check so existing sealed backups still verify).

_Topic 2 checked and clean:_ `encryptedExport.ts` uses `PBKDF2-SHA256` at `600,000` iterations, `AES-256-GCM`, 16-byte random salt, and 12-byte random IV via Web Crypto; `randomToken.ts` uses `crypto.getRandomValues`; `assertIterationCountWithinLimit` caps decryption rounds at `2,000,000`; `sha256HexPure` stream logic checks out.

### Topic 3 — Storage & Data-Loss Paths (SQLite / IndexedDB / OPFS)

1. **HIGH — `factoryWipe.ts` wipes the entire origin instead of this deployment's namespace**
   - **Where:** `src/storage/factoryWipe.ts:116-132,165-209,250-275,323-333`
   - **Issue:** While `storageNamespace.ts` scopes IndexedDB names, OPFS folders, and Web Storage keys so subpath deployments on the same origin (e.g., `/A3-5/` preview vs `/Pedigree/` live) do not collide, `wipeAppOriginStorage()` ignores the namespace prefix: `listDatabaseNames` adds every DB returned by `indexedDB.databases()`, `clearOpfsRoot` deletes every entry in the OPFS root, `clearStorageArea` calls `storage.clear()` on `localStorage`/`sessionStorage`, and `clearWorkerAndCaches` unregisters every service worker and deletes every cache on the origin. Running Factory Reset in a subpath preview wipes the live deployment's herd database, backups, cold store, and sentinels on the same origin.
   - **Smallest fix:** When `getStorageNamespacePrefix()` is non-empty, scope DB, OPFS, and Web Storage deletions to entries matching that prefix (skipping `storage.clear()`), and filter service worker registrations to the app's own `BASE_URL` scope.

2. **HIGH — `writeDatabaseBytes` quota retry overwrites `.previous` with a torn file, and failed pre-reads can delete the primary DB**
   - **Where:** `node_modules/@askkim/offline-pwa-engine/src/engine/storage/opfsStream.ts:681-709` and `src/storage/databaseStore.ts:156,323,335-345,365,377-388`
   - **Issue:**
     - On the sync-handle fallback (`createSyncAccessHandle` without `createWritable`), attempt 1 copies the intact file to `.previous` and then calls `truncate(0)` on the primary before writing. If attempt 1 hits `QuotaExceededError`, `runOpfsWriteWithQuotaRetry` purges `/tmp` and re-runs `runWrite()`, which re-reads the now-truncated primary (line 692) and overwrites `.previous` with the torn/empty file (line 694). If attempt 2 also fails, both copies are lost — yet `databaseStore.ts:373` still tells the user `"Your last saved records are unchanged."`.
     - On both lanes, the pre-write read swallows errors into `null` (`databaseStore.ts:156,365`). If that pre-read fails transiently and post-write verification also fails, rollback treats `null` as "absent" and deletes the primary DB (`idbDelete(IDB_PRIMARY_KEY)` at line 340, `removeOpfsEntrySafe(dir, DATABASE_FILE_NAME)` at line 382).
   - **Smallest fix:** Capture and write `.previous` *once* outside the retry closure (only when readable and valid); distinguish "positively absent" from "unreadable" before rollback and never delete the primary DB unless it was positively absent before the write.

3. **HIGH — Migration or read failure overwrites the intact primary SQLite file with an older/dehydrated backup**
   - **Where:** `src/storage/webSqliteAdapter.ts:176,597-613,712-728,936-943`
   - **Issue:** If `applySchemaMigrations(this.db)` or `loadSnapshotUnlocked` throws (e.g., migration bug, transient OOM, or one bad row), `initializeLocked` falls through to `findRecoveredBackupSnapshot()` and calls `tryRestoreIntoFreshSqliteDbLocked(recovered.snapshot)` (line 714), which overwrites `pedigree_master.sqlite` on disk with an older rolling backup or photo-stripped JSON fallback mirror. The recovery dump at lines 606-611 swallows failure (`.catch(() => {})`), and when `loadSnapshotUnlocked` failed, `streamSalvageStoreBatches` (lines 176, 936-943) salvages only `animals` and `species_profiles`, dropping the other 20+ tables.
   - **Smallest fix:** Preserve the untouched `savedBytes` before overwriting the primary (or pause in recovery mode instead of auto-overwriting a valid-header SQLite file), and salvage all app tables (or the raw bytes) when migration fails.

4. **MEDIUM — Split-commit write epoch leaves disk and memory diverged after partial failure**
   - **Where:** `src/storage/webSqliteAdapter.ts:818-849,1232-1246,1455-1482` and `src/storage/webSqliteEntityWrites.ts:116-140`
   - **Issue:** `persistToDiskLocked` commits the SQLite image and `IDB_WRITE_EPOCH_KEY` in two separate operations (lines 820-821, 837-841). If the image write succeeds and the epoch write fails, callers roll back `this.db` in memory while disk already holds the new image with the old epoch — so the next save silently reverts committed data and other tabs never reload. Also, in `webSqliteEntityWrites.ts:119-136`, if reloading `beforeImage` fails during rollback, `this.db` stays mutated after throwing.
   - **Smallest fix:** Write `IDB_WRITE_EPOCH_KEY` atomically with the DB on the IDB lane, and on both lanes avoid rolling back `this.db` when `writeDatabaseBytes` already returned verified success (instead advance `this.loadedEpoch` and log the epoch-meta failure).

5. **MEDIUM — Recovery paths leave corrupt/unmigrated `this.db` active, and error paths leak WASM `Database` handles**
   - **Where:** `src/storage/webSqliteAdapter.ts:299-308,438-453,730-761,1452`
   - **Issue:** When `initializeLocked` pauses on `wipedShell` (line 730) or `primarySqliteCorruptedError` (line 743) after opening `this.db`, it returns an empty shell without closing or nulling `this.db`, leaving the unmigrated/corrupt DB handle active for subsequent reads or writes. Separately, `reloadedDb` (line 301), `freshDb` (line 438), and `importedDb` (line 1452) are not closed if `applySchemaMigrations` or `replaceSnapshotLocked` throws, leaking WASM memory.
   - **Smallest fix:** Close and null `this.db` before returning the recovery shell on lines 730-761, and wrap `reloadedDb`, `freshDb`, and `importedDb` in `try/catch` blocks that call `.close()` on error.

6. **MEDIUM — Unlocked `readVaultIndex` / `readColdIndex` can race with writers and clobber index files**
   - **Where:** `src/storage/opfsNamespaceAndCanary.ts:253-350` and `src/storage/opfsStorage.ts:273-342,373-420,446-525`
   - **Issue:** `listOpfsVaultBackups`, `loadOpfsVaultBackup`, `readOpfsVaultBackupRawJson`, `readOpfsVaultBackupBlob`, and their cold-store equivalents call `readVaultIndex` / `readColdIndex` without holding `withOpfsNamespaceLock`. If a read overlaps a writer updating `vault-index.json` or `cold-index.json` (especially via `createSyncAccessHandle`, which truncates to 0 bytes first), the reader fails to parse the index, rebuilds it from disk (substituting `createdAtIso: nowIsoUtc()` and `kind: 'manual'` or missing in-flight files), and writes the rebuilt index outside the lock — clobbering concurrent save/delete updates.
   - **Smallest fix:** Run index reads/rebuilds under `withOpfsNamespaceLock`, or only persist a rebuilt index while holding the lock after re-checking that the index is still missing/corrupt.

7. **LOW — `coldStoreMigration.ts` leaves a partial file on copy failure and ignores duplicate `coldKey` rows**
   - **Where:** `src/storage/coldStoreMigration.ts:108-118,161-165,176-179`
   - **Issue:** `copyBundleInChunks` calls `writer.abort()` without deleting `destName` (and `opfsStream.ts:795` relies on the caller to remove partial files). Because line 163 throws before `written.push(nextFileName)` on line 164, rollback leaves the partial `.cold.zip` orphaned in `/cold`. Duplicate `coldKey` entries in the legacy index also overwrite each other under `${row.coldKey}.cold.zip` before both legacy files are deleted.
   - **Smallest fix:** Call `await removeOpfsEntrySafe(destDir, destName)` in `copyBundleInChunks`'s `catch` (or push `nextFileName` before awaiting the copy), and abort migration if `rows` contains duplicate `coldKey` values.

8. **LOW — `isVersionError` matches any error message containing `"version"`**
   - **Where:** `src/storage/opfsNamespaceAndCanary.ts:1159-1163` (duplicated inline at `src/storage/storageProtection.ts:313`)
   - **Issue:** `/version/i.test(String(err.message || ''))` matches unrelated errors (such as future-build refusals mentioning `"newer version"` or `"schema version"`), triggering unnecessary version-less `idb.open(dbName)` calls and OPFS recovery dumps on non-`VersionError` failures.
   - **Smallest fix:** Match `e.name === 'VersionError'` (plus a narrow browser message pattern if needed) and reuse `isVersionError` in `storageProtection.ts`.

9. **LOW — `subscribeDatabaseReloadRequired` holds only one listener and drops clear transitions**
   - **Where:** `src/storage/databaseChange.ts:36,39-45,69-76`
   - **Issue:** Unlike `listeners` and `writeStateListeners`, `reloadListener` is a single slot, so a second subscriber silently replaces the first. Also, `reportObservedDatabaseUserVersion` resets `reloadRequired = false` (line 44) without notifying subscribers.
   - **Smallest fix:** Store reload listeners in a `Set` (matching the other channels) and notify them when `reloadRequired` transitions from `true` to `false`.

_Topic 3 checked and clean:_ `sqliteMutationHelpers.ts` (`BEGIN TRANSACTION` / `COMMIT` / `ROLLBACK` envelope), `sqliteRowWriters.ts` (parameterized `?` queries, `stmt.free()` in `finally`, blank-preview guard preserves existing photos/feed-tag/receipt data URLs), `webSqliteRuntime.ts` (memoized WASM promises cleared on failure), `sqliteIdbPersistence.ts` (late connections closed after timeout, connections closed in `finally`, fallback mirror deletion deferred until after quota-retry primary write succeeds), `webSqliteSchema.ts` (transactional migration with `ROLLBACK`, cache cleared after DDL, legacy renames before `CREATE TABLE IF NOT EXISTS`, `assertDatabaseIsAppBackup` identity check), `writeAccounting.ts`, and `opfsNamespaceAndCanary.ts` (`saveOpfsVaultBackup` / `streamRawStoresDumpToOpfs` remove partial files on error; `sweepOrphanedZeroByteVaultFilesOnBoot` deletes only unindexed 0-byte files).

### Topic 4 — Backup, Restore & Archive Handling

1. **HIGH — Checksum verification bypassed by lowering `_schemaVersion` to 3–5 (or omitting it in cold-store bundles)**
   - **Where:** `src/domain/backupVault.ts:575-632` and `src/domain/backupVaultMerge.ts:501-528`
   - **Issue:** `CURRENT_BACKUP_SCHEMA_VERSION` is `6` and `OLDEST_READABLE_BACKUP_SCHEMA_VERSION` is `3` (`src/domain/models/helpers.ts:1276,1327`). Changing a tampered vault envelope's `_schemaVersion` to `3`, `4`, or `5` and removing `checksumSha256` passes both schema guards and skips checksum verification completely. In `validateArchiveBundleRoot` (`backupVaultMerge.ts:503-504`), omitting `_schemaVersion` (`null`) also skips the missing-checksum refusal (unlike `backupVault.ts:617`, which refuses `null`). Additionally, vault envelope metadata (`vaultKind`, `createdAtIso`, `note`, `_schemaVersion`) is excluded from `checksumSha256` — only `JSON.stringify(rawSnapshotObj)` is hashed.
   - **Smallest fix:** Treat `declaredSchemaVersion === null` in `validateArchiveBundleRoot` as current (matching `backupVault.ts:617`), warn or require explicit keeper confirmation before restoring any older-schema payload without a checksum, and cover envelope metadata in a versioned checksum field for newly written envelopes.

2. **MEDIUM — Unsanitized `offloadedColdKey` / `coldKey` flows directly into OPFS `.cold.zip` file names**
   - **Where:** `src/domain/workspaceBackupParsing.ts:635`, `src/domain/backupVaultMerge.ts:292-293,614,788,940-954`, and `src/storage/opfsStorage.ts:438,463,516,535`
   - **Issue:** `offloadedColdKey` is passed only through `sanitizeSingleLineText(..., 160)`, which allows `/`, `\`, `..`, and arbitrary punctuation. `rebuildColdStoreBundlesFromRestoredSnapshot` forwards it directly to `buildColdStoreBundle(..., { coldKey })`, producing ``fileName = `${coldKey}.cold.zip``` without `sanitizeArchiveSegment`, and `opfsStorage.ts:438` passes `indexEntry.fileName` straight to `writeFileToOpfsDir`. A crafted backup key containing path separators or `..` breaks restore or produces unexpected archive names; `parsed.coldKey` in `extractColdIndexMetadataOnly`/`unpackColdStoreBundle` has the same gap.
   - **Smallest fix:** Run `coldKey` through `sanitizeArchiveSegment` (or an explicit `[a-z0-9_-]` check) in `buildColdStoreBundle`, `rebuildColdStoreBundlesFromRestoredSnapshot`, and the bundle metadata readers, remapping `offloadedColdKey` on animals when a key is normalized.

3. **MEDIUM — `backupArchive.ts` trusts `photos/manifest.json` `mimeType` without verifying magic bytes**
   - **Where:** `src/domain/backupArchive.ts:1252-1257`
   - **Issue:** Unlike `unpackColdStoreBundle` (`backupVaultMerge.ts:647-657,756-760`), which checks `rasterMimeTypeFromBytes(imgBytes)` because manifest `mimeType` is only a claim, `parseBackupArchiveInput` only calls `isSvgImageInput` and wraps arbitrary non-image bytes into `data:image/webp;base64,...` (or any allowed raster subtype claimed in the manifest).
   - **Smallest fix:** Reuse `rasterMimeTypeFromBytes` in `parseBackupArchiveInput` and skip/report any entry whose leading bytes do not match a real raster image.

4. **MEDIUM — Restore clears sync/recovery state before verification and gates rollback on regex matching**
   - **Where:** `src/hooks/workspaceStore/restoreOrchestrator.ts:152-153,166-190` and `src/hooks/workspaceStore/backupImportController.ts:159-171`
   - **Issue:**
     - `restoreOrchestrator.ts` runs `clearLocalSyncAndBackupReminderState()` (line 152) and `clearWipedRecoveryContext()` (line 153) *before* post-replace verification (lines 156-182). If verification fails and `putBack(currentSnapshot)` runs, sync state and wiped-recovery context are already erased. Line 186 also uses `!/put back/i.test(`${err}`)` to decide whether to roll back, so any unrelated error message containing `"put back"` skips rollback.
     - `backupImportController.ts` (`replace` mode) does not verify committed row counts/checksum, and if rollback throws at line 168 it masks the original failure and leaves sync state cleared.
   - **Smallest fix:** Move `clearLocalSyncAndBackupReminderState()` and `clearWipedRecoveryContext()` after verification succeeds in `restoreOrchestrator.ts`, replace the regex check with a `let rolledBack = false` flag, and guard rollback inside `backupImportController.ts` so the original error is preserved.

5. **MEDIUM — Unbounded JSON extraction in `extractVaultJsonTextFromPayload` and unfiltered unzip in `unpackColdStoreBundle`**
   - **Where:** `src/domain/backupVault.ts:409-420`, `src/domain/backupVaultMerge.ts:674`, and `src/domain/backupArchive.ts:1286-1300`
   - **Issue:** `extractVaultJsonTextFromPayload` decodes `inner` via `strFromU8(inner)` without checking `inner.byteLength <= MAX_JSON_BACKUP_BYTES` (unlike `verifyDownloadedVaultBackupZip` at lines 468-474). `unpackColdStoreBundle` passes no `entryFilter` to `safeUnzipArchive`, inflating every entry in a cold-store ZIP up to the 400 MB total cap even if unreferenced by `photoManifest`. And `parseBackupArchiveInput`'s fallback scan calls `strFromU8` on every `.json` entry up to 150 MB each searching for `"animals"` or `"speciesProfiles"`.
   - **Smallest fix:** Enforce `inner.byteLength <= MAX_JSON_BACKUP_BYTES` in `extractVaultJsonTextFromPayload`; in `unpackColdStoreBundle`, unzip only `cold-store-bundle.json` and paths referenced by its validated `photoManifest`; in `backupArchive.ts`, inspect only a bounded prefix or known filenames during fallback scanning.

6. **LOW — Unvalidated nested fields, missing `isSafeRecordKey` on photo IDs, and UTF-16 size check**
   - **Where:** `src/domain/workspaceBackupParsing.ts:134,319-325,545-546,898-900` and `src/domain/backupVault.ts:470,538`
   - **Issue:** `speciesHubBlockOrder` accepts arbitrary arrays without validating element types or length; `animal.genotype` keeps any object via `.filter(isObj)` without checking locus/allele fields; `animalPhotos` uses `sanitizeSingleLineText` for `id`/`animalId` without `isSafeRecordKey`; and `validateUploadFileSize(..., text.length, MAX_JSON_BACKUP_BYTES, ...)` measures UTF-16 code units instead of UTF-8 bytes (allowing multibyte payloads up to ~3× over the limit).
   - **Smallest fix:** Coerce `speciesHubBlockOrder` entries to bounded string arrays, validate `genotype` locus/allele shapes, require `isSafeRecordKey` for photo `id`/`animalId`, and check `bytes.byteLength` where raw bytes are available.

7. **LOW — `rasterMimeTypeFromBytes` accepts any `ftyp` container as `image/avif`**
   - **Where:** `src/domain/backupVaultMerge.ts:655`
   - **Issue:** Checking only `ascii(4, 4) === 'ftyp'` accepts MP4, MOV, M4A, and HEIC files as `image/avif`.
   - **Smallest fix:** Check that the major brand at offset 8–12 (or a compatible brand) is `avif`, `avis`, or `mif1`.

8. **LOW — `archiveInspector.ts` overstates `photos_only` matches and mixes raw vs installable counts**
   - **Where:** `src/domain/archiveInspector.ts:195,229,339-349`
   - **Issue:** `replaceImpact.netAnimalDelta` (line 229) uses raw `incoming.animals.length`, while `droppedAnimals` / `currentAnimalsNotInIncoming` use `installableIncomingAnimals`. In `photos_only` inspection (lines 339-349), `matchedByAnimal` counts a match whenever *any* animal shares `photo.species` (`isSameSpecies`), whereas `mergePhotosOnlyIntoSnapshot` (`backupArchive.ts:1363-1388`) requires exact `animalId`, `(species + tattoo)`, or `(species + name)`.
   - **Smallest fix:** Use `installableIncomingAnimals.length` for `netAnimalDelta`, and match `photos_only` preview rows with the same `(id | species+tattoo | species+name)` rule as `mergePhotosOnlyIntoSnapshot`.

9. **LOW — `StreamingZipWriter.ad` buffers the entire uncompressed entry in memory**
   - **Where:** `src/domain/backupArchive.ts:731-752`
   - **Issue:** `ad` accumulates all chunks in `chunks[]`, copies them into one contiguous `Uint8Array(uncs)`, and calls `deflateSync(raw, { level: 6 })` — holding the chunk array, contiguous copy, and compressed buffer simultaneously in RAM.
   - **Smallest fix:** Feed chunks incrementally through `fflate`'s streaming `Deflate` instead of concatenating and calling `deflateSync`.

_Topic 4 checked and clean:_ `safeUnzipArchive` (`node_modules/@askkim/offline-pwa-engine/src/engine/primitives/sanitization.ts:186-327` and `src/domain/inputSanitization.ts:122-133`) returns a null-prototype map (making `findEntryCaseInsensitive` at `backupArchive.ts:1166` safe from prototype lookups), enforces archive/entry/total decompression caps and exact declared-vs-actual size checks, validates `isSafeRecordKey`, checks EOCD on empty archives, and rejects path traversal/drive prefixes/null bytes; `saveSafetyRollingBackupAction` (`src/hooks/workspaceStore/useBackupExports.ts:180-200`) throws `SafetyBackupFailedError` when zero safety copies land on a non-empty workspace; `verifyDownloadedVaultBackupZip` strictly requires `vault-backup.json` and valid SHA-256; `archiveAndImport.worker.ts` transfers zip buffers cleanly in a dedicated worker.

### Topic 5 — External Importers & OCR Parsing

1. **HIGH — PDF extractor misses encryption past 200 KB, decompresses unbounded streams, and overflows stack**
   - **Where:** `node_modules/@askkim/offline-pwa-engine/src/engine/primitives/pdfDocumentExtractor.ts:399,420,481-485,653-680`
   - **Issue:**
     - `isEncrypted` checks `/\/Encrypt\b/` only in the first 200,000 bytes (line 399), missing standard PDFs whose trailer dictionary sits at the end of files > 200 KB.
     - Line 653-661 inflates every `contentObjIds` entry with no per-page deduplication or total decompressed-byte cap; the fallback branch (lines 670-680, when `pageBounds.length === 0`) inflates every non-image stream in the entire PDF (each capped only at 8 MB individually).
     - `buildTextPageFromPlacements` spreads `...placements.map(...)` into `Math.max` (lines 481-485), throwing `RangeError: Maximum call stack size exceeded` on large text streams, and line 420 duplicates up to the full object body with `body.slice(streamKwIdx)`.
   - **Smallest fix:** Scan the PDF trailer/tail (or full header/trailer text) for `/Encrypt`, deduplicate `contentObjIds` and enforce a total decompressed-byte/stream-count/placement cap across both branches, replace `Math.max(...arr)` with a loop, and use a sticky/indexed regex instead of `body.slice(streamKwIdx)`.

2. **MEDIUM — Evans XML parser has prototype lookup on entities, unsafely keyed `fields`, no byte limit, and duplicate-`CID` bugs**
   - **Where:** `src/domain/importers/evans/evansXml.ts:44,68,271`, `src/domain/importers/evans/evansReader.ts:206-214,391-409`, and `src/domain/importers/evans/evansPreview.ts:89,93-98`
   - **Issue:**
     - `NAMED_ENTITIES` (line 44) is a plain object, so `NAMED_ENTITIES[body] ?? whole` (line 68) resolves `&constructor;` or `&toString;` to JS `Function` strings instead of leaving them verbatim.
     - `readFields` (lines 206-214) assigns `fields[child.name] = value` on a plain `{}` without `isSafeRecordKey`.
     - `evansPreview.ts:89` decodes and synchronously parses `input.bytes` with no byte-size cap.
     - Duplicate `CID` values in `<Animals>` are silently ignored in `byKey` (line 408) with no warning, and `evansPreview.ts:93-98` filters out every record sharing a `CID` that appeared in `identityMissing` (dropping valid duplicates too).
   - **Smallest fix:** Make `NAMED_ENTITIES` and `fields` null-prototype objects (checking `Object.hasOwn`/`isSafeRecordKey`), cap `input.bytes.byteLength` before decoding, warn on duplicate `CID`s, and track `missing-identity` by `recordNumber` rather than `CID`.

3. **MEDIUM — OCR layout builder has no word cap and crashes via spread `Math.min`/`Math.max`**
   - **Where:** `src/domain/importers/pedigreeOcrLayoutAndPreview.ts:175-178,244-245,250`
   - **Issue:** `words` is never capped in length, and `Math.min(...words.map(...))` / `Math.max(...words.map(...))` (lines 175-178, 244-245) and `Math.min(...fragments.map(...))` (line 250) throw `RangeError: Maximum call stack size exceeded` on oversized OCR word arrays.
   - **Smallest fix:** Cap incoming `words` count and replace the spread calls with simple `for` loops.

4. **MEDIUM — Kindling CSV importer breaks on mid-field quotes, allows `Infinity`, and matches parents cross-species**
   - **Where:** `src/domain/importers/kindlingCsvImport.ts:87-95,99,133-142,168-191`
   - **Issue:** `readRows` toggles `quoted` on every `"` even inside an unquoted field (e.g., `5" pipe` swallows the rest of the file) and silently accepts unclosed quotes at EOF; `count()` lacks `Number.isFinite` (`"1e999"` stores `Infinity`); `findAnimal` matches dam/sire across all species and takes the first hit; dates are stored raw without `normalizeFlexibleDateIso`; text/notes are not sanitized; unrecognized `status` silently defaults to `'Born'`/`'Bred'`.
   - **Smallest fix:** Reuse `parseDelimitedTable` (which handles mid-field quotes and unclosed EOF quotes), guard `count()` with `Number.isFinite`, filter `findAnimal` by the row's species, normalize dates with warnings, sanitize text fields, and warn on unrecognized status values.

5. **MEDIUM — HerdBoss importer overwrites duplicate animals, skips cycle checks, misorders weights, and allows invalid counts**
   - **Where:** `src/domain/importers/herdBossTables.ts:535-538,648-688` and `src/domain/importers/herdBossSecondaryAndPhotos.ts:139-142,220-225,322-345`
   - **Issue:**
     - `animalsById.set(animalId, animal)` (line 538) silently overwrites the first animal when two rows share `animalId`.
     - `resolveSireDamReferences` (lines 648-688) assigns `sireId`/`damId` without multi-hop cycle checking.
     - Weight rows overwrite `mutableAnimal.weightGrams` in file row order (lines 139-142) instead of keeping the newest `dateIso`.
     - Treatment IDs omit `idx` when `medName` is non-empty (line 224), colliding on two doses of the same medication on the same day.
     - `liveCount`, `stillbornCount`, and `weanedCount` use `Number(...) || 0` without `Number.isFinite` or non-negative integer clamping (lines 322-345).
   - **Smallest fix:** Disambiguate colliding `animalId`s (matching `pedigreeImportEngine`), guard parent links with a cycle check, update `weightGrams` only when the row's `dateIso` is >= the latest seen for that animal, always include `idx` or a disambiguator in treatment IDs, and clamp counts with `Number.isFinite` + `Math.max(0, Math.round(n))`.

6. **MEDIUM — Shared CSV/date/currency helpers misparse ambiguous dates and credit amounts**
   - **Where:** `node_modules/@askkim/offline-pwa-engine/src/engine/codecs/archiveAndCsvUtils.ts:487-496,502-505,620-627,751,851-880`
   - **Issue:**
     - `normalizeFlexibleDateIso` falls through to V8 `Date.parse(s)` (line 751), which invents year `2001` for inputs like `"1/2"` (`2001-01-02`).
     - `parseCurrencyToCents` strips parentheses before parsing (line 856), turning accounting credits like `"(12.50)"` into positive `1250` cents instead of `0`.
     - `/^sep=.\n/i` (lines 502-505) accepts any character (including letters or `"`) as delimiter; string `maxBytes` checks `.length` (UTF-16 units) instead of UTF-8 byte length (lines 488, 493); text immediately after a closing quote before a delimiter is silently concatenated into the cell (lines 620-627).
   - **Smallest fix:** Require an explicit 4-digit year before calling `Date.parse`, reject parenthesized amounts in `parseCurrencyToCents` (returning `0`), restrict `sep=` to `,`/`;`/`\t`/`|`, measure UTF-8 bytes when checking `maxBytes`, and warn or reject malformed trailing characters after a closing quote.

7. **LOW — `csvColumnMapper.ts` performs prototype-unsafe lookups on CSV headers**
   - **Where:** `src/domain/importers/csvColumnMapper.ts:449,484`
   - **Issue:** `customMapping?.[scopedKey] || customMapping?.[header]` and `CSV_REBUILT_COLUMN_REASONS[normalizedKey]` read plain objects without `Object.hasOwn`, so headers like `"toString"` or `"constructor"` return `Object.prototype` functions as truthy overrides or `rebuiltByApp` reasons.
   - **Smallest fix:** Guard both lookups with `Object.hasOwn(...)` (or `isSafeRecordKey`).

8. **LOW — CSV/JSON importer misses `Object.hasOwn`, `Number.isFinite`, bad-date warnings, cycle checks, and magic-byte photo checks**
   - **Where:** `src/domain/importers/csvPedigreeImporter.ts:121-125,160,405,416-421,728-732` and `src/domain/importers/pedigreeImportEngine.ts:799-812`
   - **Issue:** `importJsonPedigreeEntry` uses `for..in` without `Object.hasOwn` into a plain `{}`; `legsCount` skips `Number.isFinite`; bad `cullDateIso`, `soldDateIso`, and `deceasedDateIso` are silently blanked without warning; `linkParentSafe` blocks self-links only (no multi-hop cycle check during preview); ZIP photo staging matches cross-species by first tag token and relies on extension-only MIME detection without verifying image magic bytes.
   - **Smallest fix:** Use `Object.create(null)` + `Object.keys`, guard `legsCount` with `Number.isFinite`, route date fields through warning-tracked parsing, add a cycle check in `linkParentSafe`, and validate raster magic bytes on staged ZIP photos.

9. **LOW — `conflictResolver.ts` can hide parent contradictions and silently un-archive on omitted selection**
   - **Where:** `src/domain/importers/conflictResolver.ts:154-167,212-230,321,583`
   - **Issue:** Existing-animal matching returns the first reg#/tattoo hit without handling duplicate tags/reg# already in the herd; `isSameParentAnimal` (line 229) treats two distinct parents sharing only a name (no matching tag/reg#) as identical, hiding real sire/dam contradictions; `archivedChoice` defaults to `'incoming'` (line 583) while `buildAnimalContradictions` defaults to keeping an existing archived animal archived when incoming is active (line 321).
   - **Smallest fix:** Match `archivedChoice` fallback to line 321's default (`inc.archived ? 'incoming' : 'existing'`), avoid treating name-only matches as identical parents when either lacks matching ID/tag/reg#, and surface ambiguous existing matches.

_Topic 5 checked and clean:_ `evansXml.ts` skips DTD entities (no XXE or entity expansion) and enforces `MAX_EVANS_XML_DEPTH = 128` and `MAX_EVANS_XML_ELEMENTS = 200_000`; `herdBossNormalization.ts:465` uses `Object.create(null)` and `isSafeRecordKey` for JSON table rows; `conflictResolver.ts:670-681` enforces `wouldCreateCycle` when applying resolved parent links; `universalPedigreeImporter.ts` and `pdfScanExtractor.ts` are thin facades with no extra parsing surface; `pedigreeOcrParser.ts` caps per-line length (`sanitizeSingleLineText(l, 260)`) limiting inline token splitting.

### Topic 6 — Sync, Cloud Folder, P2P & Conflict Resolution

1. **HIGH — `mergeDeltaOperations` resurrects deleted records on `__create__`, skips field allowlisting, and leaves media URLs unsanitized**
   - **Where:** `src/domain/syncOutbox/merge.ts:216-222,275-343,412-425,466` and `src/domain/inputSanitization.ts:290-300,346,394-395,432-433`
   - **Issue:**
     - `lastFieldOp` keys `__create__` and `__delete__` separately, and the `__create__` branch (lines 281–317) never checks for a newer `__delete__` tombstone — so a delayed `__create__` resurrects a deleted record.
     - `__create__` (line 283) spreads `op.new_value` straight into the entity without filtering keys against `ALLOWED_SYNC_FIELDS_BY_ENTITY`.
     - Field updates sanitize only `photo.dataUrl`/`thumbnailDataUrl`, `show.results`, and `settings.customColors`, leaving `settings.breederLogoDataUrl`, `feedBatch.tagPhotoDataUrl`/`tagPhotoThumbnailDataUrl`, and `ledgerEntry.receiptPhotoDataUrl`/`receiptPhotoThumbnailDataUrl` unsanitized on peer updates (and `'results'` is missing from `ALLOWED_SYNC_FIELDS_BY_ENTITY.show`, so show-result delta updates are silently dropped by `isValidSyncOperation`).
     - `lastFieldOp.set(fieldKey, op)` (line 278) runs *before* `sanitizeSafeRasterImageDataUrl` rejects a bad image URL (lines 293, 299, 331), allowing a rejected op to poison `lastFieldOp` and block later valid lower-rev updates.
     - `lastFieldOp` (lines 216–222) scans raw `existingOps` without `isValidSyncOperation`, and `appliedOpCount` (line 466) returns `unseenIncoming.length` even for skipped, rejected, or unmatched ops.
   - **Smallest fix:** Block `__create__` when `lastFieldOp` holds a newer `__delete__` for the same entity; filter `__create__` keys against `ALLOWED_SYNC_FIELDS_BY_ENTITY`; sanitize `breederLogoDataUrl`, `tagPhoto*`, and `receiptPhoto*` with `sanitizeSafeRasterImageDataUrl`; move `lastFieldOp.set` after validation succeeds; add `'results'` to `ALLOWED_SYNC_FIELDS_BY_ENTITY.show`; validate `existingOps` before populating `lastFieldOp`; and count only actually applied ops.

2. **HIGH — Cloud sync misses files past 200, re-uploads past 2,500 ops, skips peer chunks on prefix collision, and deletes the last backup on any 403 write failure**
   - **Where:** `src/storage/cloudAppFolderSync.ts:78,376,520,1090-1138,1242-1261` and `src/domain/cloudAppFolderSync.ts:43,425`
   - **Issue:**
     - `listFiles()` requests only `pageSize=200` (Google Drive line 376) / `$top=200` (OneDrive line 520) and ignores `nextPageToken` / `@odata.nextLink`. Once the app folder exceeds 200 files, older peer delta chunks and rolling backups disappear from pulls and pruning.
     - `uploadedOpIdsByProvider` is FIFO-capped at `MAX_PERSISTED_UPLOADED_OP_IDS = 2500` (far below the 20,000-op outbox retention cap), so older unpruned ops get re-uploaded in new chunk files on subsequent syncs, rapidly filling cloud quota and the 200-file window.
     - `isOwnChunk` (lines 1104–1106) matches `file.name.startsWith('cp-delta-${safeLocalDeviceSlug}-')`, so device `dev-1` silently skips peer chunks from `dev-10`, `dev-1a`, etc.
     - `rememberSeenRemoteChunkName` (line 1123) records each chunk *before* `onMergeRemoteOperations(collectedRemoteOps)` runs (line 1131); if merging fails (e.g., combined chunks exceed `MAX_DELTA_OPERATIONS`), those chunks are permanently skipped until reload.
     - `classifyCloudHttpResponse` (`src/domain/cloudAppFolderSync.ts:425`) treats *any* HTTP 403 on a write (aside from 4 narrow scope strings) as `quota_exceeded_403`, which trips the breaker and prunes with `keepAfterQuota = existingRollingCount > 1 ? 1 : 0` (line 1255) — deleting even the **last remaining** cloud rolling backup on a rate-limit or API/auth 403.
   - **Smallest fix:** Follow Drive/OneDrive pagination tokens in `listFiles()`; track uploaded ops by cursor/checkpoint or chunk manifest instead of a 2,500-ID FIFO cap; match `isOwnChunk` against the exact device segment before the timestamp (or `parsed.deviceId`); call `rememberSeenRemoteChunkName` only after `onMergeRemoteOperations` succeeds; and narrow `quota_exceeded_403` to explicit quota messages while keeping at least 1 rolling backup unless explicitly cleared.

3. **HIGH — Conflict log cap silently evicts unresolved conflicts**
   - **Where:** `src/storage/localSyncChannels.ts:256-292,299-337`
   - **Issue:** Contrary to `syncConflictExpiry.ts`'s rule that unresolved conflicts are never expired, `appendSyncConflictsToIdb` (lines 271–291) trims `sync_conflicts` to `MAX_SYNC_CONFLICT_ENTRIES = 200` by oldest `detected_at` regardless of `resolved` status, and `loadAllSyncConflictsFromIdb` (lines 315–321) applies the same cap while reading. A burst of 200 collisions silently deletes unresolved keeper conflicts before review. Both functions also skip `SYNC_OUTBOX_LOCK_NAME` (unlike `replaceSyncOperationsInIdb` and `deleteSyncConflictsFromIdb`).
   - **Smallest fix:** Trim only `resolved === true` rows in `appendSyncConflictsToIdb` (preserving all unresolved entries and warning if unresolved alone exceed the cap), never drop unresolved rows on load, and guard `appendSyncConflictsToIdb` with `SYNC_OUTBOX_LOCK_NAME`.

4. **MEDIUM — Unscoped cloud sync keys, tab-sync channel, and locks collide across subpath deployments**
   - **Where:** `src/storage/cloudAppFolderSync.ts:68-71` and `src/storage/localSyncChannels.ts:80,86-87`
   - **Issue:** Unlike `localSyncFolderHandles.ts`, `CLOUD_SYNC_STATE_LS_KEY`, `CLOUD_PKCE_PENDING_SS_KEY`, `CLOUD_SYNC_CROSS_TAB_LOCK`, `LOGICAL_COUNTER_LOCK_NAME`, `TAB_SYNC_CHANNEL_NAME`, and `DB_WRITE_EPOCH_LS_KEY` are not wrapped in `scopeStorageKey(...)`. Two deployments on the same origin (e.g., `/A3-5/` preview vs `/Pedigree/` live) share cloud sync state, PKCE pending records, locks, and cross-tab commit broadcasts — so `clearAllCloudSyncState()` clears the other deployment's settings and saves in one notify the other.
   - **Smallest fix:** Wrap all six keys, channel, and lock names with `scopeStorageKey(...)`.

5. **MEDIUM — `withCrossTabLock` timeout runs unlocked concurrently, and `runCloudAppFolderSync` skips re-checking state inside the lock**
   - **Where:** `node_modules/@askkim/offline-pwa-engine/src/engine/storage/crossTabSync.ts:83-108` and `src/storage/cloudAppFolderSync.ts:72,1057-1058`
   - **Issue:** When `navigator.locks.request` waits longer than `lockTimeoutMs` (`5,000 ms` default), `withCrossTabLock` sets `timedOutFallback = true` and executes `task()` concurrently with the lock holder. Because `CLOUD_REQUEST_TIMEOUT_MS` is `20,000 ms` (4× the lock timeout), a slow cloud sync in Tab A lets Tab B run concurrently. Even when serialized, `runCloudAppFolderSync` never re-checks `enabled` or `circuitBreaker.tripped` after acquiring the lock (lines 1057–1058), so Tab B still hits the cloud after Tab A trips the 403/507 breaker.
   - **Smallest fix:** Pass a lock timeout >= `CLOUD_REQUEST_TIMEOUT_MS` (or skip overlapping cloud sync instead of running unlocked on timeout), and re-check `enabled` and `circuitBreaker.tripped` after entering the lock.

6. **MEDIUM — `planSyncOperationRetention` drops newly authored unexported ops on rewound device clocks**
   - **Where:** `src/domain/syncRetention.ts:42-45,77-95`
   - **Issue:** An operation created with a rewound clock (e.g., phone clock reset to an earlier year) has `timestampOf(op) > 0 && timestampOf(op) < cutoff` and is immediately expired (line 83) even if never exported to a peer. Above `maxOperations` (lines 93–95), oldest ops by raw timestamp are dropped without checking `exportedUpTo`.
   - **Smallest fix:** Pass per-device `exportedUpTo` counters (matching `selectExportedOperationsToTrim` in `localSyncFolderHandles.ts`) and never drop unexported local operations silently.

7. **MEDIUM — `buildDeltaFilePayload` marks ops exported before the write or share succeeds**
   - **Where:** `src/storage/localSyncFolderHandles.ts:537-549,1115` and `src/hooks/workspaceStore/useSyncActions.ts:289-294`
   - **Issue:** Calling `recordExportedSyncOperations(localOperations)` inside `buildDeltaFilePayload` advances `SYNC_EXPORTED_COUNTERS_LS_KEY` before the file is actually written, downloaded, or shared. If folder write fails (lines 1132–1142) or the user cancels the share/download, unexported ops are treated as exported and can be trimmed at the 5,000-op outbox cap.
   - **Smallest fix:** Keep `buildDeltaFilePayload` pure and call `recordExportedSyncOperations(payload.operations)` only after the write/export succeeds.

8. **MEDIUM — `mergeDeltaOperations` conflict check raises false conflicts on sequential `_rev` and misses skewed-clock collisions**
   - **Where:** `src/domain/syncOutbox/merge.ts:241-252`
   - **Issue:** Despite the comment stating conflicts apply only when timestamps are within 7 days *and* neither strictly supersedes the other via sequential `_rev`, line 252 uses `|| sequentialSupersede`. Sequential edits months apart (`_rev: 1` → `_rev: 2`) still log false conflicts, while simultaneous edits with equal `_rev` on devices skewed > 7 days apart silently drop the loser. Line 241's `JSON.stringify` comparison is also key-order sensitive for object fields.
   - **Smallest fix:** Fix the predicate to raise conflicts on tied `record_rev` (regardless of clock skew) or overlapping concurrent edits within the window, and use canonical key-sorted comparison for object values.

9. **MEDIUM — `useSyncConflictResolution` allows double-resolve overwrites and diverges memory from retained ops**
   - **Where:** `src/hooks/workspaceStore/useSyncConflictResolution.ts:80-107,152-180`
   - **Issue:**
     - `resolveSyncConflictAction` (lines 80–81) does not check `if (conflict.resolved) return;`, so a double-tap or stale call re-applies the old conflict value with a higher `_rev`, overwriting newer edits.
     - Both actions store `applied.mergedOperations` in `syncOperationsRef` / `setSyncOperations` (lines 105–106, 173–174) even though `replaceSyncOperationsWithRetention` may persist a trimmed subset.
     - `resolveAllSyncConflictsAction` calls `saveConflict` in a loop *after* `replaceSnapshot` and `replaceSyncOperations` commit (lines 169–180); a mid-loop failure leaves conflicts open after their values were already applied.
   - **Smallest fix:** Guard `if (conflict.resolved) return;`; have `replaceSyncOperations` return the retained array so state matches disk; and batch `saveConflict` writes (single IDB transaction) with clear error recovery.

10. **MEDIUM — WebRTC P2P chunk reassembly lacks `total`/size bounds, collides within 1 ms, and `extractSdpDtlsFingerprint` checks only the first line**
    - **Where:** `node_modules/@askkim/offline-pwa-engine/src/engine/storage/lanWebRtcTransport.ts:161-216,336` and `src/domain/p2pSyncProtocol.ts:174-179`
    - **Issue:**
      - `transferId = ${options.deviceId}-${Date.now().toString(36)}` (line 336) collides when two multi-chunk messages are sent in the same millisecond, interleaving and corrupting reassembly.
      - Incoming chunk frames (lines 186–205) do not verify `frame.total === bucket.total` and have no per-chunk or per-transfer byte cap (up to `16 × 2,048` unbounded strings can exhaust memory).
      - `extractSdpDtlsFingerprint` returns only the first `a=fingerprint:sha-256` match, ignoring additional conflicting `a=fingerprint` lines (such as a second `sha-256` or `sha-512` line that WebRTC may negotiate), weakening the SAS check.
    - **Smallest fix:** Add a monotonic sequence counter or random suffix to `transferId`; reject frames with `total !== bucket.total` and cap per-chunk/total bytes; and return `null` from `extractSdpDtlsFingerprint` when multiple distinct `a=fingerprint` values exist or non-`sha-256` lines appear.

11. **LOW — `diffSnapshotsToSyncOperations` leaks feed-tag photo blobs and trusts unbumped `_rev`**
    - **Where:** `src/domain/syncOutbox/diffing.ts:174-196`
    - **Issue:** `diffCollection` strips inline base64 images for `photo` (`dataUrl`/`thumbnailDataUrl`) and `ledgerEntry` (`receiptPhoto*`), but omits `feedBatch` (`tagPhotoDataUrl`/`tagPhotoThumbnailDataUrl`). Lines 193–196 also reuse `nextItem._rev` even when it equals `prevItem._rev` instead of bumping.
    - **Smallest fix:** Strip `tagPhotoDataUrl`/`tagPhotoThumbnailDataUrl` for `feedBatch`, and use `Math.max(nextRev, bumpRecordRevision(prevItem))` when emitting changed fields.

12. **LOW — Minor sync hygiene gaps (remote size cap, multipart boundary, UTF-16 check, `deviceId` filename, `localeCompare`, `nowIsoUtc`)**
    - **Where:** `src/storage/cloudAppFolderSync.ts:449,1113-1126`, `src/storage/localSyncFolderHandles.ts:552,594,1113`, `src/storage/localSyncChannels.ts:287,326`, and `src/hooks/workspaceStore/useSyncConflictDismissal.ts:73-77`
    - **Issue:**
      - `cloudAppFolderSync.ts:1113` downloads remote delta files without a byte limit and retries malformed JSON silently on every sync; line 449 uses a timestamp-only multipart boundary without checking for collisions in `jsonText`.
      - `localSyncFolderHandles.ts:552,594` validates `text.length` (UTF-16 units) instead of UTF-8 bytes; line 1113 builds `delta_${params.deviceId}.json` without sanitizing `deviceId`.
      - `localSyncChannels.ts:287,326` sorts conflict timestamps via `localeCompare` rather than code-unit comparison.
      - `useSyncConflictDismissal.ts:73-77` omits `deps.nowIsoUtc` when calling `dismissSyncConflictAction`.
    - **Smallest fix:** Cap remote delta downloads and log/skip poisoned JSON chunks; randomize the multipart boundary; check UTF-8 bytes and sanitize `deviceId` in delta filenames; use `<`/`>` for ISO timestamp sorting; and forward `nowIsoUtc` in `useSyncConflictDismissal`.

_Topic 6 checked and clean:_ `syncConflictExpiry.ts` (strictly requires `conflict.resolved === true`, uses `resolved_at` with `detected_at` fallback, returns unchanged list when nothing expires); `cloudAppFolderSync.ts` (memory-only OAuth Bearer tokens, PKCE S256 with single-use `sessionStorage` state, URL params stripped immediately, `isValidSyncOperation` on pulled ops); `genericSync.ts` (`compareSameEntityGenericSyncOperations` enforces a strict total order using `revisionKey` with `-Infinity` fallback; `isValidGenericSyncOperation` rejects unknown entity types, unsafe keys, and disallowed field names); `lanWebRtcTransport.ts` (`iceServers: []` keeps ICE local, evicts stale/excess incomplete transfers after `60s` / `16` cap); `localSyncFolderHandles.ts` (`appendSyncOperationsToIdb` holds `SYNC_OUTBOX_LOCK_NAME`, refuses to trim unexported ops, and disambiguates colliding logical counters; `parseDeltaFileJson` enforces `MAX_DELTA_OPERATIONS`).

### Topic 7 — Service Worker, Offline Mode & Update Recovery

1. **HIGH — Service worker `cacheFirst` routes, `/build.json`, and `FRESH_PRECACHE_REQUEST` leak during Manual Offline Mode, and `cacheFirst` can poison runtime caches with captive-portal HTML**
   - **Where:** `src/sw.ts:171-178,426-455,476-503,531-544`
   - **Issue:**
     - `cacheFirst` passes `refuseWhenOffline = true` only for `ocr-engine` (line 502); `diagnostics-chunks` (line 480) and `on-demand-chunks` (line 490) default to `false`, so cache misses still call `fetch(request)` while Manual Offline Mode is on.
     - `GET /build.json` (lines 171–178) calls `fetch(request, { cache: 'no-store' })` without checking `await isManualOffline()`.
     - `cacheFirst` (lines 444–447) caches any `response.ok` response without rejecting `text/html`, letting a captive portal returning 200 HTML for a JS/WASM/OCR URL poison `diagnostics-chunks`, `on-demand-chunks`, or `ocr-engine`.
     - `FRESH_PRECACHE_REQUEST` (lines 531–544) checks only `navigator.onLine === false`, ignoring `await isManualOffline()`, so it still calls `registration.update()` over the network during Manual Offline Mode.
   - **Smallest fix:** Gate `/build.json`, `FRESH_PRECACHE_REQUEST`, and all `cacheFirst` routes on `await isManualOffline()` (returning `503` on offline miss), and refuse to store `text/html` responses in JS/WASM/OCR runtime caches.

2. **HIGH — `guard.js` and `pwaUpdateManager.ts` unregister every SW and delete every cache on the entire origin (including `pedigree-manual-offline` and share-target inbox)**
   - **Where:** `public/boot/guard.js:64-95,193-211,248-251` and `src/storage/pwaUpdateManager.ts:652-657,874-882`
   - **Issue:** `purgeSwAndCachesPreservingDb` (`guard.js:64-95`), `unregisterServiceWorkersAndClearCaches` (`pwaUpdateManager.ts:652-657`), and `reloadOntoFreshShell` (`pwaUpdateManager.ts:878-879`) iterate all `getRegistrations()` and `caches.keys()` with no scope/prefix filter. On a shared origin (`/A3-5/` preview vs `/Pedigree/` live), `?emergency_reset=true`, crash-loop recovery, or a stuck-worker update unregisters sibling deployments' workers and deletes their caches. Calling `caches.delete(key)` on all keys also wipes `pedigree-manual-offline` (silently disabling Manual Offline Mode) and the share-target inbox cache (discarding unimported shared files).
   - **Smallest fix:** Filter registrations to this deployment's `BASE_URL` scope and preserve `MANUAL_OFFLINE_CACHE_NAME` and the share-target inbox cache (deleting only Workbox/precache and this app's runtime caches unless explicitly reset).

3. **HIGH — `isPortalHtml` misses non-200 captive-portal HTML pages and generic React portals carrying `<div id="root">`**
   - **Where:** `src/sw.ts:344-355,374-390`
   - **Issue:** `isPortalHtml` checks `response.status !== 200` (line 345), so captive-portal or proxy HTML splash pages returning `403`, `407`, `503`, or `511 Network Authentication Required` bypass the check and replace the offline app shell at line 380. For 200 HTML, it checks only `/<div\b[^>]*\bid=["']root["']/i` (line 350) with no body-size bound, so any React-based Wi-Fi portal page containing `<div id="root">` fools it.
   - **Smallest fix:** Treat `511`/`407`/`503` (and cross-origin redirected/opaque) HTML responses as portal/unreachable so navigation falls back to the cached shell, cap the text scan prefix, and require an app-specific marker (such as `id="pedigree-preflight-guard"`).

4. **MEDIUM — Recovery reload loops when `sessionStorage` is blocked, hidden-route `?route=` redirector bugs in `guard.js`, and timeout clears `autoUpdateReloadPending`**
   - **Where:** `src/utils/staleShell.ts:138-161`, `src/utils/lazyRoute.tsx:120-150`, `public/boot/guard.js:392-410,542`, `scripts/siteIdentity.ts:380-391`, and `src/storage/pwaUpdateManager.ts:398,909-914`
   - **Issue:**
     - When `sessionStorage` throws/is blocked, `freshReloadPending()` (`staleShell.ts:145-148`) always returns `false` and `markFreshReloadPending` silently fails, allowing `recoverFreshShellOnce` (`lazyRoute.tsx:120-149`) to reload indefinitely on a missing chunk. `attemptOneShotPreBootReload` (`guard.js:392-410`) has the same loop risk.
     - `guard.js:542` builds `location.pathname.replace(/[^/]*$/,"")+r+"/"`: if the user opens `/Pedigree?route=economics` without a trailing slash, it redirects to `/economics/` at the origin root instead of `/Pedigree/economics/`. It also checks raw `?route=` against `%OFF_SCREEN_NAMES%`, which `scripts/siteIdentity.ts:383` writes as published slugs (`import-export`), so `?route=importExport` bypasses the hidden-route check.
     - When `applyTimeoutTimer` fires in `pwaUpdateManager.ts:909-914`, it clears `autoUpdateReloadPending = false` (line 912); if the waiting worker activates shortly afterwards while the keeper is editing a form, `controllerchange` (line 398) reloads immediately mid-edit.
   - **Smallest fix:** Fall back to checking `isFreshReloadSearch(location.search)` (or a URL flag) when `sessionStorage` is blocked; normalize base path and match both raw route names and published slugs in `guard.js:542`; and preserve the idle-wait guard when `applyTimeoutTimer` expires.

5. **MEDIUM — Crash-loop, fresh-reload, and update-policy keys are unscoped across subpath deployments**
   - **Where:** `public/boot/guard.js:15-17`, `src/domain/freshShellReloadKeys.ts:13`, and `src/storage/pwaUpdateManager.ts:54`
   - **Issue:** `pedigree_boot_crash_ts`, `pedigree_pending_boot_ts`, `pedigree_preboot_reload_ts`, `pedigree_fresh_reload_ts`, and `pedigree_pwa_update_policy_v1` are not scoped to the deployment base path. On a shared origin (`/A3-5/` preview vs `/Pedigree/` live), crashes in one deployment trip crash-loop recovery in the other, and pinning updates in one pins the other.
   - **Smallest fix:** Prefix all five keys with the deployment base/storage namespace.

6. **MEDIUM — `sw.ts` `FRESH_PRECACHE_REQUEST` reports `refreshed: true` before install completes, and `watchOfflineHelperDownload` checks the wrong marker URL on sub-routes**
   - **Where:** `src/sw.ts:284,544-557` and `src/storage/pwaUpdateManager.ts:417-420,458-468,744-748`
   - **Issue:**
     - `sw.ts:549-551` reports `refreshed = true` as soon as `registration.update()` yields an `installing` worker, before confirming it reached `installed` (an immediate 404/captive-portal install failure still returns `refreshed: true`).
     - `pwaUpdateManager.ts:744-748` resolves `markerKey()` against `document.baseURI` instead of `import.meta.env.BASE_URL`; on `/Pedigree/herd/`, it checks `/Pedigree/herd/__offline-helper-downloaded` instead of `/Pedigree/__offline-helper-downloaded` written by `sw.ts:284`.
     - `pwaUpdateManager.ts:417-420` returns `0` immediately after `triggerSwUpdate(true)` without surfacing failure before `recoverFreshShellOnce` reloads with `?fresh=`.
   - **Smallest fix:** Resolve `markerKey()` against `import.meta.env.BASE_URL`; wait (bounded) for an `installing` worker to reach `installed` vs `redundant` before setting `refreshed: true`; and propagate/log `triggerSwUpdate` failure.

7. **MEDIUM — Manual Offline toggle is dropped when `sw.controller` is null, and transient Cache read errors latch `manualOffline = false`**
   - **Where:** `src/storage/storageProtection.ts:631-632,816-819` and `src/sw.ts:301-311`
   - **Issue:** `notifyServiceWorkerManualOffline` posts `{ type: 'OFFLINE', on }` only `if (sw?.controller)` (once at module load and on toggle), with no `controllerchange` listener to re-send it once the SW claims the page. On the worker side, `sw.ts:309` sets `manualOfflineKnown = true` even when `caches.match` threw (line 306), latching `manualOffline = false` for the entire worker lifetime.
   - **Smallest fix:** Re-send `{ type: 'OFFLINE', on: manualOfflineState }` on `navigator.serviceWorker` `controllerchange`, and set `manualOfflineKnown = true` only when the Cache Storage read succeeds.

8. **LOW — `guard.js` counts normal reloads during slow startup as crashes, and its 30s watchdog auto-reloads**
   - **Where:** `public/boot/guard.js:238-246,388,495-501` and `src/storage/crashLogger.ts:184-194`
   - **Issue:** `guard.js` sets `PENDING_BOOT_KEY` before `main.tsx` loads and counts it as a crash on the next load within 60s; neither `pagehide`/`beforeunload` nor `crashLogger.markCleanSessionExit()` clears it, so 3 slow reloads or navigations in 60s trip Crash-Loop Protection and wipe SW/caches. The 30s watchdog (lines 495–501) also triggers an automatic reload via `handlePreBootTransientFetchFailure` even if a slow phone is still parsing JS.
   - **Smallest fix:** Clear `PENDING_BOOT_KEY` on `pagehide`/`beforeunload` and in `markCleanSessionExit()`, and have the 30s watchdog display the notice card without auto-reloading.

9. **LOW — `staleShell.ts` caches `'current'` forever and skips `content-type` validation**
   - **Where:** `src/utils/staleShell.ts:195-225`
   - **Issue:** Once `detectStaleShell` resolves `'current'`, the cached `detection` promise is reused for the entire tab lifetime, missing deploys in long-lived tabs. Line 208 calls `response.json()` without checking that `content-type` is JSON.
   - **Smallest fix:** Verify JSON `content-type` and re-check after a TTL or on `visibilitychange` when status is `'current'`.

10. **LOW — `guard.js` leaves `PREBOOT_RELOAD_KEY` set after reset/crash-loop, and `notifyPageHide` bypasses transfer lease deferral**
    - **Where:** `public/boot/guard.js:194-195,249-250` and `node_modules/@askkim/offline-pwa-engine/src/engine/storage/lifecycleCoordinator.ts:180-199,282-284`
    - **Issue:** Emergency reset and crash-loop recovery clear `CRASH_TS_KEY` and `PENDING_BOOT_KEY` but leave `PREBOOT_RELOAD_KEY`, blocking one-shot recovery for 15s on the next launch. Separately, `notifyPageHide()` passes `'pagehide'`, bypassing `hasActiveForegroundTransferLease()` and aborting active foreground writes/locks if fired during a bfcache transition.
    - **Smallest fix:** Also clear `PREBOOT_RELOAD_KEY` at `guard.js:194,249`, and document or defer non-destructive releases where safe during `pagehide`.

_Topic 7 checked and clean:_ `src/sw.ts` share-target POST intake delegates to `intakeSharedFiles` (`src/domain/shareTargetIntake.ts`), which checks `Sec-Fetch-Site`/`Origin`, caps declared `content-length`, and uses a bounded streaming reader before `FormData()`; `src/sw.ts` `install` awaits `isManualOffline()` and aborts precache installation before fetching when Manual Offline Mode is ON; `src/domain/swNavigationPlan.ts` bakes `SHELL_ROUTES` from `HIDDEN_MODULE_IDS` at build time so switched-off routes serve `404.html` with HTTP 404 offline; `src/utils/freshShellReload.ts` rejects future timestamps and expires the marker after 5 minutes; `src/storage/pwaUpdateManager.ts` skips SW registration in Tauri desktop shells, ignores first-install `controllerchange`, checks `isAutoUpdateIdle()` before auto-swapping, and polls `version.json`/`status.json` with `cache: 'no-store'` + `_ts`; `public/boot/guard.js` builds notice cards strictly via `createElement`/`textContent` (no `innerHTML`).

### Topic 8 — Domain Math: Pedigree, COI, Genetics & Dates

1. **HIGH — Cycle guard poisons `CoancestryEngine` memo caches and returns misleading COI on cyclic pedigrees**
   - **Where:** `src/domain/pedigreeCalculator.ts:261-323,506-541,576-605`
   - **Issue:** When a cycle is encountered, `rankOf` returns `0` (line 264) and caches wrong ranks in `topoRank` (line 275); `kinship` returns `0` (line 300) and caches it in `phiMemo` (line 321); and `inbreeding` caches the partial result in `fMemo` (line 289) without tracking `activeCalls`. In `createSpeciesCoiEvaluator`, one cyclic animal permanently poisons cached values for subsequent non-cyclic pairings. Both `evalPairing` (line 521) and `calculatePairingCoi` (line 592) also keep running `engine.kinship` and `computeCommonAncestorContributions` when `hasCycle === true`, returning a bogus partial `coiPercent` and `sharedAncestors` alongside `risk.code === 'CYCLE'`.
   - **Smallest fix:** Short-circuit immediately to `coiFraction: 0`, `coiPercent: 0`, `sharedAncestors: []` when `hasCycle === true`; skip writing to `topoRank`/`fMemo`/`phiMemo` whenever a cycle guard fires; and pass/check a cycle flag through `inbreeding`.

2. **HIGH — `evaluateProcessingSummary` inflates `averageDressOutPercent` (can exceed 100%) and mismatches pelt totals**
   - **Where:** `src/domain/economicsLedger.ts:620-648`
   - **Issue:** Logs with `dressedWeightGrams > 0` and no `liveWeightGrams` (lines 624–626) add to `totalDressedWeightGrams` (numerator) while adding `0` to `totalLiveWeightGrams` (denominator), skewing `averageDressOutPercent` upward (potentially past `100%`). Separately, when `log.peltGrade` is set with `peltCount === 0` (lines 627–632), `peltGradeCounts` increments by `Math.max(1, pCount)` (`1`) while `totalPelts` adds `0`.
   - **Smallest fix:** Track matched-pair `pairedLiveWeightGrams` / `pairedDressedWeightGrams` separately for `calculateDressOutPercent`, and increment `peltGradeCounts` only when `pCount > 0` (adding `pCount`).

3. **MEDIUM — `buildPedigreeSlots` has no cycle guard, so `analyzePedigreeTree` marks cycles as `14/14` ARBA-complete linebreeding**
   - **Where:** `src/domain/pedigreeCalculator.ts:653-682` and `src/domain/pedigreeAnalysis.ts:211-220`
   - **Issue:** `buildPedigreeSlots` expands `sireId`/`damId` blindly up to `cappedGen` (up to `8`), repeating cyclic ancestors across generations (up to 128×) and bumping `occurrenceCount > 1` (line 679). `analyzePedigreeTree` then counts those repeated cyclic slots into `subjectKnown3Gen` (up to `14/14`) and flags the cycle as convergent linebreeding.
   - **Smallest fix:** Track the active ancestor path per branch inside `buildPedigreeSlots`, stop expanding a link that repeats an ancestor on the current path, and surface the cycle instead of counting duplicates.

4. **MEDIUM — Unbounded combinatorial cross in `simulatePairingGenetics` and unnormalized X-linked gametes**
   - **Where:** `src/domain/genetics/pairingSimulation.ts:112-131,241-265,308,312` and `src/domain/pairingMatrix.ts:286`
   - **Issue:**
     - `computePhenotypesForSex` multiplies outcomes across all active `corePhenotypeLoci` (9 in Rabbit, up to 4 outcomes per locus when parents carry 3–4 distinct alleles), yielding tens of thousands of combinations per pairing (e.g., `4³ × 3⁶ = 46,656`), and `pairingMatrix.ts:286` calls `simulatePairingGenetics` in a loop across candidate mates — risking UI hangs/OOM on mobile.
     - Line 113 reads `const sX = s.allele1 || '_'` without normalizing `s` via `normalizePairWithSpec` (and without rejecting `'Y'`), so an unnormalized male record `{ allele1: 'Y', allele2: 'O' }` emits bogus `YY`/`YO` outcomes.
   - **Smallest fix:** Normalize X-linked parent pairs before reading gametes (guarding against `'Y'` in X slots), and cap or short-circuit combinatorial expansion (e.g., skipping full multi-locus enumeration when total combinations exceed a threshold).

5. **MEDIUM — Ferret Waardenburg deafness alerts fire falsely on `__ × __`, `pa_`, and `bl_`**
   - **Where:** `src/domain/genetics/speciesSpecs.ts:980-996` and `src/domain/genetics/pairingSimulation.ts:422-433`
   - **Issue:**
     - `pairingSimulation.ts:425` checks `!pa.includes('papa') && !pa.includes('__')` (and same for `bl`), which matches single-recessive unknown pairs `pa_` / `bl_` and fires a false deafness warning.
     - `speciesSpecs.ts:992-994` (`crossPatternRisk`) checks only `!pair.includes('papa')` / `!pair.includes('blbl')` with no `'Pa'`/`'Bl'` presence check and no `'__'` exclusion, firing Waardenburg pairing warnings on completely unverified `__ × __` or `pa_ × bl_` crosses.
   - **Smallest fix:** Require an explicit dominant allele (`Pa` or `Bl` via exact case-sensitive token match, not substring `toLowerCase().includes('pa')`) before raising single-animal or pairing Waardenburg alerts.

6. **MEDIUM — `inferHiddenAlleles` treats a self-parenting animal as its own offspring and reads unnormalized parent/offspring pairs**
   - **Where:** `src/domain/genetics/alleleInference.ts:62-64,83,103,134,166,169,245,509,514`
   - **Issue:** Unlike `analyzeAlleleProvenance` (line 425), `inferHiddenAlleles` (lines 62–64) does not exclude `a.id === subject.id` when collecting `offspring`, so a self-parenting cycle treats the animal as its own kit. Both functions also read `allele1`/`allele2` from parent and offspring pairs without calling `normalizePairWithSpec`, so unnormalized pairs like `{ allele1: '_', allele2: 'a' }` or `{ allele1: 'Y', allele2: 'o' }` are skipped or misread (`'Y'` treated as an X-linked coat allele).
   - **Smallest fix:** Add `a.id !== subject.id` at line 63, and pass parent/offspring pairs through `normalizePairWithSpec` (ignoring `'Y'` as an X allele) before inference and provenance checks.

7. **MEDIUM — `economicsLedger.ts` skips date filtering on litter P&L sub-records and lets `Infinity`/negative values corrupt totals**
   - **Where:** `src/domain/economicsLedger.ts:168-177,212-266,356-382,454-535,691-729`
   - **Issue:**
     - `computeLitterProfitMargins` (lines 356–382) never checks `inRange(...)` on `ledgerEntries`, `feedAllocations`, or `processingLogs` (unlike `computeAnimalProfitMargins` lines 240, 252, 260), mixing out-of-range transactions into date-filtered litter P&L.
     - `Math.max(0, Math.round(x || 0))` across the ledger (and `computeFeedAllocationCostCents` lines 168–177) lets `Infinity` pass through and poison totals, net profit, and margin `%` into `Infinity`/`NaN`. In `evaluateYouthProjectSummary`, line 691 sums negative `f.quantity`, and lines 716, 719, 728–729 omit `Number.isFinite` (and non-negative clamps on prices/costs).
     - Lines 212, 218 fall back to `animal.updatedAt.slice(0, 10)` / `createdAt.slice(0, 10)` (UTC slices instead of local calendar date).
   - **Smallest fix:** Add `inRange(...)` guards inside `computeLitterProfitMargins`; introduce a shared `safeCents(v)` / `safeNonNegFinite(v)` helper using `Number.isFinite` across `economicsLedger.ts`; and convert ISO timestamps via `localDateIsoFromDate` when falling back from missing `soldDateIso`/`birthDateIso`.

8. **MEDIUM — Invalid calendar dates and overflow offsets slip through `addDaysIso`, `breedingDateRules.ts`, `parseTagDateToIso`, and `scheduler.ts`**
   - **Where:** `src/domain/models/helpers.ts:221-226,247-248,283,290,307-314`, `src/domain/models/breedingDateRules.ts:30-36`, `src/domain/feedInventory.ts:93-115`, and `src/domain/scheduler.ts:134,263-271,290-299`
   - **Issue:**
     - `addDaysIso` (`helpers.ts:307-314`) skips `isValidYmdIso` (rolling `'2026-02-31'` to `'2026-03-04'`) and does not check `Number.isFinite(utc)` (extreme offsets like `1e12` return `'NaN-NaN-NaN'` from `utcDateIsoFromDate`).
     - `isIsoDateBefore` (`breedingDateRules.ts:30-36`), `recordDateRefusalMessage` (`helpers.ts:247-248`), and `kindlingBeforeParentBirthMessage` (`helpers.ts:283,290`) test only `YMD_DATE` regex shape instead of `isValidYmdIso`, accepting impossible dates like `'2026-02-31'` or `'2026-13-45'`.
     - `parseTagDateToIso` (`feedInventory.ts:93-115`) checks `m <= 12 && d <= 31`, accepting OCR misreads like `'2026-02-31'` or `'04/31/2026'`.
     - `evaluateTaskPriorityEscalation` (`scheduler.ts:134`) turns `diffCalendarDaysIso(todayIso, dueDateIso) ?? 0` into `0` when `todayIso` is invalid, falsely escalating all `Nestbox`/`Birth Check` tasks as `"due today"`. `shiftTaskDatesByDays` (lines 263–271) and `resizeTaskStartDateByDays` (lines 290–299) do not reject empty/invalid `addDaysIso` outputs.
   - **Smallest fix:** Validate base dates with `isValidYmdIso` and guard `Number.isFinite(utc)` in `addDaysIso`; use `isValidYmdIso` in `breedingDateRules.ts`, `helpers.ts`, and `parseTagDateToIso`; return non-escalated `daysUntilDue: null` when `todayIso` is invalid in `scheduler.ts`; and return `null` from shift/resize helpers if `addDaysIso` returns `''`.

9. **LOW — Genetics & pedigree edge-case bugs (`describeCoiRisk(NaN)`, `maxDepth = 8` truncation, fake `L<n>` tokens, Dog `K_` preset, Cat `b1_`)**
   - **Where:** `src/domain/pedigreeCalculator.ts:75-109,397-398,462`, `src/domain/genetics/genotypeParsing.ts:206-214`, and `src/domain/genetics/speciesSpecs.ts:394,425,806`
   - **Issue:** `describeCoiRisk(NaN)` falls through to `'HIGH'`; `computeCommonAncestorContributions` stops at `maxDepth = 8` while `engine.kinship` walks all generations (so the breakdown can sum below `coiPercent`); `parseGenotypeStringWithUnmatchedTokens` still emits fake `L${index + 1}` loci for `_`/`__` past `spec.loci.length` (contradicting lines 175–177); Dog preset `'Recessive Red / Yellow'` uses `'K_'` even though `DOG_COLOR_LOCI` defines `['KB', 'kbr', 'ky']`, causing `K_` to be dropped as unmatched; and `classifyCatPhenotype` line 394 matches `'b1_'` via `b.startsWith('b')` as Chocolate instead of Cinnamon.
   - **Smallest fix:** Guard `!Number.isFinite(percent)` in `describeCoiRisk`; note/flag breakdown truncation beyond 8 edges; push excess `_`/`__` tokens to `unmatchedTokens` (or drop them); change Dog's preset token to `'__'` (or a valid allele) and handle `b1_` before `b.startsWith('b')` in Cat.

10. **LOW — Weight, weather, feed-lot & scheduler hygiene gaps (`Infinity`, `Number(null)` = 0, unit mixing, substring lot matches, validation copy)**
    - **Where:** `src/domain/models/weightInput.ts:44,80-94,140`, `src/domain/models/helpers.ts:1050`, `src/domain/breedingCalendar.ts:335-352,442-458,520-524`, `src/domain/feedInventory.ts:266-275,465-490,580,614`, and `src/domain/scheduler.ts:489`
    - **Issue:**
      - `formatWeight` (`helpers.ts:1050`) and `formatWeightInputValue` (`weightInput.ts:44`) skip `Number.isFinite` (`Infinity` formats as `"Infinity lb NaN oz"`). `getWeightInputError` misses decimal ounces >= 16 (`"4 lb 16.5 oz"`), whitespace around `#` (`"4 # 16"`), and 3+ decimal digits in `lbs_oz` (`"10.125"`, silently turned into `0` at line 140), and line 93 tells users to turn `"10#18"` into `"11#0"` (dropping 2 oz).
      - `normalizeWeatherForecastBundle` (`breedingCalendar.ts:442-458`) uses `Number(...)` directly, coercing `null`/`''`/`false` coordinates, temperatures, and precipitation into `0`. `shiftMonthKey` (line 520) and `computeGregorianEasterDateIso` (line 335) skip `Number.isFinite` guards.
      - `evaluateFeedInventorySummary` (lines 465–490) and `traceFeedLotToCagesAndLitters` (line 580) lack `Number.isFinite` guards on quantities/costs; line 580 sums `alloc.quantity` across mixed units (`lbs` + `kg`) sharing a lot number; line 614 uses `lotName.includes(lotKey)` (lot `"A12"` falsely matches cage `"A123"`); and line 269 uses a UTC `createdAt.slice(0, 10)` fallback.
      - `buildGanttTimeline` (`scheduler.ts:489`) sorts lanes by `bars[0]?.effectiveDueIso` even though line 479 sorted `lane.bars` by `effectiveStartIso`.
    - **Smallest fix:** Add `Number.isFinite` checks across weight/weather/calendar/feed helpers (rejecting `null`/`''`/booleans before `Number()` in weather normalization); align `getWeightInputError` regexes with `parseWeightInputToGrams` and carry overflow ounces (`totalOz % 16`); group `totalAllocated` by unit and match whole lot tokens in `traceFeedLotToCagesAndLitters`; and sort lanes by earliest `effectiveDueIso` in `buildGanttTimeline`.

_Topic 8 checked and clean:_ `CoancestryEngine` mathematical recurrence (`F(X) = kinship(sire, dam)`, `kinship(i, i) = 0.5 * (1 + F(i))`, topological rank expansion for DAGs) and `computeCommonAncestorContributions` internal-node disjointness check (`sInternal`/`dInternal`) are mathematically sound on acyclic graphs; `wouldCreateCycle` uses an iterative stack (no recursion overflow); `pedigreeDepthRules.ts` enforces ruled floor/ceiling boundaries cleanly; `weightUnits.ts` uses exact international avoirdupois constants (`453.59237 g/lb`, `28.349523125 g/oz`) and guards `Number.isFinite` on all `gramsFrom*` conversions; `breedingCalendar.ts` computes moon phases and month grids strictly in `Date.UTC` (zero DST drift), and `diffCalendarDaysIso` / `parseIsoUtcMs` / `shiftIsoDateByMonths` validate real calendar days with leap-year clamping; `milestones.ts` is static read-only data with no math logic.

### Topic 9 — Species Isolation, Concurrency & Hidden Modules

1. **HIGH — One-click animal saves defeat 3-way concurrent edit detection**
   - **Where:** `src/hooks/useWorkspaceStore.ts:337-349` and `src/hooks/workspaceStore/useAnimalsCrud.ts:105-111,228-252`
   - **Issue:** `enqueueStoreMutation` calls `syncStaleAndReload` *before* invoking `task()`. Inside `saveAnimalAction`, when `_concurrentBase` is omitted (one-click saves from profile buttons), `base` reads `deps.snapshotRef.current?.animals.find(...)` at lines 105–106 — which was already refreshed with the remote row! So `base` equals `previous`, `mergeConcurrentAnimalEdit` sees no revision change (`no_conflict`), and the one-click save silently overwrites the other tab's concurrent edits. Line 107 also runs `syncStaleAndReload` a second time.
   - **Smallest fix:** Capture the pre-sync `base` animal *outside* `enqueueStoreMutation` (before `runMutation` runs) when `_concurrentBase` is omitted, and remove the redundant inner `syncStaleAndReload` call.

2. **HIGH — `MERGEABLE_ANIMAL_FIELDS` omits 4 fields during 3-way concurrent merges**
   - **Where:** `src/domain/animalConflicts.ts:884-924,926-940,943-990,1020-1066`
   - **Issue:** `mergeConcurrentAnimalEdit` initializes `merged = { ...remote }` (line 1033) and only 3-way merges fields in `MERGEABLE_ANIMAL_FIELDS`. Four fields present in `ANIMAL_OVERWRITE_FIELDS` (`deletedAtIso`, `needsFixLater`, `weanedDateIso`, `cullKind` at lines 952, 955, 957, 973) are missing from `MERGEABLE_ANIMAL_FIELDS`, so when another tab changes any unrelated field (triggering `hasRemoteRevisionChange === true`), local edits to those 4 fields are silently overwritten by `remote` and reported as `'merged'` with zero conflict. Additionally, lines 1020–1022 return `false` when `base._rev` is `undefined` while `remote._rev` is numeric and `updatedAt` ties (same-ms edit), lines 932–938 compare objects/arrays with `JSON.stringify` (key-order sensitive), and lines 1064–1065 (`remote.offloadedColdKey || local.offloadedColdKey`) preserve a stale cold key if `remote` intentionally cleared it during restore.
   - **Smallest fix:** Drive `MERGEABLE_ANIMAL_FIELDS` from the same canonical field list as `ANIMAL_OVERWRITE_FIELDS` (excluding `id`, `species`, `createdAt`, `updatedAt`, `_rev`, `offloaded*`), treat `typeof remote._rev === 'number' && remote._rev !== base._rev` as a revision change, use key-order-independent equality in `isFieldEqual`, and 3-way merge `offloadedColdKey`/`offloadedAtIso` instead of `||`.

3. **HIGH — Non-atomic animal delete + stub rewrite risks permanent pedigree-link loss**
   - **Where:** `src/hooks/workspaceStore/useAnimalsCrud.ts:579-588,619-632`
   - **Issue:** `deleteAnimalsBatchAction` calls `deps.adapter.deleteAnimalsBatch([...ids])` (line 579) and only *afterward* writes pedigree stubs one-by-one in a loop (`deps.adapter.saveAnimal(stub)`, lines 583–588). If the tab closes, crashes, or hits quota between line 579 and line 588, the animals are permanently deleted with no stub left behind, leaving dangling `sireId`/`damId` links on children and breeding records. Also, when `freedPhotoCount > 0`, line 627 calls `deps.notify(...)` immediately after line 620, overwriting the entire `describeDeletedAnimals` summary toast.
   - **Smallest fix:** Replace `deleteAnimalsBatch` + per-row `saveAnimal` with a single `saveAnimalsBatch(stubs)` overwrite in place (no delete gap), and append the unused-photo count to `deletedMessage` instead of firing a second `deps.notify`.

4. **HIGH — Double-submit / partial-commit in `completeReservationSaleAction` can double-book sale income**
   - **Where:** `src/hooks/workspaceStore/useReservationSale.ts:69-82,100-203`
   - **Issue:** `completeReservationSaleAction` never rejects `target.status === 'Picked Up / Completed'` or `'Cancelled'` (lines 69–72), and only skips creating an `animal_sale` income ledger entry when `!target.ledgerEntryId` (line 81). It executes up to 4 separate adapter writes (`saveLedgerEntry`, `saveAnimal`, `saveWaitlistEntry`, `saveAnimalReservation`) outside a transaction before recording outbox ops (line 194) and reloading (line 195). If write #2, #3, or #4 fails after line 100 succeeds, the income ledger entry is already persisted with no outbox op, `target.ledgerEntryId` is unset, and the user sees `"Nothing was saved; try again."` — retrying double-books the income ledger entry. Lines 116 and 144 also omit `isSameSpecies(..., target.species)` checks on linked animal/waitlist records, and line 76 (`Math.max(target.totalPriceCents, target.depositPaidCents)`) produces `NaN` if either value is `NaN`.
   - **Smallest fix:** Guard against `'Picked Up / Completed'` and `'Cancelled'`, check `isSameSpecies` on linked animal and waitlist records, persist sale rows atomically (or reload and report a partial save in `catch` so a retry does not duplicate the ledger entry), and validate `Number.isFinite` on price/deposit amounts.

5. **MEDIUM — Partial species migration leaks cross-species links and drops cage references in `feedAllocations`**
   - **Where:** `src/domain/speciesMigration.ts:418-420,461,472,475-483,563-589,604-621,642-678`
   - **Issue:** `fullSpeciesCage` (lines 475–483) drops a duplicate source cage when the target species already has the same label, without migrating or remapping `feedAllocations` with `targetType === 'cage' && fa.targetId === c.id` (lines 604–621 only handle `'animal'` and `'litter'`), leaving dangling/cross-species cage allocations. Moving an `'animal'`/`'litter'` allocation also leaves its parent `feedBatchId` in the source species. `ledgerEntries` (lines 563–571), `processingLogs` (lines 573–581), and `animalReservations` (lines 642–650) move on *either* `linkedAnimalMoved || linkedBreedingMoved` (splitting linked IDs across species); `journalEntries` (lines 669–678) moves the entire entry if *any* `linkedAnimalIds` moved (pulling notes about source-species animals into the target species); `youthProjectBooks` (lines 583–589) never moves during partial migration; `fullSpeciesBreeding` (line 418) bypasses `sireInTarget && damInTarget` even if a parent is in a third species; and line 472 omits `.trim()` on `c.species` (unlike line 461).
   - **Smallest fix:** Remap `feedAllocations` with `targetType === 'cage'` when cages move/dedupe (and handle/warn on cross-species `feedBatchId`, `ledgerEntries`, `processingLogs`, `journalEntries`, and `youthProjectBooks` links), keep `sireInTarget && damInTarget` enforced for `fullSpeciesBreeding`, and `.trim()` `c.species` at line 472.

6. **MEDIUM — Sandbox module overrides key is unscoped and active at runtime in all builds**
   - **Where:** `src/app/moduleHiderIds.ts:599-637,694-712` and `src/app/ModuleHider.ts:184-200`
   - **Issue:** `SANDBOX_MODULE_OVERRIDES_STORAGE_KEY` (`'pedigree.dev.moduleStatusOverrides.v1'`, line 599) is not passed through `scopeStorageKey(...)`, so preview and live deployments on the same origin (e.g., `/A3-5/` and `/Pedigree/`) share module overrides. `getSandboxModuleOverrides()` / `getEffectiveModuleStatus()` / `isAppRouteEnabled()` / `isModulePanelOn()` apply those `localStorage` overrides unconditionally with no dev/preview guard, allowing a shared-origin preview or manual `localStorage` edit to flip hidden modules to `'active'` at runtime.
   - **Smallest fix:** Wrap `SANDBOX_MODULE_OVERRIDES_STORAGE_KEY` with `scopeStorageKey(...)` and gate reading/applying overrides to dev/preview builds.

7. **MEDIUM — `MODULE_BUILD_STUBS` omits `'evans'` from shared importer/exporter guards**
   - **Where:** `src/app/moduleHiderIds.ts:297-315`
   - **Issue:** `csv-importer` stubs `ExternalImporterPanel` with `whenAllHidden: ['herdboss']` (line 301) and `csv-exporter` stubs `ExportersSection` with `whenAllHidden: ['pedigree-print', 'pedigree-cards', 'binder-export', 'report-dto']` (line 313). Both omit `'evans'`, so hiding those listed modules while `evans` stays active stubs out the shared panel `evans` relies on.
   - **Smallest fix:** Add `'evans'` to both `whenAllHidden` arrays in `MODULE_BUILD_STUBS`.

8. **MEDIUM — Partial-commit failures in `saveAnimalAction` and `entityCrudController.ts` falsely report `"Nothing was saved"`**
   - **Where:** `src/hooks/workspaceStore/useAnimalsCrud.ts:188,257-350`, `src/hooks/workspaceStore/entityCrudController.ts:150-175,189-213`, and `src/hooks/useWorkspaceStore.ts:411`
   - **Issue:** `saveAnimalAction` writes the animal (line 257) and records its outbox ops (line 258) *before* writing `initialPhotos` (line 293) and `linkParentTarget` (line 320). `saveEntityRecord` and `deleteEntityRecord` persist/remove the primary row *before* running `spec.cascade` and `ports.recordOutboxOps`. If a later step throws, the `catch` block displays `"Could not <action>. Nothing was saved; try again."` without reloading from storage, leaving disk and React state out of sync. Also line 188 sets `needsAttention: Boolean(cleanDraft.needsAttention)`, silently clearing an existing conflict flag if a partial draft omits the field.
   - **Smallest fix:** Call `reloadFromAdapter()` in the `catch` block (and report a partial-save message when the primary write already succeeded), and preserve `previous?.needsAttention` when `cleanDraft.needsAttention === undefined`.

9. **MEDIUM — Species switches leave stale cross-species UI selection state**
   - **Where:** `src/hooks/useWorkspaceStore.ts:709-726,1408-1417`
   - **Issue:** `selectSpeciesWorkspace` clears `selectedAnimalId`, `pedigreeAnimalId`, `highlightedTaskId`, `memoScope`, `pedigreeAncestorCacheRef`, and `loadedPedigreeArchiveKeysRef`, but does not clear `highlightedCageId` or `preselectedGrowthAnimalIds`. `locateConflictsInHerd` (lines 1408–1417) changes `activeSpeciesName` and navigates to `'herd'` without clearing `pedigreeAnimalId`, `highlightedTaskId`, `highlightedCageId`, `preselectedGrowthAnimalIds`, `pedigreeAncestorCacheRef`, `loadedPedigreeArchiveKeysRef`, or resetting `memoScope`.
   - **Smallest fix:** Clear `highlightedCageId` and `preselectedGrowthAnimalIds` inside `selectSpeciesWorkspace`, and delegate `locateConflictsInHerd` to `selectSpeciesWorkspace(speciesName, 'herd')`.

10. **MEDIUM — `animalConflicts.ts` litter lookups omit species filtering, ignore uniqueness level, and skip `_rev` on conflict flags**
    - **Where:** `src/domain/animalConflicts.ts:253-309,539-554,600,764-768`
    - **Issue:** `listBreedingLitterKits` (lines 253–281) and `listBreedingStillbornRecords` (lines 284–309) match only `sireId`/`damId` and note marker without filtering by `breeding.species`, and line 273 falls back to all `pairKits` if no note marker matches. `findLitterOffspringTattooConflicts` (lines 539–554) hardcodes `findSameSexDuplicateTattooCollisions` (`Sex` scope) instead of honoring the species' `EarNumberUniquenessLevel`. `analyzeWorkspaceAnimalConflicts` (line 600) groups by `(a.species || '').trim().toLowerCase()` instead of canonical species resolution, and `applyImportConflictAttentionFlags` (lines 764–768) sets `needsAttention: true` without bumping `_rev` or refreshing an existing `updatedAt`, allowing concurrent sync/merge to drop the flag.
    - **Smallest fix:** Filter litter helpers with `isSameSpecies(a.species, breeding.species)`, pass the species' uniqueness level into `findLitterOffspringTattooConflicts`, and bump `_rev` + `updatedAt` in `applyImportConflictAttentionFlags`.

11. **LOW — Single-level `MODULE_OWNERS` checks and stale cross-tab override cache**
    - **Where:** `src/app/ModuleHider.ts:166-197` and `src/app/moduleHiderIds.ts:537-540,586-597,603,708-712`
    - **Issue:** Unlike `hiddenModuleIdsWithOwners` (lines 515–528), which expands ownership transitively, `isAppRouteEnabled`, `isRouteVisibleIn`, `isRouteVisibleWithHidden`, `isAdminOwnedRoute`, and `isModulePanelOn` only check one level of `MODULE_OWNERS` — safe today (depth 1), but a grandchild module would bypass owner hiding in runtime checks. `cachedSandboxOverrides` (line 603) also lacks a `storage` event listener, leaving other tabs stale after an override change.
    - **Smallest fix:** Share a cycle-safe `ownerChainOf(id)` helper across runtime checks, and reset `cachedSandboxOverrides` on `window` `storage` events for `SANDBOX_MODULE_OVERRIDES_STORAGE_KEY`.

12. **LOW — Minor concurrency, species-scope, and hygiene gaps in `entityCrudController.ts`, `pendingKeeperAction.ts`, and `animalUsage.ts`**
    - **Where:** `src/hooks/workspaceStore/entityCrudController.ts:186`, `src/hooks/workspaceStore/pendingKeeperAction.ts:27-29,62-176`, and `src/domain/animalUsage.ts:62-118`
    - **Issue:** `deleteEntityRecord` (line 186) omits `?? ports.fallbackSnapshot()` when reading `target?._rev` (unlike `saveEntityRecord` line 132). `pendingKeeperAction.ts` shares one `localStorage` key across all open tabs and action types, so a second tab starting or booting removes the first tab's in-flight mark and can display a false interrupted-action notice. `countAnimalUsage` (`animalUsage.ts:62-118`) does not scope `descendantIds`/linked records by species (relevant after partial cross-species migration) and omits `Number.isFinite` on `result.legsEarned || 0` (line 103).
    - **Smallest fix:** Add `?? ports.fallbackSnapshot()` at `entityCrudController.ts:186`, scope pending marks per tab (e.g., `sessionStorage` or tab-scoped key) if multi-tab accuracy matters, and guard `Number.isFinite` on `legsEarned` in `animalUsage.ts:103`.

_Topic 9 checked and clean:_ `useSpeciesSelection.ts` cleanly isolates every collection through `selectSpecies*` helpers, builds `herdById` strictly for `speciesProfile.name`, skips filtering on `NON_SPECIES_ROUTES`, and scopes conflicts and COI to `baseSpeciesData`; `pendingKeeperAction.ts` scopes its storage key via `scopeStorageKey(...)`, wraps every storage call in `try/catch`, and validates JSON schema/version; `useAnimalsCrud.ts` properly pairs `archiveAnimalsAction` with `offloadAnimalsToColdStoreUnqueued` (no mutation-queue deadlock), checks `isSameSpecies` before linking parents in `saveAnimalAction`, and fails closed if the safety backup fails in `deleteAnimalsBatchAction`; `ModuleHider.ts` uses `Object.prototype.hasOwnProperty.call` on `MODULE_STATUS` and fails closed for unknown route IDs.

### Topic 10 — Error Handling, Leaks & Deep Links

1. **HIGH — Timed-out OCR scans leak live Tesseract WASM workers and trigger unhandled rejections**
   - **Where:** `src/storage/pedigreeOcrScanner.ts:207-226,265-276` and `src/storage/feedTagOcr.ts:89-104,120-131`
   - **Issue:** When `timeoutPromise` wins `Promise.race([workPromise, timeoutPromise])` (after `OCR_WORKER_TIMEOUT_MS`), `workPromise` keeps running. If the timeout fires while `import('tesseract.js')` or `createWorker(...)` is still pending, `workerHolder.instance` / `worker` is still `null` when `finally` executes — so when `createWorker` finishes later, it spawns an orphaned Tesseract WASM worker, runs `recognize(canvas)` on the abandoned scan, and never terminates it. Neither `Promise.race` attaches a `.catch()` to `workPromise`, so a late network/WASM rejection triggers a global `unhandledrejection` sticky toast (`"Background Task Did Not Finish"`) even though the timeout was already handled.
   - **Smallest fix:** Track a `cancelled` flag checked immediately after `import(...)` and `createWorker(...)` (calling `createdWorker.terminate()` and returning when cancelled), and attach `void workPromise.catch(() => {})` on timeout.

2. **HIGH — `webImageOptimizer.ts` scales output photos by `devicePixelRatio` and records wrong dimensions**
   - **Where:** `src/storage/webImageOptimizer.ts:120-160,529-530`
   - **Issue:** `renderToMainThreadCanvasDataUrl` multiplies `safeDims.width` / `safeDims.height` by `window.devicePixelRatio` (`dpr`) *after* `enforceCanvasDimensions` clamped the canvas area (lines 120, 126–127). On 2x–3x HiDPI phones, a "960px Compact" photo encodes at 1920px+ (4x–9x more pixels/bytes, risking canvas OOM and exceeding `MAX_SNAPSHOT_THUMBNAIL_DATA_URL_CHARS` for thumbnails), `optimizeImageBlob` records the logical `mainDims.width`/`height` (lines 529–530), and the JPEG fallback canvas (lines 149–158) skips `dpr` so WebP and JPEG encode at different resolutions.
   - **Smallest fix:** Remove `dpr` multiplication from `renderToMainThreadCanvasDataUrl` so encoded images match target pixel dimensions across all devices and codecs.

3. **MEDIUM — `feedTagOcr.ts` decodes raw uploads before size, SVG, or dimension-bomb validation**
   - **Where:** `src/storage/feedTagOcr.ts:150-160,206-210`
   - **Issue:** Unlike `webImageOptimizer.ts:414-432` and `pedigreeOcrScanner.ts:485-518`, `captureFeedTagWithPreCompressionOcr` calls `decodeBlobToCanvasSource(file, ...)` at line 150 *before* calling `optimizeImageBlob` (line 206). Oversized files, SVG/XML payloads, or decompression-bomb images are decoded and passed to native/Tesseract OCR before any upload-size, SVG, or header-dimension guard runs.
   - **Smallest fix:** Run `validateUploadFileSize`, `isSvgImageInput`, and header-dimension checks before `decodeBlobToCanvasSource` in `feedTagOcr.ts`.

4. **MEDIUM — `offThreadWorkerClient.ts` omits `onmessageerror` and `archiveAndImport.worker.ts` lacks `postMessage` guards**
   - **Where:** `src/storage/offThreadWorkerClient.ts:155-185,220-227` and `src/storage/archiveAndImport.worker.ts:209,220,226,237,247,257,263,285,298-305`
   - **Issue:** `getOrCreateWorker` never registers `worker.onmessageerror`, so a deserialization failure (e.g., OOM cloning a large parsed archive) silently hangs the caller for the full 90-second `WORKER_TIMEOUT_MS`. Inside the worker, `workerScope.postMessage(...)` is unguarded (including inside `catch` at line 299), so a `DataCloneError` rejects silently instead of replying with `{ ok: false }`. Also a single job hitting timeout calls `rejectAndResetWorker`, killing unrelated in-flight jobs without incrementing `consecutiveWorkerFailures`.
   - **Smallest fix:** Register `worker.onmessageerror` to invoke `rejectAndResetWorker`, wrap `workerScope.postMessage` with a plain `{ id, ok: false, error }` fallback on clone error, and increment `consecutiveWorkerFailures` on timeouts.

5. **MEDIUM — `pedigreeOcrScanner.ts` ignores Manual Offline Mode and aborts multi-page PDFs on one bad page**
   - **Where:** `src/storage/pedigreeOcrScanner.ts:342-344,607-624`
   - **Issue:** Unlike `feedTagOcr.ts:169-173`, `scanRasterBlobForPedigree` calls `runTesseractBoxesWithTimeout` without checking `getEffectiveOnlineStatus()`, so Manual Offline Mode still attempts to load uncached `tesseract.js` assets. In the PDF page loop (lines 607–624), `scanRasterBlobForPedigree` lacks a per-page `try/catch`, so a single corrupt scanned page throws and discards already-extracted earlier pages.
   - **Smallest fix:** Gate Tesseract behind `getEffectiveOnlineStatus()` (falling back to `offline_manual` with `MANUAL_OFFLINE_OCR_MESSAGE`), and wrap each PDF page scan in a `try/catch` that logs a warning and preserves the remaining pages.

6. **MEDIUM — Background `visibilitychange` wipes unclean-kill detection, and `isMemoryLikeError` over-matches**
   - **Where:** `src/storage/crashLogger.ts:184-194,366-369,530-533,552-561` and `src/storage/crashLogStore.ts:508-516`
   - **Issue:** `handleCleanBackgroundHide` (line 531) calls `markCleanSessionExit()`, setting `active: false` in the heartbeat whenever a mobile tab is merely backgrounded (`visibilitychange` -> `hidden`). When Android/iOS later kills that backgrounded tab for OOM, `inspectPreviousSessionUncleanExit()` (line 204) sees `active === false` and never reports the kill. `setCurrentDiagnosticRoute` (lines 366–369) also unconditionally sets `active: true` while hidden. Separately, `isMemoryLikeError` (`crashLogStore.ts:513`) matches the bare word `memory` and every `RangeError`, misclassifying non-OOM bugs as `"Low Memory"` faults.
   - **Smallest fix:** Keep `active: true` (or record a `backgrounded` state with last heap %) on `visibilitychange: hidden` and reserve `active: false` for explicit unload/clean exits, guard `setCurrentDiagnosticRoute` on `document.visibilityState === 'visible'`, and narrow `isMemoryLikeError` to OOM/allocation-specific patterns.

7. **MEDIUM — `loadBestAvailableSnapshotForSupport` leaks timed-out init rejections and open adapter handles**
   - **Where:** `src/components/CrashErrorBoundary.tsx:125-143`
   - **Issue:** `loadBestAvailableSnapshotForSupport` races `adapter.initialize(...)` against an 8-second timeout without handling late settlement of `initPromise`. If `initPromise` rejects after the timeout, it triggers an unhandled rejection (and sticky error toast on the crash screen itself); if it resolves after timeout, the opened storage handle is never closed.
   - **Smallest fix:** Attach late-settlement handlers on `initPromise` to close the adapter if it finishes after timeout and swallow its late rejection once the timeout has won.

8. **LOW — `webImageOptimizer.ts` Never-Inflate passthrough skips EXIF/GPS stripping and drops batch error reasons**
   - **Where:** `src/storage/webImageOptimizer.ts:267,501-510,637-640`
   - **Issue:** When `!mainDims.wasResized && originalBytes < storedBytes` for JPEG/WebP inputs, the Never-Inflate Guard (lines 501–510) stores the original `blob` verbatim — retaining camera EXIF/GPS tags despite the header contract (line 15). Line 267 silently emits an empty `data:<mime>;base64,` URL if `btoa` is unavailable, and `optimizeStagedImporterPhotos` (lines 637–640) swallows the underlying failure reason instead of logging it.
   - **Smallest fix:** Strip EXIF segments (or skip passthrough when EXIF/GPS metadata is present), throw if `btoa` is unavailable, and log failed batch items via `logDiagnosticEvent`.

9. **LOW — Minor hydration, QR codec, and deep-link validation gaps**
   - **Where:** `src/storage/photoHydration.ts:281,316-325`, `src/domain/qrCode.ts:80-99`, and `node_modules/@askkim/offline-pwa-engine/src/engine/primitives/qrCodec.ts:583-585,615-617,641-663`
   - **Issue:** `photoHydration.ts:281` skips `Number.isFinite` on `options.batchSize` (`NaN` makes `missingIds.slice(0, NaN)` return `[]`, silently skipping hydration), and lines 316–325 do not populate `cache` for fetched animal photos (unlike `feed-tag` at line 367 and `ledger-receipt` at line 414). `qrCodec.ts:615-617` (`normalizeAppBaseUrl`) does not validate `http:`/`https:` scheme, `renderQrSvg` (lines 583–585) skips `Number.isFinite` on `quietZone`/`sizePx`, and `parseQueryDeepLinkParams` (lines 641–663) has no parameter-count cap. `qrCode.ts:80-99` (`parseAppDeepLinkParams`) does not bound parameter lengths or strip control characters on `taskId`/`animalId`/`cageId`/`species`.
   - **Smallest fix:** Guard `Number.isFinite` on `batchSize`/`quietZone`/`sizePx`, populate `cache` for fetched animal photos, restrict `normalizeAppBaseUrl` to `http:`/`https:`, cap query pairs in `parseQueryDeepLinkParams`, and bound/sanitize string fields in `parseAppDeepLinkParams`.

_Topic 10 checked and clean:_ `deepLinkRoutes.ts` enforces a strict exact-match allowlist with optional `isRouteEnabled` veto (and `useStartupHydration.ts` canonicalizes URLs safely via `replaceState`); `qrCodec.ts` uses a `Map` (immune to prototype pollution) with `try/catch` around `decodeURIComponent`, escapes SVG attributes via `escapeSafeHtml`, and properly revokes object URLs in `canvasUtils.ts` (`decodeBlobToCanvasSource`) and `boundedCache.ts` (`revokeBlobUrlSafe`); `photoHydration.ts` caps snapshot thumbnails via water-fill budget with safe `revokeBlobUrlIfNeeded`; `crashLogger.ts` guards `console.error`/`console.warn` against re-entrancy (`loggingConsole` + pre-interception `fallbackConsoleError`) and scrubs large `data:image/*` URIs; `CrashErrorBoundary.tsx` renders stack details safely as plain text and records boot crashes.



