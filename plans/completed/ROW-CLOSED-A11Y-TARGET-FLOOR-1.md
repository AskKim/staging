# Row closed: A11Y-TARGET-FLOOR-1

Closed 2026-12-23. Landed on `AskKim/A3-5` `main` as merge `ad5241fd8` on queue `queue-1798028507057-a908483`, code commit `1b7b82dc8` (fix `a11y: keep min-w target floors in the high-zoom reset`) and docs commit `52278fc88` (a11y state page marks the row fixed). Main went green again at `21d8b30a9`.

The fix as built and measured on the branch:
- `src/index.css`, high-zoom block only: the `min-width: 0` reset now skips a control that carries its own `min-w-[...]`, so a target floor survives at 320 px.
- `src/components/SpeciesHubBlocks.tsx`: the Open and Done filter tabs get `min-h-[24px]`.
- One test in `src/components/__tests__/desktopTargetSizes.test.ts`; `KNOWLEDGE_BASE.md` regenerated.
- Under-24 px controls at 320 px: home 1 to 0, dashboard 8 to 0, tasks 6 to 0, memo 16 to 1. The one left is the inline `Open Import/Export` link at `SpeciesMemoScreen.tsx:653-665`, the WCAG 2.5.8 inline-text exception.

The first build was refused on the precache budget (1 KiB over on both ceilings). It landed after Kim's budget call, with the dev preview ceiling raised to 134 entries / 4985 KiB.

The separate MED and LOW rows (footer inside main, required title error, file input names) landed the same morning on merge `c5296ad0b` and `29874fe2e`, with no budget raise.

Claim `claims/dana-a11y-target-floor-1.md` deleted. Work order file `plans/workorder-a11y-target-floor-1.yaml` removed and replaced by this record. Open call for Kim: the Pedigree card text choice (`docs/agent/state/PEDIGREE-CARD-TEXT-2026-12-21.md`).
