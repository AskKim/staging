# One thing, two names — keeper-facing term pairs (2026-12-21)

Scope: words a keeper sees on screens, dialogs, error sentences, help pages, printed certificates and exported files. Internal identifiers, CSS variables and agent docs are out of scope. I changed no words.

Method: read `src/components`, the routes and screen text, the printed/exported labels in `src/domain`, and the drafted keeper help pages in `src/components/HelpDocumentationModal.tsx` (`KEEPER_HELP_DOCS`; the documentation module ships hidden in a keeper build, so those help pages are drafted, not visible yet). Pairs are ranked by how likely a new keeper is to be confused.

## Fix first

**Archive vs Delete (pair 1).** The Delete dialog itself says "Delete moves X to Archived and clears its details", while Archive keeps every record and restore works from Archived. A new keeper cannot tell whether Delete keeps or removes the record, and one wrong tap clears details. Fix this copy first.

## Pairs, ranked

### 1. Archive vs Delete

- **Words:** `Move to Archived` / `Archive it` vs `Delete` / `Delete anyway`.
- **Screens:**
  - Herd screen bulk bar: `Move to Archived`, `Restore to Active`, `Delete`.
  - Herd list filter and row badge: `Archived (N)`, `· Archived`.
  - Animal Profile: `Move to Archived`, `Restore to Active Herd`, plus the line "A deleted animal comes back without its cleared details."
  - Animal Editor delete dialog: `Delete {name}?`, `Archive it`, `Delete anyway`, and "Delete moves {name} to Archived and clears its details".
- **Keep or drop:** Keep `Archive` for the reversible storage box. Keep `Delete` only for clearing the animal's details. Drop the sentence "Delete moves X to Archived"; say "Delete clears details and leaves an Archived marker." Do not use Archived as a verb for both actions.

### 2. Archived vs Retired

- **Words:** `Archived` vs `Retired`.
- **Screens:**
  - Herd screen Herd status filter: `Active (N)`, `Cull list (N)`, `Archived (N)`; the Active hint says `Active hides N retired, N archived, ...`.
  - Animal Editor: Herd Status select includes `Retired` and `Archived`; checkbox `Archived (storage box for records)` with the note "Retired is a separate flag on an active animal; Archived never competes with Retired."
  - Animal Profile and Herd list row: `Archived` badge and `Restore to Active Herd`.
  - Drafted Help page "Active, Archived, and Retired".
- **Keep or drop:** Keep both, but make the words do one job: `Archived` = place for records out of the working herd; `Retired` = flag on a living animal still in the herd. Drop the mixed filter wording that puts "retired" inside "Archived" without explaining it; label the places and flags plainly on the control.

### 3. Backup vs Snapshot

- **Words:** `Backup` vs `Snapshot`.
- **Screens:**
  - Import/Export Hub > `01 · System Backup`: `Timestamped Full Backup (.JSON)`, `Complete Backup (.ZIP)`, `Verified Pre-Upgrade Snapshot`.
  - Unified Backup Vault panel (in System Backup): `Local Backups (N)`, `Save Snapshot Now` / `Saving Snapshot...`, `Rolling IndexedDB Snapshot (Fallback)`, "Could not save this backup snapshot", "Could not restore this backup snapshot".
  - Wiped Storage Recovery modal: `Restore Rolling Backup` button and the busy text `Restoring Rolling Snapshot...`; "No local backup or rolling snapshot was found in this browser."
- **Keep or drop:** Keep `Backup` for every copy a keeper can save or restore. Drop `Snapshot` from keeper-facing actions and errors, or call it a "rolling backup"; the two words already appear on one button and its own busy text.

### 4. Restore vs Import

- **Words:** `Restore` vs `Import`.
- **Screens:**
  - Wiped Storage Recovery modal: `Restore Latest Local Backup`, `Restore Rolling Backup`, `Restore offloaded animals`, but the file button is `Upload Backup File (.JSON / .ZIP / .SQLITE)` and its busy text is `Importing Backup File...`.
  - Import/Export Hub > `02 · Imports`: `Pre-Restore Archive Inspector`, `Confirm & Replace App Data`, `Confirm & Merge Into App Data`; the same tab also holds Herd CSV and other format imports.
  - Import/Export Hub header/tabs: `02 · Imports` with hint `Native first`.
- **Keep or drop:** Keep `Restore` for putting a backup back. Keep `Import` for CSV, spreadsheet and other format files. Change the recovery modal busy word from `Importing Backup File...` to `Restoring Backup File...`; do not call backup recovery an import.

### 5. Restore vs Merge

- **Words:** `Restore` vs `Merge`.
- **Screens:**
  - Import/Export Hub > `02 · Imports`: `Pre-Restore Archive Inspector` (shown for both modes), mode labels `Replace Current App Data` and `Merge Into Current App Data`, buttons `Confirm & Replace App Data` and `Confirm & Merge Into App Data`.
  - Drafted Help page "Backup and Restore": "02 · Imports, 2A · Native Restore, Merge & Herd CSV".
  - Wiped Storage Recovery modal: `Restore ...` actions only.
- **Keep or drop:** Keep `Restore` as the name of the flow and keep `Replace` and `Merge` as its two named choices. Drop the phrase "Native Restore, Merge" as if they were three equal choices; call the modes `Replace` and `Merge`.

### 6. Backup vs Archive

- **Words:** `Backup` vs `Archive`.
- **Screens:**
  - Import/Export Hub > `02 · Imports`: dialog title `Pre-Restore Archive Inspector` for an uploaded backup file.
  - Wiped Storage Recovery modal: "upload an exported backup file"; `Upload Backup File`.
  - Import/Export Hub > `01 · System Backup`: "compressed .ZIP archives" in the memory caution.
  - Herd screen: `Archived` animals and `Move to Archived`.
- **Keep or drop:** Keep `Backup` for backup files. Keep `Archive` for the animal storage box and ZIP file-format wording if needed. Drop `Archive` from the backup inspector title; call it `Pre-Restore Backup Inspector`.

### 7. Farm / Rabbitry vs Workspace vs Herd

- **Words:** `Farm` / `Farm / Rabbitry Name` vs `Workspace` vs `Herd`.
- **Screens:**
  - Getting Started step 1: `Name your farm`, "Name your farm so it appears on your dashboard and printed pedigrees"; finish button `Finish with empty workspace`.
  - Settings > Identity: field `Farm / Rabbitry Name`; Settings Overview card also says `Farm / Rabbitry Name`, but the empty value shows `My Workspace`.
  - Import/Export Hub > Imports: "the workspace name", "current workspace", "A safety backup of your current workspace is saved first."
  - Wiped Storage Recovery modal: `Browser Storage Cleared — Restore Your Herd?`, "The workspace could not be rebuilt."
- **Keep or drop:** Keep `Farm / Rabbitry Name` for the keeper's name. Drop `Workspace` from keeper-facing labels and sentences (use "farm" or "your records"); keep `Herd` for the animals, not for the name. Do not show `My Workspace` beside a field called `Farm / Rabbitry Name`.

### 8. Sample vs Demo

- **Words:** `Sample` vs `Demo`.
- **Screens:**
  - Getting Started: option `Explore with a sample herd`, and right below it the line `${sampleAnimals} demo animals · ${sampleRecords} demo records`; finish button `Finish with sample herd`.
  - Sample data notice strip: `Load a sample herd`, `Remove sample data`.
  - Wiped Storage Recovery and Development reset: `sample herds`.
  - Drafted Help page: "legacy v4 demo backup".
- **Keep or drop:** Keep `Sample` for the built-in starter records. Drop `Demo` from keeper-facing copy. The first-run card currently uses both words for the same animals.

### 9. Remove vs Delete (sample data)

- **Words:** `Remove sample data` vs `Delete Sample Data`.
- **Screens:**
  - Sample data notice strip: `Remove sample data — choose a species or all`, `Remove all sample data`, `Remove {species} sample data`, `Remove sample animals`.
  - Species Hub menu and confirm dialog: `Delete Sample Data (N)`, `Confirm Delete {species} Sample Data`.
- **Keep or drop:** Keep `Remove sample data` everywhere. Drop `Delete Sample Data`; "remove" matches the notice and the fact that only sample records go.

### 10. Sire / Dam vs Father / Mother (printed certificates)

- **Words:** `Sire` / `Dam` vs `Father` / `Mother`.
- **Screens / exported files:**
  - Breeding Certificate print/preview: uses `parentLabels.sire` / `parentLabels.dam`, so Rabbit prints `Sire (Buck)` and `Dam (Doe)`.
  - Pet Birth Certificate print/export: uses `parentLabels.father` / `parentLabels.mother`, so the same Rabbit parents print `Father (Buck)` and `Mother (Doe)`.
  - Alternative certificate HTML export: uses `parentLabels.father` / `parentLabels.mother`.
  - Pairing form and Pedigree screens: use `Sire (Buck)` / `Dam (Doe)`.
- **Keep or drop:** Keep `Sire` / `Dam` for all pedigree and breeding documents and keepsake certificates. Drop `Father` / `Mother` from the printed birth certificate and alternative certificate, or show both in one fixed form; do not switch the role word between two certificates for the same parent.

### 11. Kindling vs Litter

- **Words:** `Kindling` vs `Litter`.
- **Screens:**
  - Breeding Record > `Log Kindling / Counts`: dialog title `Update Kindling: ...`; field `Actual Kindling Date`; error "Pick the actual kindling date before saving."
  - Same dialog: notes `Litter outcome notes` / "Litter notes (fostering details, nest quality, weights)"; line "The counts are kept on the litter"; toast `Litter updated & N kit records created.` and `Litter outcome saved.`
  - Breeding ledger row: `Kindling: <date>`; drafted Help page "Breeding and Kindling" explains "A litter is the group of kits from one kindling."
- **Keep or drop:** Keep `Kindling` for the birth event, its date and the status word for the species. Keep `Litter` for the group of kits and the counts. Make the dialog title and notes match that rule: `Log Kindling / Litter Counts`, `Litter notes`, and do not call the event itself a litter in the same dialog.

### 12. Breeding vs Pairing

- **Words:** `Breeding` / `Breeding Record` vs `Pairing`.
- **Screens:**
  - Primary Navigation and Mobile Bottom Navigation: `Breeding Record`.
  - Breeding Record pairing form: button `Log Rabbit Breeding`; edit button `Save Pairing Changes`; error "Could not log the Rabbit pairing"; status `Planned Pairing`.
  - Breeding ledger delete prompt: "Delete the pairing of ...".
  - Drafted Help page: "Breeding records one mating."
- **Keep or drop:** Keep `Breeding Record` for the screen and `Breeding` for the recorded event. Use `Pairing` only for the two parents themselves. Drop `Save Pairing Changes` and "Could not log the Rabbit pairing" in favour of `Save Breeding Changes` and "Could not log the Rabbit breeding".

### 13. For-Sale Catalog vs Breeder Showcase

- **Words:** `For-Sale Catalog` vs `Breeder Showcase`.
- **Screens:**
  - Herd screen toolbar: button `For-Sale Catalog (N)`; its title says "Preview, print stock sheet, or export a zero-server HTML For-Sale Catalog".
  - Showcase preview modal: heading `Breeder Showcase — Rabbit For Sale`; layout option `Showcase Cards + Stock Sheet`.
  - Animal Profile button title: `Breeder Showcase — Rabbit For Sale`.
- **Keep or drop:** Keep `For-Sale Catalog` for the keeper-facing button and preview. Drop `Breeder Showcase` from keeper-facing headings and layout labels; keep it only in file names if needed.

### 14. Home vs All Species

- **Words:** `Home` vs `All Species`.
- **Screens:**
  - Primary Navigation / Mobile Bottom Navigation and route label: `All Species`.
  - Home summary strip: label `Startup`, value `Home` when no species is pinned.
  - Shortcuts help: `All Species Home`; PWA install copy: `Home Screen`.
- **Keep or drop:** Keep `All Species` for the app's landing screen. Drop `Home` for that screen except in the phone's own `Home Screen` install wording; "Home" next to "All Species" looks like two destinations.

### 15. Backup vs Export

- **Words:** `Backup` vs `Export`.
- **Screens:**
  - Import/Export Hub tabs: `01 · System Backup` and `03 · Exporters`.
  - Wiped Storage Recovery modal: "upload an exported backup file".
  - Wiped Storage Recovery modal: "Could not export the report. Try again." for a report, separate from backup.
- **Keep or drop:** Keep `Backup` for full restore files. Keep `Export` for CSV, HTML and other open-format files. Drop the phrase "exported backup file" in recovery; call it a "saved backup file".

### 16. Tasks vs Chores

- **Words:** `Tasks` vs `Chores`.
- **Screens:**
  - Tasks screen and navigation tile: `Tasks`, `Open Tasks`, `Add Task`, `Task title`, `Save Task`, `Task list`.
  - Species Hub tile: `Open Tasks`; Breeding Record: `Auto-cascade Master Task List tasks`.
  - Drafted Help pages: "care chores", "lists each chore and its date", "`Tasks` lists each linked chore with its own date".
- **Keep or drop:** Keep `Tasks` for the screen, the records and the buttons. Drop `Chores` from keeper-facing help and copy, or use `task` even when explaining the farm job. The drafted help pages currently use both words in the same paragraph.

### 17. Cull list vs Archived

- **Words:** `Cull list` / `Soft cull` / `Hard cull` vs `Archived`.
- **Screens:**
  - Herd Herd status filter: `Cull list (N)` beside `Archived (N)`; Active hint: `... N cull-pending ...`.
  - Animal Editor cull panel: `Soft cull — sell or retire from breeding`, `Hard cull — terminal, butcher`; "Waits in the Cull list until it is sold. Nothing is archived yet." and "Waits in the Cull list until the cull is finished; finishing archives the animal."
  - Herd list badge: `Soft cull (to sell)` and `Hard cull (terminal)`.
  - Herd CSV export headers: `Status`, `Archived`, `Culled`, `Cull_Date`, `Cull_Reason`.
- **Keep or drop:** Keep `Cull list` for pending animals and `Archived` for the finished storage box. Drop "sell or retire from breeding" from the soft-cull label; `Retired` is a separate Herd Status, so say "sell or remove from breeding". In export docs, explain that `Culled` is the cull flag while `Archived` is the storage place.

## Counts and next job

- **Pairs listed:** 17.
- **Top fix:** Archive vs Delete, because the Delete dialog itself says Delete moves the animal to Archived while Archive keeps records restorable.
- **Next job revealed:** Rewrite the Delete animal dialog and the Herd/Animal Profile labels so Archive and Delete each carry one meaning, then fix the first-run Sample vs Demo line.
