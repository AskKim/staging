SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

**Last-Edited Timestamp:** 2026-12-28

# R10(b) component-size baseline, measured

Row R10(b) of SWEEP-2026-12-27 said "133 `.tsx` files over 300 lines". That number was never measured. This page replaces it with one counted on a fixed commit.

## The measurement

- Base: `AskKim/A3-5` `origin/main` at `a6f0c4611`, 2026-12-28.
- Method: `git ls-tree -r --long origin/main -- src/`, every path ending `.tsx`, then `git show origin/main:<path> | wc -l` for each. Line count is the whole file, so a file at 300 lines is not counted and 301 is.
- Result: **158 non-test `.tsx` files over 300 lines**, of 841 `.tsx` files under `src/`.
- Test files are excluded from the split work and are listed apart: the largest is `src/components/__tests__/componentsBindingBacklogResiduals.test.tsx` at 2,119 lines.

## Largest and smallest of the 158

| Lines | Bytes | Path |
| --- | --- | --- |
| 1,727 | 72,799 | `src/App.tsx` (off limits: no split work) |
| 1,197 | 48,242 | `src/components/economics/EconomicsModals.tsx` |
| 1,179 | 52,406 | `src/components/herd/HerdScreenView.tsx` |
| 1,150 | 47,360 | `src/components/AnimalEditorModal.tsx` |
| 1,128 | 49,351 | `src/components/MileageTaxPanel.tsx` |
| 1,119 | 46,796 | `src/components/HealthReferencePanel.tsx` |
| 302 | 10,585 | `src/components/HerdScreen.tsx` |
| 301 | 17,646 | `src/components/speciesDashboard/SpeciesCagesList.tsx` |
| 301 | 14,357 | `src/components/diagnostics/DiagnosticsPhotoPrunerCard.tsx` |

## What this means for the row

- R10(b) is 158 files, not 133. It is a long row, not a short one.
- The work goes one file per landing through the Merge Train. Each order names one file, a byte cap of +5.0% of that file's own bytes on the base commit, and a parts-under-300-lines rule.
- Nothing larger than 1,000 lines in this repo is a plain module any more: R10(a) closed on 2026-12-28, and the remaining large `.tsx` files are single components, so the splits take out sections and hooks rather than modules.
- The first two orders sent under this measurement were `src/components/SpeciesMigrationModal.tsx` (633 lines / 28,772 B) and `src/components/economics/LedgerTab.tsx` (638 lines / 28,901 B), both 2026-12-28.

## Record

- The full 158-row list, newest count first, sits with Dana in her working folder as `notes/r10b-tsx-over300.txt`; it is a reading aid, not a record.
- Re-measure on a fresh main before taking the next file; every landing moves these numbers.
