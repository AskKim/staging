# WO-74: Breed-Standard Senior Weight Range Checker

- **Status:** Open | **Source:** Brainstorm `#66`
- **Bucket:** `Now` (owner-approved — build directly, no extra approval pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Compare an animal's latest weight inside `AnimalProfileView.tsx` against optional user-editable breed min/max weight bounds (seeded only where `arbaBreeds.ts` already has verified numbers) and show a calm text badge: **In Range**, **Under Min**, or **Over Max**.

## Read first
1. `src/domain/arbaBreeds.ts` (grep weight / min / max / senior)
2. `src/components/herd/AnimalProfileView.tsx` (grep weight)

## Do NOT
- Do NOT flip `shows` visibility in `contentPluginManifest.ts`.
- Do NOT fabricate breed standard weights where `arbaBreeds.ts` doesn't define them (leave blank and let keeper enter custom bounds).
- Do NOT misinterpret `9#5` vs `9.5` — reuse existing `parseWeightInputToGrams` / `formatWeight`.

## Spec
- **Pure helper `src/domain/weightRangeCheck.ts`:**
  - `evaluateWeightAgainstBounds({ weightGrams, minGrams, maxGrams }): { status: 'in-range' | 'under' | 'over' | 'no-bounds' | 'no-weight'; deltaGrams: number }`
  - Safe `try/catch` `localStorage` helper for user-editable per-breed overrides.
- **UI in `AnimalProfileView.tsx`:** quiet text + icon badge next to latest weight when bounds exist (never color alone), plus tiny collapsible **Edit Breed Range** link saving custom bounds cleanly.

## Slices
- **Slice A:** Add `weightRangeCheck.ts` + Vitest tests (exact min/max boundary, under/over deltas, no-bounds, no-weight) + wire badge and custom override editor in `AnimalProfileView.tsx`.

## A11y (delta from WO-COMMON)
- Text + icon badge (never color-only); explicit `<label htmlFor>` on min/max inputs; `min-h-11` controls; `role="status"` `aria-live="polite"` on save.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): animal below/inside/above bounds shows exact plain-English delta; works cleanly with `shows` hidden.
- [ ] Zero fabricated standards  [ ] Decimal + `#` weights preserved  [ ] Works with `shows` hidden  [ ] Not color-only.

## Stop if
`arbaBreeds.ts` has no weight bounds for the active breed — show the optional user-editable inputs cleanly with zero guessed defaults.
