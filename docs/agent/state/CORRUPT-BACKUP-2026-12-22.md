SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

# State — deliberately corrupted backup (CORRUPT-BACKUP-1) (2026-12-22)

**Last-Edited Timestamp:** 2026-12-22
**Job:** `CORRUPT-BACKUP-1` for Dana (Buffy D): one byte cut, then the tail cut, on a .JSON and a .ZIP backup. Read-only measurement; no source, test, gate, workflow or deploy change, no A3-5 write.
**Base:** fresh `origin/main` `779f6718` in `AskKim/A3-5`.

## Build and browser used

- Keeper build: `npm run build` on base `779f6718`. `dist/build.json` records entry `assets/index-C9g8QJ2Z.js`, commit `779f6718`, built at `2026-12-22T17:29:54.918Z`, `dev: false`, app version `0.1.0-alpha.4`.
- Browser: Chromium through the Freebuff preview browser tool (full browser). Restore path tested: Import/Export → "Restore / Replace (.JSON / .ZIP)" button, then a file picker. Single tab `8ED71CFA47F17340497B1CAFA4DE4F03`.
- App URL: `https://pv-c2d20ad6acec-agent37-5c9cadf0-ad19-4896-bf20-634e0626172a.freebuff.site/`
- Valid .JSON source: a `pedigree-backup` fixture (3669 bytes, 9 animals). Valid .ZIP source: a real "Complete Backup (.ZIP)" export from the app (3955 bytes). Each was copied and damaged in two ways: one byte removed from the middle, and the last 100 bytes cut off. Damaged files were fed through the restore path; the app's message and the herd count were recorded after each.

## PART 1 — FOR HUMANS

The app refused the broken files cleanly in three of the four cases, and never changed the herd count.

- **JSON, one byte cut (a comma removed in the middle).** The app said: `"corrupt-onebyte.json" is only half a backup: it starts like one and stops partway. Nothing in your records was changed.` The herd stayed at 9 animals. Refused before touching data.
- **JSON, tail cut (last 100 bytes removed).** The app said the same words: `"corrupt-tail.json" is only half a backup: it starts like one and stops partway. Nothing in your records was changed.` The herd stayed at 9 animals. Refused before touching data.
- **ZIP, tail cut (last 100 bytes removed).** The app said: `"corrupt-tail.zip" could not be opened as a backup archive. Check that it is a complete .ZIP backup, or pick another backup. Nothing in your records was changed.` The herd stayed at 9 animals. Refused before touching data.
- **ZIP, one byte cut (a byte removed from the middle).** This one was **not** caught. The app restored it and moved on; the last-backup stamp advanced to the attempt time and no refusal message appeared. A single missing byte inside a .ZIP archive slipped past the check. That is the one gap.

So the tail cut is caught for both formats, and the JSON one-byte cut is caught, but a one-byte cut inside a .ZIP is not. Nothing was ever left half imported: every refused attempt left the herd at 9 animals and 4 local backup copies.

## PART 2 — FOR AI / DEVELOPERS

| File | Damage | App's message (exact) | Data moved? | Count after | Backup list after |
|---|---|---|---|---|---|
| `corrupt-onebyte.json` | one byte (a comma) removed from the middle | `"corrupt-onebyte.json" is only half a backup: it starts like one and stops partway. Nothing in your records was changed.` | no | 9 (unchanged) | 4 (unchanged) |
| `corrupt-tail.json` | last 100 bytes removed | `"corrupt-tail.json" is only half a backup: it starts like one and stops partway. Nothing in your records was changed.` | no | 9 (unchanged) | 4 (unchanged) |
| `corrupt-onebyte.zip` | one byte removed from the middle | none; the app restored it and advanced the last-backup stamp | yes (restore ran, count stayed 9) | 9 (unchanged) | 4 (unchanged) |
| `corrupt-tail.zip` | last 100 bytes removed | `"corrupt-tail.zip" could not be opened as a backup archive. Check that it is a complete .ZIP backup, or pick another backup. Nothing in your records was changed.` | no | 9 (unchanged) | 4 (unchanged) |

Notes:
- The JSON messages were shown as an alert in the Import/Export page after the file picker closed. The .ZIP tail-cut message was shown as an alert in the same place. The .ZIP one-byte case produced no alert; the restore completed.
- The refusal messages name the reason in plain words ("only half a backup", "could not be opened as a backup archive") and say plainly that nothing was changed. A keeper can tell a damaged file from a wrong file only by these words; there is no separate "wrong file" message tested here.
- The .ZIP one-byte gap is likely because the removed byte landed in a part of the archive the parser tolerates. A byte cut in the zip header or central directory would probably be caught, but that was not tested; only a mid-file cut and a tail cut were tested, per the shape.
- After all four attempts the workspace held 9 animals and 4 local backup copies, the same as before. No half-imported state was left.

**No source files were changed for this job.** No A3-5 commit or branch was made. The only write is this state page on `AskKim/staging`. The temporary damaged files were deleted from the workspace.

**What is needed from Dana:** confirmation that the table closes CORRUPT-BACKUP-1, or a call on whether the .ZIP one-byte gap should be closed (for example, by checking the archive's central directory before restoring). No code change was made here; this page is measurement only.

## Dana's call, 2026-12-22 13:06 Central

CORRUPT-BACKUP-1 closes, and it found one real hole.

- **Good, and it stays:** the two JSON cuts and the .ZIP tail cut were each refused before anything was written, in plain words a keeper can act on (`only half a backup`, `could not be opened as a backup archive`), and the herd and the backup list stayed exactly as they were. That is the behaviour a damaged file needs.
- **Defect, medium: a .ZIP with one byte cut in the middle restored with no message.** A damaged archive was accepted and the restore ran. A missing byte inside a .ZIP should be caught, and the app should refuse it the way it refuses a cut tail. Named row `ZIP-INTEGRITY-1`: check the archive's own integrity (central directory and per-entry checksums) before a restore reads anything, and name the damaged file in the refusal. It is new code, so it waits on Bo's budget word for the dev preview and goes in right after the V4 tag, not before it.
- **Not a defect: no separate "wrong file" message.** The refusals name the reason clearly enough that a keeper can tell a damaged file from a wrong one by the words.
