# WO-110: Smart "Age-Out & Show Class Transition" Calendar Alerts

- **Status:** Open | **Source:** Brainstorm `#93`
- **Bucket:** `Later` (`later/second` — Calendar / Shows) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Based on each animal's birth date and species class rules (e.g., 6-month Junior → Intermediate/Senior), show upcoming **Class Change Dates** on the calendar so exhibitors know the exact week a rabbit ages out of Junior or into Senior before entering a show.

*Why:* Entering the wrong age class is one of the easiest avoidable mistakes on show day.

## Read first
1. `src/components/CalendarScreen.tsx`
2. `src/components/ShowsScreen.tsx`

## Do NOT
- Do NOT use `new Date(iso).toISOString()` — compute class transition dates via pure `Date.UTC(y, m - 1, d + offset)` math.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/showClassTransitions.ts`** (zero DOM/React imports — scope: Compute class-change dates from DOB + show on Calendar.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/showClassTransitions.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/CalendarScreen.tsx`, `src/components/ShowsScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/showClassTransitions.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
