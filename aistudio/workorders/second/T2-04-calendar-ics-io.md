<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T2-04 — Calendar I/O (`.ics` / `.cal` Read-In of Pairings **AND Species Tasks**, Prefix Rules & Export)

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-266`, `IDEA-208`, `IDEA-272`, `IDEA-288` · `FIX-040`, `FIX-046`, `FIX-141` + owner calendar-task spec (2026-12-30)  
**Linked HQ (NOT in WO):** `hq-m-retire-tasks-ics`  
**Gate role:** Required for v4 **`.ics` in + out** gate. *(Keep slice ID `T2-04a` intact — referenced by `fourth/T2-05-file-converter-intake.md`.)*

---

## Owner Requirements (Non-Negotiable)

1. **Assignable species prefix (`calendarCode`, 2–3 uppercase letters/digits)** set on each species page is used **when the workspace has more than one species**.
2. **Single-species prefix skip:** When `speciesProfiles.length === 1`, the prefix **is skipped automatically** — never require a prefix or force the keeper to tick `"My calendar titles have no species code"`.
3. **Preserve all 4 existing pairing title formats** (already half-coded):
   - `RAB - bred Buck x Dam`
   - `Bred - Buck x Doe` / `Bred - Dam x Sire`
   - `Due - Doe (Buck)` / `Due - Dam x Sire`
   - `T033 - Due (Jake)`
4. **Read species tasks from `.ics` / `.cal` too — not just pairings:** Non-pairing dated entries (e.g., `Palpation Check: Briar (× Marshal) [Rabbit]`, `RAB - Nail Trim`, vet visits, shows, chores, reminders) become reviewable **species-tagged task rows** — **never silently dropped** and **never auto-written without user confirmation**.

---

## Ground Truth (Verified Paths — Exact Half-Coded Seams)

- **On disk:**
  - `src/components/speciesEditor/useSpeciesEditorForm.ts` (583 lines — **NOT** `src/hooks/useSpeciesEditorForm.ts`!) — `:248–252` & `:538–541` handle `calendarCode` validation (`FIX-141`).
  - `src/components/settings-sync/calendarSection/CalendarSectionPart3.tsx` (282 lines):
    - `:41–44` says only pairing titles become breeding records; *"other dated titles stay unread."*
    - `:53–122` already provides `identifierField` (`name`|`tattoo`|`full`), `pairOrder` (`either`|`sire-first`|`dam-first`), `titlesHaveNoSpeciesCode` (`:89`), and `defaultSpeciesName` (`:108`).
    - `:129–130` explains Google Calendar `.ics` zip export (*"Google Tasks are not in that zip"* — **keep this honest note!**).
    - `:224` hardcodes `'Rabbit'` fallback for preview; `:248` appends `[${spLabel}]` (e.g., `Palpation Check: Briar (× Marshal) [Rabbit]`).
  - `src/components/calendarImport/CalendarImportSections.tsx` (731 lines) — `:188–191` & `:245–252` list `counts.notPairing` as skipped; `:195` mentions Settings option with no direct link (`FIX-046`); `:320, 489` `<details><summary>` targets (`FIX-046`).
  - `src/components/CalendarImportModal.tsx` (448 lines) — `:390` accepts only `/\.ics$/i` and `/^text\/calendar$/i` (rejects `.cal`, no `BEGIN:VCALENDAR` sniff).
  - `src/components/hub/HubCalendarImportSection.tsx:27` — already says *"Match tasks from your breeding calendar"*.
  - `src/components/calendarImportWrite.ts` (109 lines) — creates missing pairing animals under the row's resolved species (not active species), calls `logBreedingWithCascade` with `dedupeCascadedTasks: true` (`:102`).
  - `src/components/calendarImport/tasks.ts` (63 lines) — previews implied breeding tasks (`buildCalendarImportTaskPlans`).
  - `src/components/settings-sync/useSettingsCalendarIntegration.ts:210–222` — routes fetched Google Calendar events through the **same** `CalendarImportModal` matcher (fixing the matcher fixes file + Google Calendar import together).
  - `src/app/pedigreeCalendarClient.ts:37` & `src/components/settings-sync/calendarSection/CalendarSectionPart4.tsx:16` — import `.ics` builders from `@askkim/pedigree-calendar/calendarExport`.
  - `src/app/ports/incomingFile.tsx` — incoming-file intake contract (`IDEA-288`).
- **`[PACKED]` (read on `A3-5`):** `src/domain/calendarImportMatching.ts`, `src/domain/calendarImportSettings.ts`, `src/domain/calendarImportApply.ts`, `src/domain/calendarImportTasks.ts`, `src/domain/calendarImportSample.ts` *(note: `calendarImport.ts` and `calendarImportPlan.ts` do NOT exist)*.
- **External / Submodule packages (see `README.md` §4):**
  - `.ics` parser: `@features/ics-calendar/icsReader`, home repo `AskKim/offline-pwa-engine` `src/features/ics-calendar/` (`icsReader.ts` & `index.ts`).
  - `.ics` export builders: `@askkim/pedigree-calendar/calendarExport`, home repo `AskKim/pedigree-calendar` `src/plugin/src/domain/calendarExport.ts` + `calendarExport/*.ts` (`src/domain/calendarExport.ts` was extracted here).
  - Still local code in `AskKim/A3-5`: `calendarImportMatching.ts`, `calendarImportSettings.ts` and `calendarImportApply.ts`. `calendarImportTasks.ts` also lives in `AskKim/pedigree-tasks` at `src/plugin/src/domain/calendarImportTasks.ts`; change the plugin copy and the `AskKim/A3-5` copy together, then bump, publish and re-pin.

---

## Slice T2-04a — File Intake (`.ics` + `.cal` + Magic Sniff) & Species Prefix Rules (`FIX-141`, `FIX-046`)
**Edit (5–6 files):** `src/components/speciesEditor/useSpeciesEditorForm.ts`, `src/components/CalendarImportModal.tsx`, `src/domain/calendarImportSettings.ts` `[PACKED]`, `src/domain/calendarImportMatching.ts` `[PACKED]`, `src/components/settings-sync/calendarSection/CalendarSectionPart3.tsx`, `src/components/calendarImport/CalendarImportSections.tsx` *(verify/skip items already done in `first/T1-11b` `FIX-141`, `first/T1-07e` `FIX-146`, `first/T1-16d` `FIX-046`)*

1. In `src/components/speciesEditor/useSpeciesEditorForm.ts` (`:248–252`, `:538–541` — `FIX-141`): stop silently dropping duplicate 2–3 char `calendarCode` — show an inline error and keep the form open; set `autoCorrect="off" autoCapitalize="characters" spellCheck={false}` on the code input.
2. In `src/components/CalendarImportModal.tsx:390`: accept `.ics`, **`.cal`**, and `text/calendar` MIME — **and sniff file text for `BEGIN:VCALENDAR`** (`IDEA-208`) so renamed phone calendar files open cleanly while non-calendar files show a plain-English refusal.
3. In `[PACKED]` `src/domain/calendarImportSettings.ts` & `src/domain/calendarImportMatching.ts`:
   - **Single-species workspace (`speciesProfiles.length === 1`):** automatically assign unprefixed titles to that single species — **prefix is optional/skippable** without requiring `titlesHaveNoSpeciesCode` to be checked (still honor an explicit prefix if present).
   - **Multi-species workspace (`speciesProfiles.length > 1`):** resolve species in strict order: (a) leading assigned `calendarCode` (`RAB - …`), (b) trailing `[Species]` bracket tag (`… [Rabbit]`, matching `CalendarSectionPart3.tsx:248`), (c) unambiguous matched herd animal species, (d) user's `defaultSpeciesName` only when `titlesHaveNoSpeciesCode` is ticked. Never guess `'Rabbit'`.
4. Fix `CalendarSectionPart3.tsx:224` hardcoded `'Rabbit'` preview fallback and add a direct action/link on `CalendarImportSections.tsx:195` (`FIX-046`) jumping to the Settings species-code option.
5. **Checkpoint:** Unit tests for 1-species auto-resolve, 2-species prefix resolve / duplicate-code block / ambiguous ask, `.cal` file, and spoofed non-`VCALENDAR` file. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-04b — Multi-Format Pairing Parser Check (Already Half-Coded)
**Edit (1–2 files):** `src/domain/calendarImportMatching.ts` `[PACKED]` + parser unit tests *(read `packages/engine/src/features/ics-calendar/icsReader.ts` first; do NOT break engine layer rules)*

1. Read `[PACKED]` `src/domain/calendarImportMatching.ts` and `packages/engine/src/features/ics-calendar/icsReader.ts` on `A3-5`.
2. Verify **all 4** existing pairing formats parse reliably (case-insensitive verb, optional species prefix, flexible dash/colon spacing, `x` or `×`):
   - `RAB - bred Buck x Dam`
   - `Bred - Buck x Doe` / `Bred - Dam x Sire`
   - `Due - Doe (Buck)` / `Due - Dam x Sire`
   - `T033 - Due (Jake)`
   - Single-species unprefixed variants of all four
3. Preserve `identifierField` (`name`|`tattoo`|`full`), `pairOrder` (`either`|`sire-first`|`dam-first`), duplicate-breeding detection (`counts.savedMatch` starts on Skip), date window, and `calendarImportWrite.ts:102` dedupe.
4. **Checkpoint:** Parser unit tests covering every format above (with/without prefix, `x`/`×`, extra spaces, case-sensitive ear IDs, reversed Sire/Dam). Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-04c — NEW: Parse Non-Pairing Dated Titles Into Species Tasks
**Edit (A3-5 + plugin):** `src/domain/calendarImportMatching.ts` `[PACKED]` and `src/domain/calendarImportApply.ts` `[PACKED]` on `AskKim/A3-5`; `AskKim/pedigree-tasks` `src/plugin/src/domain/calendarImportTasks.ts` with its `AskKim/A3-5` copy + unit test *(check `icsReader.ts` for `CATEGORIES` support; keep `@features/ics-calendar` livestock-free!)*

1. Extend `calendarImportMatching.ts`, `calendarImportApply.ts`, and `calendarImportTasks.ts` so non-pairing `VEVENT` entries classify as **candidate tasks** instead of dropping into `counts.notPairing`:
   - Parse species from leading `calendarCode` (`RAB - …`), trailing bracket tag (`… [Rabbit]`), or `CATEGORIES` from `icsReader.ts`.
   - Strip matched species prefix/tag cleanly for display while keeping raw title available in details/notes if helpful.
   - Detect optional linked herd animal name/tattoo hint (e.g., `Palpation Check: Briar (× Marshal) [Rabbit]`).
   - Flag **existing matching tasks** (same date + normalized title/animal) starting on **Skip** to prevent duplicates.
   - Respect `isAppRouteEnabled('tasks')` (`src/app/ModuleHider.ts`): when `tasks` is hidden, skip task-import rows cleanly with one honest plain-language note.
2. Keep unreadable/empty entries (`missingTitle`, `unreadableDate`) honestly counted and skipped.
3. **Checkpoint:** Unit tests for:
   - `Palpation Check: Briar (× Marshal) [Rabbit]` → task, species `Rabbit`, linked animal hint, clean title.
   - `GOAT - Trim hooves` (multi-species) → task, species `Goat`, title `Trim hooves`.
   - `Vet checkup` (1-species workspace) → task, auto-assigned to that species.
   - `Vet checkup` (multi-species, no animal match) → task candidate needing species pick or Skip (never defaults to `'Rabbit'`).
   - Already-saved duplicate task → starts on Skip.
   Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-04d — Task Review UI & Safe Write Path
**Edit (4–5 files):** `src/components/CalendarImportModal.tsx`, `src/components/calendarImport/CalendarImportSections.tsx`, `src/components/calendarImportWrite.ts`, `src/components/settings-sync/calendarSection/CalendarSectionPart3.tsx`, `src/components/settings-sync/useSettingsCalendarIntegration.ts` *(verify/skip `FIX-046` targets if already done in `first/T1-16d`)*

1. In `CalendarImportModal.tsx` & `CalendarImportSections.tsx`:
   - Add a clear **`Tasks`** section alongside **`Pairings`** (per-row `Create task` / `Skip`, species picker when unresolved in multi-species mode, bulk `Skip all` / `Select new`).
   - Update explanatory copy (`CalendarImportSections.tsx:245–252` & `CalendarSectionPart3.tsx:41–44`) so both honestly state pairings **and** dated species tasks are reviewed before anything is written (`HubCalendarImportSection.tsx:27` already matches).
   - Confirm `CalendarImportSections.tsx:320, 489` `<details><summary>` meet `min-h-11` (`FIX-046`).
2. In `src/components/calendarImportWrite.ts`: add a task writer alongside `buildCalendarImportBreedingWriter` calling the store's task-save port so Settings, `Import / Export` hub, and Google Calendar event import all write tasks identically with dedupe.
3. Keep closing summary counts exact (`created pairings`, `created tasks`, `already saved`, `skipped`).
4. **Checkpoint:** Test mixed `.ics` file (pairings + species tasks + duplicates + unreadable date); assert zero writes happen before the keeper presses Create. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-04e — Export Round-Trip & Incoming-File Hookup (`IDEA-266`, `IDEA-272`, `IDEA-288`)
**Edit (1–2 files):** `src/app/ports/incomingFile.tsx` (only if `.cal` / `VCALENDAR` hookup needed) + round-trip test

1. Verify round-trip symmetry across `@askkim/pedigree-calendar/calendarExport` (home repo `AskKim/pedigree-calendar`; `src/app/pedigreeCalendarClient.ts:37`, `CalendarSectionPart4.tsx:16`) and `CalendarSectionPart3.tsx:248`: export tasks → import back into `CalendarImportModal` → **every** task matches its original species and starts on `Skip` (zero duplicates).
2. Confirm `src/app/pedigreeTasksIcsFeed.ts` stays intact and off the boot path (`hq-m-retire-tasks-ics`).
3. Verify `src/app/ports/incomingFile.tsx` (`IDEA-288` / `IDEA-208`) recognizes `.ics`/`.cal` cleanly for `fourth/T2-05-file-converter-intake.md`.
4. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:hidden-boot && npm run verify:a11y-targets && npm run verify:layers && npm run verify:naming
   ```
   Visually inspect `CalendarSectionPart3`, `HubCalendarImportSection`, and `CalendarImportModal` (pairings + tasks sections) at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Importing **Google Tasks** directly from Google Calendar's `.ics` zip (Google omits them — keep the note at `CalendarSectionPart3.tsx:129–130`).
- Deleting `src/app/pedigreeTasksIcsFeed.ts` (`hq-m-retire-tasks-ics`).
- Building the `calendar` or `shows` plugins themselves.
- Auto-writing any pairing or task without explicit user review & confirmation.

## Done When

- `.ics`, `.cal`, and `BEGIN:VCALENDAR`-sniffed files open cleanly; spoofed non-calendar files show a plain-English refusal; duplicate `calendarCode` blocks cleanly inline.
- 1-species workspaces skip prefixes automatically; multi-species workspaces resolve prefixes/brackets without ever guessing `'Rabbit'`.
- All 4 pairing formats AND non-pairing dated species tasks review and write cleanly with dedupe (and respect `isAppRouteEnabled('tasks')`).
- Exported `.ics` tasks round-trip back with exact species and zero duplicates; `verify:hidden-boot` + all End-of-WO gates pass; phone + desktop UI inspected; landed via `npm run land`.
