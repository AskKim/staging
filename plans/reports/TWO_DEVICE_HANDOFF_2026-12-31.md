# Two-Device / Two-Person Handoff — Transfer Packet, Backup File, and Sync Folder

**Date:** 2026-12-31
**Idle work shape 13:** "Handoff between two devices or two people. Done when the file says what arrives, what is missing, and where it stops."
**Base:** `AskKim/A3-5` main `124e78924` (fetched 2026-12-31); staging main `987b1f5` checked before adding this file.
**Scope:** source trace only. No browser walk, screenshots, app-code edits, chunks, budget changes, or build changes. **Zero bundle bytes.**

## Check on main first

- No current three-route write-up exists. `TWO_DEVICE_HANDOFF_2026-12-31.md` is absent from staging main and A3-5 current main.
- Older material exists and was read as history, not as current behaviour:
  - Staging `plans/two-device-handoff-2026-12-19.md` — an older walk using the Rabbit + Goat sample, the old CSV route, and the old `Pre-Restore Archive Inspector`.
  - A3-5 wire history: `docs/agent/team/wire/chats.md:1668` and `:4016`, and `docs/agent/team/wire/bea.md:71` (the 2026-12-21 walk pointed at `docs/agent/findings/HANDOFF-TWO-DEVICES-2026-12-21.md`, removed from main in `20e664085`).
- Those pages predate current changes (schema v6, new Local Backups Backup Copy route, transfer packet, sample purge in imports, and hidden sync panel). This report traces the current code.

## Short answer

| Route | What a keeper gets on the other device | What it is good for | Where it stops |
|---|---|---|---|
| **Transfer packet** (`.pedigree-transfer.json`) | One animal plus 3- or 4-generation ancestors as **new copies**; optionally the subject's photo | Sending one animal's pedigree offline without private records | Does not carry the workspace, settings, tasks, care logs, breedings, or other animals; species must match; fresh IDs create duplicates on re-import |
| **Backup file** (`.JSON` / `.ZIP`) | A full workspace snapshot plus settings, species memo, photos, and all collections | Full handoff to a new device or a second person | File must be moved by hand; passphrase and schema version must match; B's existing records are replaced on Restore or matched by ID/time on Merge; source Local Backups are not in the file |
| **Sync folder** (keeper `Sync folder for extra backups`) | Full-workspace Backup Copy `.vault.zip` files copied into `pedigree-vault-archive/` | A backup sink that a cloud drive can carry to another device | **Not live sync**: no automatic pickup or merge on B, no return path, no encryption; B must open a `.vault.zip` manually and confirm a replace-only restore. The real multi-device Sync panel is hidden in the keeper build |

A workspace is browser-local. Two people using the **same browser profile/device** are looking at the same workspace and need no handoff. Two people or two devices with separate browser storage see nothing from each other until one of these three file routes is used. These routes do not add a per-person account or permission check.

---

## 1. Transfer packet (`.pedigree-transfer.json`)

**Screen:** Pedigree screen → **Transfer Packet** button → **Export Transfer Packet** dialog (`src/components/pedigree/PedigreeControlsPanel.tsx:346`, `:378`; `src/components/pedigree/TransferPacketExportDialog.tsx`). Import is **Import / Export hub → 02 · Imports → Single-Animal Transfer Packet (`.pedigree-transfer.json`)** (`src/components/external-importer/TransferPacketImportSection.tsx:156-183`, mounted in `src/components/ExternalImporterPanel.tsx:159`).

### What arrives

- Format is `free-pedigree-transfer`, version `1`, one species, `maxGenerations` 3 or 4, a subject ID and `nodes[]` (max 15 nodes for 3 generations, 31 for 4). Codec: `src/domain/transferPacket.ts:70-78`, `:306-403`; validation: `:432-642`.
- Each node can carry: name, species, breed, variety, sex, date of birth, tattoo, current weight, sire/dam local links, source farm (exported from `breederName`), registration number, raw genotype text, carrier disclosures, show honors, and (subject only) one JPEG/PNG/WebP data-URL photo. Export deliberately omits prices, buyer info, and private notes; the dialog says so (`TransferPacketExportDialog.tsx:146-150`).
- On import, each node becomes a fresh animal with a fresh local ID (`tp_…`). The subject is **Active**; every ancestor is **Archived** (`src/domain/transferPacket.ts:768-793`). Parent links are resolved only between nodes in the packet (`:723-729`).
- Imported field mapping: `sourceFarm` → `breederName`; carrier disclosures and show honors are joined into the animal's **notes**; subject photo is optimized and stored as the primary photo (`src/domain/transferPacket.ts:760-790`, `:816-843`; `TransferPacketImportSection.tsx:105-115`). Existing animals with the same tattoo/name are **not** overwritten or linked; the incoming nodes are added as fresh copies (`transferPacket.ts:734-759`, `:851-855`).
- The export dialog defaults to **4 Generations** and **photo off**; options are 3 or 4 generations and optional subject photo (`TransferPacketExportDialog.tsx:50-51`, `:158-199`). If the photo would push the JSON over 2 MB, it is dropped and the status line says the photo was skipped (`transferPacket.ts:398-401`; `TransferPacketExportDialog.tsx:98-103`).

### What is missing

- Nothing about the workspace: no settings, species profile/memo pad, other species, unrelated animals, cages, breedings, tasks, care logs, show records, feed, ledger, contacts, reservations, or photos beyond the optional subject photo.
- Per animal: no private notes, owner, prices/buyer data, status history, cage location, show record (only honor text), genotype array (only raw text), grand-champion number, or legs count.
- On import, the shared platform-import path also runs `purgeImportedSpeciesSamplesPure` for the packet's species (`src/hooks/workspaceStore/backupFileTransferUnits.ts:280-286`). The packet preview names duplicate and sample matches, but it does **not** tell the keeper that starter sample rows for that species will be removed in the same write (`TransferPacketImportSection.tsx:226-291`). This is a wording gap, not a hidden data loss of the keeper's own animals.

### Where the handoff stops

1. **Export side:** only one selected animal at a time, only via the Pedigree screen; the file lands in Downloads and must be sent by the keeper (no send button in this dialog).
2. **File limits:** maximum 2 MB; only JSON; format must be `free-pedigree-transfer`; version must be exactly 1 — a newer version says "Update the app before importing it" (`transferPacket.ts:432-512`).
3. **Validation blocks unreadable or unsafe packets before preview:** invalid JSON, forbidden object keys (`__proto__`, `constructor`, `prototype`), missing/duplicate local IDs, missing names/species, more nodes than the depth allows, parent ID not in the packet, self-parent, ancestor loop, or subject missing (`transferPacket.ts:512-640`). The import screen states: "Files over 2 MB, unsafe properties, loops, or wrong species are blocked automatically." (`TransferPacketImportSection.tsx:170-174`).
4. **Species must match the active species:** `Species mismatch: this packet is for X, not Y. Switch to X before importing.` (`transferPacket.ts:698-703`). The keeper must switch species first.
5. **Photo:** only the subject node may have one; JPEG/PNG/WebP only; a bad data URL blocks the whole packet (`transferPacket.ts:552-566`). On export, a photo too large for 2 MB is omitted with a status sentence.
6. **No identity matching:** duplicates are warnings only; importing the same packet twice adds a second copy of every node. Parent links are never made to existing animals outside the packet.
7. **Ancestor depth:** if an ancestor is outside the chosen 3/4 generations, its link is not exported; the receiving preview only reports the number of links resolved and does not write a reason into notes (`transferPacket.ts:723-729`, `:798-809`; preview `:816-896`).

### Seams

| Seam | Screen / control | File and line |
|---|---|---|
| Open export dialog | Pedigree → **Transfer Packet** | `src/components/pedigree/PedigreeControlsPanel.tsx:346`, `:378` |
| Export choices and download | **Export Transfer Packet** → depth buttons, photo checkbox, **Download Packet** | `src/components/pedigree/TransferPacketExportDialog.tsx:50-103`, `:143-199` |
| Packet build and privacy fields | codec / node builder | `src/domain/transferPacket.ts:306-403`; privacy line `:19-20` |
| Import door | Import / Export → 02 · Imports → **Single-Animal Transfer Packet** → **Choose .pedigree-transfer.json** | `src/components/external-importer/TransferPacketImportSection.tsx:156-194`; `src/components/ExternalImporterPanel.tsx:159` |
| Validation and refusal sentences | validation before preview | `src/domain/transferPacket.ts:432-642` |
| Preview, duplicate/sample warning, safety checkbox, Import button | import screen | `src/components/external-importer/TransferPacketImportSection.tsx:226-298`; planner `src/domain/transferPacket.ts:689-810`, preview `:816-896` |
| Commit into the workspace | shared platform import; may purge starter rows for that species | `src/hooks/workspaceStore/backupFileTransferUnits.ts:196-286` |

**Not this route:** 2B also offers **Animal Transfer File** (`src/domain/exporters/registry/builtinExporters.ts:782-798`). That is a single-animal backup-shaped JSON (animal, photos, tasks, care log), restored through 2A Merge/Restore with the preview sentence "Animal Transfer File: one animal with its photos, tasks and care log, not a full backup; parents not in the file are not linked." (`src/components/hub/HubRestoreInspectionPanel.tsx:118-126`). It is separate from the `.pedigree-transfer.json` packet.

---

## 2. Backup file (`.JSON` / `.ZIP`)

**Screen:** **Import / Export hub → 01 · System Backup**. Export buttons are in `src/components/hub/HubBackupPanel.tsx:396-515`; the card intro says Herd (`.CSV`) "is not a backup and cannot be restored" (`:208-214`). Restore/Merge buttons are in **02 · Imports → 2A · Native Restore & Herd CSV** (`src/components/hub/HubNativeRestoreSection.tsx:240-315`).

### Export variants

| Button | File | What it carries |
|---|---|---|
| **Timestamped Full Backup (.JSON)** | `pedigree-full-backup-<stamp>.json` (encrypted variant ends `-encrypted.json`) | Full workspace snapshot with embedded photos, all collections, settings, species memo, plus integrity seal (`src/components/hub/hubBackupJsonActions.ts:62-117`; `src/domain/syncAndExports/backupEnvelope.ts:210-268`) |
| **Database Only (.JSON, Skip Photos)** | `pedigree-records-only-<stamp>.json` | All records/settings, full-resolution photo data skipped to preserve memory (`hubBackupJsonActions.ts:119-143`) |
| **Complete Backup (.ZIP)** / **Complete Backup + Binders (.ZIP)** | `pedigree-archive-<stamp>.zip` | `pedigree-backup.json`, `records/animals.csv`, `photos/…` + `photos/manifest.json`, optional `binder/*.htm` and README (`src/domain/backupArchive/archiveBuilders.ts:125-230`; `src/components/hub/hubBackupArchiveActions.ts:101-125`) |
| **Photos Folder Backup (.ZIP)** | `pedigree-photos-<stamp>.zip` | Photos only; merge door only (replace door refuses with a photos-only sentence in `src/hooks/workspaceStore/collectionArchiveBackupImport.ts:64`) |
| **Download Database** (raw `.SQLITE`) | `pedigree-<stamp>.sqlite` | Raw database; replace-only (`HubNativeRestoreSection.tsx:285-316`), never passphrase-encrypted, and keeps sample data even when the sample exclusion is checked (`HubBackupPanel.tsx:330-336`, `:369-371`) |
| **Herd (.CSV)** | dated `.csv` | Spreadsheet roster only; not restorable (`HubBackupPanel.tsx:208-214`, tooltip `:460`) |

### What arrives

- The full **workspace snapshot**: settings, species profiles with memo pad (sanitized for export), animals, animal photos, cages, breedings, tasks, care logs, shows, feed batches/allocations, ledger, processing logs, youth project books, client contacts, waitlist, reservations, wool harvests, mileage logs, journal, judge clubs/assignments/expenses (`backupEnvelope.ts:210-268`). Cold-store animals are merged into the export so offloaded records are not left out; an unreadable cold bundle is counted in the export message (`src/components/hub/hubBackupExportSnapshot.ts:16-28`, `hubBackupJsonActions.ts:72-84`).
- Optional **passphrase encryption** on `.JSON` and `.ZIP` only; passphrase is memory-only and never written into the file (`HubBackupPanel.tsx:276-338`). Raw `.SQLITE`, CSV, and pre-upgrade downloads are not encrypted.
- Optional **"Leave sample animals and sample data out of backups"** checkbox (unchecked by default, `src/components/importExport/useImportExportHubScreenState.ts:72`); applies to `.JSON`, `.ZIP`, and `.CSV`, removes sample-managed animals and any animal with a sample parent, clears their parent links, and removes sample rows; raw `.SQLITE` ignores it (`HubBackupPanel.tsx:356-374`; `backupEnvelope.ts:132-209`).
- **ZIP restore reads only** `pedigree-backup.json` and the photos listed in `photos/manifest.json` (rebuilt from actual image bytes; missing/unreadable photo files produce a warning and the rest restores). Binder pages and `records/animals.csv` are not read back on restore (`src/domain/backupArchive/parseMerge.ts:75-243`).

### Restore on device B

1. A fresh profile opens **Getting Started** and picks **Import my records** ("Finish setup and open Import / Export to bring in a backup, a spreadsheet or another file.") — `src/components/gettingStarted/GettingStartedSampleEstimateForm.tsx:58-67`.
2. In 2A, choose **Restore / Replace (.JSON / .ZIP)** or **Merge (.JSON / .ZIP)** (`HubNativeRestoreSection.tsx:240-283`).
3. If the file is encrypted, the screen asks for the passphrase in **"Enter backup passphrase..."** → **Decrypt & Inspect**; a wrong passphrase or damaged archive gives "Incorrect passphrase or damaged encrypted archive. Try again." and nothing changes (`HubNativeRestoreSection.tsx:366-438`; `src/components/hub/hubBackupImportActions.ts:239-262`).
4. The file is parsed/validated, schema-checked, and inspected before anything is written. The **Backup check:** panel shows file, format, workspace name, **Replace all data in this app** or **Add to this app**, animal/photo/record counts, replace loss warnings, and merge impact (`HubRestoreInspectionPanel.tsx:82-188`, `:279-380`).
5. Confirm with **Confirm & Replace App Data** or **Confirm & Merge Into App Data** (`HubRestoreInspectionPanel.tsx:159-188`).
   - **Replace:** if B has records, the app saves a safety Backup Copy first; then replaces the whole workspace with the file. B's settings are replaced by the backup's settings, except backup bookkeeping is stripped (`lastBackupMeta`, `backupReminderSnoozedUntilMs`; `lastRestoreMeta` is recorded for B) (`src/domain/backupStatus.ts:42-66`; `src/hooks/workspaceStore/backupImportController.ts:137-181`). B's local outbox, conflicts, sync checkpoints, cloud sync state, backup reminder state, weather cache, and vet-docs folder state are cleared (`src/hooks/workspaceStore/useStorePersistence.ts:193-212`; `backupImportController.ts:170-175`). A selection that no longer exists is cleared.
   - **Merge:** adds new records and keeps local-only records; matching animals/species/settings are chosen by ID (or species name) and newer `updatedAt` / memo timestamp; future stamps are clamped (`src/domain/syncAndExports/merge.ts:44-155`; `backupImportController.ts:183-240`). A safety Backup Copy is saved first too. If the file's settings row is newer, **the whole settings object from the file replaces B's settings**; otherwise B keeps its own (`merge.ts:81-87`). Merge shows a merge-impact summary and does not clear local sync state the way replace does.
6. On a failed write, the app attempts to put the previous snapshot back (`backupImportController.ts:172-179`).

### What is missing

- Source device's **Local Backups / Backup Copies**, backup history, and sync folder connection/meta are browser-local and are **not inside** the `.JSON` or `.ZIP`. Local backups include the automatic rolling/monthly copies and manual Backup Copies shown in Section 01; only the snapshot they contain can be handed over as a Backup Copy file (see route 3).
- Source's backup-relevant local state is not handed over: `lastBackupMeta`, reminder snooze, restore draft, passphrase, cloud sync state, weather cache, vet-docs folder state, active selection/route, or device storage configuration.
- CSV and binder pages are readable extras, not restorable data. Photos-only ZIPs carry photos but not records.
- On **Restore**, B's existing workspace is not merged; it is replaced (its safety copy is the way back). On **Merge**, records present only on B stay, and older stamps on B may keep B's copy; settings can be replaced wholesale if the incoming settings row is newer.

### Where the handoff stops

1. **Manual file transfer:** the backup lands in the browser's Downloads folder; nothing in the route sends it to B or copies it to B's browser storage (`HubBackupPanel.tsx:353-355`).
2. **Passphrase:** an encrypted file needs the same passphrase typed on B; it is not stored in the backup. There is no recovery passphrase path in the dialog.
3. **Schema/version:** current backup schema is **v6** and envelope format is **v5** (`src/domain/models/helpers/schemaAndSnapshots.ts:18-25`). A file from a newer schema is refused with "written by a newer version of the app (schema vN; this build reads up to v6). Update the app, then open the file again." A file older than **v3** is refused whole with no upgrade path (`schemaAndSnapshots.ts:56-88`; `src/components/hub/backupSentences.ts:31-53`).
4. **File integrity/shape:** cut or damaged ZIP, corrupt `photos/manifest.json`, foreign format tag, missing `pedigree-backup.json`/`photos/manifest.json`, backup with no workspace records, over 150 MB JSON, or a collection over 25,000 entries stops before anything is written (`src/domain/workspaceBackupHeader.ts:52-138`; `parseMerge.ts:92-243`; `backupSentences.ts:55-190`). Missing individual photo files do **not** stop the restore; they are left out with a warning (`parseMerge.ts:204-219`).
5. **ZIP extras are not restored:** binder `.htm` files and `records/animals.csv` are ignored by the restore parser (`parseMerge.ts:173-220`).
6. **First-run extra step:** a brand-new browser profile reaches the restore doors only after Getting Started; picking **Import my records** finishes setup and opens the Import/Export hub, it does not open a backup file directly (`GettingStartedSampleEstimateForm.tsx:58-67`; `HubNativeRestoreSection.tsx:240-315`).
7. **Raw SQLite** cannot merge at all ("This replaces everything on this device. It cannot merge two herds.", `HubNativeRestoreSection.tsx:313-315`) and is refused where WASM SQLite is unavailable (`HubBackupPanel.tsx:657-663`).

### Seams

| Seam | Screen / control | File and line |
|---|---|---|
| Export buttons and options | 01 · System Backup → passphrase, sample exclusion, binders, backup buttons | `src/components/hub/HubBackupPanel.tsx:276-338`, `:356-515` |
| Full JSON content and seal | codec | `src/domain/syncAndExports/backupEnvelope.ts:42-128`, `:210-268` |
| JSON export handlers (full, records-only, SQLite, CSV) | hub actions | `src/components/hub/hubBackupJsonActions.ts:62-185` |
| Complete ZIP export | archive handler / builder | `src/components/hub/hubBackupArchiveActions.ts:101-160`; `src/domain/backupArchive/archiveBuilders.ts:125-230` |
| Restore/Merge doors | 02A · Native Restore & Herd CSV | `src/components/hub/HubNativeRestoreSection.tsx:240-315` |
| Encrypted passphrase prompt / refusal | 2A passphrase form | `src/components/hub/HubNativeRestoreSection.tsx:366-438`; `src/components/hub/hubBackupImportActions.ts:239-262` |
| Backup check, replace/merge impact, confirm | 2A inspection panel | `src/components/hub/HubRestoreInspectionPanel.tsx:82-188`, `:279-380` |
| Schema guards and keeper refusal sentences | parser / header | `src/domain/models/helpers/schemaAndSnapshots.ts:18-88`; `src/components/hub/backupSentences.ts:31-190`; `src/domain/workspaceBackupHeader.ts:52-138` |
| ZIP parse (JSON + photos manifest; ignores CSV/binder) | archive reader | `src/domain/backupArchive/parseMerge.ts:75-243` |
| Replace vs Merge install, safety copy, cleanup | store controller | `src/hooks/workspaceStore/backupImportController.ts:137-240`; `src/domain/backupStatus.ts:42-66`; `src/hooks/workspaceStore/useStorePersistence.ts:193-212` |
| Merge rules (settings, species, memo, stamps) | merge engine | `src/domain/syncAndExports/merge.ts:44-155` |
| Fresh-device entry | Getting Started → Import my records | `src/components/gettingStarted/GettingStartedSampleEstimateForm.tsx:58-67` |

---

## 3. Sync folder (keeper "Sync folder for extra backups")

**Important distinction:** the keeper-visible folder is a **backup offload target**, not the multi-device sync panel. Its card is in **01 · System Backup → Local Backups** (`src/components/unifiedBackupVault/UnifiedBackupVaultCards.tsx:94-169`), titled **"Sync folder for extra backups"**, with buttons **Connect Backup Folder**, **Re-authorize Folder**, **Sync Backups Now**, and **Disconnect**. The separate **Sync / Multi-Device** panel and its real delta/folder sync are hidden in the keeper build (see "Hidden sync seams" below).

### What arrives in the folder

- A connected folder gets a subfolder **`pedigree-vault-archive/`** (`src/storage/localSyncFolderHandles/shared.ts:28-38`; `src/storage/localSyncFolderHandles/folderSync.ts:83-115`). Copied files are the OPFS **Local Backups** entries under their own file names: `.vault.zip` files named like `manual-vault-<stamp>-<id>.vault.zip`, `monthly-YYYY-MM-…vault.zip`, `pre-upgrade-…vault.zip`, or `pre-reset-…vault.zip` (`src/storage/opfs/vault.ts:58-77`; all storage tiers set `compressVaultBackups: true` in `packages/engine/src/engine/primitives/deviceCapabilityTiers.ts:120-180`).
- Each `.vault.zip` holds one `vault-backup.json` entry: a `pedigree-vault-backup` envelope (format version 5, `_schemaVersion` 6, metadata, `checksumSha256`, and a full `snapshot`) (`src/domain/backupVault.ts:94-105`, `:353-372`; verification `:422-504`). It includes the same full workspace snapshot content as that Local Backup (records, settings, photos).
- **No passphrase encryption is applied** to these OPFS/vault files. The Section 01 passphrase protects exported `.ZIP`/`.JSON` downloads only; the UI says so (`HubBackupPanel.tsx:332-336`). Anyone who can read the folder can read the Backup Copy, including private notes and photos.
- Copies happen:
  - when the keeper **connects** the folder (flushes existing OPFS backups; `syncBackupFolderActions.ts:100-112`);
  - on **Re-authorize Folder** and **Sync Backups Now** (`syncBackupFolderActions.ts:118-166`);
  - **before Local Backups cleanup** removes expiring entries: `enforceVaultRetention` calls the pre-prune offload; if the folder is missing, permission is not granted, or a write fails, the local copy is retained and a prune warning is shown (`src/storage/opfs/vault.ts:255-307`; `opfsStorage.ts:201-254`).
- It is **not** copied on every edit or every new backup creation. `saveOpfsVaultBackup` itself does not write to the folder; only connect/manual flush and pre-prune offload do (`src/storage/opfs/vault.ts:359-461`).

### How device B uses it

1. B needs access to the same folder by an outside mechanism (cloud-synced drive, shared drive, or removable media). The app does not watch, poll, or auto-import folder contents on B.
2. In B's **Local Backups**, the keeper chooses **Open Backup Copy from Device** → OS file picker (accepts `.zip`) → selects the `.vault.zip` file from `pedigree-vault-archive/` (`src/components/unifiedBackupVault/UnifiedBackupVaultCards.tsx:186-201`; `useUnifiedBackupVaultController.ts:75-121`).
3. The app checks the ZIP magic, size limit, `vault-backup.json`, format tag, and SHA-256 of the snapshot before saving anything; a cut, edited, wrong-kind, or oversized file is refused with "not a whole Backup Copy from this app" and changes nothing (`useUnifiedBackupVaultController.ts:86-118`; `src/domain/backupVault.ts:429-504`; `src/hooks/workspaceStore/importDownloadedBackupCopy.ts:25-44`).
4. The file is imported into B's **Local Backups** and placed in the Restore confirmation row. Restore is **replace-only**, with the notice: "Restoring replaces all records on this device with the backup. It does not merge. A Backup Copy of your current workspace is saved first in Local Backups when there are records to save." (`src/components/unifiedBackupVault/shared.ts:54-56`; `UnifiedBackupVaultList.tsx:48-53`, `:99-132`). B must press **Confirm Restore**.
5. Requirements: A's browser needs `showDirectoryPicker`; where unsupported (e.g. iOS Safari, older Firefox) the card is disabled with a sentence to download manual `.JSON` backups instead (`UnifiedBackupVaultCards.tsx:102-109`; `folderHandles.ts:286-309`). B's button is disabled if OPFS is unsupported (`UnifiedBackupVaultCards.tsx:193-197`). Folder permission can lapse to "Needs re-authorization"; offload then stops until the keeper presses **Re-authorize Folder** (`UnifiedBackupVaultCards.tsx:111-137`; `folderSync.ts:71-80`).

### What is missing

- **No automatic transfer:** no watch, no inbox processing, no notification to B, no manifest/index in the folder beyond the `.vault.zip` files, and no record in B until B manually opens one.
- **No two-way or delta sync:** B's changes never return to A through this folder; A's later edits appear only after another Local Backup is created and either synced manually or pruned. There is no conflict resolution and no merge on B's restore.
- **No encryption** on the folder Backup Copies; no passphrase prompt on open.
- **No source history:** folder files are OPFS Local Backups only — not the source's `pedigree-full-backup-*.json` exports, not CSV, not the browser's rolling IndexedDB fallback entries, and not the source's sync metadata (last synced file/time/error stays in A's browser localStorage). Last-sync status is local only.
- **No retired/other sync routes in the keeper build:** see below.

### Hidden sync seams (why this is not workspace sync)

- In the keeper build, `p2p-sync` and `cloud-sync` are both `HIDDEN` (`src/app/moduleHiderIds.ts:37-38`, `:90-91`). The hub therefore does not show the **Sync / Multi-Device** tab (`src/components/ImportExportHubScreen.tsx:418-435`), and the hidden-omission plan stubs `HubSyncPanel` when both are hidden (`src/app/moduleHiderIds.ts:225-231`). `CloudAppFolderSyncPanel` is rendered only inside `HubSyncPanel` (`src/components/hub/HubSyncPanel.tsx:530`), so it is not reachable in keeper.
- The real folder delta sync functions still exist in storage (`syncWithPickedDirectory`, peer delta merge, shared-folder passphrase; `src/storage/localSyncFolderHandles/folderSync.ts:383-423`; `HubSyncPanel.tsx:148-154`, `:212-330`) but are behind that hidden panel.
- The project's own register records the keeper status: "p2p-sync and cloud-sync are hidden and the Sync panel is stubbed out, so no drain transport is reachable and Cloud App-Folder Sync stays disabled by default" (`src/domain/humanAttentionRegister.data.json:100`, `decision-offline-outbox-drain-or-stop`). Google Drive AppFolder and OneDrive AppRoot transports are built/unit-tested but have no real two-device proof yet (`src/domain/humanAttentionRegister.data.json:52`, `account-oauth-two-device-proofs`).
- Hidden `HubSyncPanel` also holds **"Protect shared sync files with a passphrase"** and **"Merge Peer Delta Files (.JSON)"** / folder sync (`HubSyncPanel.tsx:212-330`); none of those controls appear in the keeper route. Do not promise them to a keeper.

### Where the handoff stops

1. **Folder choice and browser support:** A must pick a folder through `showDirectoryPicker`; unsupported browsers are disabled. B must locate the `.vault.zip` through its OS file picker and must support OPFS.
2. **No automatic pickup:** connecting the folder on B is not the route; pressing **Open Backup Copy from Device** is. The app never reads the folder by itself.
3. **Wrong file kind/size/checksum:** only a whole `.vault.zip` Backup Copy opens; a `.json` full backup goes to 2A instead, and a cut/edited `.vault.zip` stops with the whole-file refusal.
4. **Replace only:** B's existing data is overwritten by a Confirm Restore (safety Backup Copy saved first in B's Local Backups); there is no merge choice on this door.
5. **Timing:** A must have created a Local Backup and copied it (manual **Sync Backups Now**, or a backup pruned with offload). A new edit alone does not update the folder.
6. **Hidden multi-device sync:** there is no keeper UI for live peer sync, cloud App-Folder sync, delta files, or conflict resolution; that handoff cannot be completed in the keeper build.

### Seams

| Seam | Screen / control | File and line |
|---|---|---|
| Sync folder card and explanation | 01 · System Backup → **Sync folder for extra backups** | `src/components/unifiedBackupVault/UnifiedBackupVaultCards.tsx:94-169` |
| Connect / re-authorize / sync now / disconnect actions | card buttons and store actions | `src/components/unifiedBackupVault/UnifiedBackupVaultCards.tsx:128-160`; `src/hooks/workspaceStore/syncBackupFolderActions.ts:100-166` |
| Folder picker and permission | `showDirectoryPicker`, read/write permission, stored handle | `src/storage/localSyncFolderHandles/folderHandles.ts:286-309`; shared keys `src/storage/localSyncFolderHandles/shared.ts:28-38` |
| Copy into folder | `pushBackupPayloadToSyncFolder` → `pedigree-vault-archive/` | `src/storage/localSyncFolderHandles/folderSync.ts:55-117` |
| Pre-prune copy and failure retention | Local Backups retention | `src/storage/opfs/vault.ts:219-313`; `src/storage/opfsStorage.ts:201-254` |
| Vault Backup Copy format/checksum | Backup envelope and verifier | `src/domain/backupVault.ts:94-105`, `:353-372`, `:422-504` |
| Open Backup Copy from Device | Local Backups → **Open Backup Copy from Device** | `src/components/unifiedBackupVault/UnifiedBackupVaultCards.tsx:186-201`; controller `useUnifiedBackupVaultController.ts:75-121` |
| Replace-only confirm and safety copy notice | Local Backups restore row | `src/components/unifiedBackupVault/shared.ts:54-56`; `UnifiedBackupVaultList.tsx:48-53`, `:99-132` |
| Hidden Sync panel / hidden tabs | Import/Export hub tabs and module hider | `src/components/ImportExportHubScreen.tsx:418-435`; `src/app/moduleHiderIds.ts:37-38`, `:90-91`, `:225-231` |
| Hidden delta/folder sync controls | `HubSyncPanel` (stubbed) | `src/components/hub/HubSyncPanel.tsx:148-154`, `:212-330`, `:530` |
| Recorded keeper status and two-device proof gap | Human attention register | `src/domain/humanAttentionRegister.data.json:52`, `:100` |

---

## Plain keeper summary

- **Send one animal's pedigree to another person/device:** export a **Transfer Packet** from the Pedigree screen; on the other device switch to that species, open Import / Export → 02 · Imports, choose **Single-Animal Transfer Packet**, review, tick the safety checkbox, and import. Expect fresh copies (subject Active, ancestors Archived), no private notes or herd records, and no link to existing animals.
- **Move a whole workspace:** download **Complete Backup (.ZIP)** or **Timestamped Full Backup (.JSON)** on A; move the file and passphrase separately; on B choose **Import my records** at setup if new, then 02A **Restore / Replace (.JSON / .ZIP)** for an exact handoff (replaces B, saves a safety copy first) or **Merge (.JSON / .ZIP)** to combine. Check the **Backup check** preview before confirming.
- **Use a folder for extra copies:** **Connect Backup Folder** in Local Backups makes expiring/local Backup Copies copy to `pedigree-vault-archive/` as `.vault.zip` files. To use one on another device, open that `.vault.zip` there with **Open Backup Copy from Device** and confirm the replace-only restore. This is not live sync and the folder files are not passphrase-encrypted.
- **Do not expect** the keeper Sync / Multi-Device panel, automatic two-way sync, or cloud App-Folder sync: they are hidden in this build.

## What was not checked

- No runtime walk or screenshot was taken; all screen wording and behaviour above is read from source on `124e78924`. No test suite or build was run because no app code changed.
- Not covered by this report: the separate CSV import route, the 2B Animal Transfer File composer in detail (noted as a distinct door), and the hidden cloud/p2p sync code beyond the fact that it is unreachable in keeper.
