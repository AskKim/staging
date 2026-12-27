# WO-76: Quick "Add Photo Straight to Animal" Shortcut on Dashboard

- **Status:** Open | **Source:** Brainstorm `#71`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a 1-tap **"Snap Animal Photo"** button on `SpeciesDashboardScreen.tsx` that opens the device camera/photo picker immediately, then lets the keeper confirm which animal (defaulting to the most recently viewed or Bench-active animal) to attach it to—saving zero-menu-digging time in the barn.

## Read first
1. `src/components/SpeciesDashboardScreen.tsx` (lines 1–120 + grep quick actions / buttons)
2. `src/components/AnimalPhotoGallery.tsx` (grep upload / add photo handler)

## Do NOT
- Do NOT auto-attach the photo without letting the keeper confirm the target animal first.
- Do NOT fail silently if camera permission is denied or user cancels the picker (clean calm return with zero error noise on cancel).
- Do NOT create duplicate photo compression logic — reuse the existing gallery upload helper.

## Spec
- Hidden `<input type="file" accept="image/*" capture="environment">` triggered by **Snap Animal Photo** button on `SpeciesDashboardScreen`.
- Pure helper `resolveDefaultPhotoTargetId(animals, recentAnimalId)` (prefers active recently viewed animal, else first active animal, else `''`).
- Compact confirmation sheet after picking a photo: tiny thumbnail preview, searchable/dropdown **Attach to Animal** picker (defaults to recent/Bench animal), optional caption, and **Save Photo** / **Cancel** buttons.

## Slices
- **Slice A:** Reuse existing photo attach helper + add target picker modal/sheet + wire **Snap Animal Photo** button on `SpeciesDashboardScreen.tsx`.

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on animal picker and caption; `min-h-11` controls; `Escape` cancels without saving; `role="status"` `aria-live="polite"` confirmation after attaching.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run build`
Browser (`360px` + `1280px`): pick a photo → confirm sheet defaults to recent animal, allows switching, attaches cleanly to gallery; cancelling leaves everything untouched.
- [ ] Reuses existing photo uploader  [ ] Picker confirm required  [ ] Cancel is silent/clean  [ ] Works offline.

## Stop if
Attaching a photo requires an internal method locked inside `AnimalPhotoGallery` — extract just the tiny shared save helper in `src/components/` without refactoring unrelated gallery features.
