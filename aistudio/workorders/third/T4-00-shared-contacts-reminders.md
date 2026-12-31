<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T4-00 (`T2-09`) — Shared Contacts (*"Enter Once, Reuse Everywhere"*) & Opt-In Backup / `HOLD` Nudges

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-256`, `IDEA-145`, `IDEA-290` · `FIX-065`, `FIX-155`  
**Linked HQ (NOT in WO):** `hq-n-barn-sitter-plugin-scope`  
**Run order:** **First in `third/`** — directly feeds [`T4-01-barn-sitter.md`](T4-01-barn-sitter.md), [`T4-02-for-sale-showcase.md`](T4-02-for-sale-showcase.md), [`T4-03-for-sale-handoff.md`](T4-03-for-sale-handoff.md), [`T5-01-binder-posters-printables.md`](T5-01-binder-posters-printables.md), and [`T5-02-vet-withdrawal-crm-wave.md`](T5-02-vet-withdrawal-crm-wave.md).

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/ReportsScreen.tsx:120–127` — passes `snapshot.settings.breederName`, `breederPhone`, `breederEmail`, `breederAddress` as `emergencyContacts` on the Barn Sitter Care Sheet because no separate Vet / Emergency / Sitter fields exist (`FIX-155`).
  - `src/components/ShowsScreen.tsx:285–289` — pre-fills only `exhibitorName: settings.breederName || ''`, leaving `exhibitorAddress`, `exhibitorPhone`, `exhibitorEmail` empty (`FIX-065`, `IDEA-145`).
  - `src/components/herd/HerdSaleSheetModal.tsx` (241 lines — **ON DISK**, NOT `[PACKED]`, NOT `src/components/HerdSaleSheetModal.tsx`!) — already pulls `breeder*` from `snapshot.settings` (`FIX-065`).
  - `src/app/ports/reminders.tsx` (127 lines) — injectable `RemindersPort` composing `@features/reminders` + `[PACKED]` `src/storage/reminderScheduler.ts`.
  - `src/components/speciesDashboard/BackupDrillReminderStrip.tsx` (131 lines), `src/components/healthReference/HealthReferenceBackupReminder.tsx` (97 lines).
- **`[PACKED]` (read on `A3-5`):** `src/domain/models.ts` (`WorkspaceSettings`), `src/storage/reminderScheduler.ts`.

---

## Slice T4-00a — Optional Vet, Emergency & Barn Sitter Contact Fields (`IDEA-256`, `FIX-155`)
**Edit (2–3 files):** `src/domain/models.ts` `[PACKED]`, Settings identity/contact component (e.g. `src/components/settings-sync/IdentitySection.tsx`), backup round-trip test

1. Inspect `WorkspaceSettings` in `[PACKED]` `src/domain/models.ts` on `A3-5` and add optional, nullable contact fields (`vetContact`, `emergencyContact`, `backupSitterContact`: name, phone, email/notes — **all optional, zero required fields**).
2. Confirm these fields persist inside the **main JSON/SQLite backup envelope** (never `localStorage`-only) and remain backwards-compatible with older backups (missing keys → empty).
3. Add a calm editable section in `Settings` (`min-h-[44px]`, `autoCorrect="off" autoCapitalize="none" spellCheck={false}` on email/phone/IDs, plain labels — no `"emergencyContacts"` jargon).
4. **Checkpoint:** Backup → restore test with an old backup (no new fields) and a new backup (populated Vet/Emergency/Sitter fields) — zero errors, zero data loss. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T4-00b — Reuse `breeder*` + Shared Contacts Across `Reports`, `Shows` & `Sale Sheet` (`IDEA-145`, `FIX-065`, `FIX-155`)
**Edit (3 files):** `src/components/ReportsScreen.tsx`, `src/components/ShowsScreen.tsx`, `src/components/herd/HerdSaleSheetModal.tsx` *(verify/skip lines already fixed in `first/T1-08d` `FIX-155` or `first/T1-09` / `T1-11` `FIX-065`)*

1. In `src/components/ReportsScreen.tsx:120–127`: pull **separate** Vet / Emergency / Sitter contacts when populated, clearly labeled (*Owner*, *Vet*, *Emergency Contact*, *Backup Sitter*) — fall back to blank write-in lines when unset instead of passing owner info disguised as emergency contact.
2. In `src/components/ShowsScreen.tsx:285–289`: pre-fill `exhibitorName`, `exhibitorAddress`, `exhibitorPhone`, `exhibitorEmail` from `snapshot.settings.breeder*` (plus optional saved registry number), with a 1-tap **"Update my saved breeder info"** checkbox to sync edits back to Settings.
3. In `src/components/herd/HerdSaleSheetModal.tsx` (`FIX-065`): fix any remaining `z-50` → `z-(--z-modal)` layering and naive `'animals'` plural (`formatCountNoun`), keeping `breeder*` reuse aligned with `Shows` and `for-sale`.
4. **Checkpoint:** Verify changing breeder phone once in Settings updates `Shows` preview, `Sale Sheet`, and `Reports` owner line automatically. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T4-00c — Document Remaining *"Enter Once"* Bridges (`IDEA-256`)
**Edit (1–2 files):** Lightweight pure handoff helper/types in `src/app/` (keep minimal — do NOT rewrite `Economics`, `Shows`, or `Feed`!)

1. Inspect remaining cross-module bridges in `IDEA-256` (Breeding fee → `Economics`, Show expenses/mileage → `Economics`/`Mileage`, Feed receipt → `Economics`).
2. Add lightweight pure handoff helper signatures in `@app/*` (or a clean interface seam for `T3-08` and future module WOs) so plugins reuse one seam instead of duplicating contact/money forms.
3. **Checkpoint:** `npx tsc --noEmit && npm run verify:layers` (zero cross-feature imports).

## Slice T4-00d — Opt-In Local Backup & Withdrawal-`HOLD` Nudges (`IDEA-290`)
**Edit (2–3 files):** `src/app/ports/reminders.tsx`, `src/storage/reminderScheduler.ts` `[PACKED]`, Settings reminders UI + unit test *(reuse `formatWithdrawalHoldLabel` from `first/T1-02a`)*

1. Extend `src/app/ports/reminders.tsx` and `[PACKED]` `src/storage/reminderScheduler.ts` with two calm, **OFF-by-default** opt-in local notification categories (+ 1-tap `Pause All` and `Snooze 7 days`):
   - **Backup check-in:** *"It's been [X] days since your last saved backup file."*
   - **Withdrawal `HOLD` ending soon:** *"[Name]'s withdrawal period clears tomorrow — tap to double-check."* (**Never** say *"safe"* when the clear date is missing or unknown! Reuse `formatWithdrawalHoldLabel` from `first/T1-02a`.)
2. Show one honest **Device Reliability Line** directly under the toggle explaining plain browser/OS notification limits (no false promise of guaranteed wakeups when force-closed or battery-restricted).
3. Leave any Morning Briefing link stubbed/hidden until `fifth/T5-04-audio-voice-briefing.md` (`IDEA-274`) lands.
4. **End-of-WO Check:** Unit tests confirming (a) both categories default `false`, (b) missing clear date never emits `"safe"`, (c) snooze suppresses delivery cleanly; then run:
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:a11y-targets
   ```
   Visually inspect Settings contacts + nudges at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Making Vet / Emergency / Sitter contacts mandatory.
- Building the `barn-sitter` plugin itself ([`T4-01-barn-sitter.md`](T4-01-barn-sitter.md)) or `Morning Barn Briefing` audio (`fifth/T5-04-audio-voice-briefing.md`).
- Push servers, cloud notification services, or remote tracking.
- Inventing medication withdrawal days or veterinary advice.

## Done When

- Optional Vet / Emergency / Sitter contacts save in the main DB + JSON backup envelope (backwards-compatible with older backups) and populate `Reports` cleanly without disguising `breeder*` as emergency contacts.
- `Shows` and `HerdSaleSheetModal` pre-fill `breeder*` consistently with 1-tap sync back to Settings.
- Both local reminder nudges default OFF, include an honest Device Reliability Line, never say `"safe"` on missing clear dates, and support `Pause All` / `Snooze 7 days`.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
