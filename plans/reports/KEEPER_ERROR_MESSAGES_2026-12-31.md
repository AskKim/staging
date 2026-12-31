# Keeper error messages — imports, backups, storage, photos, print, sync

**Date:** 2026-12-31
**Base:** AskKim/A3-5 `origin/main` `fb0a4ef40`
**Job:** Idle work shape 5 from `AskKim/buffy` `agent/IDLE_WORK_SHAPES.md`: every error message a keeper can reach. Done when each one that is not a plain sentence with a way out is named with the exact words and the screen or file.
**Scope:** Keeper build only. Hidden modules are left out (`herdboss`, `evans`, `pedigree-cards`, `cage-cards`, `ocr-parser`, `p2p-sync`, `cloud-sync`, `documentation`, and the other hidden content modules in `MODULE_STATUS`). The Sync section and Cloud App-Folder Sync are hidden because both owners are hidden; the keeper sync paths are the active Backup Sync Folder and Calendar integration.
**Method:** Read-only source read on current main; no app code changed. Dynamic slots are shown as `{...}`.

## Checked on main first

- No keeper-error report existed on `origin/main` or in `AskKim/staging` `plans/reports/`.
- Older write-ups exist: `AskKim/buffy/audits/KEEPER_ERROR_MESSAGES_2026-12-14.md`; `docs/agent/state/ERROR-WORDS-2026-12-21.md` was retired.
- `src/domain/__tests__/keeperFailureSentences.test.ts` guards quoted literals only. It misses template strings that start with `${`, messages built from variables, raw `err.message` interpolation, and several JSX/multiline sentences below. All findings pass that guard today.

## Findings

### Storage

**F01 — Slow boot notice has no way out.** Words: `This workspace holds {N} rows. Opening it took {S} seconds on this device.` Screen: top banner after a slow startup. File: `src/hooks/workspaceStore/useStartupHydration.ts:300`. Why: reports size and wait, offers no action.

### Photos

**F02 — Photo Compare offline message has no next step.** Words: `Photo Compare needs internet.` File: `src/components/animalPhotoGallery/useAnimalPhotoGalleryHandlers.ts:143`.

**F03 — Add Photos decode warning drops the next step and the format guidance.** Words: `Could not decode {N} file(s): {names}. This file is not a readable image.` / `These files are not readable images.` File: `src/storage/webImageOptimizer.ts:825` (catch swallows `Export it as JPG or PNG first.` / `Try JPG or PNG.` from lines 459-460).

**F04 — Low-memory photo-off notice has no way out.** Words: `Photos are off on this device because it has very little memory, and photos can make the app slow or close.` File: `src/app/ports/imageOptimizer.ts:60-61`, rendered by `AnimalPhotoEmptyState.tsx`, `AnimalPhotoUploadHeader.tsx`, `AnimalEditorPhotoSection.tsx`.

### Backups

**F05 — Local Backup Copy read failures end with “Nothing was changed” and no next step.** Words: `Could not read that Backup Copy from local storage. Nothing was changed.` and `Could not read that Backup Copy. Nothing was changed.` File: `src/components/unifiedBackupVault/useUnifiedBackupVaultController.ts:183` and `:223`.

**F06 — Backup compare error prints the raw exception.** Words: `Could not compare this backup: {err.message} Nothing in your records was changed.` File: `src/components/unifiedBackupVault/useUnifiedBackupVaultController.ts:254`.

**F07 — 3-2-1 Backup Safety Check storage failures have no way out.** Words: `Could not save to device storage; noted {YYYY-MM-DD} for this session only.` and `Cleared for this session only — could not update device storage.` File: `src/components/backup/BackupSafetyCheckCard.tsx:107` and `:117`.

**F08 — Pre-upgrade backup verification failure is technical and points away from recovery.** Words: `Pre-upgrade backup verification failed — inspect Diagnostics in Settings.` Reasons also include `Pre-upgrade backup is missing a SHA-256 checksum.` and `Pre-upgrade backup SHA-256 checksum mismatch.` (`src/domain/backupVault.ts:321`, `:330`). File: `src/components/hub/HubBackupPanel.tsx:534`.

**F09 — Records CSV export prints the raw exception.** Words: `{err.message} Try again.` (fallback `Could not prepare records CSV. Try again.`). File: `src/components/hub/hubBackupJsonActions.ts:205`.

**F10 — Backup Sync Folder status line appends a raw push error.** Words: `Last synced {file} ({date}) · {lastPushError}`; stored error can be `Folder permission needs re-authorization before background offload.` or raw `err.message` (fallback `Folder write failed`). Files: `src/components/unifiedBackupVault/UnifiedBackupVaultCards.tsx:124`, `src/storage/localSyncFolderHandles/folderSync.ts:77` and `:127`.

### Imports

**F11 — Single-Animal Transfer Packet import controls give refusals without a way out.** Words: `This transfer packet is too large (maximum size is 2 MB).`; `Could not read the selected transfer packet file.`; `{err.message}` (fallback `Could not save this transfer packet.`). File: `src/components/external-importer/TransferPacketImportSection.tsx:81`, `:105`, `:138`.

**F12 — Transfer Packet validation returns many dead-end and jargon refusals.** File: `src/domain/transferPacket.ts` unless noted. Sentences with no next step:
- `This transfer packet is too large (maximum size is 2 MB).` (`:438`, `:465`)
- `This file contains unsafe property names and was rejected.` (`:444`, `:482`)
- `This transfer packet could not be read.` (`:460`, `:470`)
- `This transfer packet must be a JSON object.` (`:476`)
- `This transfer packet version is not supported.` (`:502`)
- `Transfer packet generation depth must be 3 or 4.` (`:508`)
- `Transfer packet is missing its species.` (`:512`)
- `Transfer packet has an invalid export date.` (`:515`)
- `Transfer packet is missing the subject animal ID.` (`:518`)
- `Transfer packet does not contain any animal records.` (`:521`)
- `Transfer packet contains too many animals ({N} for {G} generations; max {M}).` (`:528`)
- `Transfer packet contains a malformed animal record.` (`:536`)
- `An animal record in this packet is missing its local ID.` (`:540`)
- `Duplicate local ID "{id}" found inside this packet.` (`:544`)
- `Animal "{id}" is missing a name.` (`:547`)
- `Animal "{name}" is missing its species.` (`:550`)
- `Animal "{name}" has species "{species}", which does not match packet species "{species}".` (`:555`)
- `Only the main subject animal may include a photo in a transfer packet.` (`:564`)
- `Embedded photo has an unsupported or invalid format (allowed: JPEG, PNG, WebP).` (`:570`)
- `Transfer packet subject ID was not found in its animal list.` (`:626`)
- `Animal "{name}" references a missing sire ({id}).` (`:633`)
- `Animal "{name}" references a missing dam ({id}).` (`:639`)
- `Animal "{name}" cannot list itself as a parent.` (`:645`)
- `Transfer packet contains an ancestor loop and was rejected.` (`:653`)

**F13 — Export Transfer Packet error prints a raw exception or dead-end fallback.** Words: `{err.message}` (fallback `Could not build the transfer file.`). File: `src/components/pedigree/TransferPacketExportDialog.tsx:106`.

**F14 — Calendar .ics wrong-file refusal has no next step.** Words: `“{name}” is not a calendar .ics file.` File: `src/components/CalendarImportModal.tsx:392`.

**F15 — Mapping recipe with no matching columns is a dead-end notice.** Words: `No columns in '{recipe}' matched this file ({N} skipped).` File: `src/components/external-importer/ImportMappingSection.tsx:261`.

**F16 — Import/restore read warnings report loss but give no next step.** Words and files:
- `{N} weight value(s) were not numbers and were set to 0.` (`src/domain/importers/sharedImportReaders.ts:161`)
- `{N} weight value(s) were negative and were set to 0.` (`sharedImportReaders.ts:164-167`)
- `{N} legs value(s) were not a small whole number and were set to 0.` (`sharedImportReaders.ts:172`)
- `The file had no name for {N} animal(s), so the ear tag was used.` (`sharedImportReaders.ts:175`)
- `1 duplicate row was dropped for ear tag {tag}.` (`sharedImportReaders.ts:142`)
- `{N} invalid date(s).` (`src/domain/workspaceBackupParsing/herdRecords.ts:299`)
- `In "{file}", 1 row named no animal and was skipped.` / `In "{file}", {N} rows named no animal and were skipped.` (`src/domain/importers/csvPedigreeRowReader.ts:400-401`)
- `In "{file}", {N} cull/sold/deceased date(s) could not be read and were left blank.` (`csvPedigreeRowReader.ts:410`)

The similar CSV birth-date warning does say `Check the birth dates in Edit.` and is not listed.

**F17 — Pedigree link repair warnings state the damage but no fix.** Words (all in the import preview warnings list):
- `{animal}: same animal as sire and dam; dam link left blank.`
- `{animal}: names itself as a parent; link left blank.`
- `{animal}: pedigree cycle; {sire|dam} link left blank.`
- `{parent} is {sex} but named {sire|dam} of {animal}.`
- `"{animal}" (born {date}) is born before its {sire|dam} "{parent}" (born {date}). One of the two birth dates is wrong.`
- `{animal}: future birth date {date}.`
- `{animal}: impossible weight left at 0.`

File: `src/domain/importers/conflictResolver/pedigreeLinkSanitization.ts:45`, `:53`, `:59`, `:69`, `:74`, `:79`, `:82`.

**F18 — Archive inspection warnings say records are skipped but give no way out.** Words:
- `{N} duplicate animal record(s) in the file share an id with another record; only one copy of each can land.`
- `{N} animal record(s) in the file have no name or a tattoo and will be skipped.`

File: `src/domain/archiveInspector.ts:144` and `:149`.

**F19 — Import undo fallback has no next step.** Words: `Could not undo this import.` File: `src/components/ExternalImporterPanel.tsx:79`.

### Print

No finding on this base. The reviewed keeper print messages each name a problem and a way out: `Some characters in this file cannot print` with `Go back and fix the name` and `Print anyway with “?” marks` (`PdfPrintWarningDialog.tsx`); `Native print could not be started on this device. Use Save HTML File (or Share HTML File) below to save the page, or Save PDF to save a PDF file.` (`printPreview/usePrintPreviewPrintStage.ts`); `Could not save "{name}" as a PDF. Try Print or Save HTML File.`, `Could not download "{name}". Free device storage or try Save PDF.`, `"{name}" was not shared. Try Save HTML File or Print.` (`printPreview/shared.ts`); print-fit notice says `choose 3 generations for more room.` (`PrintPreviewModal.tsx`).

### Sync

- Sync / Multi-Device and Cloud App-Folder Sync are hidden in the keeper build (`p2p-sync`, `cloud-sync` in `src/app/moduleHiderIds.ts`), so their strings are not keeper-reachable.
- Keeper Calendar integration errors are plain and have a next step: `The Google session expired; reconnect or paste a fresh access token.`, `This browser blocks sign-in memory. Allow site storage or download .ICS.`, `That token could not be used. Paste a fresh token.`, `Turn off Manual Offline Mode to sync Calendar.`, `Could not read Google Calendar. Check your connection or download .ICS.` (`settings-sync/useSettingsCalendarIntegration.ts`, `src/app/pedigreeCalendarClient.ts`).
- The active Backup Sync Folder error surface is F10 above.

## Notes for the fix round

- F03 is a regression: the old page had `Try exporting HEIC/RAW images as JPG or PNG.` but the current aggregate builder writes `This file is not a readable image.` and hides the per-file sentence.
- F12 is one validation schema producing many keeper strings; one shared sentence per failure kind closes the whole family.
- No app code, tests, budgets, chunks or source files changed by this look job.
