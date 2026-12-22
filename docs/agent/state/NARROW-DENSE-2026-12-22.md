SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

# State — Dense screens on a narrow phone (2026-12-22)

**Last-Edited Timestamp:** 2026-12-22
**Job:** `NARROW-DENSE-1`, run by Buffy on `AskKim/A3-5`. Read only: no source, test, gate or workflow file changed, and no commit made.
**Base:** fresh `origin/main` `779f6718e`. Build: `npm run build` (keeper build), `dist/build.json` commit `779f6718e`, entry `assets/index-C9g8QJ2Z.js`, served on local port 4173.

## PART 1 — FOR HUMANS

### How this was measured

- **Widths:** 390 x 844 touch (DPR 2) at default zoom, at 200% zoom (195 x 422 CSS px) and at 400% zoom (98 x 211 CSS px). Headless Chromium.
- **Data:** a fresh onboarded workspace with the sample herd: 11 active rabbits, 3 breeding records, and the 4-generation pedigree opened on Cinnamon Hollow Ember. The birth certificate was opened on Copper Creek Blaze.
- **Method:** numbers come from the rendered DOM: element rectangles, `scrollWidth` against `clientWidth`, and the rectangles of every word on the page. A word counts as cut when it crosses the viewport edge, or a clipping ancestor with `overflow: hidden` or `clip`. No screenshot verdicts. All values are CSS px.
- **Short form:** "fits" means 0 cut words and no sideways scroll. "Scrollable" means the container has `overflow: auto` and the rest of the content can be scrolled into view.

### The screens, worst first

#### 1. Herd list — cut off at 400% zoom, no scroll

At 400% zoom every herd row is cut on the right: the name, ear number, breed and weight lines lose their right 27 px, and there is no sideways scroll to bring them back.

| Width | Measurement |
|---|---|
| 390 default | 0 of 313 words cut. Rows are 280 wide (left 81, right 361). Page `scrollWidth` 390 = `clientWidth` 390. No sideways scroller. |
| 200% | 0 of 293 words cut. Rows are 85 wide (left 81, right 166). Page `scrollWidth` 195 = `clientWidth` 195. No sideways scroller. |
| 400% | **229 of 269 words cross the right edge.** Row button: left 81, right 125, width 44 (27 px past the 98 viewport). The list card (`overflow-x: hidden`): left 12, right 86, `clientWidth` 72, `scrollWidth` 112 (40 px of row content clipped inside the card). No scrollable ancestor; page `scrollWidth` 98 = `clientWidth` 98; the root div has `overflow-x: clip`; `window.scrollX` stays 0 after a scroll attempt. |

At 390 and at 200% the keeper reads all by vertical scroll. This is not a defect at those widths.

#### 2. Breeding Record — buttons and filter cut off at 400% zoom, no scroll

At 400% zoom the two "Or type a new name" buttons, the "Schedule tasks" hint and the ledger filter input run past the right edge, and the page has no sideways scroll.

| Width | Measurement |
|---|---|
| 390 default | 0 of 349 words cut. Ledger list (`aria-label="Breeding ledger records"`): 316 wide, `scrollWidth` 316 = `clientWidth` 316 (no sideways scroll), `scrollHeight` 907 against `clientHeight` 591. All content is read by vertical scroll. |
| 200% | 0 of 349 words cut. Ledger list 121 wide, `scrollWidth` 121 = `clientWidth` 121, `scrollHeight` 1799 against `clientHeight` 295. Read by vertical scroll. |
| 400% | **24 of 349 words cross the right edge.** Button "Or type a new name": left 78, right 122, width 44 (24 px past 98). Second such button: left 73, right 117. "Schedule tasks" span: left 47, right 101. Filter input "Filter breeding ledger": left 37, right 103, width 66. None has a scrollable ancestor; page `scrollWidth` 98 = `clientWidth` 98. The ledger list itself is left 37, right 61, width 24, `scrollWidth` 66 against `clientWidth` 24, `overflow: auto` (42 px sideways, reachable by scrolling it). |

At 390 and at 200% the keeper reads all by vertical scroll. This is not a defect at those widths.

#### 3. Print preview — pedigree (4-Generation Pedigree — Cinnamon Hollow Ember)

The preview opens fitted to the screen: at 390 the 978 px sheet is shown at 36% and its smallest 8.2 px text lands at 2.9 CSS px; at 200% and 400% zoom the fitted sheet is 240 px wide on a 177 px and an 80 px stage, so it needs a sideways scroll.

| Width | Measurement |
|---|---|
| Sheet | Document `scrollWidth` 976 = `clientWidth` 976, sheet 976 x 915. Text in the sheet runs 8.2 to 20 px; 154 of 159 text nodes are under 12 px in the sheet itself. |
| 390 default | Fit scale 0.3558 (label 36%). Iframe 348 wide, left 21, right 369. Stage `scrollWidth` 372 = `clientWidth` 372 (no sideways scroll). Smallest text on screen: 8.2 x 0.3558 = **2.92 CSS px**; largest 7.1 px. |
| 200% | Fit scale 0.2454 (label 25%). Iframe 240 wide, left 21, right 261. Stage `clientWidth` 177, `scrollWidth` 264 (**87 px sideways**), `overflow: auto`; `scrollLeft` reaches 87 and the iframe right edge then sits at 174 inside 177. Smallest text on screen: **2.01 CSS px**. |
| 400% | Fit scale 0.2454 (label 25%). Iframe 240 wide, left 21, right 261 (163 px past the 98 viewport). Stage `clientWidth` 80, `scrollWidth` 264 (**184 px sideways**), `overflow: auto`; `scrollLeft` reaches 184 and the iframe right edge then sits at 77 inside 80. Smallest text on screen: **2.01 CSS px**. |
| Zoom 100% (all three) | Scale 1. Stage `scrollWidth` 1002 against `clientWidth` 372 (390), 177 (200%) and 80 (400%), `overflow: auto`. Text is 8.2 to 20 px. |
| Toolbar | 9 visible buttons; 0 buttons outside the viewport at any of the three widths. 0 words cut in the preview chrome (the 11 cut words at 400% belong to the pedigree page behind the dialog). |

The keeper can read the whole sheet by zooming to 100% and scrolling sideways. At default zoom the text is below readable size until the keeper zooms in.

#### 4. Print preview — herd birth certificate (Pet Birth Certificate — Copper Creek Blaze)

The same fit rule applies to the birth certificate: at 390 the sheet is shown at 36% and its 10 px labels land at 3.6 CSS px; at 200% and 400% zoom the fitted sheet is 240 px wide on a 177 px and an 80 px stage.

| Width | Measurement |
|---|---|
| Sheet | Document `scrollWidth` 976 = `clientWidth` 976, sheet 976 x 782. Text runs 10 to 30 px; 10 of 26 text nodes are under 12 px in the sheet. |
| 390 default | Fit scale 0.3558 (label 36%). Iframe 348 wide, left 21, right 369. Stage `scrollWidth` 372 = `clientWidth` 372. Smallest text on screen: **3.56 CSS px**. |
| 200% | Fit scale 0.2454 (label 25%). Iframe 240 wide (left 21, right 261). Stage `clientWidth` 177, `scrollWidth` 264 (**87 px sideways**, `overflow: auto`). Smallest text on screen: **2.45 CSS px**. |
| 400% | Fit scale 0.2454 (label 25%). Iframe 240 wide (left 21, right 261, 163 px past the 98 viewport). Stage `clientWidth` 80, `scrollWidth` 264 (**184 px sideways**, `overflow: auto`). Smallest text on screen: **2.45 CSS px**. |
| Zoom 100% (all three) | Stage `scrollWidth` 1002 against `clientWidth` 372 (390), 177 (200%) and 80 (400%); text is 10 to 30 px. |

- **Breeding certificate preview** (Breeding Record → Breeding Certificate), at 390: fit 36%, sheet 976 x 782, text 10 to 22 px, iframe 348 wide (left 21, right 369), stage `scrollWidth` 372 = `clientWidth` 372; smallest text on screen 3.56 CSS px.

The keeper can read the whole certificate by zooming to 100% and scrolling sideways.

#### 5. Pedigree chart — summary and legend clipped at 400% zoom; fits at 390 and 200%

At 400% zoom the chart itself stays whole in one stacked column, but the header summary line and the two legend sentences lose their right end inside the card, with no sideways scroll.

| Width | Measurement |
|---|---|
| 390 default | 0 of 480 words cut. No sideways scroller and no zoom controls (the tree is stacked in one column). Subject card 141 wide; ancestor cards 111 to 115 wide; names 12 px. Smallest text 9.5 px (the "Sire" and "Dam" tags); 87 text nodes under 12 px. |
| 200% | 0 of 480 words cut. Cards 90 to 115 wide; names 10 px; smallest text 9.5 px; 114 text nodes under 12 px. |
| 400% | **12 of 480 words cut.** Card div (`overflow-x: hidden`): left 12, right 86, `clientWidth` 72, `scrollWidth` 84 (12 px clipped). Cut words are the end of the "(15/31 cards rendered)" line and the legend text ("Unknown ancestor: grey dashed card, no parent recorded" and "Dimmed unique ancestor: grey faded card, to spotlight repeated ancestors."). Cards 54 wide; names 10 px; smallest label 8 px. Page `scrollWidth` 98 = `clientWidth` 98. |

At 390 and at 200% every word stays whole, and the keeper reads the chart by vertical scroll. This is not a defect at those widths.

### Screens that could not be reached in the keeper build

- **The certificate view** (the E-Leg certificate lightbox on Herd and Shows, `HerdLegLightbox` and `CertificateLightbox`). The `e-legs` and `shows` modules are hidden in the keeper build: `/e-legs/` and `/shows/` show "not switched on in this build". No certificate lightbox is drawn on any keeper-reachable screen. The certificate documents that are reachable are the print previews covered in sections 3 and 4.
- **Any table with four or more columns.** No keeper-reachable screen draws a table: `/dashboard/`, `/herd/`, `/bench/`, `/breeding/`, `/pedigree/`, `/memo/`, `/tasks/`, `/import-export/` and `/settings/` each show 0 `<table>` elements and 0 `role="table"` or `role="grid"` elements. The wide tables sit in hidden modules: the Reports results table (`/reports/` is hidden) and the Economics litter and animal margin tables (`/economics/` is hidden). `/shows/`, `/genetics/`, `/feed/`, `/growth/`, `/crm/`, `/journal/`, `/judge/`, `/calendar/` and `/development/` also return the "page is not here" or "not switched on" page. The Herd list and the Breeding Record list are card lists, not tables.
- No fixture was missing for the five screens measured.

## PART 2 — FOR AI / DEVELOPERS

- **Build and base:** detached `origin/main` `779f6718e`; `npm run build`; served with `vite preview` on port 4173; no `dist-audit` build and no module override used.
- **Tooling:** headless Chromium through Playwright. Word-rectangle clipping scan checked each word against the viewport and against ancestors with `overflow-x: hidden` or `clip`; the script skipped `.sr-only` and `.skip-link`.
- **Key element facts at 400% (98 px viewport):**
  - Herd list card: `overflow-x: hidden`, `clientWidth` 72, `scrollWidth` 112; root wrapper has `overflow-x: clip`; document `scrollWidth` equals `clientWidth` (98).
  - Breeding Record: "Or type a new name" buttons (44 wide, right 122 and 117), "Schedule tasks" span (right 101) and the ledger filter input (right 103) have no scrollable ancestor. The ledger region is `div[aria-label="Breeding ledger records"]`, `overflow: auto`, `scrollWidth` 66, `clientWidth` 24 at 400%; 316/316 at 390; 121/121 at 200%.
  - Pedigree card div at 400%: `overflow-x: hidden`, `clientWidth` 72, `scrollWidth` 84. At 390 the stacked tree has no zoom controls; `button[aria-label="Zoom in pedigree"]` is absent.
  - Print preview: `iframe` style is `width: 978px; ... transform: scale(<fit>)`; `.print-preview-stage` has `overflow: auto`; iframe 348 wide at scale 0.355828 at 390, and 240 wide at scale 0.245399 at 200% and 400%. Document widths 976 in both previews.
