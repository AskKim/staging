# WO-98: 4-H / FFA "Yearbook & Fair Packet" Completion Checklist

- **Status:** Open | **Source:** Brainstorm `#37`
- **Bucket:** `Later` (`later/first` — Easy Win (Tier 2)) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a **Project Readiness Checklist** inside each 4-H/FFA project book (feed logs entered, weigh-ins logged, show photos attached, breeding/sale records linked, final report printed) with a progress count for kids and parents preparing fair binders.

*Why:* Turns the project book from a raw log into a stress-free fair-deadline tracker.

## Read first
1. `src/components/economics/ProjectsTab.tsx`

## Do NOT
- Do NOT fabricate missing weigh-ins, photos, or feed entries — mark incomplete steps honestly with text labels.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/projectReadiness.ts`** (zero DOM/React imports — scope: Readiness checklist scoring existing 4-H/FFA project fields.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/projectReadiness.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/economics/ProjectsTab.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/projectReadiness.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
