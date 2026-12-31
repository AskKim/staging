<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T5-01 — `Binder`, Wall Posters & Continuity Printables

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope (15 ideas):** `IDEA-143`, `IDEA-149`, `IDEA-179`, `IDEA-195`, `IDEA-198`, `IDEA-203`, `IDEA-204`, `IDEA-206`, `IDEA-239`, `IDEA-269`, `IDEA-277`, `IDEA-284`, `IDEA-286`, `IDEA-294`, `IDEA-296` · `FIX-103`, `FIX-174`  
**Linked HQ (NOT in WO):** `hq-f-eleg-print-size` (`IDEA-143` — verify true ARBA E-Leg size/scaling before picking `1` vs `2–4` per page).  
**HARD GATE:** **Do NOT ship `Binder` until [`../second/README.md`](../second/README.md) v4 I/O gate (`CSV`, `Evans`, `Herd Boss`, `.ics`) is verified in + out!**  
**Confirmed owner decisions (2026-12-30, from `roadmap.md`):**
- **`IDEA-204` (`FIX-103`):** **Merge duplicate Ink-Saver switches** (`<Ink>` and `Binder` `colorMode`) into **one toggle**.
- **`IDEA-239`:** Include **`All-Species Farm Summary`** in `Binder` Wave 1.
- **`IDEA-277`:** Tiled Wall Poster ink default = **Black & White Outline** (saves home inkjet color).

---

## Ground Truth (Verified Paths)

- **On disk (NOT `[PACKED]` — note `BinderScreen.tsx` & `BinderBuilder.tsx` do NOT exist!):**
  - `src/components/PrintPreviewModal.tsx` (174 lines, `:17, 158` — hosts `<BinderOptionsPanel>` and `<Ink>`).
  - `src/components/print-preview/BinderOptionsPanel.tsx` (397 lines, `:63–82` `colorMode: 'color' | 'ink_saver'` + `Ink` export).
  - `src/components/printPreview/usePrintPreviewPrintStage.ts` (`:20` imports `ink`).
  - `src/components/ReportsScreen.tsx:163` — calls `buildFullBinderPack` (`@domain/models`).
  - `src/app/pedigreePdfActions.ts` (185 lines — ON DISK, Unicode / logo PDF pre-flight guards).
- **`[PACKED]` (read on `A3-5`):** `src/domain/binder.ts`, `src/domain/fullBinderPack.ts`, `src/domain/binderSections.ts` *(plus `src/domain/binderSections/{animalDossiers,coverPage,emptyDossierFallback,shared,speciesOverview,types}.ts`)*, `src/domain/models.ts`.

---

## Slice T5-01a — Unified Ink-Saver Toggle & Wave 1 `All-Species Farm Summary` (`IDEA-204`, `IDEA-239`, `FIX-103`)
**Edit (4–5 files):** `src/components/print-preview/BinderOptionsPanel.tsx`, `src/components/PrintPreviewModal.tsx`, `src/components/printPreview/usePrintPreviewPrintStage.ts`, `src/domain/fullBinderPack.ts` `[PACKED]` / `src/domain/binderSections/speciesOverview.ts` `[PACKED]` *(verify/skip `FIX-103` lines already fixed in `first/T1-12`)*

1. Merge duplicate `<Ink>` (`PrintPreviewModal.tsx:17`, `usePrintPreviewPrintStage.ts:20`) and `Binder` `colorMode` (`BinderOptionsPanel.tsx:63–82`) switches into **one** shared Ink-Saver toggle across print preview and Binder options.
2. Add **`All-Species Farm Summary`** section to `Binder` Wave 1 (`IDEA-239`), hiding any disabled module sections cleanly via `isAppRouteEnabled` (`ModuleHider`).
3. Confirm Unicode / logo PDF pre-flight guards stay unified (`src/app/pedigreePdfActions.ts`, `IDEA-266`).
4. **Checkpoint:** Print-preview test with Ink-Saver toggled ON/OFF and a 2-species workspace summary. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T5-01b — Tiled Wall Posters (B&W Outline Default) & Print Fit (`IDEA-277`, `IDEA-195`, `IDEA-198`, `IDEA-203`, `IDEA-206`)
**Edit (2–3 files):** Poster builder in `src/domain/binder.ts` `[PACKED]` / `src/domain/batchPrint/index.ts` `[PACKED]` + `src/components/print-preview/BinderOptionsPanel.tsx` + test *(verify `FIX-174` `:has()` print fix from `first/T1-03`)*

1. Default Tiled Wall Poster ink mode to **Black & White Outline** (`IDEA-277`) with an optional color toggle.
2. Verify pagination, crop/alignment guides, standard 8.5×11" letter / A4 fit, and zero CSS `:has()` print breaks (`FIX-174`).
3. **Checkpoint:** Unit + print-preview check confirming crisp alignment marks and zero clipped headers. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T5-01c — Continuity Printables & Deferred E-Leg Sheet (`IDEA-143`, `IDEA-149`, `IDEA-179`, `IDEA-269`, `IDEA-284`, `IDEA-286`, `IDEA-294`, `IDEA-296`)
**Edit (2–3 files):** `src/domain/binderSections/coverPage.ts` `[PACKED]`, `src/domain/fullBinderPack.ts` `[PACKED]` + test *(reads `T4-00` shared contacts)*

1. Wire continuity/backup cover sheet and reference printables honoring `T4-00` shared Vet / Emergency / Sitter contacts (blank write-in lines when unset).
2. Keep E-Leg certificate scaling (`IDEA-143`) behind **`hq-f-eleg-print-size`** — do **not** invent ARBA certificate dimensions or down-scaling permissions.
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:module-hidability
   ```
   Visually inspect generated Binder & B&W Wall Poster previews at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Shipping `Binder` before v4 I/O gate (`CSV`, `Evans`, `Herd Boss`, `.ics`) clears.
- Inventing ARBA E-Leg certificate dimensions or multi-up down-scaling (`hq-f-eleg-print-size`).
- Flipping `binder` from `defaultStatus: 'hidden'` to `'active'` without explicit owner request.

## Done When

- Duplicate `<Ink>` and `colorMode` toggles are merged into one unified Ink-Saver control.
- `Binder` Wave 1 includes `All-Species Farm Summary` (respecting `ModuleHider`) and continuity cover sheets pulling `T4-00` contacts cleanly.
- Tiled Wall Posters default to Black & White Outline with clean letter/A4 pagination and zero `:has()` print breaks; E-Leg scaling stays deferred to `hq-f-eleg-print-size`.
- End-of-WO gates pass, previews inspected, and landed via `npm run land`.
