SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

# State — screen reader on one flow (SCREEN-READER-1) (2026-12-22)

**Last-Edited Timestamp:** 2026-12-22
**Job:** `SCREEN-READER-1` for Dana (Buffy D): walk one keeper flow with a screen reader on. Read-only measurement; no source, test, gate, workflow or deploy change, no A3-5 write.
**Base:** fresh `origin/main` `779f6718` in `AskKim/A3-5`.

## Build and browser used

- Keeper build: `npm run build` on base `779f6718`. `dist/build.json` records entry `assets/index-C9g8QJ2Z.js`, commit `779f6718`, built at `2026-12-22T17:29:54.918Z`, `dev: false`, app version `0.1.0-alpha.4`.
- Browser: Chromium through the Freebuff preview browser tool (full browser). Accessibility tree read with `preview_page` snapshots. Single tab `8ED71CFA47F17340497B1CAFA4DE4F03`.
- App URL: `https://pv-c2d20ad6acec-agent37-5c9cadf0-ad19-4896-bf20-634e0626172a.freebuff.site/`
- Flow walked: onboard (3 steps) → home → herd → add one animal → animal page → log weight → pedigree → print preview.

## PART 1 — FOR HUMANS

The flow is usable end to end, but many controls announce badly. The worst are buttons whose name is only a number or a symbol, buttons whose name is a question or a generic word, and a few controls whose name does not say what they do.

Worst first:
1. **Buttons that announce only a number or symbol.** On the pedigree screen the zoom buttons announce "96%" and "100%", and the ancestor expand buttons announce "+2". A screen reader user hears a number with no meaning.
2. **Buttons whose name is a generic word.** "Dismiss" appears on the install prompt, the backup reminder and the save notice, and always says only "Dismiss". "Details" says only "Details". "Fit" says only "Fit". "Link" says only "Link" on the pedigree slots.
3. **A button whose name is a question.** "Been here before?" is a link-style button on the first onboarding screen; it does not say it opens recovery.
4. **Buttons whose name is unclear.** "Dim Unique", "Bench", "Blank Template", "96%" and "100%" do not say what they do.
5. **Icon-only buttons that are actually labelled.** "Zoom out pedigree", "Zoom in pedigree", "Close modal", "Close preview" and "Move Rabbit up/down" carry an accessible name, so they are not in the bad list, but their names are long and should be shorter.

The sex buttons, the weight unit, the date fields, the photo button, the pedigree combobox and the print controls all announce their name and role; the bad ones are listed in PART 2.

## PART 2 — FOR AI / DEVELOPERS

Findings are ordered worst first. Each line is `screen | control | announces now | should announce | excerpt`.

1. `Pedigree | Zoom level button | "96%" | "Zoom 96 percent" | uid=37_151 button "100%"` (same for 96% in print preview: uid=38_9 button "96%").
2. `Pedigree | Zoom reset button | "100%" | "Reset zoom to 100 percent" | uid=37_151 button "100%"`.
3. `Pedigree | Ancestor expand button | "+2" | "Expand 2 more ancestors" | uid=37_228 button "Expand generation 4 plus ancestors for Great-Grandsire (Sire Line)"` (visible text "+2"; the accessible name is already long, but the short visible label is what a quick scan reads).
4. `Print preview | Zoom level button | "96%" | "Zoom 96 percent" | uid=38_9 button "96%"`.
5. `Print preview | Zoom in/out buttons | "Zoom in preview" / "Zoom out preview" | already named; keep | uid=38_8 button "Zoom out preview", uid=38_11 button "Zoom in preview"`.
6. `Herd | Dismiss button | "Dismiss" | "Dismiss install prompt" / "Dismiss backup reminder" / "Dismiss save notice" | uid=28_26 button "Dismiss"`.
7. `Device capability | Details button | "Details" | "Show device capability details" | uid=22_57 button "Details"`.
8. `Pedigree | Fit button | "Fit" | "Fit chart to screen" | uid=37_148 button "Fit"`.
9. `Pedigree | Dim Unique button | "Dim Unique" | "Dim unique ancestors" | uid=37_144 button "Dim Unique"`.
10. `Pedigree | Link button | "Link" | "Link missing parent for this slot" | uid=37_212 button "Link missing Buck for slot 1-1"` (accessible name is long; the visible word is "Link").
11. `Onboarding step 1 | Been here before? button | "Been here before?" | "Restore a previous workspace" | uid=22_18 button "Been here before?"`.
12. `Herd | Sample only button | "Sample only (11)" | "Show sample animals only" | uid=28_61 button "Sample only (11)"`.
13. `Herd | Bench link | "Bench" | "Open Bench" | uid=28_80 button "Bench"`.
14. `Pedigree | Blank Template button | "Blank Template" | "Open blank pedigree template" | uid=37_98 button "Blank Template"`.
15. `Animal page | Edit button | "Edit" | "Edit animal details" | uid=35_82 button "Edit"`.
16. `Onboarding step 1 | Keep My Workspace button | "Keep My Workspace" | already named; keep | uid=22_42 button "Keep My Workspace"`.
17. `Add Rabbit dialog | Close modal button | "Close modal" | "Close Add Rabbit dialog" | uid=29_11 button "Close modal"`.
18. `Print preview | Close preview button | "Close preview" | already named; keep | uid=38_20 button "Close preview"`.

Controls that announce correctly and are not findings: the sex buttons "Buck/Doe/Unknown" with pressed state; the "Herd Status" combobox; the "Weight unit" combobox ("Pounds & Oz"); the "Birth month/day/year" textboxes; the "+ Choose photos" button; the pedigree "Choose a rabbit" combobox; the print "Share HTML File", "Save HTML File", "Save PDF", "Print" buttons; the orientation and style comboboxes.

**No source files were changed for this job.** No A3-5 commit or branch was made. The only write is this state page on `AskKim/staging`.

**What is needed from Dana:** confirmation that the list above closes SCREEN-READER-1, or a call on which of the renamed controls should be fixed first. No code change was made here; this page is measurement only.

## Dana's call, 2026-12-22 12:29 Central

SCREEN-READER-1 closes as a list. Read it with one rule in front: only a control whose **announced name** is the junk counts, not a control whose visible word is short beside a good name. On that rule these are the real ones, and they are few:

- **Pedigree and print preview zoom buttons announce only `96%` and `100%`.** A screen reader says a number with no meaning. They need `Zoom 96 percent` and `Reset zoom to 100 percent`.
- **`Dismiss` appears three times with the same one-word name** on the install prompt, the backup reminder and the save notice. Each needs its own name: `Dismiss install prompt`, `Dismiss backup reminder`, `Dismiss save notice`.
- **`Details` on the device capability row and `Fit` on the pedigree toolbar** say nothing about what they do. They need `Show device capability details` and `Fit chart to screen`.
- **Not findings:** `Expand generation 4 plus ancestors for Greatsire (Sire Line)`, `Link missing Buck for slot 1-1`, `Zoom out pedigree`, `Close modal`, `Close preview` and `Move Rabbit up/down`. Their names are already good and only their visible words are short. Leave them.

A named row, `A11Y-NAMES-1`: the four groups above, name changes only, no layout and no new control. It waits behind Bea's P2 a11y order and the byte freeze, because these are copy changes in the same files. Nothing here goes into the alpha.4 run-up.
