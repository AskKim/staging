<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T3-05 — Task-First `Rescue Toolbox`, 4-Rung Reset Ladder & Zero-Support-Desk Copy

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-220`–`IDEA-226`, `IDEA-321`, `IDEA-323`, `IDEA-327`–`IDEA-329`, `IDEA-331`, `IDEA-333`, `IDEA-334`  
**Linked HQ (NOT in WO):** `hq-p-reset-rung4-default` *(do NOT change Rung 4 Factory Reset default/behavior without owner sign-off)*.  
**Owner locked rule (2026-12-30):** **Zero implied support desk** — no `mailto:`, `support_email`, `crash-recipient-email`, or `"for a helper"` copy inside `diagnostics/*` or `Rescue Toolbox` (`FIX-208`).  
**Boot lock:** Do **NOT** edit `src/App.tsx`, `src/main.tsx`, or `index.html` (`first/T1-06a` owns the sole approved `App.tsx` copy edit).

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/DevelopmentScreen.tsx` (843 lines), `src/components/development/DestructiveResetLab.tsx` (389 lines), `src/components/development/RescueBundlePanel.tsx` (235 lines), `src/components/development/HostTelemetryStrip.tsx`.
  - `src/components/diagnostics/DiagnosticsCacheRecoveryCard.tsx` (297 lines), `src/components/diagnostics/HerdTidyWizardModal.tsx` (664 lines), `src/components/diagnostics/DiagnosticsPhotoPrunerCard.tsx` (302 lines), `src/components/diagnostics/DiagnosticsSupportExportCard.tsx` (391 lines).
  - `src/components/FactoryResetPanel.tsx` (275 lines), `src/components/settings-sync/DesktopSandboxSection.tsx` (430 lines), `src/components/settings-sync/SettingsOverviewPanel.tsx` (440 lines), `src/components/settings-sync/StorageMemorySection.tsx` (226 lines).
  - `src/components/PwaInstallBanner.tsx` (152 lines), `src/components/StorageWarningBanner.tsx` (72 lines), `src/components/LostAndFoundPage.tsx` (505 lines), `src/app/pedigreeCalendarClient.ts:61` (`GOOGLE_CALENDAR_OFFLINE_MESSAGE`).

---

## Slice T3-05a — Task-First `"What's Going On?"` `Rescue Toolbox` & 3-Room Map (`IDEA-321`, `IDEA-323`, `IDEA-226`)
**Edit (3 files):** `src/components/DevelopmentScreen.tsx`, `src/components/settings-sync/SettingsOverviewPanel.tsx`, `src/components/development/DestructiveResetLab.tsx` *(verify/skip admin gates already done in `first/T1-05` `FIX-137`/`FIX-194`)*

1. Organize `src/components/DevelopmentScreen.tsx` (`Rescue Toolbox`) around plain keeper tasks (*"App won't load / looks old"*, *"Storage is full"*, *"Check or save a backup"*, *"Start over"*) instead of developer tabs.
2. Untangle `Settings` vs `Import / Export` vs `Rescue Toolbox` links (`src/components/settings-sync/SettingsOverviewPanel.tsx`, `IDEA-321`) so each room has one clear job with zero circular hops.
3. Gate testing labs (`DestructiveResetLab.tsx`, synthetic event triggers, dev registry card) strictly behind `isAppRouteEnabled('admin')` (`IDEA-226`, `FIX-137`, `FIX-194`).
4. **Checkpoint:** Verify with `admin` OFF that zero testing/dev lab buttons appear anywhere in `Rescue Toolbox`. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests && npm run verify:module-hidability`.

## Slice T3-05b — Unified 4-Rung Reset Ladder & Backup-Guarded DB Rebuild (`IDEA-222`, `IDEA-327`)
**Edit (3 files):** `src/components/DevelopmentScreen.tsx`, `src/components/diagnostics/DiagnosticsCacheRecoveryCard.tsx`, `src/components/FactoryResetPanel.tsx` + unit test *(verify/skip `FIX-132` lines already fixed in `first/T1-04`)*

1. Present recovery/reset options in one calm **4-rung ladder** (safest → most drastic; honor `hq-p-reset-rung4-default`):
   - Rung 1: Clear old app files / refresh shell (**keeps all records**)
   - Rung 2: Compact photos / clear caches (**keeps all text & animals**)
   - Rung 3: Rebuild local database (**blocked until a verified backup exists or explicit informed override** — `FIX-132`, `IDEA-222`)
   - Rung 4: Start over / Factory Reset (`src/components/FactoryResetPanel.tsx`, typed confirmation with `autoCorrect="off" autoCapitalize="none" spellCheck={false}`)
2. Never show a false-success banner if a step failed or returned early (`FIX-132`).
3. **Checkpoint:** Unit tests confirming Rung 3 refuses to wipe without verified backup check and never prints false success on failure. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T3-05c — Guided Photo Cleanup & `HerdTidyWizardModal` Hardening (`IDEA-223`, `IDEA-224`)
**Edit (2 files):** `src/components/diagnostics/HerdTidyWizardModal.tsx`, `src/components/diagnostics/DiagnosticsPhotoPrunerCard.tsx` + unit test *(verify/skip `FIX-134` / `isSubmitting` guards already done in `first/T1-12` / `T1-13`)*

1. Harden `src/components/diagnostics/HerdTidyWizardModal.tsx` (`isSubmitting` close guard, clear cancel/skip wording, `min-h-[44px]` controls, honest counts).
2. In `src/components/diagnostics/DiagnosticsPhotoPrunerCard.tsx`: guide keepers through safe full-res photo compacting **with quota/backup guard first** (`FIX-134`), plain before/after MB estimates, and clear undo/backup reminder (never delete original photos silently).
3. **Checkpoint:** Test photo pruner dry-run preview vs cancel vs run; confirm `Escape`/backdrop cannot abort an active write mid-batch. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T3-05d — Zero-Support-Desk Reports, `"Separate Record Folders"` & Install Help (`IDEA-220`, `IDEA-221`, `IDEA-225`, `IDEA-329`, `IDEA-331`)
**Edit (6 files):** `src/components/diagnostics/DiagnosticsSupportExportCard.tsx`, `src/components/development/RescueBundlePanel.tsx`, `src/components/settings-sync/DesktopSandboxSection.tsx`, `src/components/PwaInstallBanner.tsx`, `src/components/StorageWarningBanner.tsx`, `src/components/LostAndFoundPage.tsx` *(verify/skip `FIX-208` already fixed in `first/T1-06`)*

1. Remove every implied email/support-desk `mailto:` link and `"Logs & Support"` / `"for a helper"` phrasing across `DiagnosticsSupportExportCard.tsx` and `RescueBundlePanel.tsx` (`IDEA-225`, `IDEA-329`, `FIX-208`), using plain **self-check report / troubleshooting pack** wording (Save / Share / Copy only).
2. In `src/components/settings-sync/DesktopSandboxSection.tsx`: rename `"sandbox"` / technical folder jargon to **`"Separate Record Folders"`** (`IDEA-331`) with `min-h-[44px]` / `12px+`.
3. In `src/components/PwaInstallBanner.tsx` & `src/components/StorageWarningBanner.tsx`: make iPhone install steps tappable (not dead `<p>` text) and trim space warnings to one calm line (`IDEA-220`).
4. Check `src/components/LostAndFoundPage.tsx` preview cards (`IDEA-221`).
5. **Checkpoint:** `grep -rn 'support_email\|mailto:' src/components/diagnostics src/components/development` returns zero matches. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T3-05e — Plain Storage & `"Pause App Updates"` Language Sweep (`IDEA-328`, `IDEA-333`, `IDEA-334`)
**Edit (3–4 files):** `src/components/settings-sync/StorageMemorySection.tsx`, `src/app/pedigreeCalendarClient.ts`, `src/components/development/HostTelemetryStrip.tsx` + remaining `diagnostics/*` plain-copy targets *(verify/skip items already done in `first/T1-06`)*

1. Replace `OPFS`/`IndexedDB`/`SQLite` jargon across `src/components/diagnostics/*` and `src/components/settings-sync/StorageMemorySection.tsx` with plain **`Device Storage`** / **`Photo Space`** wording (`IDEA-328`, `IDEA-333`).
2. Unify `"Pause App Updates"` wording (replacing `"Manual Offline Mode"` in `src/app/pedigreeCalendarClient.ts:61`, `src/components/development/HostTelemetryStrip.tsx`, etc. — do **NOT** touch boot-locked `src/App.tsx`).
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:naming && npm run verify:a11y-targets && npm run verify:module-hidability
   ```
   Visually inspect `Rescue Toolbox` at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Adding any email support desk, telemetry beacon, or remote crash uploader.
- Editing boot-locked `src/App.tsx`, `src/main.tsx`, or `index.html`.
- Changing Rung 4 Factory Reset default without owner decision (`hq-p-reset-rung4-default`).
- Removing `Admin`-only recovery previews from Admin builds.

## Done When

- `Rescue Toolbox` is organized around plain keeper tasks with zero `admin` lab leaks when `admin` is off (`verify:module-hidability` passes).
- The 4-rung reset ladder blocks Rung 3 DB rebuild until a verified backup check passes and never prints false success on failure.
- `HerdTidyWizardModal` and `DiagnosticsPhotoPrunerCard` protect active writes and backup-guard photo compacting; zero `mailto:` / `support_email` strings remain; storage & `"Pause App Updates"` copy is plain English.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
