<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T4-01 — `barn-sitter` Docked Plugin

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope (3 ideas):** `IDEA-105`, `IDEA-153`, `IDEA-271` *(reads `T4-00` contacts & `first/T1-02` shared `HOLD` helper)*  
**Linked HQ (NOT in WO):** `hq-n-barn-sitter-plugin-scope` (final dock location), `hq-l-nestbox-planner-design` (multi-species housing).  
**Owner boundary (2026-12-30):** Docked plugin (`defaultStatus: 'hidden'`, docked into `Reports` and/or `Tasks`/`Cages` once `hq-n-barn-sitter-plugin-scope` is picked). **Vet tools stay OUT** (not enough yet for a standalone plugin).

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/app/contentPluginManifest.ts` (170 lines), `src/app/moduleHiderIds.ts` (635 lines), `src/app/moduleCrosstalk.ts` (152 lines), `src/app/moduleReferenceTable.ts` (681 lines).
  - `src/components/ReportsScreen.tsx:111` & `src/components/FacilityPenBoard.tsx:431` — both already call `buildBarnSitterSheetHtml` from `../domain/models`.
  - `src/components/tasksScreen/TasksToolbar.tsx` (151 lines), `src/components/tasks/TasksPrintButton.tsx` (59 lines), `src/components/DailyBarnWrapUpSheet.tsx` (217 lines), `src/components/SpeciesMemoScreen.tsx`.
  - `src/components/speciesDashboard/CagesNewCageForm.tsx` (212 lines), `src/components/speciesDashboard/SpeciesCagesList.tsx:240` (`<optgroup label="Move from Another Cage">`), `src/components/facility/FacilityPenCard.tsx` (413 lines).
  - `src/utils/webFileActions.ts:213–235` (`sharePayloadOrDownload` / `copyTextWithFallback`).
- **`[PACKED]` (read on `A3-5`):** `src/domain/models.ts` (`WorkspaceSettings`, `buildBarnSitterSheetHtml`).
- **Withdrawal `HOLD` helpers (NOT `src/domain/withdrawal.ts`!):** Reuse `formatWithdrawalHoldLabel` (`first/T1-02a`) and `buildWithdrawalHoldPosterRows` from `@askkim/care-log/withdrawalHoldPoster`.

---

## Slice T4-01a — Plugin Shell, Manifest & Core Contacts Read (`IDEA-105` prep)
**Edit (4–5 files):** `src/app/contentPluginManifest.ts`, `src/app/moduleHiderIds.ts`, `src/app/moduleCrosstalk.ts`, `src/app/moduleReferenceTable.ts` *(read `[PACKED]` `src/domain/models.ts` first; verify `T4-00` contacts & `T1-02a` `HOLD` helper)*

1. Register `'barn-sitter'` in `ROUTELESS_CONTENT_PLUGIN_IDS` + `RAW_CONTENT_PLUGIN_MANIFEST_ROWS` as `['barn-sitter', 'panel', 'hidden', null, '<modulePath>', '<exportName>']`.
2. Add every `barn-sitter` UI entry/panel component to `MODULE_MOUNTED_PANELS` so hiding `'barn-sitter'` removes every button, card, and link from `Tasks`, `DailyBarnWrapUpSheet`, `Reports`, `FacilityPenBoard`, and `Home`.
3. Update `src/app/moduleCrosstalk.ts` (`['reports', 'tasks', 'cages', 'feed', 'memo']` as read-only sources via `@app/*`) and `src/app/moduleReferenceTable.ts` with plain-English copy.
4. **Core contacts read (`IDEA-256` / `FIX-155`):** Read optional Vet / Emergency / Sitter contact fields from `WorkspaceSettings` ([`T4-00-shared-contacts-reminders.md`](T4-00-shared-contacts-reminders.md)). If unset, print **blank handwritten write-in lines** — **NEVER** copy the owner's `breederEmail` as the emergency vet.
5. **Single `HOLD` helper:** Import `formatWithdrawalHoldLabel` (`first/T1-02a`) / `buildWithdrawalHoldPosterRows` (`@askkim/care-log/withdrawalHoldPoster`). Missing clear dates always show **`Missing Clear Date — HOLD`** (never `CLEAR`).
6. **Checkpoint:** `npx tsc --noEmit && npx vitest run --changed --passWithNoTests && npm run verify:layers && npm run verify:module-hidability`.

## Slice T4-01b — Surface Printable `Barn-Sitter Care Sheet` (`IDEA-105`)
**Edit (5–6 files):** `src/components/ReportsScreen.tsx`, `src/components/FacilityPenBoard.tsx`, `src/components/tasksScreen/TasksToolbar.tsx`, `src/components/tasks/TasksPrintButton.tsx`, `src/components/DailyBarnWrapUpSheet.tsx`, `src/domain/models.ts` `[PACKED]` (`buildBarnSitterSheetHtml`) + plugin options panel

1. Inspect `buildBarnSitterSheetHtml` in `[PACKED]` `src/domain/models.ts` and extend minimally — **zero duplicate sheet generator**. Keep `ReportsScreen.tsx:111` and `FacilityPenBoard.tsx:431` calling this one shared helper.
2. Add docked plugin options panel:
   - **Date window:** `Today` / `3 days` / `7 days` / `14 days`.
   - **Scope toggle:** active species OR `All Active Species` (default active species).
   - **Optional feeding notes toggle:** pull `src/components/SpeciesMemoScreen.tsx` feeding/watering notes only when opted in.
   - **Plain-paper sitter notes area:** blank handwritten lines at bottom (*"What happened while you were gone"*).
3. Surface a calm `min-h-[44px]` **`Print Barn-Sitter Sheet`** action gated by `isModulePanelOn('barn-sitter')` in `TasksToolbar.tsx` / `TasksPrintButton.tsx`, `DailyBarnWrapUpSheet.tsx`, and optional quiet `More` action on `Home` (*"Leaving Town / Sitter"*) once `hq-n-barn-sitter-plugin-scope` confirms final dock placement.
4. Keep output **high-contrast B&W, Ink-Saver friendly, plain 8.5×11" / A4 letter paper** (no thermal printer assumed), with clear `"No active medications"` vs `HOLD` banner, checkoff column, and `"Save as Printable HTML / PDF"` (`src/utils/webFileActions.ts`).
5. **Checkpoint:** `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T4-01c — Interactive Offline `.html` Sitter Companion (`IDEA-271`)
**Edit (2–3 files):** New pure HTML builder (e.g. `src/domain/barnSitterCompanionHtml.ts`), plugin panel component, unit test *(reuse `sharePayloadOrDownload` in `src/utils/webFileActions.ts:213–235`)*

1. Add **`Send Phone-Friendly Sitter File (.html)`** beside the printable paper sheet (via `sharePayloadOrDownload` with `FIX-191` cancel handling so keepers can text/email/AirDrop/Bluetooth one tiny file).
2. Build a **100% self-contained single `.html` file** — **zero external CDN scripts, zero remote fonts, zero login, zero server** (works in airplane mode in a metal barn):
   - **Mandatory trip-end expiry warning banner (owner confirmed 2026-12-30):** Store selected trip end date (`YYYY-MM-DD`). When opened **after** that date, render a prominent high-contrast banner: **`"Trip window ended — ask the owner for an updated sheet before relying on medications."`**
   - **Daily Routine Cards** grouped by zone/pen/cage *(only when `cages` enabled)* or species, with `min-h-[44px]` tap-to-checkoff boxes (saved quietly in sitter browser storage inside `try/catch` — handle iOS Files/Mail preview restrictions calmly).
   - **Prominent Medication & Withdrawal `HOLD` Warnings** — high-contrast **icon + text label** (never color-only).
   - **Today's Feed Amounts & Notes** *(only when `feed` enabled)* + care flags.
   - **Quick `"Flag an Issue"` note box** per animal/pen.
   - **1-Tap `"Copy Evening Check-In Text"`** generating a neat plain-text SMS/email summary (inline fallback copy logic inside standalone `.html`).
   - **Clickable `tel:` links** for `Call Vet` / `Call Owner` *(only when entered via `T4-00`; never invent numbers)*.
   - **Optional Photo Thumbnail toggle** — **OFF by default** to keep file tiny (honor `FIX-116` photo-hydration warning if toggled on).
3. **Strict privacy & security:**
   - **Omit ALL** private financials, prices, buyer names/CRM, breeding fees, genetics, or backup data.
   - **HTML-escape every user-entered string** (`&`, `<`, `>`, `"`, `'`) — zero raw interpolation.
   - Add unit tests proving `<script>` escaping, quote injection escaping, trip-end expiry banner logic, and zero CRM/price leakage.
4. **Checkpoint:** `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T4-01d — Multi-Species Housing Language & Quarantine / Readiness Chips (`IDEA-153`)
**Edit (3–4 files):** `src/components/speciesDashboard/CagesNewCageForm.tsx`, `src/components/speciesDashboard/SpeciesCagesList.tsx`, `src/components/facility/FacilityPenCard.tsx`, species housing config on `A3-5` *(verify/skip overlap with `first/T1-11`)*

1. Neutralize remaining hardcoded rabbit-only copy (`"Hutch R-09"`, `"4 oz/head"`, `SpeciesCagesList.tsx:240` `"Move from Another Cage"`) using species housing-term lookup (Rabbit: *Cage / Hutch*; fallback: *Location / Pen*). **Do NOT hardcode unverified livestock housing terms or ratios** (`hq-l-nestbox-planner-design`).
2. Add **icon + text status chips** (never color-only) on pen/location cards: **`Quarantine`**, **`Sick Bay`**, **`Needs Repair`**, **`Cleaning Due`**, **`Empty — Ready`**.
3. Surface active **`Quarantine`** / **`Sick Bay`** flags automatically in both the printable Barn-Sitter Sheet and the `.html` Sitter Companion (calm reminder *"Check Quarantine / Sick Bay locations last"* — zero hardcoded chemical recipes or quarantine day counts).
4. Optional user-editable turnaround checklist (*Empty → Scrub → Dry → Ready* — persisted in main DB / JSON backup envelope, never `localStorage` only).
5. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:build && npm run verify:layers && npm run verify:module-hidability
   ```
   Verify hiding `'barn-sitter'` removes every button/link; open generated `.html` offline at `390px` phone + desktop widths and verify post-trip expiry banner + `<script>` escaping.

---

## Out of Scope

- Vet tools (stay out — not yet enough for a standalone plugin).
- Inventing species quarantine durations, stocking densities, disinfectant ratios, or medication dosages.
- Changing `defaultStatus` from `'hidden'` to `'active'`.

## Done When

- `'barn-sitter'` is registered (`defaultStatus: 'hidden'`), hides completely when off (`verify:module-hidability` passes), and ships the shared printable sheet + self-contained offline `.html` companion with trip-end expiry banner + icon+text quarantine/readiness chips.
- Security escaping and zero-leak unit tests pass; End-of-WO gates pass; offline `.html` checked at phone + desktop widths; landed via `npm run land`.
