# WO-65: Multi-Language Print Output Option (Pedigree & Sale Cards)

- **Status:** Open | **Source:** Brainstorm `#69`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let keepers pick a **print-only label language** (English, Spanish, French, German) for exported/printed pedigree and sale card field labels (`Sire/Dam`, `DOB`, `Weight`, `Color`, `Reg #`, `Tattoo/Ear #`, etc.) while keeping **stored data and the app UI untouched**.

## Read first
1. `src/domain/shareablePedigreeCard.ts` (lines 1–120 + grep labels)
2. `src/components/PrintPreviewModal.tsx` (grep language / print options / pedigree card)

## Do NOT
- Do NOT translate animal names, breeder names, notes, or stored database records.
- Do NOT change the active app UI language.
- Do NOT call translation APIs (100% static offline dictionary).

## Spec
- **Pure dictionary `src/domain/printCardTranslations.ts`:**
  - `PRINT_CARD_LOCALES`: `en` (English), `es` (Español), `fr` (Français), `de` (Deutsch).
  - Typed label dictionary with complete fallback to `en` if any key is missing.
  - `getPrintCardLabels(locale): PrintCardLabels`.
- **UI:** **Card Language (print only)** `<select>` in `PrintPreviewModal.tsx` and passed into `shareablePedigreeCard.ts` (with `lang` attribute set on the exported card wrapper).

## Slices
- **Slice A:** Add `printCardTranslations.ts` + Vitest tests (all 4 locales have zero empty strings, fallback to `en`, deterministic keys).
- **Slice B:** Wire **Card Language** picker in `PrintPreviewModal.tsx` and pass labels into `shareablePedigreeCard.ts`.

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on language selector; `min-h-11`; set proper HTML `lang` attribute on exported card HTML for screen readers.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): switch Card Language to `Español` → printed pedigree headers translate while animal names & notes stay untouched.
- [ ] All 4 locales complete  [ ] Stored records untouched  [ ] `lang` attr set on card  [ ] Offline static dictionary.

## Stop if
A field label is missing from a locale — fall back to English cleanly rather than rendering blank text.
