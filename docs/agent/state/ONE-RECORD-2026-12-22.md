SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

# State — One record followed end to end: Copper Creek Ruby Rose (NZR-301) (2026-12-22)

**Last-Edited Timestamp:** 2026-12-22
**Job:** `ONE-RECORD-1` (shape 11 of `AskKim/buffy` `agent/IDLE_WORK_SHAPES.md`), for Dana.
**Base:** fresh `AskKim/A3-5` `origin/main` `779f6718e`, detached, clean. Read-only: no source, test, gate, workflow or deploy change, no commit, no branch.
**Build:** keeper build `npm run build`; `dist/build.json` → `commit: 779f6718`, `entry: assets/index-C9g8QJ2Z.js`, `builtAt: 2026-12-22T18:06:00.742Z`. Served at `http://127.0.0.1:4173`.
**Browser:** Playwright Chromium 159.0.8154.6 (headless), viewport 1280 × 900, fresh profile finished through onboarding with the Rabbit sample herd, then the app was walked from top to bottom for one animal. No module was turned on or off.

## PART 1 — FOR HUMANS

### The record picked: Copper Creek Ruby Rose (NZR-301)

Why this animal: she holds all nine base fields — name, ear number, sex, breed, colour, birth date, weight, sire and dam — and she is the only rabbit in the sample herd that carries a photo (the sample seeds one photo on the retained junior female). She also has 3 care-journal entries, 1 show leg, 1 show entry and a genotype. The other full rabbits (Crimson Clover, Firestorm) hold registration numbers, more legs and a breeding record, but no photo and only one care entry. She appears on 14 screens or exports. She is named in the completed-litter record, but she has no task of her own: all 5 open tasks link to her dam, Copper Creek Crimson Clover.

Her stored record (for reference): New Zealand, Red, Doe, Junior, born Sep 18, 2026, 6 lb 8 oz, sire Copper Creek Firestorm (NZR-201), dam Copper Creek Crimson Clover (NZR-202), unregistered, 1 leg, photo 1, genotype `AA B_ CC D_ ee ww`, memo "Promising keeper kit retained for show string and replacement stock."

### Seams that would confuse a keeper, worst first

1. **Weight: the edit form shows `6.08`, every other screen shows `6 lb 8 oz`.**
   Edit form (`/herd/` → Ruby Rose → Edit): `Weight` = `6.08`, `Weight unit` = `lb + oz (10.5)`, hint `Enter weight like 10.5 or 10#5 (10 lb 5 oz).`
   Detail view, herd list, pedigree chart card, both pedigree print previews, Birth Certificate, bench, care journal and Herd CSV all read `6 lb 8 oz` (CSV also has `Weight_Grams` = `2950`).
   `6.08` looks like 6.08 lb; the hint confirms it means 6 lb 8 oz. A keeper who edits the memo or the cage and saves could read or retype the weight wrong.

2. **Two pedigree print previews for the same animal show different certificates.**
   Pedigree page → `Export .HTM / Print PDF`: dialog title `4-Generation Pedigree — Copper Creek Ruby Rose`; header `Official 4-Generation Rabbit Pedigree Certificate · This document holds 4 generations.`
   Detail view → `Print or save PDF`: dialog title `Formal Pedigree (.HTM / PDF) — Copper Creek Ruby Rose`; header `Official 5-Generation Rabbit Pedigree Certificate · This document holds 5 generations.`
   Both show the same subject line (`Name: Copper Creek Ruby Rose | ID: NZR-301 | Breed & Variety: New Zealand — Red | Sex: Doe | DOB: Sep 18, 2026 | Weight: 6 lb 8 oz | Legs / GC: 1 leg`). The words "holds 4 generations" against "holds 5 generations" on the same rabbit, from two buttons in the same app, are a real trap for printing a registry submission.

3. **Breeding Certificate gives the parents' owner as `The Free Pedigree Project`; the profile and CSV give `My Workspace`.**
   Breeding Record → `Breeding Certificate` (completed litter): `Owner: The Free Pedigree Project` on both `SIRE (BUCK)` Copper Creek Firestorm and `DAM (DOE)` Copper Creek Crimson Clover, and signature lines `Buck / Stud Owner Signature (The Free Pedigree Project)` and `Doe Owner / Witness Signature (The Free Pedigree Project)`.
   Profile header for Ruby Rose: `Breeder: Copper Creek Rabbitry · Owner: My Workspace`. Herd CSV `Owner` for NZR-201, NZR-202 and NZR-301 is `My Workspace`. The same certificate also prints `Record ID: Sample record`.

4. **Sire and dam swap order between screens, and inside one card.**
   Breeding Record card title: `Copper Creek Crimson Clover × Copper Creek Firestorm` (dam first). The note on the same card: `Repeat pairing of NZR-201 × NZR-202 following strong prior kit litter.` (sire tattoo first). The completed-litter note: `Completed litter behind Copper Creek Ruby Rose and Copper Creek Blaze` (duo named in that order).
   Detail view `Parents and Offspring`: `Sire (Buck) Copper Creek Firestorm (NZR-201)` then `Dam (Doe) Copper Creek Crimson Clover (NZR-202)` (sire first). Breeding Certificate: `SIRE (BUCK)` card then `DAM (DOE)` card. Herd CSV: `Sire` before `Dam`.

5. **The Breeding Record names her in a litter; her own page says she has no breeding and gives no link to the litter.**
   Breeding Record, completed litter: `... · 2 kits in the herd`, `2 kit records already in the herd.`, and the note `Completed litter behind Copper Creek Ruby Rose and Copper Creek Blaze; ...`.
   Detail view, `Breeding` section: `No breeding recorded for Copper Creek Ruby Rose yet.` with only a `Start a breeding` button. No screen of hers links back to the litter or says she was born in it. A keeper following her record can only meet the litter from the Breeding Record side.

6. **Ear number has five labels and one unlabelled chip.**
   Edit form: `Ear Number` = `NZR-301`. Pedigree print preview and Breeding Certificate: `ID: NZR-301`. Birth Certificate: `IDENTIFICATION / EAR ID` = `NZR-301`. Herd CSV: `Tattoo_ID` = `NZR-301` (plus `Sire_Tattoo_ID`, `Dam_Tattoo_ID`). No label: herd list chip `NZR-301`, detail-view kicker `NZR-301 · Rabbit · Junior`, pedigree select `Copper Creek Ruby Rose (NZR-301) — Doe`, chart card `NZR-301 · Red · 6 lb 8 oz`.

7. **Birth date is shown three ways and dropped on four screens.**
   Edit form: three boxes `09` / `18` / `2026` (aria labels `Birth month`, `Birth day`, `Birth year`; hidden native input value `2026-09-18`). Detail view: `Birth Date Sep 18, 2026`. Print previews and Birth Certificate: `DOB: Sep 18, 2026` and `BIRTH DATE` `Sep 18, 2026`. Herd CSV: `Birth_Date` = `2026-09-18`.
   Dropped with no reason: herd list, pedigree chart card, bench row, Breeding Record (only litter dates). Label also changes: `Birth Date` / `DOB` / `Birth_Date`.

8. **Breed and colour are joined, split and reordered, and the chart card drops the breed.**
   Herd list and detail view: `New Zealand — Red` (no label). Edit form: `Breed` = `New Zealand`, `Variety / Color` = `Red` (US spelling). Herd CSV: `Breed` = `New Zealand`, `Variety` = `Red`. Print preview: `Breed & Variety: New Zealand — Red`. Birth Certificate: `BREED & COAT VARIETY` = `New Zealand · Red` (dot separator), sentence `a Red New Zealand (Doe)`. Pedigree chart card: `NZR-301 · Red · 6 lb 8 oz` — colour only, no breed.

9. **Registration is `Unregistered` on the profile and silently absent on the printouts.**
   Detail view: `Registration / GC` = `Unregistered`. Edit form: `Registration #` empty. Herd CSV: `Registration_No` empty. Pedigree print preview shows no `Reg:` line on her box, while her sire's box shows `Reg: REG-NZR-9201 · GC-NZR-201 · 3 legs · BOB · BOV`; Birth Certificate has no registration row at all. The chart card also omits `REG` for her but prints `REG-NZR-9208` on her dam's card.

10. **COI and show legs use different precision and labels.**
    Herd list: `COI 12.5% · 14/14`. Detail view: `Wright COI` `12.50% (Close Linebreeding)`, `14/14 3-gen ancestors named (100%)`; `Show Legs / GC` `1 leg`, `1 leg to GC`. Pedigree chart: `Inbreeding (COI): 12.50% (Close Linebreeding) · Known 3-Gen: 14/14 (100%)`, `Show Honors: 1 leg`. Print preview: `Wright COI: 12.50% (Close Linebreeding)`, `Legs / GC: 1 leg`. Herd CSV: `Show_Legs` = `1`.

11. **Herd status is dropped on printouts and reads differently in the bench.**
    Herd list: `Junior`; detail view: `NZR-301 · Rabbit · Junior`; edit form: `Herd Status` = `Junior`; CSV: `Status` = `Junior`. Print previews and Birth Certificate show no status. Bench row ends in `Pending` (bench state, not herd status), which sits where a keeper may look for status.

**Also seen on one screen (not a cross-screen seam):** the completed-litter card itself says `6 live / 0 stillborn / 5 weaned · 2 kits in the herd` and then shows the warning `1 kit is not accounted for. What happened to the missing kit? Record the death, record the foster-out, or set Weaned to 0 if still nursing.` The note explains one lost and three to pet homes, so the two keepers are the herd's two kits; the card asks for the sixth.

### Per-screen field table (exact on-screen words, label in front)

| Screen | Name | Ear number | Sex | Breed | Colour | Birth date | Weight |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Herd list (`/herd/`) — row | `Copper Creek Ruby Rose` (no label) | `NZR-301` (chip, no label) | `Doe` (in `Doe · New Zealand — Red · Junior`) | `New Zealand` | `Red` | not shown | `6 lb 8 oz` (right side, no label) |
| Detail view (click row) | `Copper Creek Ruby Rose` (page heading) | `NZR-301 · Rabbit · Junior` (kicker, no label) | `Doe` (in `Doe · New Zealand — Red · Birth Date Sep 18, 2026`) | `New Zealand` (same line) | `Red` (same line) | `Birth Date Sep 18, 2026` | `Weight` `6 lb 8 oz` |
| Edit form (`Edit`) | `Animal Name *` `Copper Creek Ruby Rose` | `Ear Number` `NZR-301` | `Sex` button `Doe` (pressed) | `Breed` `New Zealand` | `Variety / Color` `Red` | `Birth Date` boxes `09` / `18` / `2026` | `Weight` `6.08`; `Weight unit` `lb + oz (10.5)` |
| Pedigree chart (`/pedigree/`, subject chosen) | select `Copper Creek Ruby Rose (NZR-301) — Doe`; chart header `Copper Creek Ruby Rose · Target 4-Gen (showing 3-Gen)`; card `Copper Creek Ruby Rose` | card `NZR-301 · Red · 6 lb 8 oz` (no label) | card `Doe` | not shown on card | card `Red` | not shown | card `6 lb 8 oz` |
| Print preview, Pedigree page (`Export .HTM / Print PDF`) | `Name: Copper Creek Ruby Rose` | `ID: NZR-301` | `Sex: Doe` | `Breed & Variety: New Zealand — Red` | same field | `DOB: Sep 18, 2026` | `Weight: 6 lb 8 oz` |
| Print preview, detail view (`Print or save PDF`) | `Name: Copper Creek Ruby Rose` | `ID: NZR-301` | `Sex: Doe` | `Breed & Variety: New Zealand — Red` | same field | `DOB: Sep 18, 2026` | `Weight: 6 lb 8 oz` |
| Birth Certificate (detail view → `Birth Certificate`) | `Copper Creek Ruby Rose`; `This certifies the birth of Copper Creek Ruby Rose, a Red New Zealand (Doe), born on Sep 18, 2026.` | `IDENTIFICATION / EAR ID` `NZR-301` | `SEX` `Doe` | `BREED & COAT VARIETY` `New Zealand · Red` | same field | `BIRTH DATE` `Sep 18, 2026` | `RECORDED WEIGHT` `6 lb 8 oz` |
| Breeding Record (`/breeding/`), completed litter card | notes only: `Completed litter behind Copper Creek Ruby Rose and Copper Creek Blaze` | not shown (parents in note as `NZR-201 × NZR-202` on the active card) | not shown | not shown (`Breed & Variety` appears on Breeding Certificate) | not shown | not shown for her (litter: `Kindling: Sep 18, 2026`) | not shown |
| Breeding Certificate (completed litter → `Breeding Certificate`) | does not name her; parents shown | parents `ID: NZR-201`, `ID: NZR-202` | parent cards `SIRE (BUCK)`, `DAM (DOE)` | `Breed & Variety: New Zealand · Red` (parents) | same field | `SERVICE / BRED DATE Aug 18, 2026`, `ACTUAL KINDLING DATE Sep 18, 2026` | not shown |
| Care journal (detail view, `Weights & Care Journal (3 entries)`) | not repeated per entry | not shown | not shown | not shown | not shown | `Dec 19, 2026`, `Nov 27, 2026`, `Oct 30, 2026` (`· Weight Check ·`) | `Current Cage-Side Weight 6 lb 8 oz +1 leg`; `10-Week Growth Check 5 lb 7 oz`; `6-Week Weaning Weight 4 lb 1 oz` |
| Tasks (`/tasks/`) | not shown — she has no task; all 5 open tasks show chip `Copper Creek Crimson Clover` | not shown | — | — | — | — | — |
| Bench (`/bench/`) — row 11 | `Copper Creek Ruby Rose` | `(NZR-301)` | `Doe · 6 lb 8 oz` | not shown | not shown | not shown | `6 lb 8 oz` |
| Herd CSV (`Export Rabbit Herd (.CSV)`) | `Name` `Copper Creek Ruby Rose` | `Tattoo_ID` `NZR-301` | `Sex` `Doe` | `Breed` `New Zealand` | `Variety` `Red` | `Birth_Date` `2026-09-18` | `Weight` `6 lb 8 oz`; `Weight_Grams` `2950` |
| Litter CSV (`Export Rabbit Litter Records Spreadsheet (.CSV)`) | `Notes` `Completed litter behind Copper Creek Ruby Rose and Copper Creek Blaze; ...` | not shown | not shown | not shown | not shown | `Kindled_Date` `2026-09-18` (litter) | not shown |

Other values that repeat across the table: `Status` `Junior` (herd, profile, edit, CSV); `Registration / GC` `Unregistered` (detail view; empty in edit and CSV); `Show Legs / GC` `1 leg` / `Legs / GC: 1 leg` / `Show Honors: 1 leg`; `Wright COI` `12.50% (Close Linebreeding)`; `Parents and Offspring` `Sire (Buck) Copper Creek Firestorm (NZR-201)`, `Dam (Doe) Copper Creek Crimson Clover (NZR-202)`; `Animal Photos (1)` caption `Copper Creek Ruby Rose — sample photo (placeholder image)`.

### Screens skipped (module switch off, not turned on)

- **For-Sale catalog** — hidden by module `pedigree-cards` ("Share cards & breeder showcase"). No For-Sale button on the herd toolbar, no For Sale block in the edit form, no Showcase on the profile.
- **Binder** — hidden by module `binder`; the hub export card (`binder-export`) is also hidden.
- **Shows** — the Shows screen is not in this keeper build's nav. (The profile's `Show Honors, GC Progress & E-Leg Certificates` section still shows `Shows: 1` and `Pacific Northwest ARBA All-Breed Show ARBA · Jan 9, 2027 · County Fairgrounds Pavilion`.)
- **Dashboard** — scanned, does not name her; not a screen of her fields.

## Dana's call (2026-12-22 14:39 CST)

ONE-RECORD-1 closes as measurement. The page is good and the 18 shots back every seam.

Three seams are defects, and they get fix rows.

1. **WEIGHT-ENTRY-SHOW-1**: the Edit form shows `6.08` where every other screen shows `6 lb 8 oz`. This is the worst one, because a keeper who edits a memo and saves reads the weight as 6.08 lb. The form should show the same `6 lb 8 oz` words the rest of the app uses, and the field keeps taking `10.5` and `10#5` as input.
2. **PEDIGREE-GEN-COUNT-1**: two buttons, one rabbit, and one certificate says it holds 4 generations while the other says 5. A keeper can print the wrong one for a registry. One subject should give one generation count, or each button should say its own depth in its label.
3. **CERT-OWNER-1**: the Breeding Certificate names the parents' owner `The Free Pedigree Project`, while the profile and the CSV say `My Workspace`. The certificate should take the owner from the same place the profile does.

The rest are copy unity rows, and they come after those three, in this order: PRINT-FIELDS-1 (herd status and registration are dropped on the printouts), LITTER-LINK-1 (her page says no breeding while the litter names her, and no screen of hers links back), SEX-ORDER-1 (sire first on every screen and inside one card), LABEL-UNITY-1 (one label each for ear number, birth date, breed and colour), CHART-FIELDS-1 (the chart card drops the breed and prints no registration while the dam's card prints one).

None of these can land now. Every one is code or copy, and the dev-preview precache has no room. They wait on Bo's ceiling word with the other byte-freeze rows, and the three defects go first when room exists.

One seam needs no fix of its own: the completed-litter card asking for a sixth kit is one screen's arithmetic, and it is already in the ERROR-MESSAGES work.

## PART 2 — FOR AI / DEVELOPERS

### Reproduce

1. Fresh `AskKim/A3-5` at `origin/main` `779f6718e`; `npm run build`; `npx vite preview --host 127.0.0.1 --port 4173` on `dist/`. Build proof in `dist/build.json` (`commit 779f6718`, entry `assets/index-C9g8QJ2Z.js`, `builtAt 2026-12-22T18:06:00.742Z`).
2. Fresh browser profile → `/` → `Continue` → `Continue` → `Finish setup` (Rabbit sample herd, 293 animals). Onboarding covers: `getByRole('button', { name: 'Continue' })` ×2, then `Finish setup`.
3. **Herd list:** `/herd/`, row `button` with text `Copper Creek Ruby Rose`. Row text: `Copper Creek Ruby Rose NZR-301 Sample Doe · New Zealand — Red · Junior 6 lb 8 oz COI 12.5% · 14/14`.
4. **Detail view:** click that row. Header kicker `NZR-301 · Rabbit · Junior`; line `Doe · New Zealand — Red · Birth Date Sep 18, 2026`; cards `Weight`, `Wright COI`, `Registration / GC`, `Show Legs / GC`; sections `Animal Photos (1)`, `Parents and Offspring`, `Breeding`, `Show Honors, GC Progress & E-Leg Certificates`, `Weights & Care Journal (3 entries)`, `Memo Pad`.
5. **Edit form:** detail view → `Edit`. Fields by id suffix: `[id$="-name"]`, `[id$="-tattoo"]`, `[id$="-status"]`, `[id$="-breed"]`, `[id$="-variety"]`, `[id$="-birth-date"]` (plus aria `Birth day`, `Birth year`), `[id$="-weight"]` = `6.08`, `[id$="-weight-unit"]` = `lbs_oz` shown as `lb + oz (10.5)`, `[id$="-sire"]`, `[id$="-dam"]`. Two closed `<details>`: `More details (optional) — owner, cost and sale` and `More details (optional) — genetics, registry numbers and notes` (`Registration #` empty, `Breeder`, `Owner`, `Memo Pad`).
6. **Pedigree chart:** `/pedigree/`, `#pedigree-subject-select` → option `Copper Creek Ruby Rose (NZR-301) — Doe`. Gen buttons `3 Gen` … `8 Gen` with `4 Gen` pressed. Header lines `Inbreeding (COI): 12.50% (Close Linebreeding) · Known 3-Gen: 14/14 (100%)`, `Show Honors: 1 leg`, chart bar `Copper Creek Ruby Rose · Target 4-Gen (showing 3-Gen) (15/31 cards rendered · 4 hidden known)`. Subject card text `Copper Creek Ruby Rose | NZR-301 · Red · 6 lb 8 oz | Doe`; sire card includes `REG-NZR-9201`; dam card includes `REG-NZR-9208`.
7. **Print preview from Pedigree:** `/pedigree/` → `Export .HTM / Print PDF` → dialog `4-Generation Pedigree — Copper Creek Ruby Rose`; document inside `iframe`. Document text starts `My Workspace | Official 4-Generation Rabbit Pedigree Certificate · This document holds 4 generations. | Generated Dec 22, 2026 · Wright COI: 12.50% (Close Linebreeding) | Name: Copper Creek Ruby Rose | ID: NZR-301 | Breed & Variety: New Zealand — Red | Sex: Doe | DOB: Sep 18, 2026 | Weight: 6 lb 8 oz | Legs / GC: 1 leg | Parents (Gen 1) …`. Style panel toggles: `Show Weights` (checked), `Pounds & ounces (10.04)` (unchecked).
8. **Print preview from detail view:** detail view → `Print or save PDF` → dialog `Formal Pedigree (.HTM / PDF) — Copper Creek Ruby Rose`; document text starts `Official 5-Generation Rabbit Pedigree Certificate · This document holds 5 generations.` Same subject line.
9. **Birth Certificate:** detail view → `Birth Certificate` → document text: `COMPANION LIVESTOCK KEEPSAKE | Certificate of Birth | Official Companion Rabbit Birth Record | ... | BIRTH DATE | Sep 18, 2026 | BREED & COAT VARIETY | New Zealand · Red | SEX | Doe | IDENTIFICATION / EAR ID | NZR-301 | SPECIES | Rabbit | RECORDED WEIGHT | 6 lb 8 oz | SIRE (BUCK) | Copper Creek Firestorm (Red) | DAM (DOE) | Copper Creek Crimson Clover (Red) | ... Companion Birth Record Issued Dec 22, 2026`.
10. **Breeding Record:** `/breeding/`, ledger root `[aria-label="Breeding ledger records"]`, 3 cards. Completed litter card text: `Copper Creek Crimson Clover × Copper Creek Firestorm · Weaned · Inbreeding (COI) 12.50% | Bred Aug 18, 2026 · Due Sep 18, 2026 · Kindling: Sep 18, 2026 · 6 live / 0 stillborn / 5 weaned · 2 kits in the herd | Completed litter behind Copper Creek Ruby Rose and Copper Creek Blaze; one of six was lost before weaning and three weaned kits went to pet homes, so the herd holds the two keepers. | 1 kit is not accounted for. What happened to the missing kit? Record the death, record the foster-out, or set Weaned to 0 if still nursing. | 2 kit records already in the herd. | Record births / counts | Breeding Certificate`. Active card note: `Repeat pairing of NZR-201 × NZR-202 following strong prior kit litter.`
11. **Breeding Certificate:** completed-litter card → `Breeding Certificate` (3 such buttons; use `.last()`), dialog `Breeding Certificate — Copper Creek Crimson Clover × Copper Creek Firestorm`. Text: `Record ID: Sample record | SIRE (BUCK) | Copper Creek Firestorm | ... | Owner: The Free Pedigree Project | DAM (DOE) | Copper Creek Crimson Clover | ... | Owner: The Free Pedigree Project | ... | KINDLING OUTCOME | 6 Live · 0 Stillborn · 5 Weaned ...`.
12. **Tasks:** `/tasks/` — `hasRuby` false (`Ruby Rose` / `NZR-301` absent). 5 open, 2 done; each open task chip reads `Copper Creek Crimson Clover`.
13. **Bench:** `/bench/`, row 11 text `11 | Copper Creek Ruby Rose | (NZR-301) | Doe · 6 lb 8 oz | Pending`.
14. **Export hub:** `/import-export/`. Buttons include `Export Rabbit Herd (.CSV)`, `Export Rabbit Litter Records Spreadsheet (.CSV)`, `Export Rabbit Task List Spreadsheet (.CSV)`, `Export Rabbit Handover Pack (.ZIP)`, `Export Formal Pedigree (.HTM)`, `Export Rabbit Tasks & Breeding Calendar (.ICS)`, `Export Animal Transfer File (.JSON)`, `Export Rabbit Breed Registry & Show Worksheets (.CSV)`.
    - `Export Rabbit Herd (.CSV)` → `pedigree-rabbit-export-2026-12-22.csv`, 41 columns: `Species, Tattoo_ID, Name, Breed, Variety, Sex, Birth_Date, Status, Archived, Sire, Sire_Tattoo_ID, Dam, Dam_Tattoo_ID, Weight, Weight_Grams, Genotype, Rufus_Intensity, Confirmed_Carrier_Of, Suspected_Carrier_Of, Cleared_Carrier_Of, Lineage_Potential_Carriers, Registration_No, Grand_Champion_No, Show_Legs, Cage_Location, Breeder, Owner, Photo_Count, Primary_Photo_File, Needs_Attention, Notes, Updated_At_UTC, Ownership, Culled, Cull_Date, Cull_Reason, Sold_Date, Sale_Price, Buyer, Deceased_Date, Death_Cause`.
      Ruby Rose row: `Rabbit, NZR-301, Copper Creek Ruby Rose, New Zealand, Red, Doe, 2026-09-18, Junior, No, Copper Creek Firestorm (NZR-201), NZR-201, Copper Creek Crimson Clover (NZR-202), NZR-202, 6 lb 8 oz, 2950, AA B_ CC D_ ee ww, , , , , Cleared_Carrier_Of "REW / Ruby-Eyed White (cc) (CC); Self (aa) (AA)", , , , 1, Hutch R-07, Copper Creek Rabbitry, My Workspace, 1, rabbit-sample-photo.png, No, Promising keeper kit retained for show string and replacement stock., ... , Owned, No`.
    - `Export Rabbit Litter Records Spreadsheet (.CSV)` → columns `Species, Sire, Dam, Bred_Date, Due_Date, Kindled_Date, Status, Live_Born, Stillborn, Fostered, Weaned, Notes`; the completed-litter row carries her name in `Notes` only (`2026-08-18, 2026-09-18, 2026-09-18, Weaned, 6, 0, 0, 5, ...`).
    - `Export Rabbit Task List Spreadsheet (.CSV)` → columns `Species, Title, Category, Priority, Due_Date, Status, Linked_Animal, Linked_Animal_ID, Linked_Breeding_ID, Created_At, Updated_At`; `Linked_Animal` is `Copper Creek Crimson Clover`, `Linked_Animal_ID` `seed-rabbit-dam` on every row; no row for Ruby Rose.
    - Note from the same hub pass: `Export Formal Pedigree (.HTM)` wrote `pedigree-nzr-104-5gen-2026-12-22.htm` and `Export Animal Transfer File (.JSON)` wrote `my-workspace-nzr-104-transfer-2026-12-22.json` — both for the first animal `Cinnamon Hollow Ember (NZR-104)`, not for the Pedigree page's chosen subject; the hub has a depth selector reading `5 Generations (Compact)`.

### Screenshots (1280 × 900, one per screen, one close-up per seam)

Files are in [`docs/agent/state/one-record-2026-12-22/`](./one-record-2026-12-22/) next to this page; names below are the file names.

| File | Shows |
| --- | --- |
| `one-record-01-herd-list.png` | Herd list with Ruby Rose row |
| `one-record-01b-herd-row.png` | Close-up: herd list row |
| `one-record-02-profile.png` | Detail view top |
| `one-record-02b-profile-header.png` | Close-up: profile header, `Birth Date Sep 18, 2026`, `Weight 6 lb 8 oz`, `Owner: My Workspace` |
| `one-record-03-profile-lower-care-journal.png` | Profile: Parents and Offspring, Breeding, Show Honors, Weights & Care Journal |
| `one-record-04-edit-form.png` | Edit form |
| `one-record-04b-seam-weight-date.png` | Close-up seam: `Birth Date 09 / 18 / 2026` and `Weight 6.08` / `lb + oz (10.5)` |
| `one-record-04c-edit-more-details.png` | Edit form with both `More details (optional)` panels open |
| `one-record-05-pedigree-chart.png` | Pedigree chart, Ruby Rose selected, 4 Gen |
| `one-record-05b-pedigree-subject.png` | Close-up: subject card `NZR-301 · Red · 6 lb 8 oz` |
| `one-record-06-print-preview-4gen.png` | Seam: Pedigree page preview, `Official 4-Generation ... holds 4 generations.` |
| `one-record-07-profile-print-preview-5gen.png` | Seam: profile preview, `Official 5-Generation ... holds 5 generations.` |
| `one-record-08-birth-certificate.png` | Birth Certificate preview |
| `one-record-09-breeding-record.png` | Seam: Breeding Record completed-litter card (title dam × sire; note NZR-201 × NZR-202; count warning) |
| `one-record-09b-breeding-certificate.png` | Seam: Breeding Certificate (`Owner: The Free Pedigree Project`) |
| `one-record-10-tasks.png` | Tasks: no task for Ruby Rose |
| `one-record-11-bench.png` | Bench: row 11 Ruby Rose, `6 lb 8 oz` |
| `one-record-12-export-hub.png` | Export hub cards |
