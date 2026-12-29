# WO-79: Guided "Wean & Split Litter" Wizard

- **Status:** Open | **Source:** Brainstorm `#29`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add an optional compact **Wean & Split Litter** table mode inside `LitterOutcomeModal.tsx` where keepers mark each kit as **Keep**, **For Sale**, or **Growout**, set sex, provisional variety, cage, and optional ID in one pass—creating/updating kit records smoothly in one batch.

## Read first
1. `src/components/breeding/LitterOutcomeModal.tsx` (grep `outOffspringDrafts` / `outWeanedDateIso`)
2. `src/components/breeding/useBreedingOutcomeModal.ts` (grep `buildLitterDraftRows` / `submitOutcome`)

## Do NOT
- Do NOT break existing litter survival math, parent links, or `WO-21` Name Theme Helper.
- Do NOT duplicate already-saved litter kits when saving twice (match existing kit indices cleanly).
- Do NOT silently overwrite keeper-typed names or tattoos.

## Spec
- **Pure helper `src/domain/weanSplitPlan.ts`:**
  - Types: `KitDisposition = 'keep' | 'for-sale' | 'growout'`.
  - `summarizeWeanSplit(rows)` returning exact counts per disposition + sex breakdown.
- **UI inside `LitterOutcomeModal.tsx`:** compact toggle **Wean & Split View** (shown when `outOffspringDrafts.length > 0` and status is `Weaned` or toggle opened) adding disposition pill select (`Keep` / `For Sale` / `Growout`) and optional provisional variety/cage summary strip before saving.

## Slices
- **Slice A:** Add `weanSplitPlan.ts` + Vitest tests (totals math, status mapping, zero rows, duplicate-safe counts).
- **Slice B:** Wire compact disposition picker + summary bar into `LitterOutcomeModal.tsx` (preserving `WO-21` helper right above it).

## A11y (delta from WO-COMMON)
- Explicit `aria-label` on every row control; `min-h-11` controls; clean stacked card layout at `360px` (zero forced wide table overflow); live summary count via `role="status"` `aria-live="polite"`.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): mark 2 kits `Keep`, 2 `For Sale`, 1 `Growout` → summary shows `2 / 2 / 1`, saves cleanly with zero duplicate kits and `WO-21` still works.
- [ ] Zero duplicate kits  [ ] Summary math exact  [ ] Works alongside WO-21  [ ] Zero overflow at `360px`.

## Stop if
Persisting disposition requires modifying breeding/animal schemas and triggers `check:schema-change-bump` — map `For Sale`/`Keep` onto existing `status` values and note `Growout` in notes cleanly until schema review.
