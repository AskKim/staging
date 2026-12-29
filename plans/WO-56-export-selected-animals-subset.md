# WO-56: Quick "Export Selected Animals Only" (Subset Backup / Share)

- **Status:** Open | **Source:** Brainstorm `#60`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Allow keepers to export a **selected subset** of animals (ticked rows in `HerdBulkActionBar`, or a chosen breed/bloodline inside `ImportExportHubScreen`) **plus their linked ancestor trees** instead of only the entire workspace or a single animal.

## Read first
1. `src/components/herd/HerdBulkActionBar.tsx` (lines 1–120 + grep export / print actions)
2. `src/components/ImportExportHubScreen.tsx` (grep export / backup handlers)
3. `src/domain/backupArchive.ts` (grep snapshot / JSON export shape)

## Do NOT
- Do NOT drop ancestor records needed for the selected animals' pedigrees (include linked `sireId`/`damId` chain safely with cycle protection).
- Do NOT overwrite or mutate the live herd.
- Do NOT leak sample-only flags silently — keep sample flags intact on exported animals.

## Spec
- **Pure helper `src/domain/subsetExport.ts`:**
  - `collectAnimalSubsetWithAncestors(allAnimals, selectedIds, maxGenerations?)` using a visited `Set` (cycle-safe, deterministic sort).
  - Returns `{ animals, includedAncestorCount, missingAncestorIds }`.
- **UI:**
  - `HerdBulkActionBar.tsx`: add **Export Selected** button opening a concise preview modal/panel showing `X selected + Y ancestors` and **Download JSON Subset** (option to include or omit photos to keep file small).
  - `ImportExportHubScreen.tsx`: add **Export Subset (Breed / Selection)** picker reusing the same helper.

## Slices
- **Slice A:** Create `src/domain/subsetExport.ts` + Vitest tests (cycle safety, missing ancestor reporting, sample flag preservation, zero selected).
- **Slice B:** Wire **Export Selected** in `HerdBulkActionBar.tsx` and subset picker in `ImportExportHubScreen.tsx`.

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on toggles; `role="status"` `aria-live="polite"` confirmation with exact exported counts; `Escape` closes preview and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): tick 2 animals with shared sire → preview shows `2 selected + N ancestors`, downloaded JSON parses cleanly and contains zero unrelated animals.
- [ ] Cycle-safe ancestor walk  [ ] Missing IDs reported honestly  [ ] Sample flags preserved  [ ] Live data untouched.

## Stop if
Existing backup importer cannot read subset JSON without replacing the whole herd — label the file clearly as a portable subset share/JSON and add a short warning inside the preview.
