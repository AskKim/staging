# WO-113: Seasonal Environment / Heat-Stress & Cold-Snap Log Overlay

- **Status:** Open | **Source:** Brainstorm `#45`
- **Bucket:** `Later` (`later/third` — Journal / Calendar) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let keepers record quick daily barn high/low temps or humidity notes and optionally overlay extreme-weather days onto the breeding/kindling survival charts and journal timeline.

*Why:* Helps diagnose seasonal fertility dips, heat-related missed breedings, or winter kit losses using real farm history.

## Read first
1. `src/components/CalendarScreen.tsx`
2. `src/components/JournalScreen.tsx`

## Do NOT
- Do NOT fetch external weather APIs — manual offline high/low/humidity entry only.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/weatherOverlaySeries.ts`** (zero DOM/React imports — scope: Daily barn weather log + overlay onto survival charts and Journal.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/weatherOverlaySeries.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/CalendarScreen.tsx`, `src/components/JournalScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/weatherOverlaySeries.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
