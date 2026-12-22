SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

# State — weight entry facts (WEIGHT-ENTRY-FACTS-1) (2026-12-22)

**Last-Edited Timestamp:** 2026-12-22
**Job:** `WEIGHT-ENTRY-FACTS-1` (claim on `AskKim/staging`). Look-and-report only: no app code, no test, no gate or budget change.
**Base:** fresh `AskKim/A3-5` `origin/main`.

## PART 1 — FOR HUMANS

1. A keeper types or edits weight in `src/components/AnimalEditorModal.tsx` line 1553 (`value={weightInput}`) through `src/components/WeightUnitSelect.tsx` line 78 (`value={value}`); the stored number becomes box text in `src/domain/models/weightInput.ts` line 43 `formatWeightInputValue`, which calls `formatWeightArbaLbsOzDot` at `src/domain/models/helpers.ts` line 1018.
2. Weight shows as `6 lb 8 oz` via `formatWeight` at `src/domain/models/helpers.ts` line 993; callers include `src/components/herd/AnimalProfileView.tsx:823`, `src/components/herd/HerdListCard.tsx:400`, `src/components/herd/HerdCareJournal.tsx:367` and `:648`, `src/domain/csvExport.ts:247`, and many other `formatWeight(...)` call sites.
3. The value is stored as `weightGrams` (integer grams) in `src/domain/models/herdRecords.ts` lines 55 and 288; conversion from typed text to grams happens in `parseWeightInputToGrams` at `src/domain/models/weightInput.ts` line 96.
4. The edit box shows `6.08` because `formatWeightInputValue` at `src/domain/models/weightInput.ts` lines 47-50 returns `formatWeightArbaLbsOzDot(weightGrams)` for pound-ounce units, producing ARBA dot notation.
5. Smallest fix: make `formatWeightInputValue` return `formatWeight(weightGrams, unit)` for pound-ounce units, so the box shows `6 lb 8 oz` or `6#8`; the input can stay a text box and must accept `6 lb 8 oz`, `6.5` and `104 oz`; `parseWeightInputToGrams` at `src/domain/models/weightInput.ts` line 96 already exists and can be reused. No new parser is needed.
6. Tests that pin this: `src/domain/__tests__/modelsHelpers.test.ts` tests `formats and parses the same weight in every supported unit` and `WEIGHT-UNITS-ENTRY-1: fills and displays each unit in the chosen shape`; `src/domain/__tests__/modelsNormalizers.test.ts` test `formats grams in the requested unit`; `src/components/__tests__/animalEditorModal.render.test.tsx` tests `WEIGHT-UNITS-ENTRY-1: accepts # on a phone keyboard...`, `reads 10.5 as 10 lb 5 oz...`, `saves the weight in the unit the keeper picks`, and `keeps the weight when the unit changes...`.
7. Byte cost is about 30 bytes of code; no new copy is needed.

**What is needed from Dana:** Decide whether the weight edit box should show the full `6 lb 8 oz` form (recommended) or keep ARBA dot notation for entry.
