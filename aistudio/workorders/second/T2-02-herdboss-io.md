<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T2-02H — Herd Boss I/O (Real Export Verification, Multi-ZIP Parity & Bridge Out)

*(Filename kept as `T2-02-herdboss-io.md` for cross-link stability; roadmap `T2-03`; slice prefix `T2-02H-*` distinguishes it from `T2-02-evans-io.md`.)*

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-230`, `IDEA-245` · `FIX-147`, `FIX-112`  
**Gate role:** Required for v4 **`Herd Boss` in + out** gate (goats are the sponsored second species right after rabbits).  
**Hard domain rule:** **Zero invented ADGA / NDGA / AGS / dairy / goat registry rules.** Only map fields actually present in the export and in this app's `Animal` / `BreedingRecord` / `SpeciesProfile` models.

---

## Ground Truth (Verified Paths)

- **Plugin home (see `README.md` §4):** the Herd Boss code lives in `AskKim/pedigree-herdboss` at `src/plugin/src/domain/importers/` (`@askkim/pedigree-herdboss` `0.1.0-alpha.1`), including `herdBossNormalization.ts`, `herdBossSecondaryAndPhotos.ts` and `importerTypes.ts`. `AskKim/A3-5` still has local copies; change both copies together, then bump, publish and re-pin.
- **On disk:**
  - `src/domain/importers/herdBossImporter.ts` (75 lines) — multi-ZIP importer accepting `.zip`, `.csv`, `.tsv`, `.json` (`:44`).
    - Stale comment (`:12–13`) falsely says *"skips binary photos per Phase 1 guardrails"*, contradicting `:46–48` (*"multi-photo animal galleries with automatic storage optimization"* — `FIX-147`, `FIX-112`).
    - Runs 5 steps (`:69–73`): `prepareHerdBossImport` → `importPrimaryTables` → `resolveSireDamReferences` → `importSecondaryRecords` → `stagePhotosAndFinishImport`.
  - `src/components/external-importer/useExternalImporterBindings.tsx` (784 lines) — UI staging/review host for Herd Boss imports.
- **`[PACKED]` (read on `A3-5`):** `src/domain/importers/herdBossTables.ts`, `src/domain/importers/herdBossRunState.ts`, `src/domain/importers/importerTypes.ts`, `src/domain/models.ts` (`formatCountNoun`).

---

## Slice T2-02H-a — Clean Stale Comment & Audit Multi-ZIP Passes (`FIX-147`, `FIX-112`)
**Edit (plugin + A3-5):** `AskKim/pedigree-herdboss` `src/plugin/src/domain/importers/` `herdBossImporter.ts`, `herdBossTables.ts` (if needed), `herdBossRunState.ts` (if needed) and the `AskKim/A3-5` copies + test *(verify/skip comment fix if already done in `first/T1-05d` or `first/T1-12d`)*

1. Fix the contradicting comment in `src/domain/importers/herdBossImporter.ts:12–13` so it matches actual multi-photo staging (`:46–48`).
2. Read `[PACKED]` `src/domain/importers/herdBossRunState.ts` and `src/domain/importers/herdBossTables.ts` on `A3-5`.
3. Verify every mapped Herd Boss table and confirm:
   - Missing or custom `SpeciesProfile` schedules auto-create cleanly without `'Rabbit'` defaults.
   - Binary photo entries match **case-sensitively** (`IDEA-205`) and one corrupt/oversized photo never aborts the whole import.
   - QA column diagnostic report stays privacy-safe (column headers & counts only — zero private names/addresses).
4. **Checkpoint:** Unit test `runHerdBossImport` with synthetic 1-ZIP and 2-ZIP archives covering duplicate IDs, cross-archive Sire/Dam refs, weights, treatments, herd locations, and 2 photos (1 valid, 1 corrupt). Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-02H-b — Real Goat Export Parity Verification (`IDEA-230`)
**Edit (plugin + A3-5):** `AskKim/pedigree-herdboss` `src/plugin/src/domain/importers/herdBossTables.ts` and the `AskKim/A3-5` copy (only if column gaps found) + redacted-header fixture test

1. Inspect real Herd Boss goat export column headers/tables against `herdBossTables.ts`. *(Keep ONLY a synthetic/redacted column-header fixture in tests — **never** commit real breeder personal data!)*
2. Verify field-by-field parity for:
   - Animal ID / tag / EID / tattoo / registration fields (exact casing preserved).
   - Sire / Dam / multi-generation pedigree links & crossbred handling (never drop ancestors).
   - Breedings, singleton/twin/multi-offspring births, weights, treatments (preserve withdrawal `HOLD` where dated), groups/locations.
   - Multi-photo gallery optimization & storage guard warning.
3. Log any genuinely unmapped Herd Boss columns in the privacy-safe QA report so nothing is silently dropped.
4. **Checkpoint:** Assert `table rows in === previewed count === committed count + explicitly-listed skipped rows with plain-language reason`. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-02H-c — Herd Boss → CSV / Backup / Binder Bridge Out
**Edit (A3-5, plus plugin if needed):** Integration round-trip test + any minimal key-cleanup in `src/app/animalProfileSchema.ts` or `AskKim/pedigree-herdboss` `src/plugin/src/domain/importers/herdBossTables.ts` and its `AskKim/A3-5` copy

1. Verify records imported from Herd Boss export cleanly back out through:
   - Full lossless CSV (`T2-01` `src/app/animalCsvConfig.ts`) with exact species, tags, weights + `weightUnit`, and parents.
   - Full JSON backup + restore-preview counts (`FIX-092`).
   - Pedigree print / `Binder` data contract *(do NOT ship `Binder` UI until v4 I/O gate clears)*.
2. Confirm no stray Herd-Boss-only internal keys pollute exports or fail `normalizeAnimalProfileRecord` (`T2-01a`).
3. **Checkpoint:** Automated pipeline test: `Herd Boss fixture` → import → `serializeAnimalProfiles` / CSV export → re-import → zero lost animals, breedings, weights, or treatments. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-02H-d — Singleton vs. Litter Language Check (`IDEA-245`)
**Edit (A3-5, plus plugin if needed):** Herd Boss preview/summary copy in `src/components/external-importer/useExternalImporterBindings.tsx` and/or `AskKim/pedigree-herdboss` `src/plugin/src/domain/importers/herdBossRunState.ts` with its `AskKim/A3-5` copy *(reuse `formatCountNoun` from `@domain/models`; pair with `first/T1-11`)*

1. Check Herd Boss birth/breeding records when `liveCount === 1` (single kid/lamb/calf) vs multi-offspring litter.
2. Ensure import summary, preview rows, and downstream species breeding copy never print broken plurals (`"1 live kids"`, `"1 hatchs"`) or rabbit-only `"litter"` wording for singleton-birthing species (use `formatCountNoun` from `@domain/models`).
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:naming
   ```
   Visually inspect the Herd Boss multi-ZIP review screen at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Inventing ADGA / NDGA / AGS / dairy milk-test rules or registry validations.
- Committing real breeder personal data (names, emails, addresses, private herds) into the repo.
- Changing `Evans` XML writer (see [`T2-02-evans-io.md`](T2-02-evans-io.md) / `hq-j-evans-xml-tags`).
- Shipping `Binder` UI before the v4 I/O gate clears.

## Done When

- Stale photo-skip comment is fixed; 1-ZIP & 2-ZIP imports handle corrupt photos and case-sensitive IDs cleanly without `'Rabbit'` defaults.
- Redacted-header goat fixture confirms row-count parity and privacy-safe unmapped-column reporting.
- Herd Boss → import → lossless CSV / JSON backup → re-import loses zero animals, breedings, weights, or treatments.
- Singleton (`1 kid/lamb/calf`) vs multi-offspring wording uses `formatCountNoun` cleanly.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
