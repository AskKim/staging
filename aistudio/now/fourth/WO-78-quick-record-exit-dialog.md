# WO-78: "Quick-Log Deceased / Culled / Sold" One-Step Exit Flow

- **Status:** Open | **Source:** Brainstorm `#108`
- **Bucket:** `Now` (owner-approved — build directly, no extra approval pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Combine archiving, exit date, exit reason (`Sold`, `Deceased`, `Culled`, `Rehomed`), optional sale price note (queued safely for Economics when enabled), optional cause-of-loss note, and optional cage clearing into one calm **Record Exit** dialog inside `AnimalProfileView.tsx`.

## Read first
1. `src/components/herd/AnimalProfileView.tsx` (grep archive / status / exit / delete)
2. `src/components/AnimalEditorModal.tsx` (grep status / cage)

## Do NOT
- Do NOT flip `economics` visibility in `contentPluginManifest.ts`.
- Do NOT delete the animal or its pedigree links (always archive cleanly so descendants' pedigrees stay intact!).
- Do NOT guess an exit date if left blank; validate real `YYYY-MM-DD` dates (no rollover).

## Spec
- **Pure helper `src/domain/animalExit.ts`:**
  - `buildAnimalExitPatch({ animal, reason, exitDateIso, clearCage, priceText, note })` returning immutable updated fields (status, `archived: true`, optional cage cleared, structured timestamped note line).
  - Never deletes record or breaks sire/dam references.
- **UI in `AnimalProfileView.tsx`:** **Record Exit** button opening a compassionate, calm dialog with reason selector, exit date (`YYYY-MM-DD`), optional **Clear cage/pen assignment** checkbox (checked by default), optional price/loss note, and clear inline confirm showing what will change.

## Slices
- **Slice A:** Add `animalExit.ts` + Vitest tests (all 4 reasons, cage clear toggle, pedigree IDs untouched, invalid date rejected).
- **Slice B:** Wire **Record Exit** dialog inside `AnimalProfileView.tsx`.

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on every field; `min-h-11` controls; `Cancel` focuses cleanly and `Escape` dismisses; `role="status"` `aria-live="polite"` confirmation with **Undo / Restore** hint.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:a11y-keyboard && npm run verify:reflow && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): record exit as `Sold` → animal archives cleanly, cage clears, offspring pedigree still resolves parent name; works with `economics` hidden.
- [ ] Never deletes record  [ ] Pedigree links preserved  [ ] Works with `economics` hidden  [ ] Clean undo/restore path.

## Stop if
Economics ledger posting requires touching a hidden module — record the optional sale price cleanly in the exit note and defer ledger sync to a separate explicit action.
