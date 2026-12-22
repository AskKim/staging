# TERM-PAIRS-1 — keeper term pairs on fresh A3-5 main — 2026-12-22

**Last-Edited Timestamp:** 2026-12-22
**Job:** TERM-PAIRS-1 (read-only measure). Work for Dana (Buffy D).
**Scope:** keeper-facing words on the app's screens only. Docs, dev pages and admin tools left out unless a keeper can reach them.
**Base:** `AskKim/A3-5` fresh `origin/main` `7cb3ab59634f3974f992a500a7c57e9668feb232` (read only; no A3-5 change).
**Build stamp:** not built; read from source at the commit above.

## PART 1 — FOR HUMANS

Twelve keeper-facing pairs where one thing has two names. Nothing was fixed. Wording calls belong to the owner.

### Group A — could make a keeper think two records are different things (worst)

| # | The two names | Screen of each (file:line) | Settle | Why |
| --- | --- | --- | --- | --- |
| 1 | "Archived (N)" / "Retired" | Herd → `Herd status` filter, `src/components/HerdScreen.tsx:1482` / Animal record → Herd Status select note, `src/components/herd/AnimalEditorSections.tsx:610-611` | "Archived" for the storage box; keep "Retired" only as a flag on an active animal | Both count animals out of the working herd, and "Retired" is a separate status in the editor, so calling archived records retired is wrong |
| 2 | "Archive it (recommended)" / "Delete anyway" | Delete animal dialog, `src/components/animalEditor/DeleteAnimalDialog.tsx:127` and `:140` (bulk bar says "Move to Archived", `src/components/herd/HerdBulkActionBar.tsx:93`) | "Archive it" for the reversible move; "Delete" only for clearing details | A keeper cannot tell from the two buttons whether Delete keeps or removes the record |
| 3 | "Cull list (N)" / "Archived (N)" | Herd → `Herd status` filter, `src/components/HerdScreen.tsx:1480` and `:1482` | Keep both, but "Cull list" for pending and "Archived" for finished | Pending culls and finished archives sit side by side in one filter and look like two storage boxes |
| 4 | "Sire (Buck)" / "Father (Buck)" | Pet birth certificate, `src/domain/alternativeCertificates.ts:225` / Breeding Certificate, `src/domain/alternativeCertificates.ts:428` | "Sire"/"Dam" on every certificate | The same parent is called Sire on one printed certificate and Father on another |
| 5 | "Update Kindling: ..." / "Litter notes" | Breeding → Log Kindling / Counts dialog, `src/components/breeding/LitterOutcomeModal.tsx:447` and `:1037` | "Kindling" for the birth event, "Litter" for the group of kits | One dialog uses the event word and the group word for the same outcome |
| 6 | "Native Restore" / "Confirm & Merge Into App Data" | Import/Export → tab label, `src/components/hub/HubImportsPanel.tsx:328` / same screen button, `src/components/hub/HubImportsPanel.tsx:706` | "Restore" for the flow, "Merge" only for the mode choice | The tab says Restore while the button says Merge, so a keeper may think they are different actions |

### Group B — untidy words only

| # | The two names | Screen of each (file:line) | Settle | Why |
| --- | --- | --- | --- | --- |
| 7 | "Breeding Record" / "Active Pairings" | Nav and screen title, `src/components/MobileBottomNav.tsx:21` / Species hub block, `src/components/speciesDashboard/SpeciesBreedingsBlock.tsx:72` | "Breeding Record" everywhere | The same saved rows are called a Breeding Record on one screen and Active Pairings on another |
| 8 | "For-Sale Catalog (N)" / "Breeder Showcase — ... For Sale" | Herd toolbar button, `src/components/HerdScreen.tsx:1714` / its preview title, `src/components/HerdScreen.tsx:1701` | "For-Sale Catalog" | One button and its own preview use two different names for the same list |
| 9 | "Home" / "All Species" | Home summary strip when no species is pinned, `src/components/HomeSpeciesScreen.tsx:1280` / bottom nav, `src/App.tsx:515` | Fine as it is | "Home" names the pinned-species landing and "All Species" names the whole-app landing; the difference is by design |
| 10 | "Farm / Rabbitry Name" / "My Workspace" | Settings → Identity field, `src/components/settings-sync/IdentitySection.tsx:114` / same field empty value, `src/components/settings-sync/IdentitySection.tsx:85` | "Farm / Rabbitry Name" | The field and its own empty value use two different names |
| 11 | "Upload Backup File (.JSON / .ZIP / .SQLITE)" / "Importing Backup File..." | Wiped storage recovery modal button idle, `src/components/WipedStorageRecoveryModal.tsx:464` / busy, `src/components/WipedStorageRecoveryModal.tsx:463` | "Restore" for the busy word | A backup restore should not say it is importing |
| 12 | "upload an exported backup file" / backup wording | Wiped storage recovery modal, `src/components/WipedStorageRecoveryModal.tsx:343` | "backup file" | A backup file is not an exported file |

## PART 2 — FOR AI / DEVELOPERS

- Read-only. No A3-5 source, test, gate, workflow or copy changed. No work order opened.
- Screens checked by source at the commit above; keeper reachability judged by module visibility (hidden help docs, admin and dev pages excluded).
- One short line per group on what it would take to fix:
  - Group A: each fix is a one-word or one-phrase change in the named file and line, plus its test assertion; no new control or screen.
  - Group B: same; these are label-only edits and can ride along with any copy pass.

Need from Dana: confirm which pairs to settle now and which to leave as is.
