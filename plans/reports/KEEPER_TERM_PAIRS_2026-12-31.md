# Keeper term pairs — one thing, two names — 2026-12-31

**Job:** Idle work shape 23, "One thing, two names", from `AskKim/buffy` `agent/IDLE_WORK_SHAPES.md`.

**Base:** clean `AskKim/A3-5` `origin/main` `fb0a4ef40` (2026-12-31). No app file, test, budget, config, service worker, or chunk was changed.

**Method:** source walk of the keeper-facing screens on `fb0a4ef40`. Each entry below gives both words and the screen and file:line where each appears. This was not a browser walk and no build was run, so no rendered screen or console claim is made. Help-doc drafts that are hidden in the keeper build are not counted as screens.

**Check on main:** no existing `KEEPER_TERM_PAIRS_2026-12-31.md` report or copy of this 2026-12-31 list was found on `AskKim/A3-5` main or `AskKim/staging` main. Earlier shape 23 pages exist in history (2026-12-21 to 2026-12-25); this page records what is still present on the 2026-12-31 main.

## Worst one, and why

**Registration / GC** on the animal record is the same field as **Registration #** in Edit animal, **ARBA Reg** in Pedigree, **ARBA number** in the Animal Transfer File exporter, and **Reg #** on the Breed Registry & Show Worksheets card.

Why it is the worst: the registration number is permanent animal identity, and the record label joins it to `GC`. A keeper can think the record row is a combined Registration/GC value, then meet `ARBA Reg`, `ARBA number`, or `Reg #` elsewhere and not know they are all the same field. The cluster also touches a record screen, an edit form, a pedigree control, and two exports, so one wrong assumption follows an animal out of the app. The ear tag cluster (**Tattoo_ID** vs **Ear Number**) is a close second.

## Part 1 — For humans

Pairs are grouped by keeper task. Count: **50 pairs**.

### Identity and animal fields

| # | Word A (screen, file:line) | Word B (screen, file:line) | Same thing |
| --- | --- | --- | --- |
| 1 | `Registration / GC` — Animal record facts, `src/components/herd/animalProfile/AnimalProfileHeader.tsx:322` | `Registration #` — Edit animal → More details, `src/components/animalEditor/AnimalEditorDetailsFields.tsx:170` | The animal's registration number |
| 2 | `Registration / GC` — Animal record facts, `src/components/herd/animalProfile/AnimalProfileHeader.tsx:322` | `ARBA Reg` — Pedigree controls, `src/components/pedigree/PedigreeCanvas.tsx:583` | The registration number flag / field |
| 3 | `Registration / GC` — Animal record facts, `src/components/herd/animalProfile/AnimalProfileHeader.tsx:322` | `ARBA number` — Animal Transfer File exporter card, `src/domain/exporters/registry/builtinExporters.ts:790` | The animal's registration number in the export |
| 4 | `Registration / GC` — Animal record facts, `src/components/herd/animalProfile/AnimalProfileHeader.tsx:322` | `Reg #` — Breed Registry & Show Worksheets card, `src/domain/exporters/registry/builtinExporters.ts:818` (also `:819`) | The registration number column in the worksheet |
| 5 | `Tattoo_ID` — Herd `.CSV` export column and System Backup note, `src/domain/csvExport.ts:112`, `src/components/hub/HubBackupPanel.tsx:213` | `Ear Number` — Edit animal / Herd identifier label, `src/domain/models/helpers/displayText.ts:202` | The animal's required ear tag or tattoo |
| 6 | `Ear_ID` — 15-column Starter CSV template, `src/domain/importers/csvStarterTemplate.ts:23` | `Tattoo_ID` — 41-column Herd `.CSV`, `src/domain/csvExport.ts:112` | The ear tag column; starter alias for the fixed Herd column |
| 7 | `Tattoo / Ear #` — Compare Two Animals row / print card, `src/domain/compareTwoAnimals.ts:85`, `src/domain/printCardTranslations.ts:92` | `Ear Number` — Edit animal / Herd identifier label, `src/domain/models/helpers/displayText.ts:202` | The ear tag on screen and in print |
| 8 | `Ear ID / Tattoo / Tag` — CSV column mapping label, `src/domain/importers/csvColumnMapper.ts:58` | `Ear Number` — Edit animal / Herd identifier label, `src/domain/models/helpers/displayText.ts:202` | The ear tag when mapping an imported spreadsheet |
| 9 | `Registration_No` — Herd `.CSV` export column, `src/domain/csvExport.ts:132` | `Registration #` — Edit animal → More details, `src/components/animalEditor/AnimalEditorDetailsFields.tsx:170` | The registration number in export vs on screen |
| 10 | `Reg_No` — 15-column Starter CSV template, `src/domain/importers/csvStarterTemplate.ts:31` | `Registration_No` — 41-column Herd `.CSV`, `src/domain/csvExport.ts:132` | Starter-template alias for the fixed Herd column |
| 11 | `GC_No` — 15-column Starter CSV template, `src/domain/importers/csvStarterTemplate.ts:32` | `Grand_Champion_No` — 41-column Herd `.CSV`, `src/domain/csvExport.ts:133` | Grand Champion number column |
| 12 | `Show_Legs` — Herd `.CSV` export column, `src/domain/csvExport.ts:134` | `Show Legs / GC` — Animal record facts, `src/components/herd/animalProfile/AnimalProfileHeader.tsx:331` | The animal's show legs total |
| 13 | `DOB` — 15-column Starter CSV template, `src/domain/importers/csvStarterTemplate.ts:25` | `Birth Date` — Edit animal, `src/components/animalEditor/AnimalEditorBasicFields.tsx:56` | The animal's date of birth |
| 14 | `Notes` — Herd `.CSV` export column, `src/domain/csvExport.ts:141` | `Rabbit Note` — Animal record note line, `src/components/herd/animalProfile/AnimalProfileCare.tsx:132` | The free-text note on one animal |
| 15 | `Notes` — Litter Records Spreadsheet column, `src/domain/exporters/registry/builtinExporters.ts:651` | `Breeding notes` — Breeding Record pairing form, `src/components/breeding/PairingLoggerSection.tsx:643` | The free-text note on one pairing |

### Backup, restore, import, and export doors

| # | Word A (screen, file:line) | Word B (screen, file:line) | Same thing |
| --- | --- | --- | --- |
| 16 | `Save a backup` — Home / shell backup banner, `src/components/HomeSpeciesScreen.tsx:514`, `src/App.tsx:1289` | `Save Local Backup Now` — Import/Export → Local Backups, `src/components/unifiedBackupVault/UnifiedBackupVaultCards.tsx:182` | Save a manual Backup Copy in this browser |
| 17 | `Download Database` — Import/Export → System Backup button, `src/components/hub/HubBackupPanel.tsx:513` | `Replace Workspace (.SQLITE)` — Import/Export → 2A restore button, `src/components/hub/HubNativeRestoreSection.tsx:311` | The raw `.SQLITE` workspace file leaving and coming back |
| 18 | `Download Database` — Import/Export → System Backup button, `src/components/hub/HubBackupPanel.tsx:513` | `raw .SQLITE` — System Backup intro, `src/components/hub/HubBackupPanel.tsx:209` | The raw SQLite backup file |
| 19 | `System Backup` — Import/Export section 01 heading, `src/components/hub/HubBackupPanel.tsx:206` | `Backup` — Handover README / backup wording, `src/domain/handoverPack.ts:31` | The backup section / backup files |
| 20 | `Open Backups` — Home / shell backup banner button, `src/components/HomeSpeciesScreen.tsx:523`, `src/App.tsx:1301` | `System Backup` — Import/Export section 01 heading, `src/components/hub/HubBackupPanel.tsx:206` | The destination for backup files |
| 21 | `Local Backups` — Import/Export header panel, `src/components/hub/HubHeader.tsx:179` | `Backup Copies` — same header item count, `src/components/hub/HubHeader.tsx:181` | The copies kept inside this browser |
| 22 | `Local Backups` — Import/Export header panel, `src/components/hub/HubHeader.tsx:179` | `Local Backup Copies` — backup status sentence, `src/domain/backupStatus.ts:397` | The copies kept inside this browser |
| 23 | `Backup Copy` — vault row title, `src/components/unifiedBackupVault/UnifiedBackupVaultList.tsx:178` | `Local backup` — vault row meta line, `src/components/unifiedBackupVault/UnifiedBackupVaultList.tsx:117` | One stored backup copy row |
| 24 | `Review a Calendar (.ICS) File` — Import/Export → 2C button, `src/components/hub/HubCalendarImportSection.tsx:40` | `Review a calendar file (.ics)…` — Settings calendar button, `src/components/settings-sync/calendarSection/CalendarSectionPart3.tsx:138` | The door that reviews a calendar file before import |
| 25 | `2A · Native Restore & Herd CSV` — Import/Export section heading, `src/components/hub/HubNativeRestoreSection.tsx:134` | `Confirm & Merge Into App Data` — restore review button, `src/components/hub/HubRestoreInspectionPanel.tsx:178` | The restore flow vs the merge commit action |
| 26 | `Litter Records Spreadsheet` — Exporters card, `src/domain/exporters/registry/builtinExporters.ts:121` | `kindling spreadsheet` — Handover Pack description, `src/domain/exporters/registry/builtinExporters.ts:210` | The litter-history `.CSV` export (`kindling.csv`) |
| 27 | `Print list` — Species Hub task block button, `src/components/speciesDashboard/SpeciesTaskListPrintButton.tsx:57` | `Print task list` — Tasks screen button, `src/components/tasks/TasksPrintButton.tsx:53` | Print the open task list |
| 28 | `Import/Export` — shell menu / Settings jump, `src/App.tsx:510`, `src/components/settings-sync/SettingsOverviewPanel.tsx:278` | `Import / Export` — Home footer sentence, `src/components/HomeSpeciesScreen.tsx:555` | The Import/Export screen |
| 29 | `For-Sale Catalog` — Herd toolbar button, `src/components/herd/herdScreenView/HerdToolbarActions.tsx:182` | `Breeder Showcase — … For Sale` — same preview title, `src/components/herd/HerdOverlays.tsx:529` | The for-sale list and its preview |
| 30 | `Animal Transfer File` — Exporters card / restore note, `src/domain/exporters/registry/builtinExporters.ts:783`, `src/components/hub/HubRestoreInspectionPanel.tsx:121` | `Transfer Packet` — Pedigree controls button, `src/components/pedigree/PedigreeControlsPanel.tsx:346` | The one-animal offline pedigree transfer file |
| 31 | `Animal Transfer File` — Exporters card, `src/domain/exporters/registry/builtinExporters.ts:783` | `Single-Animal Transfer Packet` — Import/Export → Transfer Packet import, `src/components/external-importer/TransferPacketImportSection.tsx:156` | The same one-animal transfer file on import |

### Breeding, litter, and care

| # | Word A (screen, file:line) | Word B (screen, file:line) | Same thing |
| --- | --- | --- | --- |
| 32 | `Record births / counts` — Breeding Record ledger row, `src/components/breeding/BreedingLedgerSection.tsx:366` | `Record Kindling` — Species Hub task tray, `src/components/speciesDashboard/TaskCheckoffTray.tsx:164` + `src/domain/models/speciesPresets.ts:33` | The door to record a litter outcome |
| 33 | `Record births / counts` — Breeding Record ledger row, `src/components/breeding/BreedingLedgerSection.tsx:366` | `Update Kindling:` — litter outcome dialog title, `src/components/breeding/litterOutcome/LitterOutcomeModal.tsx:284` | The same outcome form, named as update |
| 34 | `Record births / counts` — Breeding Record ledger row, `src/components/breeding/BreedingLedgerSection.tsx:366` | `Save kindling outcome` — litter outcome submit button, `src/components/breeding/litterOutcome/LitterOutcomeFooter.tsx:130` | Saving the outcome from that door |
| 35 | `Planned pairing` — Breeding Record initial status, `src/components/breeding/PairingLoggerSection.tsx:588` | `Planned` — Growth & Survival lap sentence, `src/components/breeding/GrowthSurvivalTab.tsx:554` | A pairing planned but not yet bred |
| 36 | `Missed or slipped` — Species Hub task tray, `src/components/speciesDashboard/TaskCheckoffTray.tsx:174` | `Saving as Missed` — litter outcome warning, `src/components/breeding/litterOutcome/LitterOutcomeDateFields.tsx:212` | A pairing that did not produce a litter |
| 37 | `Inbreeding (COI)` — Breeding Record ledger / Pedigree controls, `src/components/breeding/BreedingLedgerSection.tsx:213`, `src/components/pedigree/PedigreeControlsPanel.tsx:201` | `Wright COI` — Animal record when show/breeder terms are on / Genetics heading, `src/components/herd/animalProfile/AnimalProfileHeader.tsx:304`, `src/components/BreedingScreen.tsx:163` | The inbreeding coefficient |
| 38 | `Inbreeding (COI)` — Breeding Record ledger / Pedigree controls, `src/components/breeding/BreedingLedgerSection.tsx:213` | `Projected Kinship (Wright COI)` — Breeding pair analysis heading, `src/components/breeding/GeneticsBreakdownSection.tsx:48` | The same projected COI measure |
| 39 | `Start a breeding` — Animal record button, `src/components/herd/animalProfile/AnimalProfileBreeding.tsx:41` | `Log Rabbit Breeding` — Breeding Record submit button, `src/components/breeding/PairingLoggerSection.tsx:743` | Open or submit the breeding pairing form |
| 40 | `Print or save PDF` — Animal record button, `src/components/herd/animalProfile/AnimalProfileHeader.tsx:211` | `Export .HTM / Print PDF` — Pedigree controls button, `src/components/pedigree/PedigreeControlsPanel.tsx:315` | Print or save the animal's pedigree document |
| 41 | `Export .HTM / Print PDF` — Pedigree controls button, `src/components/pedigree/PedigreeControlsPanel.tsx:315` | `Formal Pedigree` — Exporters card / depth option, `src/domain/exporters/registry/builtinExporters.ts:236`, `src/components/importExport/ExportersSection.tsx:177` | The formal pedigree document |
| 42 | `Weights & Care Journal` — Animal record section heading, `src/components/herd/HerdCareJournal.tsx:246` | `Care Log` — Bench quick note label, `src/components/bench/benchEntryCardNotes.tsx:42` | The animal's dated weight and care entries |
| 43 | `entries` — Weights & Care Journal heading count, `src/components/herd/HerdCareJournal.tsx:230` | `care logs` — journal footer count, `src/components/herd/HerdCareJournal.tsx:841` | Rows in the animal's care journal |
| 44 | `Palpation Finding` / `Ultrasound Scan Result` — care entry form heading, `src/components/herd/HerdCareJournal.tsx:637` | `Scan:` — saved care row, `src/components/herd/HerdCareJournal.tsx:727` | The saved result of a scan or palpation entry |

### Weight units

| # | Word A (screen, file:line) | Word B (screen, file:line) | Same thing |
| --- | --- | --- | --- |
| 45 | `Pounds & Oz` — Settings → Species Standards weight buttons, `src/domain/models/primitives.ts:150`, `src/components/settings-sync/SpeciesStandardsSection.tsx:159` | `lb + oz` — weight unit select on animal forms, `src/components/WeightUnitSelect.tsx:27` | Pounds-and-ounces weight display |
| 46 | `Pounds # Oz (7#6)` — Settings weight buttons, `src/domain/models/primitives.ts:151` | `lb + oz (7#6)` — weight unit select, `src/components/WeightUnitSelect.tsx:28` | Pounds-with-`#`-ounces weight display |
| 47 | `Decimal Pounds` — Settings weight buttons, `src/domain/models/primitives.ts:152` | `lb` — weight unit select, `src/components/WeightUnitSelect.tsx:29` | Decimal-pounds weight display |
| 48 | `Kilograms (Metric)` — Settings weight buttons, `src/domain/models/primitives.ts:153` | `kg` — weight unit select, `src/components/WeightUnitSelect.tsx:30` | Kilograms weight display |
| 49 | `Grams (Metric)` — Settings weight buttons, `src/domain/models/primitives.ts:154` | `g` — weight unit select, `src/components/WeightUnitSelect.tsx:31` | Grams weight display |

### One more identity pair

| # | Word A (screen, file:line) | Word B (screen, file:line) | Same thing |
| --- | --- | --- | --- |
| 50 | `Reg #` — Breed Registry & Show Worksheets card, `src/domain/exporters/registry/builtinExporters.ts:818` | `ARBA number` — Animal Transfer File card, `src/domain/exporters/registry/builtinExporters.ts:790` | The registration number named differently on two exporter cards |

## Part 2 — For AI / developers

- **Count:** 50 pairs on `fb0a4ef40`.
- **Worst:** rows 1–4 and 50 (Registration cluster), because the same required identity field has five names across the record, editor, pedigree, and two exports. Row 5 (`Tattoo_ID` vs `Ear Number`) is the second identity cluster.
- **No app change:** this report is look-only. No `src/` file, test, gate, budget, chunk, config, `sw.js`, or `AskKim/A3-5` source file was changed.
- **Limits:** source walk only; no browser, build, console, saved workspace, or native select walk. Screen names are taken from the component headings and labels at the cited lines.
