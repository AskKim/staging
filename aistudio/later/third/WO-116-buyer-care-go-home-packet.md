# WO-116: Printable "Buyer Care Packet" Customized by Species

- **Status:** Open | **Source:** Brainstorm `#83`
- **Bucket:** `Later` (`later/third` — CRM / Sales) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
When completing a sale, offer a 1-tap **Print Go-Home Sheet** combining the animal's pedigree/birth summary, current feed brand & scoop amount (from Feed Ledger), last weight, last treatment/withdrawal clearance, and editable species care tips.

*Why:* Sends new owners home with accurate, trustworthy info tailored to the exact animal they bought.

## Read first
1. `src/components/client-crm/CompleteSaleDialog.tsx`
2. `src/components/ReportsScreen.tsx`

## Do NOT
- Do NOT leak seller financials, unrelated animals, or internal notes onto the buyer go-home packet; escape all HTML.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/buyerCarePacket.ts`** (zero DOM/React imports — scope: Go-home buyer packet pulling pedigree, feed, weight, meds, and care tips.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/buyerCarePacket.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/client-crm/CompleteSaleDialog.tsx`, `src/components/ReportsScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/buyerCarePacket.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
