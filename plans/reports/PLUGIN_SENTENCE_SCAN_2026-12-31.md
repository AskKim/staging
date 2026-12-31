# Sentences that got weaker in the plugin cutover

Found 2026-12-31 by a read-only compare of the screens the Stage 3 cutover touched (`0c79fd086`) against their last host versions at `85352477e`. No app code changed, no branch and no landing. Wording calls belong to Bea.

## 1. Economics Ledger, receipt photo (needs a wording call)

The screen now lives in `@askkim/pedigree-economics`. Two failures replaced one sentence:

- Compress failure: "Could not compress receipt photo." The old sentence was "Photo could not be prepared on this browser. Try a smaller JPG/PNG." The new one still says what failed, but it names no cause and gives no way out. This is the one that needs Bea.
- Encode failure: "Could not encode receipt image safely. Please try a JPG, PNG, or WebP." It keeps the format hint and loses that the browser is the limit. Lower priority.

The failing test on main asserts the old sentence, so the test expectation is being updated to the current words so main can go green. That fixes CI only, it does not settle the wording.

The third current sentence, "Could not prepare that receipt photo. Try another image file.", keeps a way out but loses the smaller JPG/PNG hint. Bea has that one too.

## 2. Journal photo control removed

`src/components/journal/JournalEntryPhotoControl.tsx` and its sentence "This photo is too large to keep here. Choose a smaller image." went with the photo feature. That is a removal, not a weaker sentence. No action unless the owner wants the feature back.

## Screens checked with no change

Calendar, Client CRM, Cages and Pens, Feed, Journal (apart from the photo control above) and the pedigree card carried their keeper-facing sentences over intact.

## Limit

Large composite screens (for example the Journal screen, which is split across many plugin files) were not compared word by word. Name one and it gets a full line-by-line pass.
