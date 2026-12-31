<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T2-03 — Tasks I/O (Tasks CSV In/Out, Recurring Sidecar & `.ics` Feed Handoff)

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-266` · `FIX-039`, `FIX-040`  
**Linked HQ (NOT in WO):** `hq-m-retire-tasks-ics`  
**Gate role:** Ensures Tasks CSV round-trip parity and coordinates `.ics` task export with [`T2-04-calendar-ics-io.md`](T2-04-calendar-ics-io.md) (and future `calendar` + `shows` plugins).  
**Owner lock (2026-12-30, `hq-m-retire-tasks-ics`):** **KEEP `src/app/pedigreeTasksIcsFeed.ts` for now** — do **NOT** delete it until **both** `calendar` and `shows` plugins ship together, and keep it out of `src/app/index.ts` so `ics-calendar` stays off the boot path!

---

## Ground Truth (Verified Paths)

- **Plugin home (see `README.md` §4):** the Tasks code lives in `AskKim/pedigree-tasks` at `src/plugin/src/` (`@askkim/pedigree-tasks` `0.1.0-alpha.4`), including `domain/importers/taskCsvImport.ts`, `domain/recurringChore.ts`, `domain/calendarImportTasks.ts`, `domain/taskSnooze.ts` and `components/tasks/TasksCsvImportCard.tsx`. `recurringChore.ts` in `AskKim/A3-5` is already a shim; the other files are still local copies there. Change the plugin repo copy and the `AskKim/A3-5` copy together, then bump, publish and re-pin.
- **On disk:**
  - `src/components/tasks/TasksCsvImportCard.tsx` (176 lines) — previews Task List Spreadsheet (`.csv`) before saving via `planTaskCsvImport` (`@domain/importers/taskCsvImport`), enforces `MAX_CSV_TEXT_BYTES`, uses `useAsyncSubmitLock`. Preview shows only first 5 rows (`:136–144`) without surfacing skipped/duplicate row counts.
  - `src/components/ImportExportHubScreen.tsx:89` — wires `'tasks-csv'` export (`csv-exporter`).
  - `src/app/pedigreeTasksIcsFeed.ts` (68 lines) — adapts `WorkspaceTask[]` to `@features/ics-calendar` (`buildGenericIcsCalendar`). Not called by any screen today; intentionally omitted from `src/app/index.ts` (`verify:hidden-boot`); `:62` uses `'pedigree Tasks'`; comments at `:13–14, 30–31` still reference old `@domain/calendarExport` path.
  - `src/components/CalendarIntegrationModals.tsx` (314 lines) — imports from `@askkim/pedigree-calendar/calendarExport` (`:21`); controls at `:162` (`38px`) and `:279, 288, 301` (`40px`) are sub-`44px` (`FIX-040`).
  - `src/components/settings-sync/calendarSection/CalendarSectionPart3.tsx:248` — previews task `.ics` title format (`... [${spLabel}]`).
  - `src/app/pedigreeCalendarClient.ts:37` — imports `.ics` builders from `@askkim/pedigree-calendar/calendarExport`.
- **`[PACKED]` (read on `A3-5`):** `src/domain/importers/taskCsvImport.ts`, `src/domain/csvExport.ts` (Task List CSV exporter), `src/domain/recurringChore.ts` (`FIX-040` sidecar backup risk).
- **External package (NOT `src/domain/calendarExport.ts`):** `@askkim/pedigree-calendar/calendarExport`, home repo `AskKim/pedigree-calendar` `src/plugin/src/domain/calendarExport.ts` + `calendarExport/taskIcsBuilder.ts`, `taskTitlesAndDeepLinks.ts`.

---

## Slice T2-03a — Tasks CSV Round-Trip Parity & Preview Reporting
**Edit (plugin + A3-5):** `AskKim/pedigree-tasks` `src/plugin/src/domain/importers/taskCsvImport.ts` and `src/plugin/src/components/tasks/TasksCsvImportCard.tsx` with their `AskKim/A3-5` copies; `src/domain/csvExport.ts` `[PACKED]` on `AskKim/A3-5` only (if export columns missing) + test

1. Read `[PACKED]` `src/domain/importers/taskCsvImport.ts` and the Task List CSV exporter in `[PACKED]` `src/domain/csvExport.ts` on `A3-5`.
2. Verify every exported Task column (title, species, due date, category, priority, status/completed, linked animal ID/name, notes, recurrence if present) re-imports with zero silent loss and zero `'Rabbit'` fallback.
3. Surface skipped/invalid/duplicate row counts in `src/components/tasks/TasksCsvImportCard.tsx` preview + closing result (matching `KindlingCsvImportCard.tsx` honesty — never hide dropped rows).
4. **Checkpoint:** Round-trip test: export tasks (open, completed, dated, undated, multi-species, linked animal, quotes/commas) → re-import → verify counts, species tags, and dates match. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-03b — Recurring Chore Sidecar Backup Check (`FIX-040`)
**Edit (plugin):** `AskKim/pedigree-tasks` `src/plugin/src/domain/recurringChore.ts` (the `AskKim/A3-5` file is a shim; leave it) + backup envelope wiring on `AskKim/A3-5` + test *(verify/skip if already fixed in `first/T1-12c`)*

1. Read `[PACKED]` `src/domain/recurringChore.ts` on `A3-5`.
2. Check whether recurrence rules sit in a sidecar outside the main JSON/SQLite backup envelope (`FIX-040`).
3. If stored outside backup: route recurrence metadata into the main backup envelope (and Task CSV export if plain-representable) so clearing browser data or exporting never silently loses recurring barn chores.
4. **Checkpoint:** Test backup → wipe → restore preserves recurring chores and their next-due dates; restore-preview count stays exact (`FIX-092`). Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-03c — `.ics` Task Output Alignment & `pedigreeTasksIcsFeed.ts` Gate (`IDEA-266`, `hq-m-retire-tasks-ics`)
**Edit (A3-5 + plugin):** `src/app/pedigreeTasksIcsFeed.ts` on `AskKim/A3-5` + `AskKim/pedigree-calendar` `src/plugin/src/domain/calendarExport*` (package `@askkim/pedigree-calendar`) / wrapper test *(verify/skip `'pedigree Tasks'` if already fixed in `first/T1-11d` `FIX-166`)*

1. **Do NOT delete `src/app/pedigreeTasksIcsFeed.ts`** (owner lock until both `calendar` and `shows` plugins ship together).
2. Inspect `buildIcsCalendarForTasks` in `@askkim/pedigree-calendar/calendarExport` (note: `src/domain/calendarExport.ts` was extracted there) and compare its emitted `SUMMARY`, `DESCRIPTION`, `CATEGORIES`, `DTSTART`, and `VALARM` fields against:
   - `src/app/pedigreeTasksIcsFeed.ts:45–66`
   - `src/components/settings-sync/calendarSection/CalendarSectionPart3.tsx:248` (`... [${spLabel}]` preview)
   - `src/app/pedigreeCalendarClient.ts:37`
3. Confirm exported task titles carry consistent species attribution so [`T2-04-calendar-ics-io.md`](T2-04-calendar-ics-io.md) can round-trip them straight back in (trailing `[Species]` tag and/or `CATEGORIES`).
4. While touching `src/app/pedigreeTasksIcsFeed.ts`, fix `'pedigree Tasks'` → `'Pedigree Tasks'` (`:62`) and update the stale `@domain/calendarExport` doc comment (`:13–14, 30–31`) to `@askkim/pedigree-calendar/calendarExport`.
5. **Checkpoint:** `npx tsc --noEmit && npm run verify:hidden-boot` (confirm `src/app/index.ts` does NOT re-export `pedigreeTasksIcsFeed.ts`).

## Slice T2-03d — Modal Touch Targets & Plain-English Copy (`FIX-039`, `FIX-040`)
**Edit (1–2 files):** `src/components/CalendarIntegrationModals.tsx` + Tasks copy target from `FIX-039` *(verify/skip lines already fixed in `first/T1-12c` `FIX-040` or `first/T1-16c` `FIX-039`)*

1. In `src/components/CalendarIntegrationModals.tsx`: raise `:162` close button (`38px` → `min-h-11 min-w-11`) and footer buttons `:279, 288, 301` (`40px` → `min-h-11`).
2. Replace bare `.ICS` jargon in keeper-facing text with plain English (e.g., `"calendar file (.ics)"`), and confirm `Escape` handling and honest error wording (`FIX-039`).
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:hidden-boot && npm run verify:a11y-targets && npm run verify:layers
   ```
   Visually inspect `TasksCsvImportCard` and `CalendarIntegrationModals` at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Deleting `src/app/pedigreeTasksIcsFeed.ts` (`hq-m-retire-tasks-ics` — wait for `calendar` + `shows`).
- Incoming `.ics` / `.cal` parsing (lives in [`T2-04-calendar-ics-io.md`](T2-04-calendar-ics-io.md)).
- Building the `calendar` or `shows` plugins themselves.

## Done When

- Tasks CSV export → re-import preserves every column without `'Rabbit'` defaults, and `TasksCsvImportCard` reports skipped/duplicate rows visibly.
- Recurring chores survive full backup → wipe → restore with accurate restore-preview counts.
- `pedigreeTasksIcsFeed.ts` remains intact and off the boot path (`verify:hidden-boot` passes); exported `.ics` task fields align with `T2-04`.
- `CalendarIntegrationModals` controls meet `44px` (`min-h-11`) and use plain English.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
