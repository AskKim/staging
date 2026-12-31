<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T5-03 — `Shows`, `E-Legs`, `Judge` & `Clipboard` Polish

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-028`, `IDEA-039`, `IDEA-129`, `IDEA-135`, `IDEA-140`, `IDEA-146`, `IDEA-147`  
**Linked HQ (NOT in WO):** `hq-f-post-binder-order` (`IDEA-147`), `hq-f-arba-gc-rules` (`IDEA-129`, `IDEA-146` — do **NOT** code tentative memory as hard ARBA rules!).  
**Confirmed owner decisions (2026-12-30):**
- **`IDEA-028`:** Rename **`Bench` → `Clipboard`** everywhere (keep `"bench"` ONLY as a hidden search synonym).
- **`IDEA-140`:** Rabbit **`BCS` default = `1–9`** *(owner does not believe ARBA uses BCS)*.

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/ShowsScreen.tsx` (905 lines), `src/components/JudgeNotebookScreen.tsx` (928 lines), `src/components/speciesDashboard/SpeciesPulseStrip.tsx` (397 lines), `src/components/bench/BenchEntryCard.tsx`.
- **`[PACKED]` (read on `A3-5`):** `src/domain/bodyConditionScale.ts` (`BCS` default `1–9` check).
- **Companion fixes in `first/`:** `T1-02` (`FIX-058`–`060`, `FIX-079`, `FIX-084`), `T1-06` (canonical `Clipboard` rename), `T1-13` (`FIX-057` `isSubmitting` guard).

---

## Slice T5-03a — `Bench` → `Clipboard` Completion & `BCS` Default `1–9` (`IDEA-028`, `IDEA-140`)
**Edit (2–4 files):** `src/domain/bodyConditionScale.ts` `[PACKED]`, `src/components/speciesDashboard/SpeciesPulseStrip.tsx`, any remaining visible `"Bench"` label + unit test *(verify/skip strings already fixed in `first/T1-06`)*

1. Run `grep -rn 'Bench Mode\|Bench' src/components/` and confirm zero keeper-facing `"Bench"` / `"Bench Mode"` strings remain across `Shows`, `Judge`, `Clipboard`, and `SpeciesPulseStrip` (keep `"bench"` ONLY as a hidden search synonym in `QuickJump` / Settings search).
2. Inspect `[PACKED]` `src/domain/bodyConditionScale.ts` and confirm rabbit `BCS` scale defaults cleanly to **`1–9`** (`IDEA-140`) without blocking user-configured ranges.
3. **Checkpoint:** Unit test for `BCS` default `1–9` and zero stray `"Bench Mode"` keeper copy; run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T5-03b — `Shows`, `E-Legs` & `Judge` Usability Polish (`IDEA-039`, `IDEA-129`, `IDEA-135`, `IDEA-146`, `IDEA-147`)
**Edit (2 files):** `src/components/ShowsScreen.tsx`, `src/components/JudgeNotebookScreen.tsx` + test *(keep exhibitor pre-fill aligned with `third/T4-00b`)*

1. Keep `ShowsScreen.tsx` exhibitor pre-fill aligned with `third/T4-00` shared contacts (`breeder*`).
2. For `GC` eligibility / `6/8` registration / legs without a show row (`hq-f-arba-gc-rules`): **use non-blocking soft info notes only**, never hard-block or invent unverified ARBA rules.
3. Confirm `min-h-[44px]` interactive targets and `12px+` readability on show-day / ringside screens.
4. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:a11y-targets && npm run verify:layers
   ```
   Visually inspect `ShowsScreen` and `JudgeNotebookScreen` at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Inventing or hard-blocking ARBA GC / judge / `6/8` rules (`hq-f-arba-gc-rules`).
- Deciding post-`Binder` Division F module ordering (`hq-f-post-binder-order`).

## Done When

- Zero keeper-facing `"Bench"` / `"Bench Mode"` copy remains (synonym preserved in search only), and rabbit `BCS` defaults to `1–9`.
- `Shows` exhibitor pre-fill aligns with `third/T4-00`, any GC/`6/8` cues are strictly non-blocking info notes, and ringside screens meet `44px`/`12px+`.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
