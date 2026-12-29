# WO-90: Cause-of-Loss & Morbidity Trend Summary

- **Status:** Open | **Source:** Brainstorm `#109`
- **Bucket:** `Later` (`later/first` — Durability / Health Patterns) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Summarize optional exit and loss tags by season, age group (kit / junior / senior), and cage zone so keepers can spot recurring health patterns early instead of guessing from memory.

*Why:* Turns difficult losses into practical husbandry improvements for future litters.

## Read first
1. `src/components/ReportsScreen.tsx`
2. `src/components/economics/ProcessingTab.tsx`

## Do NOT
- Do NOT infer medical diagnoses or fabricate missing age/zone tags — group blanks as "Unspecified".
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/lossTrendSummary.ts`** (zero DOM/React imports — scope: Cause-of-loss trend breakdown by season, age group, and cage zone.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/lossTrendSummary.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ReportsScreen.tsx`, `src/components/economics/ProcessingTab.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/lossTrendSummary.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
