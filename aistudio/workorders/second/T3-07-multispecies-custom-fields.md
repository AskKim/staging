<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T3-07 — Multi-Species Readiness & Custom Fields Foundation

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-229`, `IDEA-231`–`IDEA-244`, `IDEA-246`–`IDEA-248`, `IDEA-297`  
**Linked HQ (NOT in WO):** `hq-l-nestbox-planner-design` (`IDEA-243`), `hq-l-4h-fair-sanction-check` (`IDEA-244`).  
**Context source:** Division L owner decisions in `aistudio-io/roadmap.md` + current code.  
**Confirmed owner decisions (2026-12-30):**
- **`IDEA-229`:** Quick Start Step 2 shows **only `Rabbit`** for now; keep other species in `Settings` flagged as *not yet complete*.
- **`IDEA-231`:** Full `housingLabel` sweep waits for `cages` plugin.
- **`IDEA-233`:** Migration preview makes hidden-module data clearly *not lost* (group quietly).
- **`IDEA-235`:** **Hide the species switcher dropdown when there is only 1 species.**
- **`IDEA-238`:** Species migration **never drops custom-field data** (preserve unmapped values, e.g., into `Memo`).
- **`IDEA-247`:** No hard-fail copy gate yet — **warn-only** for now.

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/GettingStartedScreen.tsx` (867 lines) — Quick Start Step 2 species picker (`IDEA-229`; keep `"Willow Creek Rabbitry"` replaceable placeholder in Step 1, `IDEA-241`).
  - `src/components/ActiveSpeciesSwitcher.tsx` (159 lines) — active-species switcher dropdown (`IDEA-235`).
  - `src/components/SpeciesEditorModal.tsx` (252 lines) & `src/components/speciesEditor/useSpeciesEditorForm.ts` (583 lines — **NOT** `src/hooks/useSpeciesEditorForm.ts`!): `:57` `'Nestbox'`, `:104, 284` `'114'` gestation default (`FIX-141`).
  - `src/components/speciesMigration/MigrationPreview.tsx` (216 lines) — species migration preview UI (`IDEA-233`, `FIX-142`).
  - `src/components/breeding/NestboxPlannerStrip.tsx` (165 lines) — **do NOT generalize past rabbits** until `hq-l-nestbox-planner-design`.
- **`[PACKED]` (read on `A3-5`):** `src/domain/models.ts` (`SpeciesProfile`, `Animal`), `src/domain/speciesMigration.ts` (`IDEA-238`).
- **Companion fixes in `first/`:** `T1-08d` (`FIX-142`), `T1-11` (`FIX-141`, `FIX-149`, `FIX-150`, `FIX-153`).

---

## Slice T3-07a — Quick Start Species Gate & 1-Species Switcher Hide (`IDEA-229`, `IDEA-235`)
**Edit (2–3 files):** `src/components/GettingStartedScreen.tsx`, `src/components/ActiveSpeciesSwitcher.tsx` + unit test

1. In `src/components/GettingStartedScreen.tsx` Step 2: show **only `Rabbit`** in Quick Start (`IDEA-229`), while keeping other species available in `Settings` clearly flagged as *not yet complete*. (Keep Step 1 `"Willow Creek Rabbitry"` example placeholder intact.)
2. In `src/components/ActiveSpeciesSwitcher.tsx`: hide the switcher dropdown whenever `speciesProfiles.length === 1` (`IDEA-235`), matching `T2-04`'s single-species prefix skip and keeping 1-species headers clean.
3. **Checkpoint:** Test 1-species workspace (no switcher, clean header) vs 2-species workspace (switcher visible, species switch updates cleanly). Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T3-07b — Lossless Custom Fields & Migration Preview (`IDEA-233`, `IDEA-238`, `IDEA-297`)
**Edit (2–3 files):** `src/components/speciesMigration/MigrationPreview.tsx`, `src/domain/speciesMigration.ts` `[PACKED]` + migration test *(verify/skip hidden-module grouping if already fixed in `first/T1-08d` `FIX-142`)*

1. Read `[PACKED]` `src/domain/models.ts` and `src/domain/speciesMigration.ts` on `A3-5`; verify `SpeciesProfile` / `Animal` custom-field storage stays inside the main DB & JSON backup envelope (and pairs with `T2-01` lossless CSV).
2. In `src/components/speciesMigration/MigrationPreview.tsx`: quietly group hidden-module counts with clear copy that **nothing is lost** (`IDEA-233`, never expose hidden-module feature UI).
3. In `[PACKED]` `src/domain/speciesMigration.ts`: preserve all unmapped custom-field values during species migration (e.g., append cleanly into `Memo` or preserved bag — zero silent drops, `IDEA-238`).
4. **Checkpoint:** Migrate a test animal with custom fields + hidden-module records → verify zero dropped fields/values and intact backup counts. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T3-07c — Remaining Multi-Species Polish & Warn-Only Check (`IDEA-232`, `IDEA-234`, `IDEA-236`–`237`, `IDEA-242`, `IDEA-246`–`248`)
**Edit (1–3 files):** `src/components/speciesEditor/useSpeciesEditorForm.ts`, `src/components/SpeciesEditorModal.tsx`, optional warn-only lint/check script *(verify/skip `FIX-141` items if already done in `first/T1-11b`)*

1. Sweep remaining `src/components/speciesEditor/useSpeciesEditorForm.ts` defaults (`:57` hardcoded `'Nestbox'`, `:104, 284` contradicting `114` vs `31` defaults, silent 15-milestone cap, Rabbit-only lock — `FIX-141`).
2. Leave `src/components/breeding/NestboxPlannerStrip.tsx` (`hq-l-nestbox-planner-design`) and `Other / Local Fair` sanction wording (`hq-l-4h-fair-sanction-check`) untouched until resolved.
3. Add a **warn-only** (non-blocking — exit 0!) check for hardcoded rabbit-isms where helpful (`IDEA-247`), and keep `housingLabel` prep minimal until `cages` ships (`IDEA-231`).
4. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:naming
   ```
   Visually inspect Quick Start Step 2, header switcher (1 vs 2 species), `SpeciesEditorModal`, and `MigrationPreview` at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Inventing species-specific registry/show/ARBA/ADGA rules (`hq-l-4h-fair-sanction-check`).
- Generalizing `src/components/breeding/NestboxPlannerStrip.tsx` past rabbits before design call (`hq-l-nestbox-planner-design`).
- Shipping incomplete species inside Quick Start Step 2 (`IDEA-229`).
- Full `housingLabel` sweep before `cages` plugin lands (`IDEA-231`).
- Adding a hard-fail CI gate for rabbit-isms (`IDEA-247` — warn-only for now).

## Done When

- Quick Start Step 2 shows only `Rabbit` (other species stay flagged *not yet complete* in `Settings`), and `ActiveSpeciesSwitcher` hides when `speciesProfiles.length === 1`.
- Species migration preserves all unmapped custom-field values and quietly reassures keepers that hidden-module data is not lost.
- Species editor defaults (`FIX-141`) are clean, `NestboxPlannerStrip` stays untouched, and any rabbit-ism check is strictly warn-only.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
