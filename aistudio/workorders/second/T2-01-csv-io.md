<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T2-01 — CSV I/O (Lossless Full Schema, Simple Roster, Litters & Round-Trip)

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-263`, `IDEA-194`, `IDEA-202`, `IDEA-210`, `IDEA-085`, `IDEA-171`, `IDEA-208` · `FIX-162` (**HIGH**), `FIX-112`, `FIX-023`  
**Linked calls (NOT in WO):** `call-a10-memo-notes`, `call-d1-cull-kind-column`  
**Gate role:** Required for v4 **`CSV` in + out** gate.

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/app/animalProfileSchema.ts` (170 lines) — `normalizeAnimalProfileRecord` (`:62–110`) rebuilds only 25 fields (+ `archived`, `ownershipType`, `_rev`), silently stripping all other `Animal` fields; hardcodes `fallbackSpecies = 'Rabbit'` (`:64, 114, 144`); error says `'tattoo/ear ID'` (`:120`).
  - `src/app/animalCsvConfig.ts` (300 lines) — imports 20 fields including `weightUnit` (`:25–45`), **exports only 19 columns** (`:277–297`, omitting `weightUnit`, exit/sale/death/cull/custom/microchip fields); hardcodes `'Rabbit'` (`:188`); `birthDateIso` aliases (`:103`) miss `kidded`, `lambed`, `farrowed`, `foaled`, `calved`, `hatched`; `sireId`/`damId` aliases (`:129, 134`) miss `stallion`/`mare`, `boar`/`sow`, `rooster`/`hen`, `billy`/`nanny`.
  - `src/domain/importers/csvPedigreeImporter.ts` (619 lines) — ZIP photo matching (`:395`) splits only on `[_\s]+` (misses `T12-side.jpg`); JSON warning (`:182`) says `"nested sire/dam objects"`; `.htm`/`.html` skipped (`:496`).
  - `src/components/breeding/KindlingCsvImportCard.tsx` (258 lines) — previews rows + sample-parent warning + skip/import choice (`:197–226`); `:153` says `"Both parents must already be in the herd."` (`IDEA-085`); label/size drift (`FIX-023`).
  - `src/components/external-importer/ownHerdRosterExport.ts` (27 lines) — detects own Herd CSV via `isHerdRosterCsvHeaders` (`@domain/csvExport`).
  - `src/components/ImportExportHubScreen.tsx` (682 lines), `src/components/hub/HubBackupPanel.tsx` (711 lines), `src/components/hub/backupSentences.ts` (`:188–189` uppercase `.HTM`/`.HTML`), `src/components/external-importer/useExternalImporterBindings.tsx` (784 lines), `src/components/mileageTax/useMileageTaxPanelActions.ts` (`:147` CSV export).
- **`[PACKED]` (read on `A3-5`):** `src/domain/csvExport.ts`, `src/domain/importers/csvPedigreeRowReader.ts`, `src/domain/importers/kindlingCsvImport.ts`, `src/domain/models.ts`.

---

## Slice T2-01a — Lossless `AnimalProfile` Schema (`FIX-162`, `IDEA-263`)
**Edit (1–2 files):** `src/app/animalProfileSchema.ts` + matching test file *(read `[PACKED]` `src/domain/models.ts` first; verify/skip lines already fixed in `first/T1-04c`)*

1. Read full `Animal` interface in `[PACKED]` `src/domain/models.ts` on `A3-5`.
2. Update `normalizeAnimalProfileRecord` (`src/app/animalProfileSchema.ts:62–110`) to preserve **every** `Animal` field (explicitly map all schema fields or safely preserve unknown/optional fields — zero silent drops).
3. Remove silent `'Rabbit'` defaults (`:64, 114, 144`) so multi-species records never invent `'Rabbit'`. Update `:120` to species-neutral ID wording (`name or ID/tag/tattoo`).
4. **Checkpoint:** Add/run round-trip test with every optional `Animal` field populated (sale, exit, death, cull, microchip, custom fields, `_rev`, `archived`, `ownershipType`) → `serializeAnimalProfiles` → `deserializeAnimalProfiles` → deep-equal. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-01b — Full + Simple Roster CSV Round-Trip (`FIX-162`, `IDEA-263`)
**Edit (2–3 files):** `src/app/animalCsvConfig.ts`, `src/domain/csvExport.ts` `[PACKED]` (if needed), `src/components/external-importer/ownHerdRosterExport.ts` *(verify/skip lines already fixed in `first/T1-04c`)*

1. Inspect `[PACKED]` `src/domain/csvExport.ts` and `src/components/external-importer/ownHerdRosterExport.ts` so `isHerdRosterCsvHeaders` stays in sync with added columns.
2. Add `weightUnit` and remaining lossless `Animal` fields to `createAnimalCsvExportSchema` (`src/app/animalCsvConfig.ts:277–297`) and `ANIMAL_CSV_FIELDS` (`:25–45`), keeping **Simple Roster CSV** and **Full Lossless CSV** cleanly separated if both exist.
3. Expand species-neutral aliases in `src/app/animalCsvConfig.ts`: `birthDateIso` (`:103`) add `kidded`, `lambed`, `farrowed`, `foaled`, `calved`, `hatched`; `sireId` (`:129`) add `stallion`, `boar`, `rooster`, `billy`; `damId` (`:134`) add `mare`, `sow`, `hen`, `nanny`; keep `name` (`:54`) neutral. Remove `'Rabbit'` default (`:188`).
4. **Do NOT decide** `Memo` vs `Notes` (`call-a10-memo-notes`) or `Cull_Kind` (`call-d1-cull-kind-column`) — keep existing header behavior until owner answers.
5. **Checkpoint:** Export → re-import test preserves exact weights + `weightUnit`, species, case-sensitive IDs, parents, and all optional fields with zero silent drops. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-01c — Hyphenated ZIP Photos & Clean Jargon (`FIX-112`, `IDEA-202`, `IDEA-208`)
**Edit (1–2 files):** `src/domain/importers/csvPedigreeImporter.ts` + matching test *(verify/skip lines already fixed in `first/T1-12d`)*

1. At `src/domain/importers/csvPedigreeImporter.ts:395`, accept hyphenated delimiters alongside underscores/spaces (`T12-side.jpg`, `AB4-01.jpg`) while preserving **exact case-sensitive** ear-ID/tattoo matching (`IDEA-205`).
2. Replace `"nested sire/dam objects"` (`:182`) with plain English (e.g., parent links saved as text instead of full records).
3. Keep `.htm`/`.html` skipped (`:496` — do NOT add a generic HTML table scraper) and keep magic-byte validation (`IDEA-208`).
4. **Checkpoint:** Test ZIP with `T12-side.jpg`, `AB4-01.jpg`, `a12_front.jpg`, and a renamed non-image file (safely rejected). Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-01d — Litter / Kindling CSV Bridge (`IDEA-085`, `FIX-023`)
**Edit (2 files):** `src/domain/importers/kindlingCsvImport.ts` `[PACKED]`, `src/components/breeding/KindlingCsvImportCard.tsx` *(verify/skip overlap with `first/T1-11d` `FIX-150` and `first/T1-15e` `FIX-023`)*

1. Read `[PACKED]` `src/domain/importers/kindlingCsvImport.ts` on `A3-5`.
2. Support **placeholder/stub parent creation** (explicitly marked as placeholder / `needsAttention`, never silently invented as confirmed stock) when a row references a missing sire/dam — or offer an explicit preview choice (`Create placeholder parent` vs `Skip row`), updating `KindlingCsvImportCard.tsx:153` copy to match.
3. Keep sample-parent warning and skip/import buttons intact (`KindlingCsvImportCard.tsx:197–226`).
4. Ensure `KindlingCsvImportCard.tsx` meets `min-h-[44px]` desktop/mobile target floor and clean labels (`FIX-023`).
5. **Checkpoint:** Unit test litter CSV with (a) both parents present, (b) missing retired sire, (c) duplicate row, (d) sample parent. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-01e — Hub Copy, Reload Recovery & Mileage CSV Guard (`IDEA-194`, `IDEA-210`, `IDEA-171`)
**Edit (4–5 files):** `src/components/ImportExportHubScreen.tsx`, `src/components/hub/HubBackupPanel.tsx`, `src/components/hub/backupSentences.ts`, `src/components/external-importer/useExternalImporterBindings.tsx`, `src/components/mileageTax/useMileageTaxPanelActions.ts` *(verify/skip items already fixed in `first/T1-06d` `FIX-105`, `T1-12a` `FIX-106`, `T1-12f` `FIX-117`, `T1-11i` `FIX-089`)*

1. In `src/components/ImportExportHubScreen.tsx` & `src/components/hub/HubBackupPanel.tsx`: ensure **`"CSV is NOT a full backup"`** is visibly rendered (never hover-only `title`), drop internal codes/unshipped competitor names (`FIX-105`, `FIX-106`), and point pre-upgrade errors to `Rescue Toolbox`.
2. In `src/components/external-importer/useExternalImporterBindings.tsx` (`FIX-117`, `IDEA-210`): clear stale zero-byte placeholders when re-picking after reload; filter `breedings`, `careLogs`, `tasks`, and `conflicts` when a likely-match animal is skipped; scope `reviewDraftKey` to workspace/platform.
3. In `src/components/hub/backupSentences.ts:188–189`: lowercase display extensions (`.html`/`.htm`) without altering actual filenames (`IDEA-205`).
4. In `src/components/mileageTax/useMileageTaxPanelActions.ts:147`: wrap `downloadTextFile(...)` CSV export in `try/catch` with user-visible error feedback (`IDEA-171`).
5. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:naming
   ```
   Visually inspect the `Import / Export` hub at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Changing `Memo`/`Notes` semantics (`call-a10-memo-notes`) or adding `Cull_Kind` (`call-d1-cull-kind-column`).
- Evans XML writer changes (see [`T2-02-evans-io.md`](T2-02-evans-io.md) / `hq-j-evans-xml-tags`).
- Generic `.htm`/`.html` pedigree chart scraping.
- Turning CSV into a replacement for full JSON/SQLite backup.

## Done When

- Full `Animal` round-trip (`serializeAnimalProfiles` + Full Lossless CSV) drops zero fields and preserves exact weights/units and case-sensitive IDs.
- Hyphenated ZIP photos match case-sensitively; non-image files are rejected by magic bytes.
- Litter CSV handles missing parents via explicit preview choice without silently inventing confirmed stock.
- `"CSV is NOT a full backup"` is visibly rendered; reload placeholders clear cleanly; Mileage CSV export handles errors safely.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
