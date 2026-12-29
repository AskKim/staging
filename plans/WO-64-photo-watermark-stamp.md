# WO-64: Optional Photo Watermark Stamp on Shared Pedigree / Sale Cards

- **Status:** Open | **Source:** Brainstorm `#51`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add an optional toggle inside `PrintPreviewModal.tsx` / `breederShowcase.ts` to stamp a subtle **farm name / year watermark** across exported pedigree and sale cards while **leaving the original stored photo completely untouched**.

## Read first
1. `src/domain/breederShowcase.ts` (lines 1–120 + grep photo / image)
2. `src/components/PrintPreviewModal.tsx` (grep showcase / watermark / farm name)

## Do NOT
- Do NOT overwrite, re-encode, or mutate any stored photo in IndexedDB/OPFS.
- Do NOT force watermarks on by default without keeper consent (toggle starts off or persists keeper's choice).
- Do NOT use external fonts or CDNs.

## Spec
- **Pure helper `src/domain/photoWatermark.ts`:**
  - `buildWatermarkLabel({ farmName, includeYear, year, customText }): string`
  - `sanitizeWatermarkText(text): string` (trimmed, max 48 chars, safe for HTML/text rendering — zero raw HTML injection).
- **UI:** collapsible **Watermark (optional)** controls in `PrintPreviewModal` / showcase card options: enable toggle, custom label override (defaults to barn/farm name), include year checkbox, position picker (`Bottom Right`, `Bottom Left`, `Diagonal Subtle`). Apply via CSS overlay / print layer only (leaving source photo bytes untouched).

## Slices
- **Slice A:** Add `photoWatermark.ts` + Vitest tests (blank text fallback, 48-char cap, HTML-special-char safety) + wire overlay toggle into `PrintPreviewModal.tsx` and `breederShowcase.ts`.

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on every input/select; `min-h-11` controls; watermark text `aria-hidden="true"` on decorative overlays; safe `try/catch` `localStorage` preference.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): enable watermark → label renders cleanly on preview card; turn off → disappears; stored animal photo untouched.
- [ ] Stored photos never modified  [ ] HTML-escaped / safe  [ ] Off by default or persisted  [ ] Works offline.

## Stop if
Canvas export in `breederShowcase.ts` strips CSS overlays — render watermark inside the HTML/SVG export template safely without modifying the original blob.
