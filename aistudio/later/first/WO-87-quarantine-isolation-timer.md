# WO-87: Smart Quarantine / Biosecurity Isolation Timer

- **Status:** Open | **Source:** Brainstorm `#54`
- **Bucket:** `Later` (`later/first` — Security / Biosecurity) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let keepers mark a new purchase or returning show animal as **"In Quarantine"** with a species default duration (e.g., 14 / 21 / 30 days) — adding a clear pen badge, automatic Calendar/Task check-in date, and a gentle reminder not to mix it into breeding pens early.

*Why:* Protects whole herds from bringing home illness after shows or auctions.

## Read first
1. `src/components/FacilityPenBoard.tsx`
2. `src/components/AnimalEditorModal.tsx`

## Do NOT
- Do NOT allow silent early release without explicit keeper confirmation; keep biosecurity alert text visible (never color-only).
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/quarantineTimer.ts`** (zero DOM/React imports — scope: Quarantine status/timer with pen badges, calendar dates, and warnings.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/quarantineTimer.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/FacilityPenBoard.tsx`, `src/components/AnimalEditorModal.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/quarantineTimer.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
