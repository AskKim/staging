# WO-73: "Sale-Ready" Public Showcase Card Builder

- **Status:** Open | **Source:** Brainstorm `#50`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let keepers tick **2–8 animals** in `HerdBulkActionBar.tsx` and export one standalone, mobile-friendly `.html` **Available Animals Sheet** (reusing `breederShowcase.ts`) featuring photos, DOB/age, sex, variety, optional price, COI badge, optional 3-gen pedigree snippet, and contact line—with zero external website needed.

## Read first
1. `src/domain/breederShowcase.ts` (lines 1–140)
2. `src/components/herd/HerdBulkActionBar.tsx` (grep showcase / export / print)

## Do NOT
- Do NOT include internal barn notes, private medical/withdrawal notes, or sample animals silently without warning.
- Do NOT inject unescaped user strings into HTML (escape every field strictly).
- Do NOT require external CDN scripts/fonts (100% standalone self-contained HTML).

## Spec
- **Pure builder** extending `src/domain/breederShowcase.ts` (or sibling `src/domain/saleSheetExport.ts`): generates standalone HTML string for 2–8 selected animals with toggles for `includePrice`, `includeCoi`, `include3GenPedigree`, and optional `contactLine`.
- **UI in `HerdBulkActionBar.tsx`:** **Sale Sheet** button (active when 2–8 animals selected; shows calm hint if > 8) opening a compact preview/options modal with **Download .HTML Sheet**.

## Slices
- **Slice A:** Add `saleSheetExport.ts` + Vitest tests (HTML escaping, 2–8 clamp, private notes excluded, optional toggles respected).
- **Slice B:** Wire **Sale Sheet** modal and download action in `HerdBulkActionBar.tsx`.

## A11y (delta from WO-COMMON)
- Generated HTML includes proper `<title>`, `lang="en"`, `alt` text on photos, responsive mobile layout, and high contrast; modal buttons `min-h-11`, `Escape` closes.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): select 3 animals → download `.html` sheet → opens cleanly offline with zero private notes leaked and zero broken styles.
- [ ] Zero private notes leaked  [ ] Strict HTML escaping  [ ] Standalone offline HTML  [ ] Respects 2–8 selection limit.

## Stop if
Embedded base64 photos push file size above browser comfort — offer an **Include thumbnails (smaller file)** checkbox defaulting to compressed/existing thumb data.
