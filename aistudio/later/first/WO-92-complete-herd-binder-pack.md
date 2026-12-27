# WO-92: One-Click Complete Herd Binder Pack

- **Status:** Open | **Source:** Brainstorm `#19`
- **Bucket:** `Later` (`later/first` — Durability / Offline Backup) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a single **Build Full Binder** preset generating a printable cover sheet (farm name + date), table of contents, active herd roster, active withdrawal summary, cage layout, and optional 3-gen pedigrees in one pass.

*Why:* Great for vet visits, inspections, fair check-ins, or keeping a printed emergency backup binder in the barn.

## Read first
1. `src/components/ReportsScreen.tsx`
2. `src/domain/binder.ts`

## Do NOT
- Do NOT omit active withdrawal holds from the binder pack; escape every user string in generated HTML.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/fullBinderPack.ts`** (zero DOM/React imports — scope: Full-binder cover, TOC, roster, withdrawals, cages, and pedigrees builder.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/fullBinderPack.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ReportsScreen.tsx`, `src/domain/binder.ts` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/fullBinderPack.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
