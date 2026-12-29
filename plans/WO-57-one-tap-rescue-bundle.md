# WO-57: One-Tap Rescue Bundle for a Helper

- **Status:** Open | **Source:** Brainstorm `#117`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a single **Download Rescue Bundle** button on the Developer page / `UnifiedBackupVaultPanel.tsx` that gathers the database image (if readable), JSON mirror, rolling safety copies, recent error log, and storage-lane/epoch summary into **one zip file** so a stressed keeper can hand everything to a helper in one tap.

## Read first
1. `src/components/DevelopmentScreen.tsx` (grep rescue / download / export)
2. `src/components/development/StorageWorkspace.tsx` (lines 1–120)
3. `src/components/UnifiedBackupVaultPanel.tsx` (grep zip / export / mirror)
4. `src/app/ports/storageProbes.ts` (lines 1–100)

## Do NOT
- Do NOT write or delete anything in storage while assembling the rescue bundle (strictly read-only).
- Do NOT include passwords, API keys, or OAuth tokens (redact if any diagnostic line contains a token-like pattern).
- Do NOT fail the whole bundle if one piece is missing or unreadable — include a plain-English `MANIFEST.txt` listing what was included vs. unavailable and why.

## Spec
- **Pure helper `src/domain/rescueBundleManifest.ts`:** builds deterministic `MANIFEST.txt` + JSON summary (timestamp, app version, lane/epoch info, per-item status `included` / `missing` / `unreadable`).
- Reuse existing zip helper in the repo (no new deps).
- **UI:** **Download Rescue Bundle** button in `DevelopmentScreen.tsx` / `StorageWorkspace.tsx` (and quiet link from `UnifiedBackupVaultPanel.tsx`) showing progress and exact summary of bundled files.

## Slices
- **Slice A:** Add `rescueBundleManifest.ts` + Vitest tests (partial failures recorded honestly, redaction of secret-like strings).
- **Slice B:** Wire read-only zip assembly + **Download Rescue Bundle** button with preview summary.

## A11y (delta from WO-COMMON)
- `min-h-11` button, `aria-busy` while assembling, `role="status"` `aria-live="polite"` summary of bundled/missing pieces.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): click **Download Rescue Bundle** → zip downloads, `MANIFEST.txt` lists each component honestly, zero storage writes performed.
- [ ] Read-only assembly  [ ] Partial failures tolerated  [ ] MANIFEST lists included/missing  [ ] Zero secrets leaked.

## Stop if
`fflate` / existing zip utility is not reachable from the app layer without touching `packages/engine` — emit a multi-section JSON rescue snapshot and note the constraint.
