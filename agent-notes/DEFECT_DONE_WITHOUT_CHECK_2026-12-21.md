# Defect list swept for done-without-check — shape 19 look note — 2026-12-21

**Job:** shape 19 of `AskKim/buffy` `agent/IDLE_WORK_SHAPES.md` (commit `64c38b9`):
"The defect list swept for anything marked done without a check. Done when each one says whether
a keeper could still hit it."

**Base:** `AskKim/A3-5` `origin/main` `ef9149230921ba6634716b7e5461e21866c17b5d` (fetched 2026-12-21
02:08 UTC), `AskKim/buffy` `main` `64c38b9406f9186c62214c1233d2642f3e2e558e`,
`AskKim/staging` `main` `d841c32717975e7de3ff020a355486c95841b15a`.

**Scope:** look only. No source, test, gate, ceiling, row or status changed. No check was added.

**Where this file sits:** `AskKim/staging` `agent-notes/`, as the chat allowed ("a staging note is
fine"). Shape 19 names no path for a look note; the shapes page says a finding is written in three
places or it is not real (a defect with an id, the failing check or measured number, and one line in
the ledger), so this note is the picture, not the fix. The A3-5 `docs/agent/findings/` page is the
other home if it is promoted later.

## The defect list used

**Page:** `AskKim/buffy` `agent/FRIEND_READY_FLOOR.md` — "the short list of defects that would
waste a friend's time", the page `docs/README.md` points to as what still needs a person before V3.

**Rows:** **32** (10 musts M1–M10, 22 can-waits C1–C22).

- **29 done/CLOSED rows** swept: M1–M10, C1–C8, C10, C12–C18, C20–C22.
- **Not swept (not marked done or fixed):** C11 is open; C9 and C19 are moot while `wool` and
  `growth` are hidden.

The same list was swept on 2026-12-19 on `896f91399`
(`AskKim/buffy` `agent/archive/findings/DEFECT_DONE_WITHOUT_CHECK_SWEEP_FRESH_EYES_2026-12-19.md`).
This is a fresh sweep on `ef9149230`. The 193 `[DONE]` rows in 21 `AskKim/staging` `plans/` files
were left out: that is not one page, and it was swept on 2026-12-20
(`docs/agent/findings/DEFECT_DONE_WITHOUT_CHECK_SWEEP_FRESH_EYES_2026-12-20.md`).

## Result

- **29 done rows checked.**
  - **26 have a standing check that pins the fix:** a named test or gate that fails if the fixed
    behaviour regresses.
  - **3 do not:** **M5**, **M9**, **C6**.
  - **A keeper can still hit 0 of the 29 today.** For the three without a check, the fix is in the
    source on `ef9149230`; a regression would pass the gates because nothing pins it.
- Every fix commit named in the 29 rows is an ancestor of `ef9149230`.
- All 26 pinned rows' checks pass on `ef9149230`: 32 focused Vitest files / 744 tests passed;
  `verify:hidden-omission` exit 0; `verify:site-identity` PASS.

### The rows where a keeper could still hit it without a check: none today

The three soft rows, in the order that matters:

| Row | Marked done | Check found | Keeper can still hit it? How I know |
| --- | --- | --- | --- |
| **M5** — 404 page laid out at 980 px at phone width | **CLOSED** by `2ad0df8db`: page carries a viewport meta and follows `%SITE_BASE%` | **Viewport meta: no check.** `verify:site-identity` PASS and `verify:indexability` read `public/404.html` for links, base, `noindex`, the address sentence and hidden-screen names, but not for the viewport meta. `rg viewport` hits no 404 check. | **No.** `public/404.html:3` carries `<meta name="viewport" content="width=device-width, initial-scale=1">`. A change that dropped it would pass every gate. |
| **M9** — parent fields hidden in a collapsed "More details (optional)" group | **CLOSED** by `c822702f4`: parents moved onto the open form | **No test pins the placement.** `animalEditor.render.test.tsx` looks up `Sire (Buck)` without expanding, but a closed `<details>` still renders its children in the DOM, so moving the section back into the folded group would still pass. The row's evidence is the recorded reachability measurement only (`Parents` y 1061 at 390, y 554 at 1280). | **No.** `src/components/AnimalEditorModal.tsx:1554-1580` renders the `Parents` section before the folded `More details` `<details>`; the comment there records why. |
| **C6** — `Turn on the Economics module…` named a switch only Admin holds | **CLOSED** by `5467b1eb8`: sentence removed because economics is hidden | **No test asserts the sentence is absent.** `breedingScreen.deep.render.test.tsx` › `hides the stud / service fee on the pairing logger while economics is off` pins the fee controls being hidden, not the removed sentence. The 2026-12-19 sweep named a `queryByText(/Economics module/)` assertion; it is not in the suite on `ef9149230`. | **No.** `rg "Turn on the Economics"` over `src/` returns no match, and the fee controls stay behind the hidden `economics` module. |

Limits on rows that do have a check:

- **M7** (offline reload): `verify:hidden-omission` and `hiddenOmissionPlan.test.ts` pin the precache
  and the worker navigation fallback. The real browser offline reload is a recorded walk;
  `check:offline-deep-links` exists but is a manual browser script, not a gate.
- **M8** (dead end on Home after setup): the button and heading are pinned by
  `homeSpeciesScreenFlows.render.test.tsx`; the "inside the first screen" y-position (219 / 195) is
  a recorded measurement only.
- **C7** is recorded as stale, not a code defect; `breedingScreenResiduals.render.test.tsx` pins the
  hidden `growth` milestone card being absent.

## Every done row

| Row | Marked done (short) | Check that pins it | Keeper can still hit today? |
| --- | --- | --- | --- |
| M1 | Parent pickers drop non-adults (`2ad0df8db`) | `breedingScreen.deep.render.test.tsx` › `keeps a kit and a too-young animal out of both parent pickers` | No |
| M2 | Incomplete-pedigree COI sentence (`8f652c051`) | `animalProfileView.render.test.tsx` asserts the exact one-parent / no-parents "0% only means no shared ancestor…" sentences | No |
| M3 | Hidden acquisition cost (`18e46672d`) | `hiddenModuleFieldHomes.render.test.tsx` › `does not collect an acquisition cost while its module is hidden` and `shows the acquisition cost again when economics is turned on for this browser` | No |
| M4 | Tasks/Shows/E-Legs dead ends (`05e4a3b15`, `cc1c9ad12`, `56b6e153e`) | `verify:hidden-omission` (exit 0) + `hiddenOmissionPages.test.ts` (5 tests) | No |
| **M5** | 404 page phone layout (`2ad0df8db`) | **No check for the viewport meta**; base/links pinned by `verify:site-identity` PASS and `verify:indexability` | **No** — meta present at `public/404.html:3` |
| M6 | Complete Archive ZIP restore (browser proof) | `importExportHubBackupRestore.render.test.tsx` › `previews a ZIP archive and replaces the workspace on confirm`; `collectionActions.test.tsx` › `restores a full archive and names the source format` | No |
| M7 | Offline reload (browser proof) | `verify:hidden-omission` + `hiddenOmissionPlan.test.ts` (precache / navigation fallback cases) + `builtServiceWorker.test.ts` (4 tests); real browser reload is a recorded walk | No |
| M8 | First screen after setup (`b0d9ea3dc`) | `homeSpeciesScreenFlows.render.test.tsx` › `heads the first-animal card without repeating the button words`; y-position is recorded only | No |
| **M9** | Parents on the open form (`c822702f4`) | **No test pins the placement**; recorded reachability measurement only | **No** — section is outside the folded `<details>` at `AnimalEditorModal.tsx:1554-1580` |
| M10 | ARBA readiness wording (`a9994c64f`, `c493b5015`) | `pedigreeScreenModes.render.test.tsx:381,433` and `pedigreeExplorer.render.test.tsx:674` assert the exact `Not eligible for ARBA show registration yet — …` note | No |
| C1 | First herd row far down (`ae70a828d`, `2ef67af49`) | `activeSpeciesSwitcher.render.test.tsx` › `keeps the label and the select on one row at phone width so the screen below starts higher (C1)`; `herdScreenBulkAndFilters.render.test.tsx` › `compacts the spacing above the list at phone width so the first animal row clears the bottom bar` | No |
| C2 | Sex/age filters unlabelled (`c79eb9eda`, `0f209f9a5`, `adc939376`) | `herdScreenBulkAndFilters.render.test.tsx` › `uses compact sex and age dropdowns, defaults to All and All ages, and removes the Flags label` and `keeps the three dropdowns in one compact block and the age choices add up to Active` | No |
| C3 | `Juniors (0)` wraps (`0f209f9a5`, `adc939376`) | Same two filter tests + `herdSelectors.test.ts` › `puts every scoped animal in one age chip, and the age chips add up to the scope` | No |
| C4 | Two add doors on empty herd (`020c15f5e`) | `herdScreenBulkAndFilters.render.test.tsx` › `keeps one add door on an empty herd: no toolbar Add button beside Register First` | No |
| C5 | Dashboard Register First stops (`5058efa40`) | `speciesDashboardHub.render.test.tsx` and `homeSpeciesScreenFlows.render.test.tsx` › `asks the herd for the add form before it opens the herd` | No |
| **C6** | Economics switch sentence gone (`5467b1eb8`) | **No test asserts the sentence is absent**; `breedingScreen.deep.render.test.tsx` pins the fee controls hidden while economics is off | **No** — string absent from `src/` |
| C7 | Kindling quick buttons (stale, not a defect) | `breedingScreenResiduals.render.test.tsx` expects the hidden-growth milestone card absent | No |
| C8 | Record facts far down (`af8029573`, `2ef67af49`) | `animalProfileView.render.test.tsx` › `keeps Back and the two record moves on one 44 px row above the identifying facts` | No |
| C10 | Show-leg button unclear (`f57495f1a`) | `herdRegistry.render.test.tsx` › `says beside the show-leg button that pressing saves the leg now and leaving it alone adds no leg (C10)` plus saved, refused, no-breed and double-tap cases; `animalProfileView.render.test.tsx` gating cases | No |
| C12 | ARBA readiness wording (same as M10) | Same tests as M10 | No |
| C13 | Backup banner wrong direction (`25880e461`) | `backupStatus.test.ts` › `sends a keeper to the Import/Export for the .ZIP button, not to Settings` | No |
| C14 | Developer launcher does nothing | `settingsAndSyncScreenFlows.render.test.tsx` clicks `Developer` and asserts `onOpenDevelopment` is called; `hides the Developer launcher when development is hidden` | No |
| C15 | Species picker over setup (`293b5d681`) | `shellModals.render.test.tsx` › `keeps the species picker off the Getting Started screen (C15)` | No |
| C16 | First-run device card jargon (`2ad0df8db`) | `DeviceCapabilityCard.test.tsx` › `starts a phone Home visit with what the check found, not just "A phone"` and `shows the new plain tier names and keeps the machinery words off the card` | No |
| C17 | Marketing before livestock (`0aaa0863d`) | `homeSpeciesScreenFlows.render.test.tsx` › `puts page title, notices, species card and Add Species in reading order at ${width} width` and `keeps the empty livestock area before Add Species when no species exist` | No |
| C18 | Memo backup note above memo (`451587a24`) | `speciesMemoScreenFlows.render.test.tsx` › `puts the one-line memo before the short backup note and offers the Import/Export door` | No |
| C20 | Two body-condition scales (`a625acb27`) | `benchScreenFlows.render.test.tsx` › `names one 1–9 scale, shows its end meanings and keeps a stored score on that scale`; `herdRegistry.render.test.tsx` › `names the 1–9 body condition scale, shows its end meanings and labels a stored score on it` | No |
| C21 | Desktop top-bar links (`c29e01f9a`, `552e2bc1d`) | `navBars.render.test.tsx` › `gives desktop keepers top-bar doors to Bench and Memo, leaves Growth hidden and the phone bar alone (C21)` | No |
| C22 | Old BCS scores on wrong scale (`09ee0df91`) | `bcsOldScores.test.ts` › `keeps an old untagged 3 without rewriting it and round-trips a new 7 with its 1–9 tag`; `benchScreenFlows.render.test.tsx:402`; `herdRegistry.render.test.tsx:1064`; `reportGenerators.test.ts`; `schemaMigrations.test.ts`; `snapshotRestoreRoundTrip.test.ts`; `careAndBreedingWritesResiduals.test.ts`; `bench.test.ts` | No |

Not done, so not swept: C11 open; C9 and C19 moot while hidden (`verify:hidden-omission` pins the
hidden module omission).

## Checks run on `ef9149230`

- `npx vitest run` on 32 cited files: **32 files / 744 tests passed**, exit 0.
- `npm run verify:hidden-omission`: exit 0 (warnings only for hidden content modules with no route).
- `npm run verify:site-identity`: PASS (10 canonicals, 10 sitemap URLs, robots.txt and the 404
  redirect agree on `https://askkim.github.io/`, base `/`).
- `git merge-base --is-ancestor` for every commit hash quoted in the 29 done rows: all ancestors of
  `ef9149230`.
- Source reads for the three unpinned rows: `public/404.html:3`;
  `src/components/AnimalEditorModal.tsx:1554-1580`; `rg "Turn on the Economics" src/` (no match).
- No browser was opened. Recorded walk numbers are quoted from the rows and state pages.

## What happened next (2026-12-21)

Kim's rule from tonight: most checks stay manual. The repo had about 8,800 tests for 4,000 files,
so a new check has to earn its place.

- **M5 taken and pinned.** Fix job landed as `78847aa30` (merge `9d250ded7`,
  2026-12-21T02:20:18Z): `scripts/verify-indexability.ts` now reports
  `404.html: no viewport meta, so a phone lays it out at 980 px.` when the meta is absent, with two
  red-first tests in `src/domain/__tests__/verifyIndexability.test.ts`.
- **M9 and C6 left as written notes only.** No check was added for either. A keeper cannot hit
  either today, and pinning them would cost more test machinery than they are worth. M9's open
  `Parents` section is a layout fact that would need a DOM test for the open form; C6's removed
  sentence is gone and the economics panel stays hidden, so it would need a negative text assertion
  for one old string.

## Next job this revealed

None from this sweep: M5 is now pinned, and M9 and C6 are deliberately left as notes above.
