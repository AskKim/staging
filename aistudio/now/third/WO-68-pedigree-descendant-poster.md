# WO-68: Printable "Pedigree Family Tree Poster" (Descendant View)

- **Status:** Open | **Source:** Brainstorm `#94`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a forward **Descendant Chart** view (*Foundation Animal → Sons/Daughters → Grandkids*, with show/GC markers when present) launched from `PedigreeOffspringStrip.tsx` and printable via `PrintPreviewModal.tsx` so keepers can celebrate a foundation buck or brood doe's legacy.

## Read first
1. `src/components/pedigree/PedigreeOffspringStrip.tsx` (lines 1–120)
2. `src/components/PrintPreviewModal.tsx`

## Do NOT
- Do NOT loop infinitely on malformed cyclic parent links (strict ancestor visited set per branch + depth cap 4).
- Do NOT hide archived/deceased descendants by default (show muted status text like `(Deceased)` / `(Archived)` so legacy stays accurate — with optional Active-only filter).
- Do NOT require hidden modules (`shows`, `e-legs`) to render.

## Spec
- **Pure tree builder `src/domain/descendantTree.ts`:**
  - `buildDescendantTree(rootId, allAnimals, { maxDepth, includeArchived })` returning nested nodes with generation depth, totals (`children`, `grandchildren`, `totalDescendants`), and cycle-guard flag.
- **UI:**
  - **Descendant Poster** button in `PedigreeOffspringStrip.tsx` (when offspring > 0) opening `PrintPreviewModal` with clean collapsible/print-friendly indented chart layout + optional GC/show-win badge if present on record.

## Slices
- **Slice A:** Add `descendantTree.ts` + Vitest tests (depth cap, cycle guard, active-only filter, totals count including multi-gen).
- **Slice B:** Wire **Descendant Poster** trigger in `PedigreeOffspringStrip.tsx` and printable chart view in `PrintPreviewModal.tsx`.

## A11y (delta from WO-COMMON)
- Semantic nested `<ul>`/`<li>` tree structure for screen readers; `min-h-11` controls; clean horizontal scroll/wrap at `360px`.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): foundation animal with 2 generations of offspring → poster renders children + grandchildren counts accurately and prints cleanly.
- [ ] Cycle-safe  [ ] Works with hidden modules off  [ ] Semantic nested list  [ ] Accurate multi-gen totals.

## Stop if
An animal's offspring count is large (> 60 descendants) — cap printed preview cleanly at 100 nodes with an honest note showing total count.
