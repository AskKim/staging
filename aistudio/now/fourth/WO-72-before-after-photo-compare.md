# WO-72: One-Tap "Before & After" Photo Compare Slider

- **Status:** Done | **Source:** Brainstorm `#42`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let keepers pick **two dated photos** of the same animal inside `AnimalPhotoGallery.tsx` and compare them **side by side** or with a **drag/keyboard slider** (plus an optional date stamp on the preview card).

## Read first
1. `src/components/AnimalPhotoGallery.tsx` (lines 1–120 + grep photo list / modal)

## Do NOT
- Do NOT modify or re-encode stored photo blobs.
- Do NOT break keyboard navigation (slider must be a native `<input type="range">` or fully keyboard-accessible control).
- Do NOT animate aggressively under `prefers-reduced-motion: reduce`.

## Spec
- **Pure helper `src/domain/photoCompare.ts`:** sorts selectable photos chronologically, calculates age/day delta between the two dates using pure UTC math (or says `Date unknown` if missing).
- **UI in `AnimalPhotoGallery.tsx`:** **Compare 2 Photos** button (shown when animal has `>= 2` photos) opening a clean modal/view with:
  - **Before** and **After** photo pickers (defaults to oldest vs. newest).
  - Toggle between **Side-by-Side** and **Slider** modes (using accessible range input `0–100`).
  - Optional **Show Date Stamp** toggle (display overlay only).

## Slices
- **Slice A:** Add `photoCompare.ts` + Vitest tests (chronological sort, missing date safe, UTC delta) + wire Compare view inside `AnimalPhotoGallery.tsx`.

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on pickers and range slider (`aria-valuetext`); `min-h-11` controls; `Escape` closes compare view and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:a11y-keyboard && npm run verify:reflow && npm run build`
Browser (`360px` + `1280px`): animal with 2+ photos → Side-by-Side and Slider modes both work smoothly via mouse, touch, and arrow keys.
- [ ] Keyboard slider works  [ ] Stored photos untouched  [ ] Missing dates handled honestly  [ ] Hidden when <2 photos.

## Stop if
Stored photos carry no capture date — fall back cleanly to upload/added order and label `Date not recorded`.
