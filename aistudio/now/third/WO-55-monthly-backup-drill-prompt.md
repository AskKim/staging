# WO-55: Monthly "Backup Drill" Reminder Prompt

- **Status:** Open | **Source:** Brainstorm `#41`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a calm, optional **monthly reminder strip** on `SpeciesDashboardScreen` when the last verified backup drill is older than 30 days (or never run), linking straight to the existing **"Test My Latest Backup"** button already built inside `UnifiedBackupVaultPanel.tsx` (`WO-06` Slice C).

## Read first
1. `src/components/UnifiedBackupVaultPanel.tsx` (grep `Test My Latest Backup` / `drillRunning` / `checkedAtIso`)
2. `src/components/SpeciesDashboardScreen.tsx` (grep backup / `FirstRunBackupCard`)
3. `src/domain/snapshotCompare.ts` (lines 300–395)

## Do NOT
- Do NOT rebuild or duplicate the in-memory backup drill — reuse the existing `WO-06` check and its `Verified OK on <date>` status.
- Do NOT label legacy/unsealed/checksumless backups as `Verified OK`.
- Do NOT nag or show a modal popup; keep it a quiet dismissible strip.

## Spec
- Read the last verified drill timestamp from existing vault/drill state (safe `try/catch` `localStorage` wrapper if persisting snooze/dismissal date).
- Pure helper `src/domain/backupDrillReminder.ts`: `shouldShowMonthlyDrillReminder({ lastVerifiedIso, snoozedUntilIso, todayIso, hasBackups }): boolean` using `Date.UTC(y, m - 1, d + offset)` math (30-day threshold; 7-day snooze).
- UI strip on `SpeciesDashboardScreen`: shows last verified date (or "not yet tested"), **Run Backup Check** button opening Backup Vault, and **Remind me next week** snooze button.

## Slices
- **Slice A:** Add `backupDrillReminder.ts` + Vitest tests in `src/domain/__tests__/backupDrillReminder.test.ts` + wire quiet strip into `SpeciesDashboardScreen.tsx`.

## A11y (delta from WO-COMMON)
- `role="status"` `aria-live="polite"` announcement on snooze; both buttons `min-h-11`; no color-only status.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run build`
Browser (`360px` + `1280px`): simulate drill > 30 days old → calm strip appears, snooze hides it for 7 days, button jumps to Backup Vault check.
- [ ] Reuses existing WO-06 drill  [ ] Unsealed backups never marked OK  [ ] 30-day UTC date math  [ ] Zero modal nagging.

## Stop if
`checkedAtIso` is currently component-local only and not persisted anywhere — persist only the timestamp via safe `try/catch` `localStorage` with `species`-independent global key, without changing backup schema.
