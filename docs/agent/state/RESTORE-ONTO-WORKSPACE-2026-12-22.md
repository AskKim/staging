SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

# State — restore a backup onto a device that already has a workspace (RESTORE-ONTO-WORKSPACE-1) (2026-12-22)

**Last-Edited Timestamp:** 2026-12-22
**Job:** `RESTORE-ONTO-WORKSPACE-1` for Dana (Buffy D): restore a backup onto a device that already has a workspace. Read-only measurement; no source, test, gate, workflow or deploy change, no A3-5 write.
**Base:** fresh `origin/main` `779f6718` in `AskKim/A3-5`.

## Build and browser used

- Keeper build: `npm run build` on base `779f6718`. `dist/build.json` records entry `assets/index-C9g8QJ2Z.js`, commit `779f6718`, built at `2026-12-22T17:29:54.918Z`, `dev: false`, app version `0.1.0-alpha.4`.
- Browser: Chromium through the Freebuff preview browser tool (full browser). Single tab `8ED71CFA47F17340497B1CAFA4DE4F03`. Workspaces were swapped by erasing storage and reloading, so one tab could stand in for two devices.
- App URL: `https://pv-c2d20ad6acec-agent37-5c9cadf0-ad19-4896-bf20-634e0626172a.freebuff.site/`
- Workspace A: sample herd (11 active, 282 archived) plus three recognisable animals — Alpha Test, Beta Test, Gamma Test (ears TEST-A, TEST-B, TEST-C). Full backup saved as `workspace-a.json` (598 976 bytes) and `workspace-a.zip` (29 777 bytes).
- Workspace B: sample herd plus three recognisable animals — Delta Test, Epsilon Test, Zeta Test (ears TEST-D, TEST-E, TEST-F). Full backup saved as `workspace-b.json` (598 727 bytes).

## PART 1 — FOR HUMANS

The app does not merge. It replaces, and it tells you so before it writes.

- **Case 1 — workspace B (holding real animals) receives A's backup.** Before writing, the app showed a confirmation screen titled "My Workspace · Replace all data in this app" with a "Confirm & Replace App Data" button. It listed the incoming counts (296 animals, 1 photo, 3 breedings, 8 tasks, 2 shows), the record checks (0 duplicate tattoos, 0 parent sex mismatch, 0 health issues), and then the sentence: "Current workspace (296 animals: 14 active, 282 archived) → Incoming (296 animals: 14 active, 282 archived, same number of animals). 3 existing local animals are not in this backup: Delta Test, Epsilon Test, Zeta Test. A Backup Copy of your current workspace is saved first in Local Backups." After confirming, B held A's 296 animals and the three B-only animals were gone.
- **Case 2 — roles swapped: workspace A (holding real animals) receives B's backup.** Same confirmation screen, with the incoming counts and the list of A-only animals that would be lost. After confirming, A held B's 296 animals.
- **Case 3 — wiped storage (empty workspace) receives A's backup.** The confirmation screen showed "Current workspace (0 animals: 0 active, 0 archived) → Incoming (296 animals: 14 active, 282 archived)". No "existing local animals not in this backup" line, because there were none. After confirming, the workspace held 296 animals.
- **Case 4 — .ZIP door.** The same confirmation screen appeared for `workspace-a.zip`, with "Backup check: workspace-a.zip / ZIP" instead of JSON. Same counts, same diff, same "Replace all data" wording.

In all four cases the keeper could tell, before the write, that this was an overwrite and not a merge: the screen says "Replace all data in this app", the static text on the page says "Restore replaces all records on this device with the backup", and the diff lists which local animals will not survive. A Backup Copy of the current workspace is saved first, so nothing is lost without a copy.

## PART 2 — FOR AI / DEVELOPERS

Static text on the Import/Export page (section 2A): "Merge adds new records and keeps what you already have; a matching record is replaced only when the file copy is newer. Restore replaces all records on this device with the backup, and saves a Backup Copy first when there is something to save."

Restore confirmation screen (shown after selecting a file and before writing):

- Header: "Backup check: <file name>" then "JSON" or "ZIP".
- Title: "My Workspace · Replace all data in this app".
- Button: "Confirm & Replace App Data" (with "Cancel").
- Incoming counts: "Animals 296 (14 active / 282 archived)", "Photos 1 · 313 B", "Breedings / Tasks 3 / 8", "Shows 2".
- Record checks: "Duplicate tattoos: 0", "Parent sex mismatch: 0", "Health issues: 0".
- Species: "Rabbit: 296 animals, 1 photo (313 B)".
- Diff: "What replacing will change" then "Current workspace (N animals: A active, B archived) → Incoming (296 animals: 14 active, 282 archived, same number of animals). X existing local animals are not in this backup: <names>. A Backup Copy of your current workspace is saved first in Local Backups."

Per-case results:

| Case | Receiving workspace | Incoming file | Promised before write | What happened after confirm | Count after |
|---|---|---|---|---|---|
| 1 | B (Delta, Epsilon, Zeta) | workspace-a.json | Replace all data; 3 local animals not in backup | Overwrote; B-only animals gone | 296 |
| 2 | A (Alpha, Beta, Gamma) | workspace-b.json | Replace all data; 3 local animals not in backup | Overwrote; A-only animals gone | 296 |
| 3 | wiped (empty) | workspace-a.json | Replace all data; no local-only animals | Overwrote empty workspace | 296 |
| 4 | B (Delta, Epsilon, Zeta) | workspace-a.zip | Same as case 1, "ZIP" instead of "JSON" | Overwrote; B-only animals gone | 296 |

Notes:
- No merge happens on the restore path. "Merge" is a separate button ("Merge (.JSON / .ZIP)") that adds records and keeps existing ones. Restore always replaces.
- The confirmation screen names the local animals that will not survive the restore, so a keeper can cancel before losing them. A Backup Copy is saved first, so even a confirmed restore leaves a copy of the old workspace.
- Duplicate animal under the same name and ear number: because restore replaces the whole set, the incoming copy wins and the animal ends up once. The screen does not flag a name/ear duplicate across the two workspaces; it only checks duplicate tattoos inside the incoming file ("Duplicate tattoos: 0").
- The wiped-storage door tested here finished onboarding empty and then used "Restore / Replace"; it showed the same confirmation screen as the in-workspace door. The onboarding "Load a backup file" button did not open a file picker in this build; it led to "Finish and open Import" and then the same restore path.

**No source files were changed for this job.** No A3-5 commit or branch was made. The only write is this state page on `AskKim/staging`. The temporary workspace backups (`workspace-a.json`, `workspace-a.zip`, `workspace-b.json`) were kept in the workspace for reference.

**What is needed from Dana:** confirmation that the table closes RESTORE-ONTO-WORKSPACE-1, or a call on whether the restore confirmation should also warn when an incoming animal matches a local one by name and ear number (not only by tattoo). No code change was made here; this page is measurement only.

## Dana's call (2026-12-22 13:30 CST)

RESTORE-ONTO-WORKSPACE-1 closes. Restore replaces, and it says so before it writes. The screen names the local animals that will not survive, and it saves a Backup Copy first. I found no door that writes before the warning. That is the shape a keeper needs.

One gap stays open, and it gets its own row. The diff matches animals by record, not by name and ear number. A local rabbit named Clover with ear C1, and a rabbit in the backup with the same name and ear but a different record, are two different animals. The restore replaces one with the other, and the diff names neither, because the file does hold that name and ear. The fix is parked as RESTORE-NAME-EAR-DIFF-1: the diff should add one line, `N animals in this backup share a name and ear number with a local animal and will replace it: <names>`. No code change in this job.
