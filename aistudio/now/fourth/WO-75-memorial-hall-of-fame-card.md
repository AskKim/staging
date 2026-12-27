# WO-75: Optional "Memorial / Retired Hall of Fame" Keepsake Card

- **Status:** Open | **Source:** Brainstorm `#68`
- **Bucket:** `Now` (owner-approved — build directly, no extra approval pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Give deceased or retired foundation animals inside `AnimalProfileView.tsx` a gentle **Hall of Fame / Memorial** keepsake view displaying their best photo, lifespan, total offspring & multi-gen descendants, and show honors (only when present on record), printable as a keepsake card.

## Read first
1. `src/components/herd/AnimalProfileView.tsx` (grep status / deceased / retired / archived)
2. `src/components/PrintPreviewModal.tsx`

## Do NOT
- Do NOT flip `reports` or `shows` visibility in `contentPluginManifest.ts`.
- Do NOT fabricate lifespan when birth or exit date is missing (show birth year or `Dates incomplete` gently).
- Do NOT make archived/deceased profiles harder to edit or restore.

## Spec
- **Pure helper `src/domain/memorialSummary.ts`:** computes lifespan text (UTC pure date math), direct offspring count, grand-offspring count (cycle-safe), and optional show/GC honors summary.
- **UI in `AnimalProfileView.tsx`:** for `Deceased`, `Retired`, or `Archived` animals, show a calm **Memorial Keepsake** button/card with warm respectful wording and **Print Keepsake** action via `PrintPreviewModal`.

## Slices
- **Slice A:** Add `memorialSummary.ts` + Vitest tests (missing dates, cycle-safe descendant count, active honors included only when present) + wire card/print action in `AnimalProfileView.tsx`.

## A11y (delta from WO-COMMON)
- `min-h-11` buttons; warm high-contrast readable typography; `alt` text on keepsake photo; grayscale-safe print layout.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): deceased/retired animal displays respectful keepsake card with accurate offspring counts; active animals stay uncluttered.
- [ ] Missing dates gentle & honest  [ ] Cycle-safe counts  [ ] Works with `reports`/`shows` hidden  [ ] Prints cleanly.

## Stop if
Exit/deceased date field is absent on older records — fall back gracefully to birth date alone without guessing an end date.
