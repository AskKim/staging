<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T3-02 — Backup Manifest, Pre-Upgrade Checkpoints & 3-2-1 Safety Check

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-200`, `IDEA-209`, `IDEA-212`, `IDEA-213`, `IDEA-306`, `IDEA-307`, `IDEA-312`, `IDEA-319`, `IDEA-034`, `IDEA-193`  
**Goal:** Backups-first trust: honest restore previews, zero-risk backup drills, automatic pre-upgrade checkpoints, real 3-2-1 guidance (including iOS), and accurate quota checks.

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/hub/HubImportsPanel.tsx` (279 lines), `src/components/hub/hubBackupArchiveActions.ts` (203 lines), `src/components/hub/HubBackupPanel.tsx` (711 lines), `src/components/hub/HubRestoreInspectionPanel.tsx`.
  - `src/components/backup/BackupSafetyCheckCard.tsx` (216 lines), `src/components/speciesDashboard/BackupDrillReminderStrip.tsx` (131 lines), `src/components/speciesDashboard/FirstRunBackupCard.tsx` (229 lines).
  - `src/components/unifiedBackupVault/UnifiedBackupVaultCards.tsx` (233 lines), `src/components/settings-sync/StorageForecastCard.tsx` (241 lines).
- **`[PACKED]` (read on `A3-5`):** `src/domain/upgradeGate.ts`, `src/domain/snapshotCompare.ts`, `src/storage/databaseStore.ts`.

---

## Slice T3-02a — Honest Whole-App Restore Preview & Mandatory SQLite Preview (`IDEA-200`, `IDEA-209`, `IDEA-306`)
**Edit (3–4 files):** `src/components/hub/HubImportsPanel.tsx`, `src/components/hub/hubBackupArchiveActions.ts`, `src/components/hub/HubRestoreInspectionPanel.tsx` + unit test *(verify/skip `FIX-092` counts already fixed in `first/T1-12`)*

1. Audit restore preview (`HubImportsPanel.tsx`, `HubRestoreInspectionPanel.tsx`) and backup archive actions (`hubBackupArchiveActions.ts`) against every active + hidden module collection and sidecar (`FIX-092`, `IDEA-306`).
2. Ensure SQLite imports **always** show a mandatory preview before replacing any data (`IDEA-209`), plus a calm 1-tap self-solve failure diagnosis explaining *why* a file could not be read (damaged, wrong format, newer app version, or empty).
3. Include missing/extra record counts honestly in restore preview and compare views.
4. **Checkpoint:** Test restoring (a) older backup, (b) backup with hidden-module records, (c) SQLite file, (d) corrupted archive — zero silent drops, zero overwrites without confirmation. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T3-02b — Pre-Upgrade Checkpoints & Future-Schema Guard (`IDEA-307`)
**Edit (3–4 files):** `src/domain/upgradeGate.ts` `[PACKED]`, `src/domain/snapshotCompare.ts` `[PACKED]`, `src/storage/databaseStore.ts` `[PACKED]` + unit test

1. Read `[PACKED]` `src/domain/upgradeGate.ts`, `src/domain/snapshotCompare.ts`, and `src/storage/databaseStore.ts` on `A3-5`.
2. Verify schema upgrades write a **rolling safety checkpoint** (keep 2 recent checkpoints safely without exhausting small-phone quotas) before migrating data.
3. Add a calm **future-schema guard**: if a user opens a backup exported by a **newer** version of the app, refuse to overwrite/downgrade silently and explain plainly how to stay safe.
4. **Checkpoint:** Unit tests simulating schema `vN → vN+1` (checkpoint created + recoverable) and `vN+2 → vN` (safely blocked with plain explanation). Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T3-02c — Universal 3-2-1 Guide, Vault Humility & Honest Non-OPFS Tracking (`IDEA-212`, `IDEA-213`, `IDEA-312`, `IDEA-319`)
**Edit (4 files):** `src/components/backup/BackupSafetyCheckCard.tsx`, `src/components/speciesDashboard/BackupDrillReminderStrip.tsx`, `src/components/unifiedBackupVault/UnifiedBackupVaultCards.tsx`, `src/components/settings-sync/StorageForecastCard.tsx` *(verify/skip `FIX-192` already done in `first/T1-12`)*

1. Update `BackupSafetyCheckCard.tsx` and `BackupDrillReminderStrip.tsx` with clear **3-2-1 off-device copy steps**, explicitly covering **iPhone / iOS Safari** (*Save to Files*, *AirDrop*, *Email to self*) alongside Android & Windows.
2. In `UnifiedBackupVaultCards.tsx`: replace absolute claims with honest vault humility (browser-stored vault copies vanish if browser data is cleared — user-owned off-device files come first!), pass `downloadedLastIso` accurately, and support clean non-OPFS backup copy preview (`FIX-192`).
3. In `StorageForecastCard.tsx`: show honest estimated space ranges and calm `"Bounce Right Back"` readiness check (never promise exact MB when browser quotas estimate).
4. **Checkpoint:** Verify non-OPFS mode, iOS copy, and 0-downloaded-backup state render accurately with zero false green checkmarks. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T3-02d — `"Test This Backup Safely"` Drill & `FirstRunBackupCard` (`IDEA-034`, `IDEA-193`)
**Edit (2–3 files):** `src/components/hub/HubBackupPanel.tsx`, `src/components/speciesDashboard/FirstRunBackupCard.tsx` + zero-write unit test

1. Add a 1-tap **`Test This Backup Safely`** drill button (`min-h-[44px]`) inside `src/components/hub/HubBackupPanel.tsx` that reads, verifies, and counts records in memory (**zero live writes**) and prints a clear pass/fail receipt.
2. Polish `src/components/speciesDashboard/FirstRunBackupCard.tsx` (`IDEA-034`) so brand-new keepers complete and verify one real downloaded backup easily without scary warnings.
3. **End-of-WO Check:** Automated test asserts **`0` DB writes** during the backup test drill; then run:
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:a11y-targets
   ```
   Visually inspect backup cards and drill flow at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Cloud backup servers or automatic remote uploads (manual/user-chosen folder sync lives in [`../fourth/T2-10-cloud-sync-safety.md`](../fourth/T2-10-cloud-sync-safety.md)).
- Advertising browser-stored vault copies as true off-device backups.

## Done When

- JSON, archive, and SQLite restores always preview full active + hidden module counts before any overwrite, with calm failure diagnosis and future-schema guard.
- Schema upgrades create rolling safety checkpoints (max 2) without blowing mobile quotas.
- 3-2-1 guide covers iOS, Android, and Windows honestly; vault cards show honest non-OPFS humility; `"Test This Backup Safely"` runs with automated proof of `0` DB writes.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
