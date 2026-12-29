# WO-107: "E-Leg Ready to Mail / Submit" Grand Champion Application Packet

- **Status:** Open | **Source:** Brainstorm `#58`
- **Bucket:** `Later` (`later/second` — E-Legs / Shows) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
When an animal hits `3/3` legs, offer a 1-tap **Build GC Packet** button that bundles the animal's registration summary, all 3 leg dates/judges/certificate numbers, and full-size certificate photos into one neat printable PDF.

*Why:* Turns scattered certificate photos into an instant submission-ready Grand Champion packet.

## Read first
1. `src/components/ELegsScreen.tsx`

## Do NOT
- Do NOT claim `3/3` readiness if any required leg date/judge/certificate photo is missing — flag missing items inline.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/gcApplicationPacket.ts`** (zero DOM/React imports — scope: Submission-ready GC PDF packet bundling 3 legs + full-size cert photos.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/gcApplicationPacket.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ELegsScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/gcApplicationPacket.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
