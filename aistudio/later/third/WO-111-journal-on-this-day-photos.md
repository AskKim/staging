# WO-111: Journal "On This Day" Flashbacks & Photo Attachments

- **Status:** Open | **Source:** Brainstorm `#22`
- **Bucket:** `Later` (`later/third` — Barn Journal) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Show an optional **"On This Day (Past Years)"** card above the timeline and allow attaching a barn/weather/facility photo directly to a journal entry.

*Why:* Helps keepers spot seasonal patterns (molts, heat stress, feed shifts, forage growth) across years without tying every note to a single animal.

## Read first
1. `src/components/JournalScreen.tsx`

## Do NOT
- Do NOT crash on Feb 29 entries or blocked photo storage; degrade cleanly when no past-year matches exist.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/journalOnThisDay.ts`** (zero DOM/React imports — scope: On-This-Day flashback query + photo attachment storage in Journal.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/journalOnThisDay.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/JournalScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/journalOnThisDay.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
