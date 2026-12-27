# WO-97: Legs & Grand Champion Progress Tracker

- **Status:** Open | **Source:** Brainstorm `#31`
- **Bucket:** `Later` (`later/first` — Easy Win (Tier 2)) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a compact **GC & Leg Tracker** summary inside Shows linking straight to the existing `ELegsScreen.tsx` (grouping animals at `1/3`, `2/3`, and `3/3` legs and flagging senior/weight eligibility), plus year-to-date club/sanction counts.

*Why:* Helps exhibitors pick which animals to enter at the next show without switching screens or opening profiles one by one. *(Note: `ELegsScreen.tsx` already tracks per-animal legs and certificate attachments; see also #58.)*

## Read first
1. `src/components/ShowsScreen.tsx`
2. `src/components/ELegsScreen.tsx`

## Do NOT
- Do NOT invent missing judge/sanction data; link directly to existing `ELegsScreen.tsx` without duplicating leg entry logic.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/gcLegProgress.ts`** (zero DOM/React imports — scope: Read-only GC/leg summary strip in Shows linking to ELegsScreen.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/gcLegProgress.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ShowsScreen.tsx`, `src/components/ELegsScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/gcLegProgress.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
