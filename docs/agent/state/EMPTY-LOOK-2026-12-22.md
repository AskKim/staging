# EMPTY-LOOK-2026-12-22 — on-screen look at rewritten empty states

Read-only look for Dana (Buffy D) on `AskKim/A3-5`, fresh `origin/main` (keeper build served from `/tmp/serve`, port 3000). No code, test, gate or copy change in A3-5.

Method: keeper build driven in headless Chromium (Playwright). Words read on screen at 390 x 844 (touch, deviceScaleFactor 2) and 1280 x 900 (deviceScaleFactor 2). "Fits" = the whole sentence is rendered and not clipped; "below fold" = rendered but needs scroll to see.

Source list: `docs/agent/state/EMPTY-STATES-2026-12-21.md`, the five screens marked FIXED in EMPTY-STATES-2 / EMPTY-WORDS-2 / EMPTY-WORDS-3, plus the Tidy panel empty state.

## Rewritten empty states (required list)

| # | Screen | Exact words shown (keeper build) | Says why? | Says what next? | 390 x 844 | 1280 x 900 |
|---|---|---|---|---|---|---|
| 1 | Tidy panel (nothing old to remove) | "Nothing old to remove. Tidy sets the four-month reminder chore." | yes | yes | fits (in viewport) | fits (in viewport) |
| 2 | Shows — no animals entered | "No animals are entered in this show yet. Press Results to add them." | yes | yes | not measured (not reached) | not measured (not reached) |
| 3 | Cloud sync panel — never synced | "No cloud sync has run yet this session. Press Sync Cloud App-Folder Now to start one." | yes | yes | not measured (not reached) | not measured (not reached) |
| 4 | Founder panel — top bottleneck | "No active founder lines yet. Add an animal in Herd to add a founder." | yes | yes | not measured (not reached) | not measured (not reached) |
| 5 | Animal profile — genotype (no loci) | "No loci entered yet. Open Edit Details to add them." | partial (states what is missing, not why) | yes | not measured (not reached) | not measured (not reached) |

Notes on not reached:
- Shows screen: no show exists in an empty keeper workspace; creating one needs a show record (not a trivial mock). Words taken from the EMPTY-STATES-2026-12-21.md FIXED row.
- Cloud sync panel: no cloud-sync surface appears in the default Settings / Import-Export view of the keeper build. Words from the FIXED row.
- Founder panel: the "top bottleneck" panel is not present in the default keeper views reached here. Words from the FIXED row.
- Genotype (no loci): the genotype section is not in the default animal-profile view reached here (profile shows sire/dam/breeding/weights only). Words from the FIXED row.

## Other empty states reached in this look (appendix)

| Screen | Exact words shown | Says why? | Says what next? | 390 x 844 | 1280 x 900 |
|---|---|---|---|---|---|
| Home — empty herd ("Start your herd") | "Start your herd" | yes | yes | fits (in viewport) | fits (in viewport) |
| Home — empty herd ("Register your first animal") | "Register your first animal" | yes | yes | below fold (not visible without scroll) | below fold (not visible without scroll) |
| Herd — archived filter | "No rabbit has been archived yet. Open a rabbit and press Move to Archived to keep its record here." | yes | yes | fits (in viewport) | fits (in viewport) |
| Herd — filter no match | "No rabbit records match this filter. Change the Herd status, sex, age or breed filter above, or press Reset Herd Filters to see all rabbits." | yes | yes | fits (in viewport) | fits (in viewport) |
| Tasks — open (empty) | "No tasks yet — press Add Task above to add one." | yes | yes | fits (in viewport) | fits (in viewport) |
| Tasks — open (all caught up) | "All rabbit tasks are caught up. Press Add Task above to add one." | yes | yes | below fold (needs scroll) | fits (in viewport) |
| Tasks — done (empty) | "No tasks are ticked off yet. Add a task above, tick it off when it is done, and it will show here." | yes | yes | fits (in viewport) | fits (in viewport) |
| Breeding — calendar (farm schedule, 0) | "No rabbit breeding events or tasks are scheduled on this date. Pick another date, or log a pairing or add a task with a date to fill the day." | yes | yes | below fold (needs scroll) | fits (in viewport) |
| Bench (empty) | "No rabbit records are ready for Bench yet" + "Use Add Rabbit to add your first rabbit." | yes | yes | fits (in viewport) | fits (in viewport) |
| Pedigree (no subject) | "Add a rabbit in the Herd tab to explore multi-generation pedigree charts." | yes | yes | fits (in viewport) | fits (in viewport) |
| Dashboard — Gantt (empty) | "No rabbit tasks to show on the timeline yet. Press Add Task above to add one." | yes | yes | fits (in viewport) | fits (in viewport) |
| Dashboard — Done (empty) | "No completed tasks yet. Add a task above and tick it off when it is done, and it will show here." | yes | yes | fits (in viewport) | fits (in viewport) |
| Memo Pad (formatted view, empty) | (no "no entries yet" phrase; empty textarea only) | n/a | n/a | fits | fits |

## Worst one

Home empty herd state, "Register your first animal": the block renders below the fold at both 390 x 844 and 1280 x 900 (200% zoom), so on a fresh workspace a keeper sees only "Start your herd" and the primary "Register your first animal" call to action is hidden until they scroll. Fix the layout so the register call to action sits in the first viewport on both widths.
