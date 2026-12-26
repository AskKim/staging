# Walk: Import and Export hub (keeper build, /A3-5/)

Date: 2026-12-26 01:03 CST. Widths: 390 and 1280 px. Text only, no images.
A3-5 page: none written (reporting rules, 2026-12-25). This folder is the record and is deleted once the fixes are on main and Kim has looked.
Fixes sent to chat 8b4fc7b2 for rows 1, 2, 3, 5, 6, 8.

1. OPEN - Hub, sample-data nudge, `Remove sample data` - 390 - removed all 293 sample animals, 3 breedings, 7 tasks and 1 photo at once with no confirm dialog (telemetry went 293 animals to 0).
2. OPEN - same nudge - 390 and 1280 - `Remove sample data` 157x36 and `Dismiss` 56x36 are 36 px high, under 44.
3. OPEN - Hub header `Settings` - 1280 - 99x38 px, under 44 px high (not shown at 390).
4. OPEN (Kim) - System Backup `Include printable Binder pages in the complete backup` - 390 and 1280 - checkbox shown and checked, but the keeper build hides the binder module. The exported Complete Backup .ZIP held only pedigree-backup.json, records/animals.csv, photos/manifest.json, README.txt and no .htm pages. The control promises pages this build cannot write.
5. OPEN - Imports 2B, CSV mapping review, `Samples:` lines - 390 and 1280 - cut with ellipsis. At 390, 7 lines cut at 236 px client width (scroll widths 479, 272, 391, 253, 279, 240, 1191). At 1280 the Notes line cut at 854 px (scroll width 1191).
6. OPEN - Hub 2C `Review a Calendar (.ICS) File` dialog - 390 and 1280 - controls under 44 px high: `Close` 60x36, date presets 256x36 and 254x36, From/To fields 280x36 (390) and 346x36 (1280), `Clear outdated and overdue tasks` 221x36, `Choose calendar file` 142x40.
7. CLOSED BY RULING (Bo) - empty-herd disabled controls below 4.5:1: `Photos Folder Backup (0) (.ZIP)` 2.7:1 (opacity 0.45); `Export Formal Pedigree (.HTM)` and `Export Animal Transfer File (.JSON)` 3.17:1 (opacity 0.5); dialog `Clear outdated and overdue tasks` 3.17:1. Disabled controls are exempt; no fix. All non-disabled text passed 4.5:1.
8. OPEN - Hub, sample-data nudge, `Dismiss` - 390 and 1280 - visible label does not say what it does; accessible name is `Keep sample animals in this backup` (56x36 px).

Clean at both widths: page header, telemetry and tabs (except the 1280 Settings size); System Backup download grid (Complete .ZIP, Full .JSON, Database Only .JSON, Herd .CSV, Photos .ZIP, Download Database, Verified Pre-Upgrade Backup, Tidy confirm, Local Backups restore/delete confirm, Open Backup Copy error, Connect Backup Folder error, passphrase error; heavy-ZIP gate not reachable on this device tier); Merge preview, Restore preview, SQLite export and SQLite preview (Confirm & Replace asks first, 250x44 at 390); External importer staging error state and review preview (except the Samples truncation); Exporters cards; Cold Store modal empty state; encrypted-backup Unlock prompt and wrong-passphrase error. No sideways scroll at 390 or 1280 (scrollWidth 380/390 and 1270/1280). No label cut off at the Export ZIP and JSON export buttons. The calendar route itself was not opened.
