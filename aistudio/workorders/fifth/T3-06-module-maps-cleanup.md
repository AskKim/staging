<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T3-06 — Module Maps, Symmetry Test, `UI_ITEM_SWITCHES` & Orphan Cleanup

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-253`–`IDEA-255`, `IDEA-258`, `IDEA-260`, `IDEA-265`, `IDEA-268`, `IDEA-326`  
**Linked HQ (NOT in WO):** `hq-m-ui-item-switches-table` (`IDEA-254` — **KEEP `UI_ITEM_SWITCHES`; do NOT retire!**), `hq-m-retire-tasks-ics` (**KEEP `src/app/pedigreeTasksIcsFeed.ts`** until `calendar` + `shows` plugins ship together).

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/app/uiItemSwitches.ts` (`:46` `UI_ITEM_SWITCHES` — **ON DISK**!), `src/components/UiItemSwitchesSection.tsx`, `src/components/HideModuleHelperPage.tsx`.
  - `src/app/moduleCrosstalk.ts` (152 lines), `src/app/moduleReferenceTable.ts` (681 lines), `src/app/contentPluginManifest.ts` (170 lines), `src/app/moduleHiderIds.ts` (635 lines), `src/app/ModuleHider.ts` (200 lines), `src/app/activeNavParent.ts` (25 lines).
  - `src/app/pedigreeTasksIcsFeed.ts` (68 lines — **do NOT delete**; keep off `src/app/index.ts` boot path!).
- **Companion fixes in `first/`:** `T1-08` (`FIX-064`, `FIX-076`, `FIX-091`, `FIX-098`, `FIX-158`, `FIX-159`, `FIX-164`).

---

## Slice T3-06a — Inspect `UI_ITEM_SWITCHES` & Add Symmetry Test (`IDEA-253`, `IDEA-254`, `IDEA-255`)
**Edit (1–2 files):** New symmetry unit test in `src/app/__tests__/` *(inspect `src/app/uiItemSwitches.ts` & `src/components/UiItemSwitchesSection.tsx` — do NOT delete `UI_ITEM_SWITCHES`!)*

1. Inspect `src/app/uiItemSwitches.ts` (`UI_ITEM_SWITCHES`), `src/components/UiItemSwitchesSection.tsx`, and `src/components/HideModuleHelperPage.tsx` (`hq-m-ui-item-switches-table`) — **keep `UI_ITEM_SWITCHES` intact** (do NOT retire or delete).
2. Add an automated symmetry test checking that every plugin/module ID matches cleanly across:
   - `src/app/contentPluginManifest.ts`
   - `src/app/moduleHiderIds.ts`
   - `src/app/moduleCrosstalk.ts`
   - `src/app/moduleReferenceTable.ts`
   - unified nav metadata (`T2-08b` / `src/app/activeNavParent.ts`)
3. **Checkpoint:** Symmetry test passes with zero missing or orphaned IDs; run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests && npm run verify:modules`.

## Slice T3-06b — Plain Module Map Copy & Verified Orphan Cleanup (`IDEA-258`, `IDEA-260`, `IDEA-265`, `IDEA-268`, `IDEA-326`)
**Edit (2–3 files):** `src/app/moduleReferenceTable.ts`, `src/app/moduleCrosstalk.ts` + any verified dead orphan only after `grep` confirms zero dynamic/test imports

1. Tighten `src/app/moduleReferenceTable.ts` and `src/app/moduleCrosstalk.ts` descriptions to plain English (zero dev jargon leaking into visible module maps).
2. Report genuinely unused/orphaned modules or dead routes — **run `grep` across `src/`, `scripts/`, and tests to confirm zero dynamic/test imports before deleting anything**, and **never** remove `src/app/pedigreeTasksIcsFeed.ts` (`hq-m-retire-tasks-ics`).
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:hidden-boot && npm run verify:modules && npm run verify:module-hidability
   ```

---

## Out of Scope

- Deleting or retiring `UI_ITEM_SWITCHES` (`src/app/uiItemSwitches.ts`, `IDEA-254`).
- Deleting `src/app/pedigreeTasksIcsFeed.ts` (`hq-m-retire-tasks-ics`).
- Flipping hidden modules to `'active'` without explicit owner instruction.

## Done When

- `UI_ITEM_SWITCHES` and `pedigreeTasksIcsFeed.ts` remain intact; automated symmetry test verifies all 5 module-registry surfaces stay aligned with zero orphaned IDs.
- Module map descriptions use plain English; End-of-WO gates (`verify:modules`, `verify:module-hidability`, `verify:hidden-boot`, `verify:layers`) pass; landed via `npm run land`.
