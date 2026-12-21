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

- Finding 4 (menu arrows) fixed in `A11Y-P3-ARROW-KEYS-1` on `0.1.0-alpha.4` (code `a6a2760b7`, merge `bfb0c255f`): the sample-data removal menu now moves focus with ArrowDown and ArrowUp (wrapping, like `BreedPicker`), Home and End, opens on the first item (or the last on ArrowUp), picks with Enter or Space, closes on Tab, and closes on Escape with focus back on the button. Walked with the keyboard at 390; a real screen reader check is still needed (see above). The `BreedPicker` stepping is copied locally in `SampleDataNotice.tsx`, not imported from `utils/comboboxNav.ts`: the first land imported the shared helper and the Merge Train quarantined it on the dev chunk budget (674 edges against the 673 ceiling); the local copy keeps 673 edges and landed clean.

## 10. P2 fix plan (read-only) — A11Y-P2-FIX-PLAN-1, 2026-12-21

**Status (2026-12-21 4:35pm):** both findings in this section were executed after Bea's ruling and landed. Desktop targets: `A11Y-P2-DESKTOP-TARGETS-1`, code `6f9e21d46`, merge `fc47c54ff`. Date focus ring: `A11Y-P2-DATE-FOCUS-RING-1`, code `37e3b13b9`, merge `f4c45e484`. Both are ancestors of main and §14 re-walked them. Sections 10.1 to 10.3 stay as written, as the plan of record.

**Base:** fresh `AskKim/A3-5` `origin/main` `da7eb6ae8` (`0.1.0-alpha.4`); live `/pedigree` is `0.1.0-alpha.3` at `baadeb2` and was not walked. Read-only: no A3-5 file changed, deleted or committed. Sizes re-measured in headless Chromium at 1280 × 900 on the sample Rabbit herd. No ruling on order yet; this makes each P2 row a one-shot when Bea rules.

### 10.1 Finding 1 — desktop targets under 24 × 24 px

All sizes at 1280 × 900. The touch rule `@media (hover: none)` in `src/index.css:269-300` gives `button[class]`, `summary[class]`, `a[href][class]` and `input` a 44 px minimum at 390, so adding a min-height or min-width class for desktop leaves every 390 touch size at 44 px. **No control needs a layout change.** All reach 24 × 24 inside their existing rows by a class edit.

| File | Line | Control (instances) | Now | Smallest change |
| --- | --- | --- | --- | --- |
| `src/App.tsx` (boot-locked) | 1436-1444 (button 1440) | `Dismiss save notice` (1) | 42 × 14.7 | add `inline-flex items-center min-h-[24px]` to its className |
| `src/App.tsx` (boot-locked) | 1564-1568 | `Shortcuts (?)` (1, on 7 screens) | 82 × 16.5 | add `min-h-[24px]` to its className (already `inline-flex items-center`); the sibling `Docs & Species Guides` button (1559-1563) has the same class and should get the same class if it shows |
| `src/components/HomeSpeciesScreen.tsx` | 632-648 (className 637) | `Week Ahead — Next 7 Days` (1) | 460 × 20 (377 × 20 with fewer tasks) | add `min-h-[24px]` to its className (already `flex items-center`) |
| `src/components/speciesDashboard/TaskRowChrome.tsx` | 97-103 (className 100) | Dashboard task-row animal-name buttons (`Copper Creek Crimson Clover`, 5 in the sample herd) | 169 × 16 | add `inline-flex items-center min-h-[24px]` to the className; the same link in `TasksScreen.tsx:637` already has `min-h-[28px]` and passes |
| `src/components/breeding/KindlingCsvImportCard.tsx` | 70 | `Import Litter Records Spreadsheet (CSV)` summary (1) | 1198 × 20 | add `min-h-[24px] leading-[24px]` to the className; keep the default summary display so the disclosure marker stays (do not use flex) |
| `src/components/SearchableParentPicker.tsx` | 347-355 (className 351) | `Clear` chip in the Edit animal Sire and Dam pickers (2) | 29 × 14.7 | add `inline-flex items-center min-h-[24px]` to the className |
| `src/components/AnimalEditorModal.tsx` | 1487-1499 (className 1498) | Birth month input (1) | 20 × 20 | add `min-h-[24px] min-w-[24px]` to the className |
| `src/components/AnimalEditorModal.tsx` | 1502-1514 (className 1513) | Birth day input (1) | 20 × 20 | add `min-h-[24px] min-w-[24px]` to the className |
| `src/components/AnimalEditorModal.tsx` | 1517-1529 (className 1528) | Birth year input (1) | 36 × 20 | add `min-h-[24px]` to the className |

The three birth inputs sit inside `.aad-date` (`AnimalEditorModal.tsx:1486`, `min-h-[42px]`), so their growth fits with no layout change. They use `outline-none` and share the wrapper's `focus-within` ring; leave that unchanged. The report row named month and day; the year input fails the same height rule and sits in the same wrapper, so it is listed here.

**Count:** row 1 names 7 kinds of control; rendered at 1280 on the sample herd that is **14 controls**: 1 Dismiss + 1 Shortcuts + 1 Week Ahead + 5 task-row name buttons + 1 CSV summary + 2 Clear chips + 3 birth inputs. One note for Bea: the two links live in boot-locked `src/App.tsx`, so that file needs the boot-lock relock in the same landing; the rest are plain class edits.

**Effort:** minutes. One landing can cover one file as asked, or one landing for all of them; `App.tsx` needs the relock line in any landing that touches it. **Checks that prove it:** focused render tests for each touched component, `npx tsc --noEmit`, `npm run verify:gates` (covers the boot-lock checksum), `npm run build`, `git diff --check`, one 1280 scan showing 0 controls under 24 × 24 on the walked screens, and one 390 scan showing 0 controls under 44 × 44. `npm run verify:bundle-budget` only if a new import or chunk edge is added (none of these edits add one).

### 10.2 Finding 2 — date focus ring

- **Cause (one sentence):** the app's only focus ring is the global `:focus-visible` rule (`src/index.css:195-198`), and on the fourth Tab stop of a native date field focus sits on the browser's own calendar-picker button inside the input's shadow DOM, so the input host stops matching `:focus-visible` and no outline draws.
- **Files and lines:** global rule `src/index.css:195-198`; the date fields that show this are `src/components/CalendarImportModal.tsx:711` (From date) and `:722` (To date), and `src/components/breeding/PairingLoggerSection.tsx:390` (Breeding Date). None of the three has its own focus class.
- **Fix in one sentence:** add `input[type='date']:focus-within:not(:focus-visible) { outline: 2px solid var(--workspace-sage); outline-offset: 2px; }` after `src/index.css:198` — our CSS only, no wrapper or JSX change, and it draws the same 2 px sage ring only on the inner picker stop where the host stops matching `:focus-visible`, leaving the first three stops unchanged.
- **Proof on a standalone page:** in a headless Chromium probe with the app's rule, stops 1-3 matched `:focus-visible`; stop 4 gave `:focus-visible` false and `:focus-within` true; the added selector gave the outline only on stop 4. It was executed: `A11Y-P2-DATE-FOCUS-RING-1`, code `37e3b13b9`, merge `f4c45e484`, see §12 and §14.
- **Browsers reached:** all current Chromium, Firefox and Safari support `:focus-within`, so every browser gets an outer outline whenever focus is inside a date field. The four-stop shadow-DOM walk is Chromium's; Firefox and Safari have different inner focus moves, so a keyboard check in each is still needed.
- **Effort:** minutes. One landing in `src/index.css`. **Checks that prove it:** keyboard Tab walk through Calendar import (`From date`, `To date`) and Breeding Date showing a visible ring on every stop, `npx tsc --noEmit`, `npm run verify:gates`, `npm run build`, `git diff --check`.

### 10.3 Finding 3 — Pedigree cut text at 1280 (no fix plan; Kim picks the card text)

- **What cuts:** the Tailwind `truncate` class (nowrap, hidden overflow, ellipsis) on `src/components/pedigree/PedigreeCanvas.tsx:228` (`button.ped-name`) and on the detail lines at `:278` (`div.ped-id`) and `:330` (compact `div.ped-id`). The wrap override in `src/index.css:740-743` applies only at `@media (max-width: 40rem)`, so at 1280 the desktop card keeps the cut inside its fixed card width. Wait for Kim's choice before any edit.
- **Effort:** depends on Kim's choice. If she picks wrapping at desktop only, it is one landing in those lines and one CSS media rule; **checks that prove it:** a 1280 Pedigree walk with 0 cut `.ped-name` and `.ped-id` lines (`scrollWidth <= clientWidth`), the 390 walk still 0, `npm run verify:gates`, `npm run build`, `git diff --check`. If she changes the card text itself, Bea also reads the new words first.

## 11. P3 batch fixed — A11Y-P3-BATCH-1, 2026-12-21

**Base:** fresh `AskKim/A3-5` `origin/main` `da7eb6ae8` (`0.1.0-alpha.4`). Code commit `79bfdac6a`, merge `201038be1`. No keeper-visible words changed. Row 4 (menu arrows) was fixed earlier in `A11Y-P3-ARROW-KEYS-1`.

**Rows fixed (P3):**

- **Finding 5 — Pedigree heading order.** `src/components/pedigree/PedigreeCanvas.tsx:678`: the stacked-tree generation headings changed from `h3` to `h2` (`Subject (Gen 0)`, `Parents (Gen 1)`, `Grandparents (Gen 2)`, `Great-Grandparents (Gen 3)`), so they sit under the page `h1`. Walked at 390: `h1 Pedigree`, then four `h2` generation headings, 0 `h3`. At 1280 the sideways canvas has no generation headings; still `h1 Pedigree`, 0 `h3`.
- **Finding 6 — Edit animal results list Tab stop.** `src/components/SearchableParentPicker.tsx:376`: the scrollable Sire/Dam results list (`role="listbox"`) now has `tabIndex={-1}`, so Chromium's scrollable-container Tab stop is gone; arrows still stay on the search field through `aria-activedescendant`. Walked at 1280 and 390: with the Sire results open, Tab from `Search Sire` goes to `Clear`, then `Search Dam (Doe)`, then `Clear`, then `More details (optional) — genetics`; the listbox is skipped. It is still open (DOM `role="listbox"` with `tabindex="-1"`).

**Rows skipped:**

- **Finding 7 — 390 px at 400% zoom (accepted, `ZOOM-CLIP-320-1`):** needs copy or design choices; left out.
- **Category 1 (P3 control under 24 × 24 on desktop):** none left — P2 plan row 1 covers every failing control found.
- **Category 3 (P3 contrast or focus colour/outline only):** none — the audit found 0 contrast failures; the date focus ring is P2 row 2.

**Tests and checks:** red first — pedigree heading test failed (h3 found, exit 1), parent-picker listbox `tabindex` test failed (`null` vs `-1`, exit 1). After the fixes: 4 focused files / 68 tests pass (exit 0); `npx tsc --noEmit` 0; `npm run verify:gates` 0; `npm run verify:bundle-budget` 0 (both directions, 115 chunks / 673 edges); `npm run build` 0; `git diff --check` 0. Keyboard walks at 1280 and 390: 0 page errors.

## 12. P2 row 2 fixed — A11Y-P2-DATE-FOCUS-RING-1, 2026-12-21

**Base:** fresh `AskKim/A3-5` `origin/main` `564483b84` (`0.1.0-alpha.4`); live `/pedigree` is `0.1.0-alpha.3` at `baadeb2` and was not walked. Code commit `37e3b13b9`, merge `f4c45e484`, tip `2d4d9bcb8`; wire `a85877b91`. Ready→tip wait 70 s (enqueued 18:13:13Z, tip 18:14:23Z); land reported 98 s. No keeper-visible words changed and no layout changed.

**Finding 2 — date focus ring (P2 row 2) is fixed.** Cause: the app's only focus ring is the global `:focus-visible` rule (`src/index.css:195-198`), and on the inner calendar-picker stop of a native date field the input host stops matching `:focus-visible`, so no outline draws. Fix, one rule after that global rule in `src/index.css`:

```css
input[type='date']:focus-within:not(:focus-visible) {
  outline: 2px solid var(--workspace-sage);
  outline-offset: 2px;
}
```

That is the whole diff in `src/index.css` (plus a short comment). No JSX, no wrapper, no per-field class, no new component or import. It covers every native date field, including Calendar import `From date` (`CalendarImportModal.tsx:711`) and `To date` (`:722`) and Breeding Date (`PairingLoggerSection.tsx:390`).

**Red check first:** new test in `src/components/__tests__/calendarImportModal.render.test.tsx` — "keeps the sage focus ring on the inner date-picker stop where the host stops matching :focus-visible". It renders the modal, checks both date inputs carry no `focus-visible` / `focus-within` class, and pins the new selector after the global rule with the same 2 px sage outline and 2 px offset. Red run before the fix: failed with `expected -1 to be greater than 7471` (exit 1). After the fix: passed.

**Browser walk (headless Chromium, dev server):** clicked into each date field, then pressed Tab through its stops and read `getComputedStyle` on the host at each stop. On the first two stops the host matches `:focus-visible` (ring from the global rule). On the third Tab — the fourth Tab stop overall, the inner calendar-picker button — the host has `:focus-visible` false and `:focus-within` true, and the outline is `solid 2px rgb(141, 214, 163)` (sage) at offset 2 px. Same result at 1280 × 900 and 390 × 844 for `From date`, `To date` and `Breeding Date` (6 fields, 0 misses). Screenshots at the picker stop:

- `date-ring-1280-from-date-stop4.png`
- `date-ring-1280-to-date-stop4.png`
- `date-ring-1280-breeding-date-stop4.png`
- `date-ring-390-from-date-stop4.png`
- `date-ring-390-to-date-stop4.png`
- `date-ring-390-breeding-date-stop4.png`

**Browsers reached:** the selector uses `:focus-within` and `:not(:focus-visible)`, which current Chromium, Firefox and Safari all support, so every browser gets the outer sage ring whenever focus is inside a date field. The inner-stop walk above is Chromium only (the number and order of inner stops differ in Firefox and Safari); a keyboard check in those two engines is still needed.

**Checks:** `npx tsc --noEmit` 0; focused tests 3 files / 37 tests 0; `npm run verify:gates` 0 (after `npm run knowledge:write`); `npm run verify:bundle-budget` 0 (dev 107 chunks / 627 static edges; keeper and dev under ceiling); `npm run build` 0; `git diff --check` 0.

### 12.1 P2 row 1 fixed — A11Y-P2-DESKTOP-TARGETS-1, 2026-12-21

**Base:** fresh `AskKim/A3-5` `origin/main` `6954c1f82` (`0.1.0-alpha.4`); live `/pedigree` is `0.1.0-alpha.3` at `baadeb2` and was not walked. Code commit `6f9e21d46`, follow-up `3cc78785e` after merging `origin/main` `7e7362ba5`, merge `fc47c54ff` (queue `queue-1797881224377-3cc7878`). Enqueued 19:27:04Z, merge committed 19:27:53Z (49 s wait). No keeper-visible words changed, no rename, no new component, no formatting sweep, no gate/ceiling/budget/deploy file touched. This paragraph sits inside section 12 because the row 2 chat had already opened section 12; both P2 fixes stay under the one section 12 heading.

**Finding 1 — desktop targets under 24 × 24 px (P2 row 1) is fixed.** All seven control kinds grow inside their existing rows at 1280 with no layout change. Tailwind `min-h-6` / `min-w-6` / `leading-6` set the same 24 px; the shared `APP_FOOTER_LINK` class constant keeps the two footer links together in boot-locked `src/App.tsx` (relocked: `src/App.tsx` SHA-256 `f8f4acc177dc53e9df3691c1bec9ab791cb1c893d5deba65c5c2c515c60c5c52`). No import, chunk or edge was added: `verify:bundle-budget` passed both directions (dev preview 115 chunks / 673 edges / boot 1216 KiB; keeper 107 chunks / 627 edges / boot 1213 KiB). An earlier draft of the same class edit measured 21 B over the keeper boot ceiling; shorter tokens plus the shared footer class constant brought it back under without raising any ceiling.

**Measured at 1280 × 900 (before → after):**

| Control (instances) | Before | After |
| --- | --- | --- |
| `Dismiss save notice` (1) | 40.3 × 14.7 | 40.3 × 24 |
| `Shortcuts (?)` (1; sibling `Docs & Species Guides` shares the class) | 83 × 16.5 | 83 × 24 |
| `Week Ahead — Next 7 Days` (1) | 448.7 × 20 | 448.7 × 24 |
| Dashboard task-row animal-name buttons (5) | 170.8 × 16 each | 170.8 × 24 each |
| `Import Litter Records Spreadsheet (CSV)` summary (1) | 1188 × 20 | 1188 × 24 |
| `Clear` chips in Edit animal Sire/Dam pickers (2) | 27.8 × 14.7 each | 27.8 × 24 each |
| Birth month / day inputs (2) | 21 × 20 each | 24 × 24 each |
| Birth year input (1) | 37.8 × 20 | 37.8 × 24 |

**Measured at 390 × 844 (touch emulation, `hover: none` true) — unchanged before and after:** `Dismiss save notice` 44 × 44; `Shortcuts (?)` hidden (0 × 0); `Week Ahead` 322 × 44; 5 task-row name buttons 112 × 44 each; CSV summary 322 × 44; 2 `Clear` chips 44 × 44 each; birth month/day/year 44 × 44 each; modal `scrollWidth` 390, no sideways overflow.

**Skipped:** none. Every control in row 1 grew without a layout change, including birth year listed in section 10.1.

**Tests and checks:** new source-guard test `src/components/__tests__/desktopTargetSizes.test.ts` (2 tests: all seven classes plus the shared footer class at 24 px); focused 6 files / 121 tests pass (exit 0); `npx tsc --noEmit` 0; `npm run verify:gates` 0; `npm run verify:bundle-budget` 0; `npm run build` 0; `git diff --check` 0; `npm run verify:landing-tree` 0; `gen-preflight` manifest in sync. Screenshots in A3-5 `docs/screenshots/a11y-p2-desktop-targets-2026-12-21/`: `after-1280.png` (1280 × 1177 full page) and `after-390.png` (390 × 844). The browser walk used headless Chromium at 1280 × 900 and 390 × 844 on the sample Rabbit herd with the final build; a real phone and screen reader were not checked.

## 13. A11Y-RING-XBROWSER-NOTE-1 — 2026-12-21 (staging only, no code)

**Cross-browser status of the date focus ring fix.** The fix in `src/index.css` (`input[type='date']:focus-within:not(:focus-visible)`) is verified in Chromium only. Firefox and WebKit were not walked.

**Why not walked.** The work chat has no Firefox or WebKit binary and no system browser. The sandbox cannot install host libraries (no root or sudo; `libglib-2.0.so.0`, `libmanette`, `libenchant` and friends are missing), and `npx playwright install firefox webkit` fails on host requirements. The cloud browser cannot reach the dev server either (`localhost`/`127.0.0.1` is blocked and the preview hostname needs sign-in). The Chromium headless shell itself also cannot launch here for the same library reason. So no engine could be driven; no screenshots or stop counts were produced for Firefox or WebKit, and none are claimed.

**Chromium fix stays as it is.** `input[type='date']:focus-within:not(:focus-visible)` remains in `src/index.css` unchanged. No CSS candidate was landed and none will be landed without a real Safari or Firefox keyboard check, because an unverified change would be worse than the gap.

**CSS candidates named but not landed (unverified):**
1. Add a `box-shadow` fallback alongside the outline for WebKit, in case Safari suppresses or clips `outline` on the native host.
2. Keep `:focus` coverage for the first three stops so a browser that never reaches `:focus-within` still shows a ring.
3. If Safari still clips the host, move the ring to a wrapping element styled with `:focus-within`.

**What a real Safari or Firefox keyboard check needs.** At 1280 × 900 and 390 × 844, open Calendar import (Settings → Open All → Load the sample calendar) and the Breeding Date field in Breeding. Tab through each date field and, for every stop, record: (a) whether the host shows the 2 px sage ring at 2 px offset, (b) whether focus stays inside the field, (c) how many stops the field takes. Repeat by clicking into each field, not only Tab, since `:focus-within` applies on a click too. Save one screenshot per browser per stop that matters. A pass: every stop shows the ring, focus never leaves the field, and the inner calendar-picker stop is reachable and announced.

### Human queue row (recorded here; mirror into `src/domain/humanAttentionRegister.ts` when a code chat runs)

- **id:** `a11y-date-ring-cross-browser`
- **title:** Real two-browser keyboard check of the date focus ring (Firefox + Safari/WebKit)
- **kind:** soft (review; never blocks a build)
- **action:** At 1280 × 900 and 390 × 844, open Calendar import (Settings → Open All → Load the sample calendar) and the Breeding Date field. Tab through `From date`, `To date` and `Breeding Date`; click into each field too. For every stop record whether the host shows the 2 px sage ring at 2 px offset, whether focus stays inside the field, and how many stops the field takes. Save one screenshot per browser per stop that matters.
- **done-when:** Firefox and Safari/WebKit both show the ring on every stop (including the inner calendar-picker stop), focus never leaves the field, and the picker stop is reachable and announced. Result is written back into section 13 of this report; if a stop shows no ring, the smallest CSS-only fix is named here before any code lands.
- **evidence anchor:** `src/index.css` rule `input[type='date']:focus-within:not(:focus-visible)`; section 12 of this report; screenshots `date-ring-*-stop4.png`.
- **blocks landing:** no. The Chromium fix stays as it is until this check runs.

## 14. Fresh-eyes re-walk — A11Y-FRESH-EYES-1, 2026-12-21

**Walk date/time (UTC):** 2026-12-21 20:27:51. **Main commit read:** `712710efa` (`AskKim/A3-5` `origin/main`, fetched this run). **Browser:** headless Chromium 159.0.8154.6, driven via Playwright with `LD_LIBRARY_PATH` pointing at the cached pw-libs (no install). Dev server: `npm run dev` on port 3000, sample herd loaded (293 animals).

**1. Ancestor checks (both fixes are ancestors of main — TRUE for all four commits):**
- Date focus ring: `37e3b13b9` → merged as `f4c45e484`. Both ancestors of `712710efa`. **true.**
- Desktop target pass: `6f9e21d46` → merged as `fc47c54ff`. Both ancestors of `712710efa`. **true.**

**2. Desktop 1280 × 900 — `getBoundingClientRect().height` on the seven controls touched by the target pass (failure = any under 24 px):**
| Control | Height |
|---|---|
| Dismiss save notice | 24 px |
| Shortcuts (?) | 24 px |
| Week Ahead — Next 7 Days | 24 px |
| Dashboard task-row animal-name buttons | 24 px |
| CSV import summary (Kindling CSV `<summary>`) | 24 px |
| Edit animal `Clear` chips | 24 px |
| Birth month / day / year inputs | 24 px / 24 px / 24 px |

All seven >= 24 px. **Pass.**

**3. Touch 390 × 844 — same seven heights (Playwright context `hasTouch: true` so `@media (hover: none)` applies; failure = any under 44 px):**
| Control | Height |
|---|---|
| Dismiss save notice | 44 px |
| Shortcuts (?) | not rendered (footer is `hidden md:flex`) — N/A on phone |
| Week Ahead — Next 7 Days | 44 px |
| Dashboard task-row animal-name buttons | 44 px |
| CSV import summary | 44 px |
| Edit animal `Clear` chips | 44 px |
| Birth month / day / year inputs | 44 px / 44 px / 44 px |

No page scrolled sideways on Home, Dashboard, Breeding or the animal edit modal (`scrollWidth == 390` on all four). All rendered controls >= 44 px. **Pass.**

**4. Keyboard walk of the date fields (Chromium, desktop 1280 × 900):**
- Calendar import `From date`: 4 Tab stops, all draw the 2 px sage ring (steps 0–2 match `:focus-visible`; step 3, the inner calendar-picker, matches `:focus-within` only). No stop without a ring.
- Calendar import `To date`: 4 Tab stops, all draw the ring. No stop without a ring.
- Breeding Date: 4 Tab stops, all draw the ring (step 3 inner picker via `:focus-within`). No stop without a ring.

Every Tab stop drew a visible ring. **Pass.**

**5. Full unit suite on `712710efa`:** `npm test` (vitest run) — Test Files 886 passed, 1 failed, 1 skipped (888 total); Tests 9798 passed, 1 failed, 5 skipped (9804 total); Duration 237.86 s. The single failure is unrelated to the two accessibility fixes: `src/components/__tests__/sampleDataNudges.render.test.tsx` → `brings the confirmation into view when a species option opens it` (scrollIntoView assertion; passes when the file is run alone — a timing/order flake). The flake is gone: `SAMPLE-NUDGES-FLAKE-1` moved the confirmation scroll into `useLayoutEffect` (`src/components/SampleDataNotice.tsx`, code `1307b8711`, merge `0877863`), the assertion was kept, and a full `npx vitest run` on `e8e98b7` reads 9847 passed, 0 failed, 1 skipped. The last failure in that run was a test that read the import receipt before React flushed it, fixed test-side in `IMPORTER-PANEL-FLUSH-1` (`5fef88dfb`, merge `e8e98b7`).

**Verdict:** neither fix fails the re-walk. The date focus ring draws on every Tab stop of all three date fields, and all seven desktop targets meet their 24 px (desktop) / 44 px (touch) floors. The one suite failure is a pre-existing timing flake in an unrelated test.
