# WO-19: Calm "First-Run Backup Setup" Reminder After Real Data Appears

- **Brainstorm ID:** `#76` (Tier 1 Quick Win — #9 easiest in `brainstorm-challenge.md`)
- **Bucket:** `Now` (visible in keeper build — `dashboard` & `backup-vault` are `active`)
- **Target Model:** Small/fast coding model (all design decisions pre-made below)
- **Slices:** 1 small slice

## Goal
Once a keeper leaves sample mode and has saved their **first 5 real animals** (never on an empty install or sample herd!), show one calm, dismissible card on `SpeciesDashboardScreen` offering a **1-tap backup download** or **Open Backup Vault** — then dismiss cleanly once backed up or dismissed.

## Read First (ONLY these — do not scan the repo)
1. `src/components/SpeciesDashboardScreen.tsx` (lines 118–165 + grep `backupSyncStatus` / `sample`)
2. `src/components/UnifiedBackupVaultPanel.tsx` (search existing `download` / backup export handler name so we reuse it — do NOT rewrite backup creation!)

## Do NOT Touch
- `src/main.tsx`, `src/App.tsx`, `index.html`
- `node_modules/@askkim/offline-pwa-engine/`
- `AGENTS.md`, `GEMINI.md`, `.ai-studio-slim-meta.json`
- Do NOT pop a blocking modal on launch! Must be a **calm inline card** on the dashboard.
- Do NOT trigger during sample mode or when `< 5` real animals exist!
- Do NOT nag again if the keeper already has a recorded backup OR clicked **"Remind me later / Dismiss"**.
- Do NOT use `as any`, `@ts-ignore`, `@ts-expect-error`, or `window.alert`.

## Pre-Decided Design (Copy This Exactly)

### Pure Eligibility Check (`src/components/speciesDashboard/FirstRunBackupCard.tsx`)
Storage key: `'pedigree.firstRunBackupReminder.v1'` (JSON `{ dismissed: boolean }`, wrapped in `try/catch`).
Show card **ONLY** when ALL 4 are true:
1. `!isSampleMode`
2. `totalRealAnimals >= 5`
3. `!hasCompletedManualBackup` (read existing `backupSyncStatus` or vault timestamp — never guess!)
4. `!dismissed`

Card copy (warm, plain English, zero scare tactics!):
- Heading: **`Save a safety copy of your herd`**
- Body: *"You now have N real animals saved on this device. Keeping one backup file safe protects your records if your phone is lost or reset."*
- Buttons:
  - Primary: **`Open Backup & Save Copy`** (navigates to `importExport` / Backup Vault panel OR calls existing 1-tap backup download action)
  - Secondary: **`Not now`** (sets `dismissed: true` permanently; quiet note: *"You can always back up anytime under Import / Export."*)

## Accessibility Checklist (Mandatory)
- Container: `role="region"` with `aria-label="Backup setup reminder"`.
- Both buttons: `min-h-11` (`>= 44px`).
- Clear `focus-visible` ring and readable `text-sm` body copy (`>= 4.5:1` contrast).
- Dismiss announces *"Reminder hidden. You can back up anytime under Import / Export."* via `role="status"` `aria-live="polite"`.
- Zero horizontal overflow at `360px` width.

## Guardrails & Verification
```bash
npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build
```
Visual check: at **360px** and **1280px**, verify card is **hidden** on empty herd, sample herd, and 4 real animals; verify it **appears** at 5 real animals with no backup; click `Not now`, reload, confirm it stays hidden.

## Report Back Format
Reply in 3–5 short lines: files changed, trigger-rule check, browser result, `Verified: PASS/FAIL`, `Need from you:`.
