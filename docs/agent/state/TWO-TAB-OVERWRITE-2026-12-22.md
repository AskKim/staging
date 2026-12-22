# TWO-TAB-OVERWRITE-WALK-1

Keeper build: commit `7465adf4`, entry `assets/index-CEX5MxRi.js`, built `2026-12-22T19:48:43Z`. Walked at 390 x 844 and 1280 x 900 with two real tabs on `Copper Creek Blaze` (NZR-302). Screenshots: `docs/agent/state/two-tab-overwrite-2026-12-22/`.

## Run (a): tab one changes the name and saves; tab two types a name and presses `Overwrite With My Edits`

| Width | What was typed | What was pressed | What was stored | Tab one showed | Tab two showed |
|---|---|---|---|---|---|
| 390 x 844 | Tab one: `Copper Creek Blaze (tab1)`; tab two: `Copper Creek Blaze (tab2)` | Tab one `Save Rabbit`; tab two `Save Rabbit`, then `Overwrite With My Edits` | Name `Copper Creek Blaze (tab2)`; weight unchanged at `6 lb 6 oz` | Toast `Copper Creek Blaze (tab1) (NZR-302) saved.`; after reload profile `Copper Creek Blaze (tab2)` | Toast `Another tab changed the data.`; modal `This animal changed in another tab.` / `Reload This Animal throws away what you typed and loads the saved copy.` / `Overwrite With My Edits saves what you typed. Your typed entries are kept.` / `Changed here too: Name.`; after overwrite toast `Copper Creek Blaze (tab2) (NZR-302) saved.` and profile `Copper Creek Blaze (tab2)` |
| 1280 x 900 | Same as above | Same as above | Same as above | Same as above | Same as above |

Close-up of the message: `run-a-tab2-conflict-390x844.png` and `run-a-tab2-conflict-1280x900.png`.

## Run (b): tab one changes the name and saves; tab two changes the weight and saves

| Width | What was typed | What was pressed | What was stored | Tab one showed | Tab two showed |
|---|---|---|---|---|---|
| 390 x 844 | Tab one: `Copper Creek Blaze (renamed)`; tab two: weight `7.04` (`7 lb 4 oz`) | Tab one `Save Rabbit`; tab two `Save Rabbit` | Name `Copper Creek Blaze (renamed)` and weight `7 lb 4 oz` | Toast `Copper Creek Blaze (renamed) (NZR-302) saved.`; after reload profile shows name `Copper Creek Blaze (renamed)` and weight `7 lb 4 oz` | Toast `Copper Creek Blaze (renamed) (NZR-302) saved. Merged concurrent updates (Name).` and profile shows name `Copper Creek Blaze (renamed)` and weight `7 lb 4 oz` |
| 1280 x 900 | Same as above | Same as above | Same as above | Same as above | Same as above |

Close-up of the message: `run-b-tab2-after-save-390x844.png` and `run-b-tab2-after-save-1280x900.png`.

## Plain answer

No change was lost without a message in either run. Run (a) showed the conflict modal before overwriting; run (b) merged the concurrent name change and said `Merged concurrent updates (Name).`

**What is needed from Dana:** Confirm `Merged concurrent updates (Name).` is enough notice that the other tab's name change was merged into tab two's save.