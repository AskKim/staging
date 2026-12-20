# Findings — unlanded shared breeding due-date check (2026-12-19 triage)

**Topic:** one shared breeding date check so the typed due date, the ultrasound estimate and the computed estimate cannot disagree.

**Branches:** `failed-1797117143000-baf844964` (the change), `failed-1797117374000-a75228519` and `failed-1797117766000-a75228519` (same change plus walk screenshots/plan notes).

**Base date:** 2026-12-12; not landed on `origin/main` `465a894ad` (2026-12-20).

## What the branch did

- Added to `src/domain/models/breedingDateRules.ts`: `BREEDING_DATE_MISSING_MESSAGE`, `DUE_BEFORE_KINDLING_MESSAGE`, `BreedingDateFacts`, `breedingDateImpossibility()`, `isDueDatePossible()` and `dueDateImpossibility()`.
- Routed the litter outcome dialog, the save guard and the breeding store's computed due-date estimate through that one check.
- Added tests in `src/domain/models/__tests__/breedingDateValidation.test.ts` (+65 lines).

## Files touched (main branch, 5 files +184/-32)

- `src/domain/models/breedingDateRules.ts`
- `src/domain/models/__tests__/breedingDateValidation.test.ts`
- `src/components/breeding/LitterOutcomeModal.tsx`
- `src/components/breeding/useBreedingBindings.tsx`
- `src/hooks/workspaceStore/useBreeding.ts`

Plus on the two companion branches: `out/us-390.png`, `out/us-1280.png`, and a two-line `docs/plans/workorder-first-run-walk-fixes.yaml` note.

## Current state of main

Main has the older two checks only (`kindlingBeforeBreedingError`, `dueBeforeBredError`) and later added future-kindling and weaning-before-kindling checks (`9e951d805`, `02379da63`). It does not have the shared impossibility helper, the due-before-kindling rule, the missing-bred-date guard, or the computed-estimate guard. This work is still unlanded.

## Why it was not ported now

Medium-sized behaviour change across a modal, a save guard and the store; the later `KINDLE-DIALOG-2` and pre-birth-date landings changed the same breeding files, so it needs a fresh read and a red-first test pass, not a blind patch.

## Next job

1. Read `src/domain/models/breedingDateRules.ts` and the three callers on fresh main.
2. Add the shared check and tests first; confirm the due-before-kindling and missing-bred-date cases fail before the change.
3. Check the changed litter dialog in the browser at 390 px and 1280 px.
4. Run `npm run verify:gates` and `npm run build`; land through the merge train.
