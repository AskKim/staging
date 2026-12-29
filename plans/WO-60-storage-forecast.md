# WO-60: Storage Forecast ("You Fill Up Around…")

- **Status:** Open | **Source:** Brainstorm `#120`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Display a plain-English **Storage Forecast** card inside `StorageMemorySection.tsx` / `DiagnosticsStorageCard.tsx` showing quota used, recent growth rate, a calm estimated fill-up window (when enough history exists), and the top photo/record space contributors with safe links to trim.

## Read first
1. `src/components/settings-sync/StorageMemorySection.tsx` (lines 1–120)
2. `src/components/diagnostics/DiagnosticsStorageCard.tsx`
3. `src/app/ports/storageProbes.ts`

## Do NOT
- Do NOT invent fake fill-up dates when there are fewer than 2 samples or growth is `<= 0` (say *"Not enough growth history yet"* honestly).
- Do NOT delete photos or records automatically.
- Do NOT rely on color alone for warning thresholds.

## Spec
- **Pure helper `src/domain/storageForecast.ts`:**
  - `computeStorageForecast({ samples, quotaBytes, nowIso }): { usedBytes, freeBytes, bytesPerDay, estimatedDaysLeft, label }`
  - `rankStorageContributors(items): StorageContributor[]` (sorted descending, capped top 5 + "Other").
  - Sample history capped at last 30 entries in safe `try/catch` `localStorage`.
- **UI card:** text + subtle progress bar (`aria-valuenow`), plain-English estimate sentence, top contributors list, and link buttons to Backup Vault / Photo Management.

## Slices
- **Slice A:** Add `storageForecast.ts` + Vitest tests (flat growth, 1 sample, shrinking usage, quota=0 unavailable, contributor ranking) + wire card in `StorageMemorySection.tsx`.

## A11y (delta from WO-COMMON)
- `role="progressbar"` with `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`; text labels paired with any status badge; `360px` clean stack.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): single sample shows honest "Not enough growth history yet"; growing samples show readable estimate + ranked top contributors.
- [ ] Zero fabricated estimates  [ ] Honest quota-unavailable fallback  [ ] Top-5 contributors  [ ] No auto-deletion.

## Stop if
Browser `navigator.storage.estimate()` returns `0` or throws — render graceful "Storage quota unavailable in this browser" state.
