# WO-80: Foster-Kit Tracking Between Simultaneous Litters

- **Status:** Open | **Source:** Brainstorm `#64`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Extend fostering tracking inside `LitterOutcomeModal.tsx` with an optional **Linked Nurse / Genetic Dam** selector when two females give birth close together, so **genetic parents** stay accurate on pedigrees while **nursing load** stays accurate for barn checks.

## Read first
1. `src/components/breeding/LitterOutcomeModal.tsx` (grep `outFostered` / `Fostered`)
2. `src/domain/models/breedingDateRules.ts` (grep foster)

## Do NOT
- Do NOT overwrite a kit's genetic `damId` or `sireId` when marking a foster nurse dam!
- Do NOT alter existing signed `fosteredCount` math (`+` in, `−` out).
- Do NOT list unrelated species or males as foster nurse candidates.

## Spec
- **Pure helper `src/domain/fosterPairing.ts`:**
  - `findEligibleFosterDams(breedingRecords, animals, currentRecord, windowDays = 10)` using pure UTC date math (same species, active female, gave birth within ±10 days, excluding current dam).
  - `formatFosterSummary({ fosteredCount, nurseDamName, geneticDamName }): string`.
- **UI inside `LitterOutcomeModal.tsx`:** when `Number(outFostered) !== 0`, reveal a calm optional **Foster Pair (optional)** picker showing eligible recent mothers + plain-English note confirming genetic parents stay unchanged on pedigrees.

## Slices
- **Slice A:** Add `fosterPairing.ts` + Vitest tests (±10d UTC window, same species only, excludes self, summary wording).
- **Slice B:** Wire optional **Foster Pair** picker inside `LitterOutcomeModal.tsx` (storing note/metadata cleanly).

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on nurse dam selector; `min-h-11` controls; plain-English pedigree-safety note paired with the control.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): enter `+2` fostered → optional picker lists recent same-species mothers; kit genetic `damId` stays untouched.
- [ ] Genetic parents never altered  [ ] Existing `+/-` math preserved  [ ] ±10d UTC window  [ ] Same-species scoped.

## Stop if
Adding `fosterDamId` to `BreedingRecord` triggers `check:schema-change-bump` — persist the linked foster pair cleanly inside a structured note line and log in `humanAttentionRegister.ts`.
