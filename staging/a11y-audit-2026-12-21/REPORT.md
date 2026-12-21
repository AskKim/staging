SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

# Accessibility deep audit — read-only report (A11Y-DEEP-AUDIT-1), 2026-12-21

**Job:** `A11Y-DEEP-AUDIT-1`, from Kim: deep accessibility audit of the app, first pass read-only.
**Base:** fresh `AskKim/A3-5` `origin/main` `a45ca8fe3`. No file in A3-5 changed, deleted, or committed.
**Build walked:** dev server from that tree, `appVersion: 0.1.0-alpha.4`, `/build.json` `commit a45ca8fe`, `builtAt: 2026-12-21T16:17:21Z`, `dev: true`. Live `/pedigree` is `0.1.0-alpha.3` at `baadeb2` and was not walked.
**Widths:** 390 × 844 (mobile, touch, 2×) and 1280 × 900 (desktop). Sample Rabbit herd: 293 animals, 327 records, 1 species, 3 breedings, 7 tasks, 1 photo, 1 show.
**Screens walked:** Dashboard, Herd list, Edit animal, Pedigree, Breeding, Care tasks, Calendar import (Settings → Calendar → Load the sample calendar), Import/Export hub, Settings (all sections open), System Backup (hub `01 · System Backup` tab), plus Home as the entry point.
**Tool:** headless Chromium through Playwright 1.65.2. Keyboard only for Tab, Shift+Tab, Enter, Space, Escape, Arrow keys. Chromium accessibility tree (`Accessibility.getFullAXTree`) for names, roles and headings. Text contrast, labels, sizes and overflow from the live DOM.
**Read first, not repeated:** `TAB-ORDER-LONGEST-FORM-1`, `TAP-TARGETS-44-1`, `TAP-SPACING-2`, `ZOOM-REFLOW-200-400-1`, `EVERY-SCREEN-CLIPS-1`, `PHONE-OVERFLOW-SWEEP-1` (plus `SCREEN-READER`, `TAP-AND-CONTRAST`, `ZOOM-CLIP-320`, `PEDIGREE-CARD-TEXT` state pages). This report lists only what is new or still open after them.

## Findings, worst first

Priority: **P1** a keeper cannot use it; **P2** hard to use, or a WCAG 2.2 AA failure with real impact; **P3** polish.

| # | Priority | Screen | What is wrong | How I saw it |
| --- | --- | --- | --- | --- |
| 1 | P2 | 1280 desktop: Import/Export hub, Settings, Home, Dashboard, Breeding, Edit animal, all screens with the footer link | Several controls are smaller than the 24 × 24 px minimum target (WCAG 2.5.8). `Dismiss save notice` 42 × 14.7; `Shortcuts (?)` 82 × 16.5 on 7 screens; `Week Ahead — Next 7 Days` 460 × 20; Dashboard task title buttons 169 × 16; Breeding `Import Litter Records Spreadsheet (CSV)` summary 20 high; Edit animal `Clear` chip 29 × 15 and birth month/day 20 × 20. At 390 touch all of these are at least 44 px. | `getBoundingClientRect()` on every visible control at 1280 × 900 (`scan-1280.json`); the same controls pass at 390 (44 px floor). |
| 2 | P2 | Calendar import dialog; Breeding | A native date field has one Tab stop with no visible focus ring. `From date` and `To date` each take 4 Tab stops; the 4th stop of each has computed `outline-style: none` and `box-shadow: none`. Same pattern on `Breeding Date` in Breeding. A keyboard user loses sight of focus inside the date field. | Tab walk through Calendar import at 390 × 844 (open Settings → Open All → Load the sample calendar): stops 4 and 8 of the date fields report `ring: false`; `targeted.json`. |
| 3 | P2 (still open) | Pedigree at 1280 | 20 card lines are cut with an ellipsis: 5 names and 15 detail lines (`NZR-N301 · Broken Red · 10 lb 4 oz` is 238 px in a 172 px line). At 390 the same walk finds 0 cut lines (the 21 lines from `PEDIGREE-CARD-TEXT-1` now wrap). | `.ped-name` / `.ped-id` `scrollWidth > clientWidth` check at 1280 × 900, 15 cards, sample subject `Cinnamon Hollow Ember (NZR-104)`; `ped1280.mjs` output: names 5/15, ids 15/15 clipped. |
| 4 | P3 | Home | The `Remove sample data — choose a species or all` menu has `role="menu"` and `role="menuitem"` items, but ArrowDown and ArrowUp do nothing: focus stays on the trigger. Tab enters the first item; Escape closes the menu and returns focus to the trigger. | Home at 390 and 1280: click trigger, press ArrowDown the Tab; `interact-390.json`, `extra.json`. |
| 5 | P3 | Pedigree | Heading order skips level 2: `h1 Pedigree` is followed by `h3` headings `Subject (Gen 0)`, `Parents (Gen 1)`, `Grandparents (Gen 2)`, `Great-Grandparents (Gen 3)` at both widths. | Chromium accessibility tree, `headings` list on `/pedigree/` at 390 and 1280 (`scan-390.json`, `scan-1280.json`). |
| 6 | P3 (changed from earlier walk) | Edit animal dialog | Sire and Dam no longer put 146 option buttons each in the Tab order (the open item on `TAB-ORDER-LONGEST-FORM-1`). Instead, when the results list is open, Tab after `Clear` lands on the scrollable results list itself (a `role="listbox"` div, 290 × 208) as one extra stop before the next field. Keyboard use works: ArrowDown moves `aria-activedescendant`, Enter selects and closes the list, Escape closes only the list and keeps the dialog open. The dialog trap and focus rings pass in both directions. | Edit animal at 390: focus `Sire (Buck)`, Tab ×4 (`Clear`, listbox, `Search Dam`); ArrowDown/Enter/Escape probe in `extra.json`. |
| 7 | P3 (still open, accepted) | 390 width at 400% zoom (98 CSS px) | Controls sit off the side or are cut by a container: Home 5, Dashboard 18, Herd 10, Breeding 3 off-screen, Settings 3, Import/Export hub 1, Calendar import 1. At 390 width 200% (195 CSS px): Home 2 (`Move Rabbit down`, `Close Rabbit memo reminder`), Herd search 1, Settings text. This is the accepted decision in `ZOOM-CLIP-320-1` (narrower than the 320 CSS px reflow width). No page scrolls sideways at any of the four zoom settings. | Zoom emulated by viewport: 195 × 422, 98 × 211, 640 × 400, 320 × 200; off-screen and overflow-clipped control counts per screen (`zoom-*.json`). |

Rows: 7 (P1 = 0, P2 = 3, P3 = 4). Table cap is 30 rows; I saw 0 more findings.

## Facts by area

1. **Keyboard.** Every Tab stop in the walks was visible and inside the viewport; no invisible stop and no focus lost behind a modal. Focus ring is 2 px `--workspace-sage` and was present on every control tested except the date-field stop in finding 2. Edit animal dialog: initial focus on `Animal Name *`, Tab from the last button wraps to `Close modal`, Shift+Tab from the first wraps back, Escape closes and returns focus to `Edit`; header, footer and nav are `inert`. Calendar import dialog: `role="dialog"`, `aria-modal="true"`, labelled by `calendar-import-title`; initial focus on `Close`; Tab wraps inside; Escape closes and returns focus to `Load the sample calendar`. Import/Export tabs: one Tab stop, ArrowRight/Left/Up/Down/Home/End move focus and selection, panel is labelled by the active tab. Sire/Dam listbox arrows work (finding 6). Sample-data menu arrows fail (finding 4). Skip link is the first stop, becomes visible on focus, and Enter moves focus to `main#main-content`.
2. **Screen reader.** Chromium accessibility tree on the 8 main screens at both widths: 0 interactive controls with an empty name, 0 unlabeled fields, 0 duplicate DOM ids. Every input, select, textarea, checkbox and button has a name. Edit animal error test: clearing `Animal Name *` and pressing `Save Rabbit` puts focus on the field, sets `aria-invalid="true"`, links `aria-describedby` to the error paragraph, and the paragraph has `role="alert"` ("Enter a name for this animal before saving."). Required fields: `Animal Name *` and `Task title` have native `required` and a named label. Live regions: `Workspace ready — sample herds loaded for Rabbit.` and `Task saved.` use `role="status"`; save failures use `role="alert"`. The sample-data banner section is labelled `aria-label="Sample data"` and is not itself a live region; its arrival is announced by the `Workspace ready` status toast. Headings: level 1 and 2 in order on all screens except Pedigree (finding 5). Images: the one visible photo has alt; no unlabeled `role="img"` element; Pedigree is DOM text cards, not an SVG chart, so its names and details read as text. Dialog names: `Edit Copper Creek Crimson Clover` and `Import from a calendar file`.
3. **Contrast and zoom.** Default dark theme, both widths: 0 text contrast failures across all walked screens; placeholder text and sampled controls pass too. Focus ring contrast 6.0–10.7:1 on canvas, surface, subtle and sage-tint; control borders 3.9–5.0:1 on canvas/surface. At 200% and 400% zoom with the 320 CSS px reflow width (1280 px at 400%): 0 controls clipped, 0 page sideways scroll on all 10 screens. The 390 px-width clips that remain are finding 7. The Sire/Dam listbox and Breeding ledger are scrollable regions, not clipped controls. No vertical content lost.
4. **Targets and motion.** At 390 × 844: 0 controls under 44 × 44 on all 8 main screens, the Edit animal dialog and the Calendar import dialog. At 1280 the under-24 px desktop targets are finding 1. Motion: with `prefers-reduced-motion: reduce` matched, 0 running animations and 0 elements with transition or animation duration above 0.05 s on Home after sample load; the global rule sets durations to 0.01 ms. No colour-only status found: states carry words (`Protected & Current`, `Active`, `Doe`, task counts). No auto-submit: Edit animal waits for `Save Rabbit`; `Log Rabbit Breeding` stays disabled until Buck and Dam are chosen; Tasks waits for the Add Task submit.
5. **Forms.** All fields named on every screen and dialog. Required fields named with `required` and a label. Errors announced with `role="alert"`, linked by `aria-describedby`, and focus moves to the field (Edit animal test). No colour-only error meaning found. No auto-submit surprise found.

## Quick to fix (hours) and longer builds

**Quick (hours, CSS or small component edits):**
- Desktop target sizes (finding 1): raise `Dismiss save notice`, `Shortcuts (?)`, the Week Ahead summary button, Dashboard task title buttons, the CSV summary, and the Edit animal `Clear`/birth fields to at least 24 × 24 px at wide width. At 390 they already pass.
- Menu arrows (finding 4): add ArrowDown/ArrowUp/Home/End and move focus into the first item on open in `SampleDataNotice`.
- Heading level (finding 5): make the Pedigree generation headings `h2`.
- Date focus ring (finding 2): add a visible focus style for date fields at the internal picker stop, then re-test Tab through both date fields.
- Listbox stop (finding 6): give the scrollable results list `tabIndex={-1}` or stop it being a Tab stop; keep arrows on the input.

**Longer build:**
- Pedigree desktop card text (finding 3): wrap the names and detail lines without breaking the 8-generation card size, or widen the cards. This is the open `PEDIGREE-CARD-TEXT-1` layout choice for Kim; the phone width already wraps cleanly.
- 390 px width at 400% zoom (finding 7): these are below the 320 CSS px reflow width. Fitting long labels and 44 px controls there needs copy or design changes; it is already accepted as found in `ZOOM-CLIP-320-1`.

## What a real screen reader (VoiceOver or NVDA) still needs a person to check

- Real speech of dialog names and `aria-labelledby` on open, and whether focus is announced inside the modal on entry.
- The Sire/Dam combobox with `aria-activedescendant`: whether NVDA and VoiceOver announce each highlighted option while typing and after ArrowDown/Enter.
- The `role="menu"` sample-data menu after the arrow-key fix, including focus return on Escape.
- The `role="status"` toasts (`Workspace ready…`, `Task saved.`) and the `role="alert"` field error: whether they read once, at the right moment, and do not cut off.
- The date field with 3 inner segments: whether a person can hear which part (month, day, year) has focus.
- VoiceOver rotor heading list on Pedigree after the heading-level fix, and touch exploration order on 390.
- Star and helper text in required labels (`Animal Name *`) and long checkbox labels that run the label and help text together.
- Browser and OS speech differences (Safari iOS VoiceOver, Windows NVDA) that headless Chromium cannot show.

## What was not checked

- A real screen reader, real phone, real browser zoom menu; zoom was emulated with CSS viewport sizes as in the earlier zoom walks.
- Light theme and the other three theme presets (contrast walk used the default dark theme only).
- Safari and Firefox, Android WebView, print dialogs, hidden modules (Growth & Survival, Shows, Reports), long records beyond the sample herd, and physical keyboard on a phone.
- The dev banner in this dev build says "the repo moved on since this page was built" because `/build.json` compares the 7-character `commit` with the 9-character `repoHead` of the same commit `a45ca8fe`; that is a dev-build strip, not a keeper screen, and is not in the table.

## 8. Fixed after the audit (2026-12-21)

- Finding 4 (menu arrows) fixed in `A11Y-P3-ARROW-KEYS-1` on `0.1.0-alpha.4` (code `a6a2760b7`, merge `bfb0c255f`): the sample-data removal menu now moves focus with ArrowDown and ArrowUp (wrapping, like `BreedPicker`), Home and End, opens on the first item (or the last on ArrowUp), picks with Enter or Space, closes on Tab, and closes on Escape with focus back on the button. Walked with the keyboard at 390; a real screen reader check is still needed (see above).
