<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T5-09 — `Wool` Module Buildout

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope (1 idea):** `IDEA-157` *(unparked by owner 2026-12-30; follows `FIX-075` baseline hygiene in `first/T1-17.md`)*  
**Linked HQ (NOT in WO):** `hq-j-evans-xml-tags`  
**Status lock:** Keep `wool` **`defaultStatus: 'hidden'`** and keep `<Wool></Wool>` **parked/empty** inside `src/domain/importers/evans/evansWriter.ts` (`hq-j-evans-xml-tags`).

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/WoolHarvestPanel.tsx` (492 lines) & `src/components/WoolHarvestPanelPluginProps.ts` (21 lines).
  - `src/components/hub/HubRestoreInspectionPanel.tsx` (`FIX-092` restore-preview counts).
  - `src/domain/importers/evans/evansWriter.ts` (`<Wool></Wool>` stays empty — do NOT touch here).
- **Companion prerequisite:** `first/T1-17.md` (`FIX-075` baseline hygiene).

---

## Slice T5-09a — Audit Baseline & Backup/CSV Round-Trip (`IDEA-157`)
**Edit (2–3 files):** `src/components/WoolHarvestPanel.tsx`, `src/components/hub/HubRestoreInspectionPanel.tsx` (if count missing), backup/CSV round-trip test *(verify/skip `FIX-075` items already fixed in `first/T1-17`)*

1. Confirm `FIX-075` (`first/T1-17.md`) baseline hygiene is closed on `src/components/WoolHarvestPanel.tsx`.
2. Verify wool harvest records persist in the **main DB & JSON backup envelope** (never `localStorage`-only) and appear accurately in `HubRestoreInspectionPanel.tsx` restore-preview counts (`FIX-092`), even when `wool` is hidden (No Data Entrapment).
3. Verify wool harvest fields export/import cleanly via lossless CSV (`T2-01`) without breaking non-wool species.
4. **Checkpoint:** Test backup → wipe → restore preserves wool harvest entries and restore-preview counts exactly. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T5-09b — Multi-Species Guardrails & Module Hiding (`IDEA-157`)
**Edit (1–2 files):** `src/components/WoolHarvestPanel.tsx` + module-hiding check/test

1. Confirm `WoolHarvestPanel` hides completely whenever `wool` is disabled in `ModuleHider` — zero leaked buttons, badges, or labels in `Shows`, `Reports`, `Binder`, `Herd`, or `Getting Started`.
2. Keep copy species-neutral with **zero invented fiber grading scales or breed standards** (user-editable notes and units only).
3. Ensure `min-h-[44px]` interactive controls and `12px+` (`text-xs`+) typography across all harvest forms and tables.
4. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:module-hidability && npm run verify:a11y-targets
   ```
   Visually inspect `WoolHarvestPanel` at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Inventing fiber grading scales, micron brackets, or breed standards.
- Populating `<Wool>` inside `src/domain/importers/evans/evansWriter.ts` before `hq-j-evans-xml-tags` clears.
- Flipping `wool` from `defaultStatus: 'hidden'` to `'active'` without explicit owner instruction.

## Done When

- `FIX-075` baseline hygiene is confirmed; wool harvest records survive JSON backup/restore (with accurate restore-preview counts) and CSV export/import without affecting non-wool species.
- Hiding `wool` hides all wool UI everywhere (`verify:module-hidability` passes); forms meet `44px`/`12px+` with zero invented grading rules; `<Wool></Wool>` in Evans XML stays empty.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
