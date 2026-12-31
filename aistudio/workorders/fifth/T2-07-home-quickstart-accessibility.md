<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T2-07 — `Home`, Calm Alert Slot, Quick Start `2→3→1→4` & Accessibility Clarity

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-030`–`IDEA-038`, `IDEA-023`, `IDEA-024`, `IDEA-241`, `IDEA-259`  
**Goal:** Make the first 60 seconds and every mobile barn check calm, uncluttered, species-neutral, and readable for weak eyes.  
**Boot lock:** Do **NOT** edit `src/App.tsx`, `src/main.tsx`, or `index.html` here (`first/T1-06a` owns the sole approved `App.tsx` canonical-label edit!).

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/GettingStartedScreen.tsx` (867 lines) — `sampleOverBudget` dead end & tiny button (`IDEA-023`), `Open Recovery & Backups` drift (`IDEA-024`), pre-species `"Rabbitry"` copy & ungated sample counts (`IDEA-241`; keep `"Willow Creek Rabbitry"` replaceable example placeholder in Step 1!).
  - `src/components/HomeSpeciesScreen.tsx` (560 lines) — stacked banner surfaces, inline onboarding block.
  - `src/components/speciesDashboard/SampleHerdTourCard.tsx` (221 lines) — stranded mobile `×` row (`IDEA-033`) and 4-step walkthrough docked on the Rabbit page (`IDEA-038`).
  - `src/components/speciesDashboard/FirstRunBackupCard.tsx` (229 lines, `IDEA-034`), `src/components/speciesDashboard/SpeciesPulseStrip.tsx` (397 lines, `IDEA-035`), `src/components/speciesDashboard/DashboardLayoutPresetsBar.tsx` (**ON DISK**, `IDEA-032`).
  - `src/components/EmptyWorkspaceNotice.tsx` (40 lines, `:27–28` `"read this repository"` leak, `IDEA-036`).
  - `src/components/MobileBottomNavEnhanced.tsx` (346 lines).
  - `src/app/ModuleHider.ts` (200 lines), `src/app/moduleHiderIds.ts` (635 lines) — progressive-disclosure seam for Simple 3-Screen Mode (`IDEA-259`).

---

## Slice T2-07a — Single Calm Alert Slot & Compact Mobile Header (`IDEA-030`, `IDEA-035`, `IDEA-037`)
**Edit (3–4 files):** `src/components/HomeSpeciesScreen.tsx`, `src/components/speciesDashboard/SpeciesPulseStrip.tsx`, mobile header component outside boot-locked `src/App.tsx` + test *(verify/skip `SpeciesPulseStrip` items already fixed in `first/T1-06` / `T1-09`)*

1. Replace stacked top banners on `src/components/HomeSpeciesScreen.tsx` with **one calm Alert Slot** showing the highest-priority notice + expandable count (`"1 more notice"`) using `"Pause App Updates"` wording (never `"Updates paused"` / `"Manual Offline Mode"` jargon).
2. Group sparse left-floating action buttons and fix `src/components/speciesDashboard/SpeciesPulseStrip.tsx` mobile bugs (`BCS` label clarity, double-bold `Memo Pad`, `min-h-[44px]`).
3. Compact the 2-line mobile top header component (strictly outside boot-locked `src/App.tsx`) to reclaim ~35–40px of vertical barn space on phones.
4. **Checkpoint:** Verify at `360px` phone width with 3 active alerts + active species — only 1 calm slot renders above the fold. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-07b — Lock `Home` Tab, Deduplicate Presets & Sweep Recovery Labels (`IDEA-031`, `IDEA-032`, `IDEA-036`)
**Edit (3–4 files):** `src/components/MobileBottomNavEnhanced.tsx`, `src/components/speciesDashboard/DashboardLayoutPresetsBar.tsx`, `src/components/EmptyWorkspaceNotice.tsx` + remaining non-`App.tsx` `Open Recovery & Backups` callers *(verify/skip labels already fixed in `first/T1-06`)*

1. Lock **`Home`** permanently in mobile bottom bar slot #1 and calm the harsh orange active-tab pill (`src/components/MobileBottomNavEnhanced.tsx`, coordinated with `T2-08b`).
2. In `src/components/speciesDashboard/DashboardLayoutPresetsBar.tsx`: deduplicate indistinguishable preset buttons (`Tasks + Breedings` ×2).
3. Sweep remaining `Open Recovery & Backups` labels and `src/components/EmptyWorkspaceNotice.tsx:27–28` (`"read this repository"`) to canonical plain names (`Rescue Toolbox`, `Import / Export`, `Home`). *(Do NOT edit `src/App.tsx` here — `first/T1-06a` owns `App.tsx:1009`!)*
4. **Checkpoint:** `grep -rn 'Open Recovery & Backups\|read this repository' src/` returns zero stray keeper strings outside redirect tests. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-07c — Neutral Quick Start `2→3→1→4` & Real Optional Walkthrough (`IDEA-023`, `IDEA-024`, `IDEA-033`, `IDEA-038`, `IDEA-241`)
**Edit (2 files):** `src/components/GettingStartedScreen.tsx`, `src/components/speciesDashboard/SampleHerdTourCard.tsx` + test *(verify/skip items already fixed in `first/T1-01` or `second/T3-07a`)*

1. In `src/components/GettingStartedScreen.tsx`:
   - Remove pre-species `"Rabbitry"` copy (keep Step 1 `"Willow Creek Rabbitry"` replaceable example placeholder!) and gate sample counts (`shows`/`woolHarvests` only when enabled).
   - Fix `sampleOverBudget` dead end with a `min-h-[44px]` clear fix button (`IDEA-023`) and canonical recovery link name (`IDEA-024`).
   - Support calm `2→3→1→4` Quick Start flow without breaking Admin-gated shortcuts (`FIX-001` in `first/T1-05`).
2. In `src/components/speciesDashboard/SampleHerdTourCard.tsx`: fix stranded mobile `×` row (`IDEA-033`) and upgrade the walkthrough into an **optional Step 4 / `Home` tour** (stop docking it inside the Rabbit page), aligned with `Clipboard` + `Home`.
3. **Checkpoint:** Walk fresh-install flow from empty storage through Step 1–3 + optional tour; run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-07d — Simple 3-Screen Mode & Accessibility Bridge (`IDEA-259`, `IDEA-034`)
**Edit (3–4 files):** `src/app/ModuleHider.ts` / preset helper, `src/components/speciesDashboard/FirstRunBackupCard.tsx`, Settings/Home toggle + unit test

1. Add a calm keeper-side **"Simple 3-Screen Mode"** toggle (using `ModuleHider` / preset seams — **zero destructive data removal** when hiding advanced screens) plus a clear 1-tap path back to Full Mode.
2. Coordinate `src/components/speciesDashboard/FirstRunBackupCard.tsx` (`IDEA-034`) with [`T3-02-backup-manifest-321.md`](T3-02-backup-manifest-321.md) so new keepers complete one easy, verifiable backup habit.
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:a11y-targets && npm run verify:layers && npm run verify:module-hidability
   ```
   Confirm toggling Simple ↔ Full keeps 100% of records intact, and visually inspect `Home`, Quick Start, and mobile header at `360px` phone and desktop widths (console open).

---

## Out of Scope

- Editing boot-locked `src/App.tsx`, `src/main.tsx`, or `index.html`.
- Removing Admin-plugin testing shortcuts (`FIX-001` owns gating).
- Turning off backups or deleting user records when hiding screens.

## Done When

- `Home` renders a single calm Alert Slot above the fold on `360px` phones, `Home` is locked in mobile slot #1, and duplicate layout presets + `"Open Recovery & Backups"` / `"read this repository"` leaks are gone.
- Quick Start runs `2→3→1→4` with no `sampleOverBudget` dead end, optional `Home` tour, and intact Step 1 placeholder.
- Simple 3-Screen Mode toggles cleanly ↔ Full Mode with zero data loss; End-of-WO gates pass; phone + desktop UI inspected; landed via `npm run land`.
