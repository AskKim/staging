# Menu vs module status — 2026-12-31

**Job:** Idle work shape 70, "The menu read against the module status list", from `AskKim/buffy` `agent/IDLE_WORK_SHAPES.md` ("Done when every screen a keeper sees has an active word, and every hidden word has a reason line"). Shape 67 was not needed as a fallback because shape 70 found mismatches.

**Base:** `AskKim/A3-5` `origin/main` `fb0a4ef40` (2026-12-31). This was a source read only. No file under `src/` was edited; no chunk, budget, Vite config, service worker, or precache entry was changed.

**Check on main first:** no existing `MENU_VS_MODULE_STATUS_2026-12-31.md` report or copy of this write-up was found on `AskKim/A3-5` main or on `AskKim/staging` main (reports folder and wire/state docs searched). There is one earlier wire row about shape 67 (`ics-calendar` only), not this comparison.

## Verdict

**No, the menu and the module status list do not fully agree.**

- Every keeper-visible screen that maps to a module has that module set to **active**, with one exception class: the two shell screens **All Species / Home** and **Settings** are visible in the menus and have **no module-status word at all** (`home` and `settings` are in `SHELL_ROUTE_IDS`).
- 32 of the 36 hidden modules have a clear why-hidden sentence in their chart `hideNote`. Four hidden words lack one: **documentation**, **youth-ffa-books**, **qr-codes**, and **wool** (wool gives only a ruling id; the reason is not on the row).
- **documentation** is also the one hidden module whose word is still drawn in a keeper menu: the hamburger menu renders a disabled **"Documentation (coming soon)"** item.

Status source: keeper `MODULE_STATUS` in `src/app/moduleHiderIds.ts` (66 module ids: 30 active, 36 hidden; `admin` is hidden in the keeper build and active only in dev preview, line 94). Chart source: `src/app/moduleReferenceTable.ts`, rendered through `src/app/adminModuleReference.ts` (not edited).

## 1. Menu screens a keeper sees, against `MODULE_STATUS`

| Menu surface | File | Keeper-visible screens and status words | Hidden entries filtered out |
| --- | --- | --- | --- |
| Desktop top nav | `src/components/PrimaryNav.tsx:19-29`, `src/components/PrimaryNavEnhanced.tsx:21-31` | All Species (`home`: **no word**), Dashboard (`dashboard`: active), Herd (`herd`: active), Bench (`bench`: active), Breeding Record (`breeding`: active), Pedigree (`pedigree`: active), Memo Pad (`memo`: active) | Growth (`growth`: hidden), Reports (`reports`: hidden) |
| Phone bottom nav and More sheet | `src/components/MobileBottomNav.tsx:19-26`, `src/components/MobileBottomNavEnhanced.tsx:59-77` | All Species (`home`: **no word**), Dashboard active, Herd active, Breeding active, Pedigree active, Tasks (`tasks`: active), Bench active, Memo active, Import (`importExport`: active), Settings (`settings`: **no word**) | Reports, Calendar (`calendar`), Shows (`shows`), Growth, Genetics (`genetics`), Feed (`feed`), Economics (`economics`), CRM (`crm`), Journal (`journal`) — all hidden |
| Hamburger menu | `src/components/TopMenu.tsx:81-90`; props wired in `src/App.tsx:851-860` | Settings (`settings`: **no word**), Developer (`development`: active), Import / Export (`importExport`: active), Memo Pad (`memo`: active, gated), Refresh app (action, not a screen) | Admin (`admin`: hidden, correctly gated at `TopMenu.tsx:73,84`); **Documentation still renders as a disabled "Documentation (coming soon)" item at `TopMenu.tsx:88-90`** |
| Footer shortcut hints | `src/App.tsx:706-723` | Home (`home`: **no word**), Dashboard active, Herd active, Bench active, Breeding active, Pedigree active, Import/Export active, Settings (`settings`: **no word**) | Feed, CRM, Journal, Judge (`judge`), Reports — all hidden and filtered |
| Quick Jump | `src/components/quickJump/useQuickJumpIndex.ts`, `src/components/quickJump/shared.ts` | Route list filtered through `isAppRouteEnabled`; module-backed entries that remain all map to active statuses; Home and Settings remain as shell routes with no word | All hidden routes (including Admin-owned `prompts`, `suggestions`, `hider-helper`, `workflows`) filtered out |
| Keyboard shortcuts help | `src/components/ShortcutsHelpDialog.tsx:50-89` | Same route filter; module-backed rows map to active statuses; All Species Home row is a shell route with no word | Hidden routes filtered out |
| Hamburger placeholders | `src/components/TopMenu.tsx:86-90` | Refresh app is an action, not a screen; Search (coming soon) is a disabled placeholder with no module id, not a screen | n/a |

### Menu mismatches

1. **All Species / Home has no active module word.** It is a shell route, not a module: `SHELL_ROUTE_IDS = ['home', 'settings']` at `src/app/moduleHiderIds.ts:402`, and `home` has no entry in `MODULE_STATUS`. It is rendered in `src/components/PrimaryNav.tsx:20`, `src/components/PrimaryNavEnhanced.tsx:22` (as `All Species`), `src/components/MobileBottomNav.tsx:20`, `src/components/MobileBottomNavEnhanced.tsx:60`, `src/App.tsx:712` (`Home`), and `src/components/ShortcutsHelpDialog.tsx:56`.
2. **Settings has no active module word.** Same shell-route allowance at `src/app/moduleHiderIds.ts:402`; no `settings` entry in `MODULE_STATUS`. It is rendered in `src/components/TopMenu.tsx:81`, `src/components/MobileBottomNavEnhanced.tsx:77`, and `src/App.tsx:721`.
3. **Hidden `documentation` word still appears in the hamburger menu.** `documentation` is hidden at `src/app/moduleHiderIds.ts:103`, and `documentationEnabled` is false, but `src/components/TopMenu.tsx:88-90` renders the else branch `Documentation (coming soon)` as a disabled item instead of removing it. It is not a working screen, and "(coming soon)" hints at the reason, but the hidden word is still shown and has no reason line on the chart row (see mismatch 4).
4. **Hidden `documentation` has no why-hidden line in `hideNote`.** `src/app/moduleReferenceTable.ts:112-122`: the reason ("guides are not written yet, so the section ships hidden") sits in `summary` at lines 115-116, but `hideNote` at lines 120-121 only says `No route: three doors check the id ... and its modal file is stubbed out of the next build`. The chart reason-line field does not give the reason.

### Latent menu gaps (not current mismatches because both ids are active today)

- **Developer is not gated in the hamburger menu.** `src/components/TopMenu.tsx:82` always renders `Developer`, and `src/App.tsx:854` always passes `onDeveloper`. `development` is active today (`src/app/moduleHiderIds.ts:100`), so the current menu passes; if `development` becomes hidden, the menu item stays visible and `/development/` falls back to Home with no notice (known leak, previously wired by another chat).
- **Import / Export is not gated in the hamburger menu.** `src/components/TopMenu.tsx:83` and `src/App.tsx:855` are unconditional. `importExport` is active today (`src/app/moduleHiderIds.ts:92`), so the current menu passes.

## 2. Hidden module reason lines

All 36 hidden ids in `MODULE_STATUS`: `growth`, `feed`, `economics`, `crm`, `reports`, `journal`, `judge`, `genetics`, `shows`, `e-legs`, `calendar`, `healthReference`, `binder`, `qr-codes`, `youth-4h-books`, `youth-ffa-books`, `wool`, `cages`, `storage-forecast`, `rescue-bundle`, `withdrawal-poster`, `scoped-cache-reset`, `herdboss`, `evans`, `pedigree-cards`, `cage-cards`, `linebreeding-map`, `descendants`, `ownership`, `vet-visit-packet`, `ocr-parser`, `p2p-sync`, `cloud-sync`, `admin`, `read-only-safe-mode`, `documentation`.

### Hidden modules without a clear why-hidden reason line in the chart row

1. **`documentation` — `src/app/moduleReferenceTable.ts:112-122` (entry), `:120-121` (`hideNote`).** `hideNote` only lists the doors that leave and says the modal is stubbed; it does not say why the module is hidden. The only reason is in `summary` at `:115-116`: "The guides are not written yet, so the section ships hidden". Same hidden word also remains in the hamburger as a disabled placeholder (`src/components/TopMenu.tsx:88-90`, mismatch 3 above).
2. **`youth-ffa-books` — `src/app/moduleReferenceTable.ts:571-581` (entry), `:579-580` (`hideNote`).** `hideNote` starts directly with the FFA card/list/button removal details and never says why FFA books are hidden. The `summary` at `:574-575` also gives no reason. (Its companion `youth-4h-books` at `:560-570` at least says "Hidden with Economics ledger; no route." at `:568-569`.)
3. **`qr-codes` — `src/app/moduleReferenceTable.ts:549-559` (entry), `:557-558` (`hideNote`).** `hideNote` is a long removal list ending with OPEN questions; the only reason-ish phrase is "qr-codes not in V3 tag" buried at the end of the OPEN paragraph. There is no why-hidden sentence in `hideNote` or `summary` (`:552-553`).
4. **`wool` — `src/app/moduleReferenceTable.ts:593-603` (entry), `:601-602` (`hideNote`).** `hideNote` begins "WOOL-HIDE-1 ruling. No route; ..." and then lists what leaves. It cites a ruling id but does not state the reason in plain words; the reason is only in `docs/agent/state/MODULE_KEEP_OFF.md`. If a ruling-id citation is accepted as the reason line, this one passes; under the plain-reading test it does not.

### Hidden modules that pass (reason present in `hideNote`)

All other 32 hidden modules have a why-hidden sentence in `hideNote`:

- Ruling/release cuts: `growth` (HIDE-GROWTH-1 ruling), `feed` (Kim 2026-12-14 decision stays off), `economics` (`Hidden: not released.` at `:415-416`, terse but present), `crm` (Kim 2026-12-14 decision), `reports` (switched off 2026-12-07, CHANGELOG says not in this build), `journal` (Kim choice 2026-12-12 for lean V3 release), `judge` (Kim 2026-12-14 decision), `genetics` (Kim 2026-12-14 decision), `shows` (Kim 2026-12-13 ruling), `e-legs` (Kim 2026-12-13 ruling), `calendar` (Kim 2026-12-14 decision), `cages` (HIDE-CAGES-1 ruling), `storage-forecast`, `rescue-bundle`, `withdrawal-poster`, `scoped-cache-reset`, `linebreeding-map`, `descendants`, `ownership`, `vet-visit-packet`, `read-only-safe-mode` (all Kim 2026-12-27 small-QoL rule).
- Readiness/proof cuts: `healthReference` (wiki/PDF library not ready), `binder` (not part of this release), `youth-4h-books` (`Hidden with Economics ledger`), `herdboss` (unproven import until a real export proves it), `evans` (hidden until a real export proves the import), `pedigree-cards` (sales/showcase documents never proven on a device), `cage-cards` (printed card surface not verified against real thermal printer or sheet cut), `ocr-parser` (hidden for payload size — note it is currently hidden, not active), `p2p-sync` (LAN sync not released), `cloud-sync` (cloud app-folder sync not released).
- Keeper-build/operator cuts: `admin` (dev team tool kept out of release builds).

### Status-list-side observations (not one of the two done conditions)

- `prompts`, `suggestions`, `hider-helper`, and `workflows` are set to `active` in `MODULE_STATUS` (`src/app/moduleHiderIds.ts:95-99`), but `MODULE_OWNERS` (`src/app/moduleHiderIds.ts:405-410`) points them at hidden `admin`, so they are effectively hidden in the keeper build. They are not keeper menu screens, and they are not hidden words, so they do not break either menu-vs-status condition; the list nonetheless shows active words for four screens no keeper can see. Their `hideNote`s say they follow Admin.
- `hide-module` is active (`src/app/moduleHiderIds.ts:98`) with `hideEffect: 'none'` and `hideNote` saying it is the switchboard and not hideable (`src/app/moduleReferenceTable.ts:156-165`); it is not a keeper menu screen.
- `development` is active and keeper-visible in the hamburger menu; the status word matches. The ungated hamburger entry is noted as a latent gap above, not a current mismatch.

## Shape 67 fallback

Not run. Shape 70 produced the mismatches above, so the fallback check ("does every row in the module chart say what hiding that module removes") was not needed. As a side observation from the same read, every chart row has a non-empty `hideNote`, and the active non-hideable `hide-module` row explains that hiding removes nothing.

## Files read

- Status/ownership: `src/app/moduleHiderIds.ts`, `src/app/contentPluginManifest.ts`
- Chart: `src/app/moduleReferenceTable.ts`, `src/app/adminModuleReference.ts`
- Menus/navigation: `src/components/PrimaryNav.tsx`, `src/components/PrimaryNavEnhanced.tsx`, `src/components/MobileBottomNav.tsx`, `src/components/MobileBottomNavEnhanced.tsx`, `src/components/TopMenu.tsx`, `src/App.tsx`, `src/components/QuickJumpDialog.tsx`, `src/components/quickJump/useQuickJumpIndex.ts`, `src/components/quickJump/shared.ts`, `src/components/ShortcutsHelpDialog.tsx`
- Prior context: `docs/agent/state/MODULE_KEEP_OFF.md`, `docs/agent/state/REMAINING_WORK.md`, `docs/agent/team/wire/chats.md`

## Next job this revealed

Add the missing plain why-hidden lines to the four chart rows (`documentation`, `youth-ffa-books`, `qr-codes`, `wool`), decide whether shell screens `home`/`settings` get an explicit "shell, not a module" exemption or a status word, and remove or clearly reason the disabled `Documentation (coming soon)` hamburger item while also gating the ungated `Developer` / `Import / Export` entries.
