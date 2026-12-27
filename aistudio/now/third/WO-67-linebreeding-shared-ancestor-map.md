# WO-67: Interactive "Linebreeding Map" Highlighting Shared Ancestors

- **Status:** Open | **Source:** Brainstorm `#74`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
When an ancestor appears more than once inside a 4–8 generation tree in `PedigreeCanvas.tsx`, mark it with a distinct **pattern/stripe + soft color indicator** and let tapping one copy dim unrelated nodes while highlighting every branch it appears in (with a summary like *"3× on Sire, 1× on Dam"*).

## Read first
1. `src/components/pedigree/PedigreeCanvas.tsx` (lines 1–120 + grep ancestor / duplicate / repeated)
2. `src/components/pedigree/PedigreeControlsPanel.tsx`

## Do NOT
- Do NOT rely on color alone — pair every repeated ancestor highlight with a distinct label/symbol badge (e.g., `A`, `B`, `×2`).
- Do NOT hang or loop infinitely on cyclic pedigree graphs (use visited-path recursion cap).
- Do NOT alter COI math.

## Spec
- **Pure analyzer `src/domain/linebreedingMap.ts`:**
  - `analyzeRepeatedAncestors(rootId, animalsById, maxGenerations)` returning repeated ancestor IDs, assigned slot index/badge (`A`, `B`, `C`…), sire-side count, dam-side count, and all matching slot keys.
- **UI in `PedigreeCanvas.tsx`:**
  - Toggle button **Linebreeding Map** (plus tap-to-highlight any repeated ancestor card; `Clear highlight` / `Escape` clears selection).
  - Compact legend strip summarizing repeated ancestors with exact counts (`"3× Sire · 1× Dam"`).

## Slices
- **Slice A:** Add `linebreedingMap.ts` + Vitest tests (sire+dam cross counts, cycle protection, 8-gen cap, zero repeats).
- **Slice B:** Wire badges, dimming/highlighting, legend strip, and `Escape` clear in `PedigreeCanvas.tsx`.

## A11y (delta from WO-COMMON)
- Non-color badges (`A`, `B`, `×3`); keyboard-focusable node buttons (`aria-pressed`); `role="status"` `aria-live="polite"` announcement on selection; `Escape` clears.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:a11y-keyboard && npm run verify:reflow && npm run build`
Browser (`360px` + `1280px`): open linebred animal → repeated ancestors show badges + legend; tap one → matching branches highlight and unrelated dim.
- [ ] Not color-only  [ ] Cycle-safe  [ ] Exact Sire/Dam branch counts  [ ] Escape clears highlight.

## Stop if
`PedigreeCanvas` uses a fixed generation renderer beyond 4 gens — honor whatever `maxGenerations` it supports today cleanly.
