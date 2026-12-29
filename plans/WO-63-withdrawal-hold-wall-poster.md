# WO-63: Printable "Barn Poster" — Withdrawal Hold Board

- **Status:** Open | **Source:** Brainstorm `#49`
- **Bucket:** `Now` (owner-approved — build directly, no extra approval pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Generate a large-print **Active Withdrawal Hold Sheet** poster (extra-large text, animal name, tattoo/cage, medication, bold **CLEAR ON** date) launched from `SpeciesDashboardScreen` / `PrintPreviewModal` so helpers can tape a zero-screen safety board in the barn.

## Read first
1. `src/components/speciesDashboard/` (grep withdrawal / hold / alerts)
2. `src/components/PrintPreviewModal.tsx` (lines 1–100)
3. `src/components/ReportsScreen.tsx` (grep withdrawal — optional secondary entry only if enabled)

## Do NOT
- Do NOT flip `reports` visibility in `contentPluginManifest.ts`.
- Do NOT hide active holds with missing dates — show `CLEAR DATE MISSING — HOLD` loudly in bold instead of dropping the animal!
- Do NOT use color alone to mark holds (always show text status + bold date).

## Spec
- **Pure helper `src/domain/withdrawalHoldPoster.ts`:** filters active withdrawal holds as of `todayIso` (UTC pure date math), sorts soonest-to-latest (missing clear dates pinned first for safety), and formats printable row data.
- **UI:** **Print Hold Board** button on Dashboard withdrawal strip (and clean empty-state poster showing `"No active withdrawal holds as of <date>"`) opening `PrintPreviewModal` with large-print black-and-white safe layout.

## Slices
- **Slice A:** Add `withdrawalHoldPoster.ts` + Vitest tests (expired excluded, today included, missing date pinned first, sorting) + wire **Print Hold Board** action into Dashboard/PrintPreviewModal.

## A11y (delta from WO-COMMON)
- Extra-large high-contrast poster typography; `min-h-11` trigger; explicit `<time>` elements; works cleanly in grayscale.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): active hold appears with bold CLEAR ON date; missing date pins first with warning text; expired holds excluded.
- [ ] Missing clear date never dropped  [ ] Works with `reports` hidden  [ ] Grayscale safe  [ ] Pure UTC date math.

## Stop if
Dashboard does not currently expose withdrawal rows — read directly from the existing herd/care state already passed into Dashboard without adding new DB tables.
