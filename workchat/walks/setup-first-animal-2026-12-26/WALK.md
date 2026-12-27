# Walk: Setup and first animal (keeper build, /A3-5/)

Date: 2026-12-26 01:45 CST. Widths 390x844 and 1280x900. Text only, no images.
No A3-5 page written (reporting rules, 2026-12-25). This folder is the record; deleted once the fixes are on main and Kim has looked.
21 findings: 5 are real defects (rows 1, 2, 3, 4, 20), 16 are controls under 44 px.
Verified 2026-12-26 10:58 CST: row 1 landed on main in merge 31eb0c8f3. A work chat re-ran every row on main c5de5b1b5 and reports rows 2 to 21 no longer reproduce. Two spot checks agree: "Image & Backup Settings", "device-real-device-smoke" and "More details (optional)" are gone from the tree. No A3-5 page was written. Delete this folder after Kim reads it.

## Real defects

- 1 OPEN | step 1, Been here before sub-views | 390 | the answers "Your browser's backups", "Load a backup file" and "Move to a new phone" have no Back to "What happened?" | only 2 buttons, 0 back
- 2 OPEN | step 2, Device Setup card "Image & Backup Settings" | 390 and 1280 | click does nothing on screen: URL goes /A3-5/ to /A3-5/settings/, heading stays "Welcome to The Free Pedigree Project", card stays | 0 visible change
- 3 OPEN | step 2, Device Setup card "Close" | 390 and 1280 | card is removed (count 1 to 0, homeDismissed flag 1) and there is no reopen control during setup, because header Settings is hidden at both widths | 0 reopen controls
- 4 DONE | step 2, Device Setup card "Measured ladder" Result column | 390 and 1280 | all 5 rows show the internal placeholder "Waiting for the owner row device-real-device-smoke"; at 390 the token splits across lines | 5 rows, Result cell 362 px at 1280; now reads "Not measured" in all 5 rows; landed 3e30337d2 (merge 53bb19dde)
- 20 DONE | step 3, Add Rabbit dialog "More details (optional)" toggle | 390 and 1280 | pressing the summary flips details false, true, false but the panel height never changes and the fields stay hit-testable while closed | 464 px at 390, 317 px at 1280, unchanged; closed panels now hide their div body so the fields are hidden and unreachable until opened; landed 3e30337d2 (merge 53bb19dde)

## Under 44 px

- 5 step 3 Home empty 390 Install offer banner: Install app 274x15, Dismiss install offer 28x16
- 6 step 3 Home empty 1280 Install offer banner: Install app 78x23, Dismiss 56x15
- 7 step 3 Home empty 390+1280 Stat tabs Species, Gestations, Open Tasks, Startup Home 28 px high each
- 8 step 3 Home empty 390+1280 Week Ahead row button 34 px at 390, 37 px at 1280
- 9 step 3 Home empty 390+1280 Species card Rabbit 66x25, Open Hub 90x32, Move Rabbit up/down 28x32
- 10 step 3 Home after setup 1280 header Settings 99x38
- 11 steps 3-5 Herd 390+1280 Search input, Sort select, Herd view select, Bench, Add Rabbit 42 px each; empty-herd Add Rabbit 97x40 at 390
- 12 steps 3-5 Herd 1280 filters Active (1) 99x32, sex 88x32, All ages 92x32
- 13 steps 3-5 Herd list 390+1280 Select All Shown checkbox 20x20, row checkbox 20x20, Select All label 139x24
- 14 step 3 Add Rabbit dialog Close modal 40x40
- 15 step 3 Add Rabbit dialog text inputs Animal Name, Ear Number, Breed, Variety 42 px high
- 16 step 3 Add Rabbit dialog sex buttons Buck, Doe, Unknown 97x36 at 390, 108x36 at 1280
- 17 step 3 Add Rabbit dialog More details summaries 40 px first at both; second 40 at 1280 and 56 at 390
- 18 step 3 Add Rabbit dialog birth date fields month/day 24x24, year 43x24 (390) and 38x24 (1280), Choose a birth date 32x32
- 19 step 3 Add Rabbit dialog + Choose photos 144x36
- 21 step 5 Home after save backup prompt Save a backup 101x36, Open Backups 104x36, Remind me in 24 hours 138x36

## Clean

- Step 1 Getting Started step 1 at both widths: clean.
- Step 2 Device Setup card expanded states, browser paths and 5 tiers at both widths: clean apart from row 4. Badges, Details and Close are 44 px or more; Settings strip "Reopen Device Capability Details" 217x44.
- Step 2 Getting Started species list: rows 61 px or more; Keep default 90x44.
- Step 3 Getting Started start choice: Back 81x44, Finish setup 123x44; Back works at steps 2 and 3.
- Step 3 Add Rabbit validation error: message contrast 6.79:1; Cancel and Close modal both present.
- Step 4: no Setup page or route exists; Settings has 7 sections and none is named Setup, so it was not walked.
- Step 5 after save: toast "Ruby Rose (No ID) saved.", row "Ruby Rose - Doe - Active", "1 animal"; no dead end.
- Global: no sideways scroll (380 at 390, 1270-1280 at 1280), 0 offscreen controls, no contrast under 4.5:1 on the walked screens.
