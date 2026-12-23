# A11Y-TARGET-FLOOR-1 — built, blocked on the precache budget (2026-12-23 01:00 CST)

Work order `plans/workorder-a11y-target-floor-1.yaml`, claim `claims/dana-a11y-target-floor-1.md`. The HIGH row of `docs/agent/state/A11Y-PREFLIGHT-2026-12-23.md`.

## State

The fix is built, measured and green on every check, and it is NOT on main. The Merge Train refused it on the bundle budget after about 66 seconds.

- Branch head, preserved on the remote: `failed-1798009051234-70e32b5` at `70e32b55b`; work commit `0905b9237`.
- Keeper precache 4656 KiB against the 4655 KiB ceiling; dev preview 4974 KiB against 4973 KiB. One KiB over on each. No ceiling was raised.
- Source of both ceilings: Kim's own ruling of 2026-12-22 15:14, 12 KiB of working room on both, keeper 4643 to 4655 and dev preview 4961 to 4973. That room is now used up on main.
- `BUNDLE-ROOM-1` (staging `b12a152`) already found no safe precache file to remove.

## What it does

- `src/index.css`, high-zoom block only: `min-width: 0` now applies only to a control without its own `min-w-[...]` (`:not([class*='min-w-'])`, the shape at `:663`).
- `src/components/SpeciesHubBlocks.tsx` `:570` and `:582`: the Open and Done filter tabs get `min-h-[24px]`.
- One test in `src/components/__tests__/desktopTargetSizes.test.ts`; `KNOWLEDGE_BASE.md` regenerated.
- Under-24 px controls at 320 px: home 1 to 0, dashboard 8 to 0, tasks 6 to 0, memo 16 to 1. The one left is the inline `Open Import/Export` button at `SpeciesMemoScreen.tsx:653-665`, the named WCAG 2.5.8 inline-text exception.

## The call that is needed

Either find about 1 KiB of keeper precache to cut, or raise both precache ceilings by that measured amount. Both are budget calls, and the numbers are the owner's own. Asked Kim at 01:00 CST.

Once it lands, the HIGH row and its Unresolved entry on the a11y state page still need the landed merge recorded.
