# WO-94: One-Tap Buyer Message Templates (`Copy` / `SMS` / `Email`)

- **Status:** Open | **Source:** Brainstorm `#17`
- **Bucket:** `Later` (`later/first` — Easy Win (Tier 2)) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add editable offline message templates for **Waitlist Match Found**, **Deposit Received**, **Pickup Ready**, and **Post-Sale Check-In** that auto-fill buyer name, animal name/tattoo, balance due, and pickup date (`sms:` / `mailto:` / Copy).

*Why:* Reuses the same `mailto:` pattern already in `showDocuments.ts` and `breederShowcase.ts`, saving repetitive typing on a phone.

## Read first
1. `src/components/ClientCrmScreen.tsx`
2. `src/components/client-crm/`

## Do NOT
- Do NOT send SMS/email automatically — only copy text or open `sms:`/`mailto:` links on explicit keeper tap.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/buyerMessageTemplates.ts`** (zero DOM/React imports — scope: Editable message templates wired to mailto:/sms:/copy in CRM.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/buyerMessageTemplates.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ClientCrmScreen.tsx`, `src/components/client-crm/` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/buyerMessageTemplates.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
