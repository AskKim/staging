<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Tier 2 I/O & Multi-Species Work Orders — CSV, Evans, Herd Boss, Tasks, Calendar (`.ics`/`.cal`) & Multi-Species (`T3-07`)

**Generated:** 2026-12-30 · **Optimized:** 2026-12-31 · **Source:** `aistudio-io/roadmap.md` (Tier 2 I/O Gate + Div L) + `aistudio-io/brainstorming.md` + `aistudio-io/fix.md` + owner calendar-task spec (2026-12-30)  
**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) **once** first (stack locks, 3-layer boundary, no type escapes, `44px`/`12px+`, backups-first, canonical labels, 5-step small-model loop, Shared Helpers Cheat Sheet, circuit-breaker). **Do not re-read or duplicate those rules here.**  
**Where to run:** Full repo **`AskKim/A3-5`**, plus the plugin repos named in [§4 Plugin Infrastructure](#4-plugin-infrastructure) (2026-12-31): `AskKim/pedigree-evans`, `AskKim/pedigree-herdboss`, `AskKim/pedigree-tasks`, `AskKim/pedigree-calendar`, and `AskKim/offline-pwa-engine` (15 referenced `src/domain/*` files are `[PACKED]` in the lean snapshot).
**Owner rows:** **0** inside these WOs — unresolved decisions stay in `HUMAN_QUEUE.md` (referenced only by `hq-*` / `call-*` IDs).

---

## 1. Hard Gate, Naming & Token-Sparing Rules

- **v4 I/O Gate:** `Binder` stays behind **CSV**, **Evans**, **Herd Boss**, and **`.ics`** verified **in + out**.
- **Prerequisite overlap rule:** Run [`../first/README.md`](../first/README.md) safety/blocker WOs first where possible (`T1-04`, `T1-05`, `T1-06`, `T1-08`, `T1-11`, `T1-12`, `T1-16`). Overlapping items below are tagged `*(verify/skip if done in first/T1-XX)*` — check in 1 window-read and **do not revert or redo** already-landed fixes.
- **No ID collisions:** Both Evans (`T2-02-evans-io.md`) and Herd Boss (`T2-02-herdboss-io.md`, roadmap `T2-03`) keep their original filenames for cross-link stability, but use distinct slice prefixes **`T2-02E-a..c`** (Evans) and **`T2-02H-a..d`** (Herd Boss).
- **Locked decisions:**
  - **Keep `Wool` parked/empty** inside Evans XML until real sample tag spec (`hq-j-evans-xml-tags`) is confirmed.
  - **Do NOT build a non-Evans `.htm`/`.html` pedigree chart importer** until real user need is shown.
  - **Keep `src/app/pedigreeTasksIcsFeed.ts`** until **both** `calendar` and `shows` plugins ship (`hq-m-retire-tasks-ics`).
  - **No silent overwrites & backups-first:** Every import previews first and waits for confirmation. Keep *"CSV is NOT a full backup"* visibly rendered.
  - **File casing (`IDEA-205`):** Never force-lowercase file paths or filenames (ear numbers/tattoos are case-sensitive); lowercase display extensions only.
  - **Boot guard:** Keep `ics-calendar` strictly off the boot path (`npm run verify:hidden-boot`).
- **Per-slice checkpoint (every slice):**
  ```bash
  npx tsc --noEmit && npx vitest run --changed --passWithNoTests
  ```

---

## 2. Work-Order Table (6 Files · 24 Slices)

| Order | WO File | Scope | Ideas / Fixes Covered | Slices | Linked `hq-*` / `call-*` (NOT in WO) |
| ---: | --- | --- | --- | ---: | --- |
| 1 | [`T2-01-csv-io.md`](T2-01-csv-io.md) | **CSV I/O** — lossless profile schema, full + simple roster, litter CSV, ZIP photos & hub recovery | `IDEA-263`, `IDEA-194`, `IDEA-202`, `IDEA-210`, `IDEA-085`, `IDEA-171`, `IDEA-208` · `FIX-162`, `FIX-112`, `FIX-023` | 5 | `call-a10-memo-notes`, `call-d1-cull-kind-column` |
| 2 | [`T2-02-evans-io.md`](T2-02-evans-io.md) | **Evans I/O (`T2-02E`)** — XML writer, round-trip bridge & matching sections (`Wool` parked/empty) | `IDEA-196` · `FIX-112` | 3 | `hq-j-evans-xml-tags` |
| 3 | [`T2-02-herdboss-io.md`](T2-02-herdboss-io.md) | **Herd Boss I/O (`T2-02H`, roadmap `T2-03`)** — real export verification, multi-ZIP parity, stale comment fix & bridge out | `IDEA-230`, `IDEA-245` · `FIX-147`, `FIX-112` | 4 | — *(real goat export test pass tracked in `IDEA-230`)* |
| 4 | [`T2-03-tasks-io.md`](T2-03-tasks-io.md) | **Tasks I/O** — tasks CSV in/out parity, recurring chore sidecar & `.ics` feed handoff | `IDEA-266` · `FIX-039`, `FIX-040` | 4 | `hq-m-retire-tasks-ics` |
| 5 | [`T2-04-calendar-ics-io.md`](T2-04-calendar-ics-io.md) | **Calendar I/O** — `.ics`/`.cal` read-in for pairings **and species tasks**, prefix rules (skip when 1 species) & round-trip export | `IDEA-266`, `IDEA-208`, `IDEA-272`, `IDEA-288` · `FIX-040`, `FIX-046`, `FIX-141` | 5 | `hq-m-retire-tasks-ics` |
| 6 | [`T3-07-multispecies-custom-fields.md`](T3-07-multispecies-custom-fields.md) | **Multi-species foundation** — Quick Start Rabbit-only gate, 1-species switcher hide, lossless custom fields & migration preview | `IDEA-229`, `IDEA-231`–`244`, `IDEA-246`–`248`, `IDEA-297` | 3 | `hq-l-nestbox-planner-design`, `hq-l-4h-fair-sanction-check` |

---

## 3. Verified `[PACKED]` & Package Inventory (Read on `AskKim/A3-5` Before Editing)

Do **not** invent missing types or signatures in the lean snapshot — inspect these exact locations on `AskKim/A3-5`:
- **CSV / Schema (4 `[PACKED]`):** `src/domain/csvExport.ts`, `src/domain/importers/csvPedigreeRowReader.ts`, `src/domain/importers/kindlingCsvImport.ts`, `src/domain/models.ts` *(full `Animal` & `SpeciesProfile` interfaces)*
- **Evans (1 `[PACKED]`):** `src/domain/importers/evans/evansReader.ts`
- **Herd Boss (3 `[PACKED]`):** `src/domain/importers/herdBossTables.ts`, `src/domain/importers/herdBossRunState.ts`, `src/domain/importers/importerTypes.ts`
- **Tasks (2 `[PACKED]`):** `src/domain/importers/taskCsvImport.ts`, `src/domain/recurringChore.ts`
- **Calendar import (4 `[PACKED]`):** `src/domain/calendarImportMatching.ts`, `src/domain/calendarImportSettings.ts`, `src/domain/calendarImportApply.ts`, `src/domain/calendarImportTasks.ts` *(test fixture: `src/domain/calendarImportSample.ts`; note: `src/domain/calendarImport.ts` and `calendarImportPlan.ts` do NOT exist)*
- **Multi-species (1 `[PACKED]`):** `src/domain/speciesMigration.ts` *(note: `useSpeciesEditorForm.ts` is ON DISK at `src/components/speciesEditor/useSpeciesEditorForm.ts`, NOT `src/hooks/`)*
- **External / Submodule packages (NOT in `src/domain/`):**
  - **`.ics` export builders:** `@askkim/pedigree-calendar/calendarExport` (`buildIcsCalendarForTasks`, `buildGenericIcsCalendarFromEvents`, `formatSystemTaskTitle` — `src/domain/calendarExport.ts` was extracted into this package; `src/app/pedigreeCalendarClient.ts:37` & `CalendarSectionPart4.tsx:16` import from it).
  - **`.ics` parser:** `@features/ics-calendar` (`packages/engine/src/features/ics-calendar/icsReader.ts` & `index.ts` in engine submodule / `@askkim/offline-pwa-engine`).

---

## 4. Plugin Infrastructure (checked 2026-12-31)

Extracted code now lives in its own `@askkim/*` package repo. In `AskKim/A3-5` a cut-over file is a thin shim that re-exports from the package; other files still have a local copy next to the plugin copy. **Check the target file before editing.**

| Tier 2 code | Real home (edit here) | Package pin today | Status in `AskKim/A3-5` |
| --- | --- | --- | --- |
| `animalProfileSchema.ts`, `animalCsvConfig.ts`, `csvExport.ts`, `csvPedigreeImporter.ts`, `csvPedigreeRowReader.ts`, `kindlingCsvImport.ts`, hub/import UI, species UI | `AskKim/A3-5` only | — | local code |
| Evans: `evansReader.ts`, `evansWriter.ts`, `evansImporter.ts`, `evansPreview.ts` | `AskKim/pedigree-evans` `src/plugin/src/domain/importers/evans/` | `@askkim/pedigree-evans` `0.1.0-alpha.2` | `evansXml.ts` is a shim; the other four are still local copies |
| Herd Boss: `herdBossImporter.ts`, `herdBossTables.ts`, `herdBossRunState.ts`, `herdBossNormalization.ts`, `herdBossSecondaryAndPhotos.ts` | `AskKim/pedigree-herdboss` `src/plugin/src/domain/importers/` | `@askkim/pedigree-herdboss` `0.1.0-alpha.1` | local copies |
| Tasks: `taskCsvImport.ts`, `TasksCsvImportCard.tsx`, `recurringChore.ts`, `RecurringChoreControls.tsx`, `calendarImportTasks.ts`, `taskSnooze.ts` | `AskKim/pedigree-tasks` `src/plugin/src/` (same subpath) | `@askkim/pedigree-tasks` `0.1.0-alpha.4` | `recurringChore.ts` and `RecurringChoreControls.tsx` are shims; the rest are still local copies |
| Calendar export builders: `calendarExport.ts`, `calendarExport/*.ts` | `AskKim/pedigree-calendar` `src/plugin/src/domain/` | `@askkim/pedigree-calendar` `0.1.0-alpha.5` | imported from the package |
| `.ics` parser: `icsReader.ts` | `AskKim/offline-pwa-engine` `src/features/ics-calendar/` | `@askkim/offline-pwa-engine` `0.1.0-alpha.5` | package (`@features/ics-calendar`) |

**Rules for a plugin-owned edit (apply to T2-02E, T2-02H, T2-03 and T2-04 where the table names a plugin):**

1. Make the change in the plugin repo copy under `src/plugin/...`. Plugin sources import shared models and helpers through `@askkim/pedigree-host/...` (for example `@askkim/pedigree-host/domain/models`), never relative `../models`. Keep that import style.
2. In the plugin repo, bump the version in `package.json` and `src/pluginManifest.ts`, add a `CHANGELOG.md` line, run `npm run verify` (typecheck, build, test, pack check), commit, then publish through a GitHub Release. `.github/workflows/npm-publish.yml` publishes when a release is published.
3. In `AskKim/A3-5`, bump the exact pin in `package.json` and `package-lock.json`, run `npm ci`, then `npm run verify:plugin-packages`. Never use a range pin.
4. Until the file is cut over (its `AskKim/A3-5` copy is still local code), make the same behaviour change in both copies: the app tests run on the `AskKim/A3-5` copy. Do not import the package copy from `AskKim/A3-5` without cutting the file over to a shim.

---

## 5. Related Folders & Companion Plans

- Tier 1 bug backlog & shared rules: [`../first/README.md`](../first/README.md)
- Tier 3/4 modules & plugins (`barn-sitter`, `for-sale`, `binder`): [`../third/README.md`](../third/README.md)
- Zero-setup converter (`IDEA-272`) & incoming-file triage (`IDEA-288`): [`../fourth/T2-05-file-converter-intake.md`](../fourth/T2-05-file-converter-intake.md) (depends on `T2-01` and `T2-04a` contracts settling first).
