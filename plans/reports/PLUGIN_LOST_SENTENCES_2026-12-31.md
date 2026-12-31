# Sentences lost in the plugin cutover, with the exact old words

Found 2026-12-31. Every sentence below was in the host code before cutover `0c79fd086` and is gone from the plugin packages now. The 10 failing tests on main assert these words, so the fix is a patch release of the two packages plus a host pin bump, not a test change. No sentence is missing from git history.

## `@askkim/health-reference` (installed `0.1.0-alpha.5`)

Shorter text now lives in `node_modules/@askkim/health-reference/src/healthReference/useHealthReferencePanelActionsFolder.ts` (duplicate at `src/plugin/src/components/healthReference/useHealthReferencePanelActions.ts`). Old sentences come from `src/components/healthReference/useHealthReferencePanelActionsFolder.ts` before the cutover.

| Failure | Sentence to restore | Where the shorter text sits now |
| --- | --- | --- |
| refresh | Could not refresh the vet PDF folder list. Try again, or open PDF files directly. | line 107: raw error message, fallback "Could not refresh PDF folder list." |
| save | Could not save a copy of this PDF. Try again, or use your browser save option. | line 273: raw error message, fallback "Could not save PDF copy." |
| missing file handle | This PDF is not in the folder list any more. Click "Refresh List" to scan again, or open the PDF file directly. | line 224 throws "PDF file handle is unavailable. Click \"Refresh List\" to re-scan the folder." |
| open | Could not open this PDF from the connected folder. Refresh the list, or open the PDF file directly. | line 261: raw error message, fallback "Could not open PDF document." |
| folder permission | Could not get permission for the vet PDF folder. Try again, or open PDF files directly. | line 89: raw error message, fallback "Folder permission request failed." |

## `@askkim/pedigree-feed` (installed `0.1.0-alpha.5`)

Shorter text now lives in `node_modules/@askkim/pedigree-feed/src/feed-ledger/useFeedLedgerBindings.tsx` (duplicate at `src/plugin/src/components/feed-ledger/useFeedLedgerBindings.tsx`). Old sentence comes from `src/app/ports/imageOptimizer.ts` line 64 before the cutover.

| Failure | Sentence to restore | Where the shorter text sits now |
| --- | --- | --- |
| tag-photo OCR | Photo could not be prepared on this browser. Try a smaller JPG/PNG. | lines 383-389: raw error message, fallback "Could not read that tag image. Choose a JPG or PNG photo." |

## The ten failing tests

`HealthReferencePanel.paths.test.tsx` (refresh, save), `componentsEditorAndModalResiduals.test.tsx` (save), `healthReferencePanel.deep.render.test.tsx` (folder picker, permission, and more), `healthReferencePanelSourcesAndFolder.render.test.tsx` (refresh, missing handle, open, save), `feedLedgerWorkflows.render.test.tsx` (tag OCR), `componentsBindingResiduals.test.tsx` (tag OCR).

## What the owner needs to decide

Either a patch release of both packages restores the words, so main goes green honestly, or the 10 tests join the known-red list, which only the owner may add to, and the weaker copy ships.

The test-side cutover fallout is separate and already prepared: 39 of the 49 red tests clear with one test-only branch (shared host UI provider helper, wait for the lazy print preview, plugin mock path, sanitized file name, icon guard reading plugin sources).
