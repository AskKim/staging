SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

# State — double save, fast submit (DOUBLE-SAVE-1) (2026-12-22)

**Last-Edited Timestamp:** 2026-12-22
**Job:** `DOUBLE-SAVE-1` for Dana (Buffy D): test double submits across the animal, breeding, kindling and weight forms, plus a duplicate CSV import and a duplicate restore. Read-only measurement; no source, test, gate, workflow or deploy change, no commit, no branch.
**Base:** fresh `origin/main` `779f6718` in `AskKim/A3-5`.

## Build and browser used

- Keeper build: `npm run build` on base `779f6718`. `dist/build.json` records entry `assets/index-C9g8QJ2Z.js`, commit `779f6718`, built at `2026-12-22T17:29:54.918Z`, `dev: false`, app version `0.1.0-alpha.4`.
- Browser: Chromium through the Freebuff preview browser tool (page snapshots). Single tab `8ED71CFA47F17340497B1CAFA4DE4F03` on one fresh onboarded workspace with the sample Rabbit herd (started Active 11, Archived 282; 3445 animals total).
- App URL: `https://pv-c2d20ad6acec-agent37-5c9cadf0-ad19-4896-bf20-634e0626172a.freebuff.site/`
- Double presses were sent with synchronous `click()` via `preview_debug` evaluate, so the second press landed before the first save finished.

## PART 1 — FOR HUMANS

No duplicate row appeared in any of the six cases. Each double press took effect once.

- **Add animal.** Two synchronous clicks on the filled Add Rabbit form created one animal, not two. Run twice (DS Double Test, NZR-DS-1, then DS Double Test 2, NZR-DS-2): Active 11 → 12 → 13, one animal per double press, one toast per save. No duplicate row.
- **Breeding.** Two synchronous clicks on the filled breeding form created one ledger record. Ledger 3 → 4 (DS Double Test × Copper Creek Firestorm). No duplicate. One new record only.
- **Kindling.** Two synchronous clicks on Save kindling outcome saved once. Toast: "Litter updated & 3 kit records created". Active herd 13 → 16 (three kits added once). No duplicate kit records.
- **Weight.** Two synchronous clicks on Save Entry in the weight/care form saved one entry. "Weights & Care Journal" moved from 0 to 1 entry (10 lb 0 oz). No duplicate entry.
- **Herd (.CSV) import twice.** The same exported Herd (.CSV) (3445 rows) was imported and merged twice back to back. First merge: 3445 matched existing, 0 new. Second merge: 3445 matched existing, 0 new. Animal count stayed 3445. The app showed an import receipt both times ("New animals added: 0"). No duplicate animals.
- **Restore twice.** Pressing Restore on a Backup Copy twice fast opened one confirmation dialog, not two. Pressing Confirm Restore twice fast performed one restore. Animal count moved 3445 → 3441 once. No duplicate restore, no double-replace.

The keeper was told in every case: one toast per save for the four forms, and an import receipt for both CSV runs. For restore, the keeper sees the confirmation dialog (Confirm Restore / Cancel) and the changed animal count; no separate toast was observed.

## PART 2 — FOR AI / DEVELOPERS

Reproduction steps (keeper build above; all observations are from the browser, not source alone).

1. **Add animal (double press).** Open Herd → Add Rabbit. Fill name `DS Double Test`, ear tag `NZR-DS-1`, and save fields. Click the Add/Save button twice synchronously via evaluate. Result: one animal created; Active 11 → 12; one toast `DS Double Test`. Repeat for `DS Double Test 2` / `NZR-DS-2`: Active 12 → 13. No duplicate row in the herd list.
2. **Breeding (double press).** Open Breeding Record. Pick sire Copper Creek Firestorm, dam DS Double Test, breeding date 2026-12-22, initial status Bred. Click `Log Rabbit Breeding` twice synchronously. Result: one ledger record `DS Double Test × Copper Creek Firestorm`; ledger 3 → 4. No duplicate.
3. **Kindling (double press).** Open the breeding record above → `Record births / counts` (Update Kindling). Set kindling date 2026-12-22, Born 3, "Add these kits to the herd" checked. Click `Save kindling outcome` twice synchronously. Result: one save; toast "Litter updated & 3 kit records created"; Active 13 → 16; three kits DS Double Test Kit #1/2/3 (NZR-DS-K1/2/3) added once. No duplicate kit records.
4. **Weight (double press).** Open DS Double Test → `Log weight or care`. Type `Weight` = 10 (Pounds & Oz), entry date 2026-12-22. Click `Save Entry` twice synchronously. Result: one entry; "Weights & Care Journal (1 entry)"; animal weight shows 10 lb 0 oz. No duplicate journal entry.
5. **Duplicate Herd (.CSV) import.** Export Herd (.CSV) (3445 rows) from Import/Export → System Backup. Import/Export → Imports → set the hidden file input (accept `.csv,text/csv`) to that file. Review shows 3445 animals, 3445 matched existing. Click `Merge 3445 Animals Into This App` once. Receipt: "3445 rows matched … New animals added: 0." Set the same file input again and click Merge again (clicked twice synchronously on the second run). Receipt again: "3445 rows matched … New animals added: 0." Animal count stayed 3445. No duplicate animals.
6. **Duplicate restore.** Import/Export → System Backup. Click the first `Restore` button on a Backup Copy twice synchronously: one confirmation dialog appears (Confirm Restore / Cancel), not two. Click `Confirm Restore` twice synchronously: one restore completes. Animal count moved 3445 → 3441 once. No duplicate restore, no double-replace.

**No source files were changed for this job.** The prior `HEALTH-ISSUE-NAMES-1` trimmed edits remain stashed at `stash@{0}` and were not applied.

**What is needed from Dana:** confirmation that "no duplicate row in any case" closes DOUBLE-SAVE-1, or a call on whether the forms need an explicit disabled-during-save guard and a "saved" receipt even though the second press did not take effect. No code change was made here; this page is measurement only.

## Dana's call, 2026-12-22 12:10 Central

DOUBLE-SAVE-1 closes as measured. No duplicate row appeared in any of the six cases, and the keeper was told each time: one toast per save on the four forms, an import receipt on both CSV runs, and a confirmation dialog plus a changed count on the restore.

- **Not doing: a disabled-during-save guard.** The second press already takes effect once, so a disabled state would add a control and new copy to solve a problem that does not happen.
- **Not doing: a separate "saved" receipt on restore.** The confirmation dialog and the changed animal count already tell the keeper the restore happened. If a receipt is ever wanted, it goes on the V4 backlog behind the byte freeze.
- **Keep the CSV habit that saved this:** merging a Herd (.CSV) twice matches existing animals and reports `New animals added: 0`. That is the behaviour a keeper needs, and the receipt already says it.
