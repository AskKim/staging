# WO-62: Printable Binder Divider Tabs & Ink-Saver Monochrome Toggle

- **Status:** Open | **Source:** Brainstorm `#43`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add printable **Binder Divider Tabs** (grouped by breed, sex, or row/section) and an optional **High-Ink-Saver / Thermal Monochrome** toggle inside `PrintPreviewModal.tsx` / `HerdBatchPrintPreview.tsx` that strips tinted backgrounds automatically for black-and-white home printers.

## Read first
1. `src/components/PrintPreviewModal.tsx` (lines 1–120 + grep print options / styles)
2. `src/components/herd/HerdBatchPrintPreview.tsx` (lines 1–120)

## Do NOT
- Do NOT alter stored animal data or colors.
- Do NOT add heavy image assets or online fonts.
- Do NOT drop text contrast in ink-saver mode (must remain crisp pure black on white with clean hairline borders).

## Spec
- **Pure helper `src/domain/binderDividerTabs.ts`:** groups animals by `breed`, `sex`, or `cageSection` into clean divider labels with counts (deterministic sort; blank values grouped under `Unspecified`).
- **UI:**
  - **Ink-Saver (Black & White)** checkbox toggle in `PrintPreviewModal.tsx` (adds a clean CSS modifier stripping tinted fills and keeping sharp monochrome borders; persists preference safely via `try/catch` `localStorage`).
  - **Print Divider Tabs** mode in `HerdBatchPrintPreview.tsx` outputting large-print tab headers with silhouette/initial badge + animal count per page.

## Slices
- **Slice A:** Add `binderDividerTabs.ts` + Vitest tests (grouping, sorting, blank values).
- **Slice B:** Wire Ink-Saver toggle in `PrintPreviewModal.tsx` and divider tab preview/print sheet in `HerdBatchPrintPreview.tsx`.

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on group-by select and ink-saver toggle; `min-h-11` controls; monochrome borders meet high-contrast readability.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run build`
Browser (`360px` + `1280px`): switch group-by → divider counts update; toggle Ink-Saver → preview backgrounds strip cleanly to crisp B&W.
- [ ] Crisp B&W ink-saver mode  [ ] Breed/sex/section grouping  [ ] Blank group handled cleanly  [ ] Offline only.

## Stop if
Print CSS relies on inline background colors that override a class toggle — scope overrides cleanly without touching unrelated print templates.
