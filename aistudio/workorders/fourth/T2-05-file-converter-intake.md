<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T2-05 — Zero-Setup File Converter, `incomingFile` Triage Drawer & Smart Routing

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-272`, `IDEA-288`, `IDEA-208` · `FIX-114`, `FIX-115`, `FIX-118`, `FIX-119`, `FIX-172`  
**Linked HQ (NOT in WO):** `hq-j-evans-xml-tags` *(keep `<Wool>` parked/empty inside Evans export)*.  
**Depends on:** [`../second/T2-01-csv-io.md`](../second/T2-01-csv-io.md) (`FIX-162` lossless `AnimalProfile` schema) and [`../second/T2-04-calendar-ics-io.md`](../second/T2-04-calendar-ics-io.md) (`T2-04a` `.ics`/`.cal` magic sniff).

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/app/ports/incomingFile.tsx` (495 lines) — `:102` restricts `IncomingKind` to `'json' | 'zip' | 'sqlite'` only (refuses `.csv`, `.xml`, `.ged`, `.ics`, `.cal`); `:106, 136, 153` emit generic `"Incoming file ... was refused"`; already provides `hasJsonMagic`, `hasZipMagic`, `validateSqliteFileHeader`, `validateUploadFileSize`, and `:114` lowercase extension check.
  - `src/components/hub/hubBackupMessages.ts` (86 lines; `:59–66` `sniffBackupBytes`), `src/components/hub/backupSentences.ts` (**ON DISK** — NOT `src/app/backupSentences.ts`!), `src/components/hub/useHubImportUnits.ts` (198 lines, `:68`).
  - `src/components/external-importer/externalImporterMessages.ts` (159 lines), `src/components/external-importer/externalImporterStaging.ts` (122 lines, `:72` extension-only `.zip` check), `src/components/external-importer/ImportPreviewSection.tsx` (290 lines, `:101`).
  - `src/components/ImportExportHubScreen.tsx` (682 lines), `src/components/GettingStartedScreen.tsx` (867 lines).
  - `src/domain/importers/evans/evansWriter.ts` (139 lines), `src/domain/importers/evans/evansImporter.ts` (37 lines), `src/domain/importers/csvPedigreeImporter.ts` (619 lines), `src/domain/importers/herdBossImporter.ts` (75 lines).
- **Verify on `A3-5`:** `public/manifest*`, Android/Tauri file-association manifests (`IDEA-288`).

---

## Slice T2-05a — Content-Sniffed Wrong-Door Routing (`IDEA-208`, `FIX-114`, `FIX-118`, `FIX-119`)
**Edit (4–5 files):** `src/components/external-importer/externalImporterStaging.ts`, `src/components/hub/useHubImportUnits.ts`, `src/components/external-importer/externalImporterMessages.ts`, `src/components/hub/backupSentences.ts`, `src/components/external-importer/ImportPreviewSection.tsx` *(verify/skip items already done in `first/T1-12e` `FIX-114`/`FIX-118`/`FIX-119`)*

1. Reuse `sniffBackupBytes` (`src/components/hub/hubBackupMessages.ts:59–66`) inside `src/components/external-importer/externalImporterStaging.ts:72` (`FIX-118`) and `src/components/hub/useHubImportUnits.ts:68` — never rely on file extensions alone.
2. In `src/components/external-importer/externalImporterMessages.ts` & `src/components/hub/backupSentences.ts` (`FIX-114`): replace the false `"is a damaged Backup Copy"` message when a file merely matches `BACKUP_COPY_NAME`, remove `2A`/`2B` dev shorthand & jargon, and offer a calm 1-tap handoff to the right door (`Restore Backup` vs `Import Records`).
3. In `src/components/external-importer/ImportPreviewSection.tsx:101` (`FIX-119`): stop detecting starter templates solely by filename regex, and fix fragile `split('/')` JSX.
4. **Checkpoint:** Test feeding a renamed `.json` backup into `Import Records`, a renamed `.csv` into `Restore Backup`, and a non-ZIP file renamed `.ZIP` — each routes or explains calmly with zero crash. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-05b — Expand `incomingFile.tsx` Formats & Plain Refusal Copy (`FIX-172`, `IDEA-288`)
**Edit (1–3 files):** `src/app/ports/incomingFile.tsx` + web/Android/Tauri manifest check on `A3-5` + unit test *(verify/skip lines already done in `first/T1-04d` `FIX-172`)*

1. In `src/app/ports/incomingFile.tsx:102–155`:
   - Expand `IncomingKind` beyond `'json' | 'zip' | 'sqlite'` to include `.csv`, `.xml`, `.ged` (verify decoders on `A3-5`), and `.ics` / `.cal` (magic-sniff `BEGIN:VCALENDAR` — matches `second/T2-04a`).
   - Never force-lowercase actual file paths/names (`IDEA-205` — ear tags are case-sensitive); keep lowercase only on the extension check (`:114`).
   - Replace generic `"was refused"` (`:106`) with calm plain-English guidance naming the file and confirming nothing in the herd was changed.
2. Check web manifest (`file_handlers`/`share_target`) and Android/Tauri manifests on `A3-5` so allowed extensions align (note iOS Safari web PWA limitation honestly in copy where relevant).
3. **Checkpoint:** Unit tests for valid/spoofed `.json`, `.zip`/`.ZIP`, `.sqlite3`, `.csv`, `.xml`, `.ics`, `.cal`, and oversized files. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-05c — Calm Zero-Overwrite Incoming Triage Drawer (`IDEA-288`)
**Edit (2–3 files):** New incoming triage drawer component (using `DialogShell` + `useAccessibleDialog`), wired from `src/app/ports/incomingFile.tsx` / app host + test

1. When `incomingFile.tsx` accepts a file, open a **zero-overwrite Triage Drawer** showing file name, plain-English type, and file size with 3 clear choices (`min-h-[44px]`):
   - **`Inspect / Preview Only`** (never touches live herd)
   - **`Convert to Another Format`** (hands off to Slice `T2-05d`)
   - **`Restore or Import…`** (routes to `Import / Export` or `Rescue Toolbox` with preview first)
2. Ensure the drawer works cleanly on a fresh/empty install (zero crashes, zero automatic overwrite).
3. **Checkpoint:** Test Escape/back dismissal leaves live storage untouched; run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-05d — Zero-Setup Community File Converter (`IDEA-272`)
**Edit (3–4 files):** New pure in-memory converter helper + panel, `src/components/ImportExportHubScreen.tsx`, `src/components/GettingStartedScreen.tsx` + zero-write unit test

1. Build a pure in-memory conversion runner wrapping `csvPedigreeImporter.ts`, `herdBossImporter.ts`, `evansImporter.ts`, and `evansWriter.ts` (honor `hq-j-evans-xml-tags` and keep `<Wool></Wool>` empty!) returning a temporary `WorkspaceSnapshot` **with zero writes to `IndexedDB`/`OPFS`**.
2. Add a 3-step **`Quick File Converter (Won't Touch Your Herd)`** panel inside `src/components/ImportExportHubScreen.tsx` (+ a quiet `"Only converting a file today?"` link on `src/components/GettingStartedScreen.tsx` Step 3):
   - Step 1: Drop any supported file (magic-byte inspected).
   - Step 2: Plain summary (*"Found X records — nothing saved to your device"* + honest list of skipped/parked fields).
   - Step 3: Download clean `.csv`, printable sheets/`Binder` PDF *(hidden when module off via `isAppRouteEnabled`)*, transfer packet, or Evans export *(honestly noting parked fields)*.
3. Show a calm size warning before holding large photo-heavy archives in RAM on Tier 1 phones, and clear the temporary memory buffer on close/cancel.
4. **End-of-WO Check:** Automated test asserting `IndexedDB`/store write count is **`0`** during a full converter run; then run:
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:a11y-targets
   ```
   Visually inspect both the Triage Drawer and Quick File Converter at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Changing `evansWriter.ts` XML tags before real sample verification (`hq-j-evans-xml-tags`).
- Building a non-Evans `.htm`/`.html` pedigree chart importer.
- Any sales/upsell pressure in the converter UI.

## Done When

- Spoofed or wrong-door files route calmly by magic bytes (never extension alone) with zero false `"damaged Backup Copy"` copy.
- `incomingFile.tsx` accepts `.json`, `.zip`, `.sqlite`, `.csv`, `.xml`, `.ged`, `.ics`, and `.cal` (magic-sniffed) with plain refusal messages and opens the zero-overwrite 3-choice Triage Drawer.
- `Quick File Converter` runs 100% in memory with automated proof of `0` database writes and clears RAM on close.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
