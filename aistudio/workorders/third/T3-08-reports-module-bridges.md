<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T3-08 — `Reports` Module Ownership & Cross-Module Bridges

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-251`, `IDEA-257`, `IDEA-183`, `IDEA-184`, `IDEA-190` · `FIX-155`  
**Role in `third/`:** Keeps `Reports` strictly module-owned so docked plugins (`T4-01` `barn-sitter`, `T5-01` `Binder`) plug in cleanly via `@app/*` slots with zero cross-feature imports.

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/ReportsScreen.tsx` (413 lines) — directly references `cages` and `Build Full Binder` (`:163`; companion `FIX-155` in `first/T1-08.md`), and feeds `breeder*` as `emergencyContacts` (`:120–127`, fixed by [`T4-00-shared-contacts-reminders.md`](T4-00-shared-contacts-reminders.md)).
  - `src/components/reportsScreen/useReportsScreen.ts` (289 lines — **ON DISK**!), `src/components/reportsScreen/ReportsDirectory.tsx`, `src/components/reportsScreen/ReportsPreview.tsx`, `src/components/reportsScreen/EmptyStates.tsx`, `src/components/reportsScreen/ReportTable.tsx`.
  - `src/app/moduleCrosstalk.ts` (152 lines), `src/app/moduleReferenceTable.ts` (681 lines), `src/app/moduleHiderIds.ts` (635 lines), `src/app/ModuleHider.ts`.
  - `src/components/EconomicsLedgerScreen.tsx` (804 lines), `src/components/ClientCrmScreen.tsx` (745 lines).
- **`[PACKED]` (read on `A3-5`):** `src/domain/reportGenerators/reports/*` (`birthCalendarReports`, `breedingReports`, `crmReports`, `economicsReports`, `healthReports`, `incomeReports`, `rosterReports`, `stockReports`, `weightReports`).

---

## Slice T3-08a — Module Ownership Gates Inside `Reports` (`IDEA-251`, `FIX-155`)
**Edit (2–4 files):** `src/components/ReportsScreen.tsx`, `src/components/reportsScreen/useReportsScreen.ts`, `src/components/reportsScreen/ReportsDirectory.tsx` (if needed) *(verify/skip items already done in `first/T1-08d` `FIX-155`; reuse `isAppRouteEnabled` + `useSandboxModuleOverrides`)*

1. Audit every card, button, and data prop inside `src/components/ReportsScreen.tsx` and `src/components/reportsScreen/useReportsScreen.ts` against `isAppRouteEnabled(...)` + `useSandboxModuleOverrides` (`src/components/ModuleBadgeInspectorHost.tsx`).
2. Hide `Build Full Binder` when `binder` is off, hide `cages` data/cards when `cages` is off, and route docked plugin cards (like `barn-sitter` `T4-01`) through `@app/*` slots — zero cross-feature imports.
3. **Checkpoint:** Toggle `binder`, `cages`, `barn-sitter`, and `economics` off — confirm zero dead links or leaked labels inside `Reports`. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests && npm run verify:module-hidability`.

## Slice T3-08b — Cross-Module Report Bridges (`IDEA-257`, `IDEA-183`, `IDEA-184`, `IDEA-190`)
**Edit (2–4 files):** `src/components/reportsScreen/useReportsScreen.ts`, `src/components/reportsScreen/EmptyStates.tsx`, `src/components/reportsScreen/ReportsPreview.tsx`, read-only `@app/*` adapter (if needed) *(read `[PACKED]` `src/domain/reportGenerators/reports/*` first)*

1. Standardize read-only report data-source contracts so `Reports`, `Economics`, `CRM`, and `Youth Books` share clean `@app/*` / `@engine/*` adapters instead of duplicating aggregation logic.
2. Verify empty-state copy, date formatting (`formatReadableDate` / local `YYYY-MM-DD`, never raw ISO timestamps), and `min-h-[44px]` print/export triggers across report cards.
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:module-hidability && npm run verify:a11y-targets
   ```
   Visually inspect `ReportsScreen` at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Building `Binder` itself ([`T5-01-binder-posters-printables.md`](T5-01-binder-posters-printables.md)).
- Direct `@features/a` → `@features/b` cross-imports.
- Rewriting `EconomicsLedgerScreen.tsx` or `ClientCrmScreen.tsx` layouts.

## Done When

- Toggling `binder`, `cages`, `barn-sitter`, or `economics` off removes all corresponding report cards, buttons, and labels cleanly (`verify:module-hidability` passes).
- Docked plugin cards attach through `@app/*` slots with zero cross-feature imports (`verify:layers` passes).
- Empty states, local date formatting, and `44px` print/export buttons are verified on phone + desktop, End-of-WO gates pass, and landed via `npm run land`.
