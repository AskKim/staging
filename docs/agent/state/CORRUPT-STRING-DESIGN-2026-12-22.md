SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

# State — corrupt string design (CORRUPT-STRING-DESIGN-1) (2026-12-22)

**Last-Edited Timestamp:** 2026-12-22
**Job:** `CORRUPT-STRING-DESIGN-1` (claim on `AskKim/staging`). Look-and-design only: no app code, no test, no gate or ceiling change.
**Base:** fresh `AskKim/A3-5` `origin/main`.

## PART 1 — FOR HUMANS

1. Writer: `src/domain/syncAndExports.ts` `exportWorkspaceBackupJson` (line 762) builds `payload` and returns `JSON.stringify(payload, null, 2)`; the streaming writer is `generateWorkspaceBackupJsonChunks` (line 810). A ZIP embeds the same text via `src/domain/backupArchive.ts` line 451-452 (`exportWorkspaceBackupJson` then `zipFiles['pedigree-backup.json']`). A small extra field rides in `payload`, so both doors get it.
2. Merge door reads via `src/domain/backupArchive.ts` `parseBackupArchiveInput` (line 1023) → `parseWorkspaceBackupJsonWithStamp` (`src/domain/syncAndExports.ts` line 917) at `backupArchive.ts` line 1046 (JSON) or line 1153 (ZIP entry). Recovery door reads via `src/components/WipedStorageRecoveryModal.tsx` `handleFileUpload` (line 194) → `onImportJsonReplace` → `src/hooks/workspaceStore/collectionBackupImportActions.ts` `importJsonBackup` (line 100) → `parseWorkspaceBackupJsonWithStamp` (line 111).
3. Check with no new dependency: store `_backupByteLength` (number) and `_backupSha256` (hex, from `sha256HexPure` already in `src/domain/snapshotChecksum.ts` and `src/domain/backupVault.ts`) in the envelope; write them in `exportWorkspaceBackupJson` (line 762) and check them in `parseWorkspaceBackupJsonWithStamp` (line 917) before `installImportedSnapshot` runs. The check compares the stored byte length and SHA-256 to the bytes actually parsed.
4. Older backups without both fields still import exactly as today: if either field is absent, the reader skips the check. A file with both fields present but a mismatch is refused; the keeper sees `"${fileName}" could not be read as a backup: no backup header or workspace records were found. Nothing in your records was changed. Try that file again, or pick another backup.` An old file shows no message.
5. Cost: roughly 120 bytes of writer code and 180 bytes of reader code (minified, before gzip), about 150 bytes added to every backup file (64-char hash plus length and keys).
6. Recommendation: add the two fields to the JSON envelope, compute them over the exact serialized bytes at write time, and verify them during parse before any write. This stops a cut byte reading as an edit. It does not cover a deliberate edit that also recomputes the hash, does not cover SQLite backups, and does not cover the rolling vault.

**What is needed from Dana:** Decide whether a mismatched check should refuse the restore outright (recommended) or only warn, since a keeper may have hand-edited a backup on purpose.
