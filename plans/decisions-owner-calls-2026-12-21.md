SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

# Decisions — the three owner calls (2026-12-21, 19:16 Central)

**From:** Kim, in chat, 2026-12-21 19:16 Central.
**For:** `ICS-RT-11`, `ICS-RT-12`, `CSV-IMPORT-CLICKS-1`, `PEDIGREE-CARD-TEXT-1`, and the page `AskKim/A3-5` `docs/agent/state/OWNER-CALLS-2026-12-21.md`.
**Status:** decided by the owner. These replace the open questions on that page. A work chat lands the page update with the rows themselves.

## 1. Repeat imports (`ICS-RT-11`, `ICS-RT-12`)

**Kim's words:** "Most of our importers have conflict resolution, which places that decision to the keeper, as part of their design."

**Rule:** keep the keeper in the decision. No silent skip of a row on a repeat name. When a repeat import finds a likely match, the app shows it in the review step and the keeper picks keep or skip for that row. The keeper's design choice rules over an automatic guess.

**What follows:** the duplicate-skip part of `ICS-IMPORT-FIXES-1` gives the keeper a match choice in review. Own-CSV rows are not merged on a repeated name alone. Two rabbits with the same name stay two rabbits unless the keeper says otherwise.

## 2. CSV conflict default (`CSV-IMPORT-CLICKS-1`)

**Kim's words:** "The one that is in our database is the start." and "I assume this means before the keeper gets to make the choices."

**Rule:** the current herd value starts every conflicting field, before the keeper changes any choice. That includes weight. Notes keep combining as they do today. The review screen still shows Current, Incoming and Combine for each field and All Current / All Incoming for each animal.

**What follows:** the default in `src/domain/importers/conflictResolver.ts` moves weight from `incoming` to `existing`. The hub sentence and the conflict buttons say which value they start on.

## 3. Pedigree card text at 390 px (`PEDIGREE-CARD-TEXT-1`)

**Kim's question and call:** "Is this the pedigree page itself or the embedded pedigree preview? If it's the page itself, then no horizontal scroll."

**Answer:** it is the Pedigree page itself, the stacked phone chart. `src/components/pedigree/PedigreeCanvas.tsx` is used only by `src/components/PedigreeScreen.tsx`; the compact card shape is a zoom state of the same canvas, not a separate embedded preview.

**Rule:** the chart stays inside the page width with no horizontal scroll. Long names and detail lines wrap in the current two-column cards. Measured cost from `PEDIGREE-CARD-TEXT-2026-12-21.md`: about 340 px of extra height over the 14 cut cards at 390 px, and no sideways scroll.

**What follows:** `truncate` comes off `button.ped-name` and `div.ped-id`, and the lines wrap. The one-card-per-row option is not taken. The 1280 px canvas is a separate call and stays as it is for now.

## 4. Pedigree card text beyond 4 generations (2026-12-29)

**From:** Kim, in chat, 2026-12-29 07:25 and 07:30 Central. This replaces the last sentence of section 3 about the 1280 px canvas.

**Kim's words:** "For many of us that your number is even more important than the name so we have to be real careful with this." and "I don't really care if they have to use a hover or click to access information beyond GEN four."

**Rule:**

- The tattoo or registration number is the priority text on a pedigree card. Never cut the number to save space. An earlier idea to keep names whole and let the detail line cut is dropped.
- At 4 generations, on every screen width, every card name and detail line shows whole, by wrapping inside the card. Nothing is cut at 4 generations.
- Beyond 4 generations (the compact cards at 5, 6, 7 or 8 generations), a cut one-line detail is fine, as long as hover or a click shows the full text.

**What follows:** the desktop 4-generation chart wraps every name and detail line like the phone one; the compact cards beyond 4 generations keep their one-line look and gain a hover title with the full detail line and the full genotype or registration text; clicking a name keeps drilling into that animal or opening its record.
