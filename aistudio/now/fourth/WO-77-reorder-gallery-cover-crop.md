# WO-77: One-Tap "Re-Order Photo Gallery" & Cover-Photo Focal Point

- **Status:** Open | **Source:** Brainstorm `#92`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let keepers reorder an animal's gallery photos inside `AnimalPhotoGallery.tsx` using simple **Move Up / Move Down** buttons (touch- and keyboard-friendly) and choose a **Cover Focal Point** (`Top`, `Center`, `Left`, `Right`) so square Herd card thumbnails don't crop off ears or heads.

## Read first
1. `src/components/AnimalPhotoGallery.tsx` (lines 1–140 + grep order / cover / primary)
2. `src/components/herd/HerdListCard.tsx` (grep `object-cover` / photo)

## Do NOT
- Do NOT crop, re-encode, or destroy original photo bytes (use CSS `object-position` class mapping only).
- Do NOT require drag-and-drop alone (always offer clear ↑/↓ buttons for phone & keyboard accessibility).
- Do NOT break animals with 0 or 1 photos.

## Spec
- **Pure helper `src/domain/photoOrder.ts`:**
  - `movePhotoItem(list, fromIndex, direction: 'up' | 'down')` (immutable, boundary-safe).
  - `FOCAL_POSITION_CLASSES`: maps `'top' | 'center' | 'left' | 'right'` → Tailwind `object-top`, `object-center`, `object-left`, `object-right`.
- **UI:**
  - **Move earlier / Move later** buttons (`min-h-11 min-w-11`) on each gallery item (disabled at ends).
  - **Cover Focal Point** selector applied to `HerdListCard.tsx` thumbnail image via class lookup (persisted via existing photo/animal metadata or safe `try/catch` `localStorage` keyed by animal ID if avoiding schema change).

## Slices
- **Slice A:** Add `photoOrder.ts` + Vitest tests (bounds, immutability, focal class mapping) + wire controls in `AnimalPhotoGallery.tsx` and focal class in `HerdListCard.tsx`.

## A11y (delta from WO-COMMON)
- Explicit `aria-label` on Move Up/Down buttons (`"Move photo 2 earlier"`); `min-h-11 min-w-11`; `role="status"` `aria-live="polite"` announcement after reorder.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:a11y-keyboard && npm run verify:reflow && npm run build`
Browser (`360px` + `1280px`): reorder photo 2 to cover position, switch focal point to `Top` → Herd card updates immediately and persists across reload.
- [ ] Original bytes untouched  [ ] Touch + keyboard ↑/↓ buttons  [ ] Safe bounds  [ ] Zero crop regression.

## Stop if
Storing `focalPoint` on `Animal` triggers `check:schema-change-bump` — store the display preference safely in `try/catch` `localStorage` (per animal ID) rather than bumping schema unilaterally.
