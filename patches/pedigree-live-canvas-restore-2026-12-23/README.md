# Pedigree live patch: put the connected chart back on phones

This folder holds one patch file for the live repo `AskKim/Pedigree`. Neon applies it by hand, because live is a few days behind dev and its code does not match dev's.

## What it fixes

On live, a phone shows the pedigree as one card box per animal, stacked one generation per row, with no connecting lines and no zoom. The desktop chart is the connected pinch-to-zoom canvas with cards and connector lines. The change that caused this is A3-5 commit `4329b1817` (2026-12-20), "fix(pedigree): stack one generation per row on phone widths". It replaced the canvas with the stacked boxes under 640 px wide. Kim says the boxes are wrong for a pedigree page, and the live update announcement uses that page, so it needs to look right.

This patch removes the stacked boxes and gives phones the same connected canvas as desktop. It keeps live's own code, its headings, its accessible names and its zoom behaviour.

## Files

- `pedigree-live-canvas-restore.patch` — the patch itself, a normal git diff with 5 files.
- `README.md` — this note.

## Base

The patch was made against `AskKim/Pedigree` `main` at commit `c25e33d9a4` (2026-12-21 07:34 UTC), the tip of live when it was built. Check the base before you apply it. If live has moved, run `git apply --check` first and expect to resolve small conflicts.

## How to apply

    git clone https://github.com/AskKim/Pedigree.git
    cd Pedigree
    git checkout -b fix/pedigree-phone-canvas main
    git apply --check ../pedigree-live-canvas-restore.patch
    git apply ../pedigree-live-canvas-restore.patch
    npm ci
    npx tsc --noEmit
    npx vitest run src/components/__tests__/pedigreeExplorer.render.test.tsx
    npm run build

The patch adds no dependency and changes no package file.

## What the patch changes

1. `src/components/pedigree/PedigreeCanvas.tsx` — drops the stacked phone layout, its generation sections and its zoom-button switch. The chart always renders the connected canvas, with the Fit, zoom out, percent and zoom in buttons, the pinch hint and the pan handlers. Generation labels become `h2` headings so they stay under the page `h1`.
2. `src/components/pedigree/pedigreeTypes.ts` — removes the stacked-layout helper and the 640 px breakpoint that fed it.
3. `src/components/pedigree/usePedigreeScreenBindings.tsx` — removes the stacked state, its resize listener, and the two places that skipped pan and zoom when the stacked layout was on.
4. `src/index.css` — removes the `.ped-t` rules in both small-width blocks and retitles the first block's comment, since those rules only served the stacked boxes.
5. `src/components/__tests__/pedigreeExplorer.render.test.tsx` — the high-zoom test now asks for the connected canvas at 390, 195 and 98 px, with pan and zoom controls, no stacked viewport, and no `.ped-t` rules in the stylesheet.

## Checks already run on this patch

On a clean clone of live `main` at `c25e33d9a4`, with the patch applied:

- `npm ci` — 440 packages, exit 0.
- `npx tsc --noEmit` — exit 0.
- `npx vitest run src/components/__tests__/pedigreeExplorer.render.test.tsx` — 28 tests passed.
- `git apply --check` on a fresh clone — applies clean.

The build was not run in this check. Run it before you patch live.

## Before live

The engine is still inside live, so this patch touches app files only and not the engine package. After it lands, re-tag the release as usual. Selectively patch the two pedigree component files and the stylesheet; the test file is optional on live but harmless.

Made by Dana, 2026-12-23.
