<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Fixes To Handle Later

**Started:** 2026-12-30  
**Source snapshot:** `AskKim/A3-5` (lean AI Studio copy)  
**Progress:** **210 concrete bugs logged (`FIX-001`–`FIX-210`, Divisions A–P complete; K–P Pass 1 + Pass 2; tightened 2026-12-30)** · **Next ID:** `FIX-211` *(all 16 divisions complete — ready for Wave 1 work orders)*

### Cross-Division Root-Cause & Overlap Clusters *(Fix Once, Close Many — IDs Preserved)*

| Shared Root Cause / Pattern | Grouped `FIX-###` IDs | Note for Work Orders |
| --- | --- | --- |
| **`src/app/moduleCrosstalk.ts` & module-map drift** | `FIX-064`, `FIX-076`, `FIX-091`, `FIX-098`, **`FIX-158`**, **`FIX-159`**, **`FIX-164`** | Update once across `bench`/`judge`/`shows`/`e-legs`/`feed`/`cages`/`healthReference`/`withdrawal-poster`/`economics`/`crm`/`youth-4h-books`/`youth-ffa-books`/`documentation`/`development`/`reports`/`binder`/`dashboard`/`herd`/`pedigree`/`breeding`/`calendar`/`ics-calendar` **plus** `engineExtractionReport.ts:54–62` (`'development'`), `contentPluginManifest.ts`, & cascade warnings. |
| **Stale sandbox-override subscriptions** | **`FIX-155`**, **`FIX-156`**, **`FIX-157`**, **`FIX-158`**, **`FIX-163`** | **5 surfaces** skip `subscribeSandboxModuleOverrides`: `useReportsScreen.ts:129`, `PrimaryNavEnhanced.tsx:53–56`, `QuickJumpHost.tsx:50`, `ModuleReferenceScreen.tsx:268–275`, and `MobileBottomNavEnhanced.tsx:111–114`. |
| **Canonical labels (`Home`, `Clipboard`, `Rescue Toolbox`, `Import / Export`, `Pause App Updates`) & zero support desk** | `FIX-002`, `FIX-003`, `FIX-004`, `FIX-010`, `FIX-034`, `FIX-038`, `FIX-086`, `FIX-095`, `FIX-099`, `FIX-100`, `FIX-105`, `FIX-113`, `FIX-114`, `FIX-116`, `FIX-121`, `FIX-123`, `FIX-126`, `FIX-127`, `FIX-129`, `FIX-132`, `FIX-135`, `FIX-137`, `FIX-139`, `FIX-140`, `FIX-143`, `FIX-146`, `FIX-148`, `FIX-152`, `FIX-156`, `FIX-157`, `FIX-161`, `FIX-163`, `FIX-165`, `FIX-167`, `FIX-169`, `FIX-172`, `FIX-178`–`FIX-180`, `FIX-183`, `FIX-186`, `FIX-189`, `FIX-190`, `FIX-194`–`FIX-205`, **`FIX-206`**, **`FIX-207`**, **`FIX-208`**, **`FIX-210`** | Single copy-sweep pass eliminates `All Species` / `All Species Home`, `pinnedLandingSpecies` (`Startup`), `Bench` / `Bench Mode` (**`SpeciesPulseStrip:188`**), **`"cage-side"` (`tasksBlock:243`)**, `Developer` / `Developer tools.` / `Development`, `Hub → System Backup`, `Diagnostics in Settings`, `01 · System Backup`, `Open Recovery & Backups`, `Import/Export`, `2A`/`2B`, **`Manual Offline Mode` (`pedigreeCalendarClient:61`, boot-locked `App.tsx` **owner-approved copy-only 2026-12-30** `FIX-207`)**, implied support email desk (**`support_email` `mailto:` dropped 2026-12-30, `FIX-208`**), `"for a helper"` / `"For someone helping you"` / `"Logs & Support"` (`FIX-196`, `FIX-204`), `OPFS`/`SQLite`/`WebView <109`/`circuit breaker`/`"Backup Copy"` blur (`CloudAppFolderSyncPanel:506–510`), and `.HTM`/`.MD`/`.JSON`/`.ZIP`/`.TXT` drift. |
| **Multi-species rabbit-isms & hardcoded `'Rabbit'` fallbacks** | `FIX-012`, `FIX-013`, `FIX-018`, `FIX-019`, `FIX-043`, `FIX-044`, `FIX-049`, `FIX-052`, `FIX-054`, `FIX-067`, `FIX-068`, `FIX-072`, `FIX-088`, `FIX-089`, `FIX-133`, `FIX-136`, `FIX-141`, `FIX-146`, `FIX-147`, `FIX-148`, `FIX-149`, `FIX-150`, `FIX-151`, `FIX-152`, `FIX-153`, `FIX-154`, `FIX-155`, `FIX-157`, `FIX-160`, `FIX-162`, `FIX-165`, `FIX-166`, `FIX-168`, `FIX-169`, `FIX-171`, `FIX-173`, `FIX-195`–`FIX-199` | Sweep hardcoded `Rabbit`/`Rabbitry`/`Kit`/`kits`/`Kindling`/`nestbox`/`hutch`/`cage zone`/`Cages & Pens`/`ARBA`/`tattoo`/`Ear #`/`-Litter`/`XY/XX`/`3w-6w-8w` (plus stray dog-ism `"kennel name"` `FIX-198`, `ARBA` search `FIX-195`, `"Show show-breeder terms (ARBA)"` `FIX-197`, and `CalendarSectionPart3` rabbit examples `FIX-199`) into species-profile-driven vocabulary (**rabbits first, goats second**). |
| **Missing `isSubmitting` / fail-open modal close guards & instant deletes** | `FIX-057`, `FIX-086`, `FIX-089`, `FIX-101`, `FIX-136`, `FIX-161` | Guard `Escape`/backdrop closes while saving across `JudgeNotebookScreen`, `useEconomicsModals`, `useMileageTaxPanelState`, `EconomicsLedgerScreen`, `HerdTidyWizardModal`, & `SuggestionsBacklogScreen` (`Clear All` + single-idea delete confirm/Undo). |
| **Broken CSS interpolation / typos / raw unstyled controls / browser-floor CSS breaks** | `FIX-041`, `FIX-120`, `FIX-126`, `FIX-140`, `FIX-174`, `FIX-175`, `FIX-177`, `FIX-187`, `FIX-203` | `[object Object]` classes (`visibility.tsx`), literal single-quoted `'${CN1}'`/`'${CN3}'` (`wipedStorageRecovery/sections.tsx:178–179`), raw `<textarea>` (`shared.tsx:19–29`), hardcoded `border-2 border-black bg-white` (`ReadOnlySafeModePanel` `FIX-203`), raw `bg-red-50`/`bg-red-700` (`DesktopSandboxSection` `FIX-203`), literal **`ass`** class typo (`ActiveSpeciesSwitcher.tsx:105`), `:has()` breaking `@media print` & `BUILD_CSS_TARGETS` (`FIX-174`), `color-mix()` (`FIX-175`), `2.25px–2.9px !important` zoom shrink hacks (`FIX-177`), and missing `@supports not (height: 1dvh)` fallbacks (`FIX-187`). |
| **Shared sub-44px input constants, `sm:min-h-0` shrink traps, inverted `text-base` & micro-text** | `FIX-067`, `FIX-085`, `FIX-088`, `FIX-102`, `FIX-104`, `FIX-108`, `FIX-127`–`FIX-154`, `FIX-155`, `FIX-157`, `FIX-159`, `FIX-161`, `FIX-167`, `FIX-178`, `FIX-179`, `FIX-180`, `FIX-183`, `FIX-190`, `FIX-196`, `FIX-197`, `FIX-199`–`FIX-201`, `FIX-203`, **`FIX-209`** | Lifting shared input/button heights, `developmentClasses.ts:18, 22, 32, 36, 51` `sm:min-h-[34px]` (`FIX-201`), **`settingsClasses.ts:14, 27, 35, 39, 54` 5 shared `text-[11px]` tokens + `SettingsSectionFrame:45–50, 63` + `FactoryResetPanel:201, 220, 229` (`FIX-209`)**, `SettingsOverviewPanel.tsx:189` `min-h-[38px]` (`FIX-196`), raw un-sized checkboxes/radios (`FIX-196`, `FIX-197`, `FIX-199`, `FIX-200`, `FIX-203`), `DesktopSandboxSection` `min-h-[32px]`/`34px` + `text-[10px]` (`FIX-203`), `ConsoleWorkspaceTabs` `sm:min-h-[40px]` + `text-[10px]` (`FIX-201`), `AppearanceSection` `text-[10px]` truncated hints (`FIX-197`), `CrashErrorBoundary` `sm:min-h-7` + `text-[10px]`, `lazyRoute.tsx` `CN4 = 'min-h-[40px]'`, & `PhotoCompareDialog` `h-4 w-4` checkbox *(excluding exempted `HomeSpeciesCard` up/down arrows!)*. |
| **Old-browser JS/DOM APIs, PDF/bridge durability & unguarded fallbacks** | `FIX-176`, `FIX-181`, `FIX-182`, `FIX-184`, `FIX-185`, `FIX-186`, `FIX-188`, `FIX-189`, `FIX-190`, `FIX-191`, `FIX-192`, `FIX-193`, `FIX-202` | Bare `AbortSignal.timeout?.(...)` (`FIX-176`), unguarded `new TextEncoder()`/`new TextDecoder()` + missing `rescueBundle` sidecars (`FIX-181`), `webPdfActions.ts` (`FIX-182`), `pedigreeBridge/bridge.ts` (`FIX-184`), `runtimeBrowserMatrix.ts` (`FIX-185`), `databaseLane`/`webFileActions`/`StorageForecastCard` (`FIX-186`), `freshReloadNowMs()` `NaN` + `staleShell.ts` timeout (`FIX-188`), `es2018Shims.ts` mojibake + `guard.js` (`FIX-189`), unguarded `dialog.showModal()` (`FIX-190`), native share cancel / `canShare` / `copyTextWithFallback` (`FIX-191`), unpassed `downloadedLastIso` + `!opfsSupported` lock (`FIX-192`), and `afterPaint()` background hang (`FIX-193` + `LogsSupportWorkspace.tsx:289–291` `FIX-202`), `incomingFile` `arrayBuffer`, & `450ms` print race (`FIX-193`). |
| **Dev / testing tools leaking outside Admin plugin** | `FIX-001`, `FIX-137`, `FIX-138`, `FIX-147`, `FIX-194`, `FIX-205` | Gate Getting Started test shortcuts, `DestructiveResetLab` scratchpad, `LogsSupportWorkspace` `Manual Diagnostic Event` / `Seed Sample Testing Data`, `DiagnosticsLogViewer` `Test Log`, `DevelopmentScreen.tsx:808–825` `registry.ts` card (`FIX-194`), and `CapabilityMatrix` engineering footer (`FIX-205`) behind `isAppRouteEnabled('admin')` (or collapsed advanced disclosure). |
| **Help / Shortcuts phone door & duplicate registry** | `FIX-094`, `FIX-095`, `FIX-099`, `FIX-100`, `FIX-200`, **`FIX-206`**, **`FIX-210`** | Ship drafted `keeperHelpDocumentation.ts`, unify `ShortcutsHelpDialog` (`FIX-206` `'All Species Home'`) + `BackupInstallShortcutsSection` (`FIX-200`), fix `AboutModal:180–183` backup steps (`FIX-210`), wire `TopMenu` live `Find`, add `More`-sheet Help door (pending `decision-shortcuts-phone-door`). |
| **Missing `"Missing clear date — HOLD"` withdrawal parity** | `FIX-079`, `FIX-084`, `FIX-144`, `FIX-151` | Shared `formatWithdrawalHoldLabel()` helper copying `WithdrawalPoster.tsx:71–73` guard into `SpeciesShowWithdrawalWarning`, `CompleteSaleDialog`, `HomeSpeciesCardAlerts.tsx:82`, AND `SpeciesShowFieldsGrid.tsx:252–256`. |
| **Ungated sibling modules, junk-drawer leaks & naive plurals** | `FIX-051`, `FIX-069`, `FIX-081`, `FIX-086`, `FIX-089`, `FIX-093`, `FIX-099`, `FIX-137`, `FIX-142`, `FIX-148`, `FIX-152`, `FIX-155`, `FIX-160`, `FIX-194`, `FIX-195`, `FIX-196`, **`FIX-210`** | Gate `Build Full Binder` & `cages` inside `ReportsScreen.tsx:116, 159–180`, `shows`/`feed` inside `MigrationPreview.tsx`, `shows`/`woolHarvests` sample counts in `GettingStartedScreen.tsx:190–191`, stranded `enableJudgeNotebook` (`FIX-196`), duplicate `Privacy Policy` (`FIX-194`), inverted `SettingsOverviewTopPanel` (`FIX-195`), **hardcoded 6-section search/jump arrays (`FIX-210`)**, fix `SpeciesHubBlocks.tsx:145` `isLast`, & replace naive `.replace(...)`/`${label}s`. |
| **iPhone 15 / iOS Safari traps** | `FIX-026`, `FIX-063`, `FIX-074`, `FIX-104`, `FIX-118`, `FIX-130`, `FIX-131`, `FIX-184`, `FIX-186`, `FIX-188`, `FIX-190`, `FIX-191`, `FIX-193`, `FIX-198`, `FIX-202`, **`FIX-208`**, **`FIX-210`** | `inputMode="numeric"` minus key, `BarcodeDetector`-only QR scanner, inline `blob:` PDF `<iframe>`, `PdfPrintWarningDialog` escape hatch, `"Downloads folder"` copy (`AboutModal:180–183` `FIX-210`), missing iOS 3-2-1 copy steps, non-clickable iOS install `<p>`, unguarded iOS base64 bridge exports (`FIX-184`), no text-only backup escape hatch (`FIX-186`), Safari 12–14 `performance.timeOrigin` `NaN` (`FIX-188`), Safari 12–15.3 `showModal()` (`FIX-190`), iOS 12–14 `canShare` / `setSelectionRange` (`FIX-191`), Safari Lockdown `readBlobAsArrayBuffer` + print spooler race (`FIX-193`), missing `autoCorrect="off"` on email/web/ZIP (`FIX-198`) & **`rebuildConfirmPhrase` (`FIX-208`)**, and background-tab `rAF` hang (`FIX-202`). |
| **Restore-preview, silent caps, Tier 1 photo-strip, magic-byte, schema-strip & sidecar blind spots** | `FIX-040`, `FIX-053`, `FIX-062`, `FIX-073`, `FIX-092`, `FIX-103`, `FIX-106`, `FIX-109`, `FIX-115`–`FIX-118`, `FIX-121`, `FIX-123`–`FIX-125`, `FIX-132`–`FIX-134`, `FIX-138`, `FIX-139`, `FIX-141`, `FIX-148`, `FIX-150`, `FIX-162`, `FIX-165`, `FIX-171`, `FIX-172`, `FIX-180`, `FIX-181`, `FIX-192`, `FIX-194`, `FIX-195` | Audit all Bucket A/B/C `localStorage` sidecars (`IDEA-217`, incl. `nestboxPlanner.ts` `FIX-150` & `rescueBundle.ts` `FIX-181`), `FIX-162` silent 25-field strip + 19-col CSV, `FIX-165` `withReadOnlySafeModeGuard` regex audit, 3-site incomplete 7-array `totalWorkspaceRecords` (`HomeSpeciesScreen` `FIX-148`, `DevelopmentScreen` `FIX-194` + `:555` clear msg, `useSettingsViewDerived` `FIX-195`), `FIX-132` no-backup rebuild, `FIX-134` photo-pruner guard, silent `.slice(0, N)` / `pausedJobs.slice(0, 1)` (`FIX-180`) caps, Tier 1 photo-strip safety, magic-byte refusal (`FIX-172`), and unpassed `downloadedLastIso` + `!opfsSupported` Backup Copy lock (`FIX-192`). |
| **High-urgency active-MVP & data-safety defects** | `FIX-041`, `FIX-047`, `FIX-058`–`FIX-060`, `FIX-079`, `FIX-084`, `FIX-092`, `FIX-099`, `FIX-105`, `FIX-106`, `FIX-113`, `FIX-114`, `FIX-120`, `FIX-121`–`FIX-124`, `FIX-126`, `FIX-127`, `FIX-130`, `FIX-132`, `FIX-134`, `FIX-137`, `FIX-144`, `FIX-149`, `FIX-151`, `FIX-155`, `FIX-156`, `FIX-162`, `FIX-174`, `FIX-177`, `FIX-181`, `FIX-187`, `FIX-188`, `FIX-189`, `FIX-190`, `FIX-194`, `FIX-195`, `FIX-196`, `FIX-200`, `FIX-202`, **`FIX-208`** | Active MVP / safety / print / weak-eyes / old-browser crash hits: `[object Object]`, broken `role="st"`, invisible `BenchTableMode` errors, `BCS` cap `20`, all 4 missing withdrawal clear-date `HOLD` guards (`FIX-079`, `FIX-084`, `FIX-144`, `FIX-151`), restore-preview blind spot, `TopMenu` `Tab` trap, wrong `Diagnostics in Settings`, hover-only `.CSV` warning, low-res farm logo, 5 grammar bugs, literal `'${CN1}'`/`'${CN3}'`, `FIX-132` no-backup DB rebuild, photo-pruner guard, `WelcomeBackPanel`, `"Backup Copies are real backups."`, swallowed safe-mode error, iOS 3-2-1 guide, `DestructiveResetLab` keyboards, `LitterOutcomeOffspringPanel:380` `"Each kid joins the Herd as Kit"` (`FIX-149`), ungated `Build Full Binder` (`FIX-155`), 9-of-27 `PrimaryNavEnhanced` (`FIX-156`), silent 25-field strip (`FIX-162`), `:has()` breaking `@media print` (`FIX-174`), `2.25px` 400%-zoom shrink hack (`FIX-177`), unguarded `TextEncoder`/`TextDecoder` (`FIX-181`), missing `dvh` fallbacks (`FIX-187`), `freshReloadNowMs()` `NaN` loop (`FIX-188`), UTF-8 mojibake + `guard.js` `TextEncoder` hard-block (`FIX-189`), unguarded `dialog.showModal()` crash (`FIX-190`), Division P Pass 1 Wave 1 (`FIX-194`–`196`, `200`, `202`), **plus Pass 2 Wave 1 (`FIX-208`: `diagnostics/*` drop `mailto:` [owner 2026-12-30]/`WebView <109`/`autoCorrect="off"`/`"Backup Copy"` blur)**. |
| **`youth-4h-books` / `youth-ffa-books` & `economics` coupling** | `FIX-087`, `FIX-093`, `FIX-097`, `FIX-098`, `FIX-101` | `moduleSharedCode.ts:84–93` confirms youth books live inside `EconomicsLedgerScreen.tsx`; fix copy, dead `feedLog*` state & `economics` coupling together. |

### Wave Triage *(2026-12-30 — `210/210` bugs accounted for, 0 missing, 0 dupes)*
- **Wave 1 — Fix first (active MVP / disaster recovery / data, print, weak-eyes, old-browser crash & withdrawal safety — `49`):** `FIX-001`–`FIX-008`, `FIX-041`, `FIX-047`, `FIX-058`–`FIX-060`, `FIX-079`, `FIX-084`, `FIX-092`, `FIX-099`, `FIX-105`, `FIX-106`, `FIX-113`, `FIX-114`, `FIX-120`, `FIX-121`–`FIX-124`, `FIX-126`, `FIX-127`, `FIX-130`, `FIX-132`, `FIX-134`, `FIX-137`, `FIX-144` + `FIX-151` *(4-site withdrawal `HOLD` parity)*, `FIX-149` *(wrong `"Kit"` label)*, `FIX-162` *(silent 25-field profile strip!)*, `FIX-174` *(CSS `:has()` breaks `@media print` & `BUILD_CSS_TARGETS`)*, `FIX-177` *(`2.25px–2.9px` zoom shrink hack)*, `FIX-181` *(unguarded `TextEncoder`/`TextDecoder` + `rescueBundle` sidecars)*, `FIX-187` *(missing `dvh` fallbacks)*, `FIX-188` *(`freshReloadNowMs()` `NaN` loop + `staleShell` timeout)*, `FIX-189` *(UTF-8 mojibake + `guard.js` `TextEncoder` hard-block/`URLSearchParams`/timeout)*, `FIX-190` *(unguarded `dialog.showModal()` crash)*, `FIX-194` *(`registry.ts` leak + 7-array count/clear + dup Privacy Policy)*, `FIX-195` *(`SettingsOverviewTopPanel` bottom + `HTTP 403/507` + 7-array count)*, `FIX-196` *(stranded `enableJudgeNotebook` + `"For someone helping"` + `SQLite`/`IndexedDB`)*, `FIX-200` *(scary `"out of this browser"` offload copy + `.ZIP` + `"No APK"`)*, `FIX-202` *(`LogsSupportWorkspace` `rAF` hang + `StorageWorkspace` jargon/sideways table)*, **`FIX-208`** *(`diagnostics/*` drop `support_email` `mailto:` [owner 2026-12-30] + `WebView <109` + `rebuildConfirmPhrase` `autoCorrect="off"` + `CloudAppFolderSyncPanel` `"Backup Copy"` blur)*
- **Wave 2 — Pre/post-`Binder`, old-browser resilience, multi-species prep, integration seams, iOS & Rescue Toolbox polish (`62`):** `FIX-063`, `FIX-074`, `FIX-080`–`FIX-083`, `FIX-103`, `FIX-104`, `FIX-119`, `FIX-125`, `FIX-128`, `FIX-129`, `FIX-131`, `FIX-133`, `FIX-135`, `FIX-136`, `FIX-138`, `FIX-139`, `FIX-140`–`FIX-143`, `FIX-145`–`FIX-148`, `FIX-150`, `FIX-152`–`FIX-154`, `FIX-155`, `FIX-156`, `FIX-157`, `FIX-158`, `FIX-160`, `FIX-163`, `FIX-164`, `FIX-165`, `FIX-166`, `FIX-167`, `FIX-168`, `FIX-170`, `FIX-172`, `FIX-175`, `FIX-176`, `FIX-178`, `FIX-179`, `FIX-180`, `FIX-182`, `FIX-183`, `FIX-184`, `FIX-191`, `FIX-192`, `FIX-193`, `FIX-197`, `FIX-201`, `FIX-203`, `FIX-204`, `FIX-205`, **`FIX-206`**, **`FIX-207`**, **`FIX-209`**
- **Backlog — UX, form, copy, Admin tooling & module-seam polish (Divisions B–P — `99`):** `FIX-009`–`FIX-040`, `FIX-042`–`FIX-046`, `FIX-048`–`FIX-057`, `FIX-061`–`FIX-062`, `FIX-064`–`FIX-073`, **`FIX-075`** *(unparked 2026-12-30)*, `FIX-076`–`FIX-078`, `FIX-085`–`FIX-091`, `FIX-093`–`FIX-098`, `FIX-100`–`FIX-102`, `FIX-107`–`FIX-112`, `FIX-115`–`FIX-118`, `FIX-159`, `FIX-161`, `FIX-169`, `FIX-171`, `FIX-173`, `FIX-185`, `FIX-186`, `FIX-198`, `FIX-199`, **`FIX-210`**
- **Parked (`0`):** *(none — `FIX-075` unparked by owner 2026-12-30)*

---

## FIX-001 — Gate Getting Started `Keep default` / `Finish with sample herd` Buttons Behind the Admin Plugin

- **Status:** Open (for later fix on full repo `AskKim/A3-5`)
- **Reported by:** Owner (2026-12-30)
- **Area:** Getting Started (Quick Start) wizard — `src/components/GettingStartedScreen.tsx`

### What Should Happen
The three shortcut buttons in Getting Started are **testing helpers for the owner**, meant to **belong to the Admin plugin**:
1. **Step 1 (Farm):** `Keep default`
2. **Step 2 (Species):** `Keep default`
3. **Step 3 (Start):** `Finish with sample herd` (or `Finish with empty workspace` when over budget / unmeasurable)

They should **only appear when the Admin plugin is enabled**, and **vanish completely when Admin is disabled on build**.

### What Currently Happens
In `src/components/GettingStartedScreen.tsx`, those buttons are **not gated to the Admin plugin at all** — they render unconditionally for every user (except when `sampleShortcutOff` hides Step 3 after picking *"Add your first animal"*).

### Exact Code Spots Observed (Lean Snapshot)
- `src/components/GettingStartedScreen.tsx`
  - **Lines 258–270:** `defaultMode`, `acceptDefaultLabel`, `acceptDefaultDisabled`, and `sampleShortcutOff` (`SHAPE7-ACCEPT-DEFAULT-1`).
  - **Lines 431–450:** `acceptCardDefault` click handler (resets Step 1 farm name to blank, resets Step 2 species back to default, or finishes Step 3 with `defaultMode`).
  - **Lines 568–578:** `<button type="button" data-accept-default="" onClick={acceptCardDefault} ...>{acceptDefaultLabel}</button>` — rendered with no `isAppRouteEnabled('admin')` check or Admin plugin slot.
- Compare existing Admin gating patterns elsewhere in the repo:
  - `src/components/TopMenu.tsx:73` (`isAppRouteEnabled('admin')`)
  - `src/components/AdminBuildStamp.tsx:368, 392` (`isAppRouteEnabled('admin')`)
  - `src/components/settings-sync/SettingsOverviewPanel.tsx:353, 377` (`isAppRouteEnabled('admin')`)
  - `src/app/adminViewHost.ts` & `src/domain/adminPluginTypes.ts` (Admin plugin host boundary)

### Notes for When Fixing on Full Repo (`A3-5`)
- **Two options to choose from when implementing:**
  1. *Simple gate:* Guard the button (and unused label/handler work) with `isAppRouteEnabled('admin')` inside `GettingStartedScreen.tsx` so it disappears whenever Admin is turned off in build config (`MODULE_STATUS` / `ModuleHider`).
  2. *True Admin plugin extraction (preferred if keeping core completely clean):* Move the testing shortcut control into the Admin plugin boundary (via `adminViewHost` / plugin slot) so neither the UI nor the testing shortcut code ships when Admin is disabled on build.
- **Verify on full repo (`A3-5`):**
  - Check any automated tests, keeper-walk checks, or `SHAPE7-ACCEPT-DEFAULT-1` assertions referencing `data-accept-default` — update them so they pass both with Admin **on** and with Admin **off**.
  - Confirm that with Admin disabled on build, the Step 1–3 header rows lay out cleanly with no awkward empty gap where the button used to sit.
  - Double-check whether the inline `showOnboarding` block in `HomeSpeciesScreen.tsx` has any similar Admin-only test shortcut (none seen in this snapshot, worth a quick check).

---

## FIX-002 — `Home` Is Buried Inside `More` on Mobile Bottom Bar & Landing Elsewhere (`pinnedLandingSpecies`) Still Exists

- **Status:** Open (verify & fix on full repo `AskKim/A3-5`)
- **Reported by:** Owner (2026-12-30) — confirmed visually in `public/assets/aistudio/Screenshot_20261230_101034_Chrome_f631a284.jpg` (cross-linked: **`IDEA-031`**, **`IDEA-010` parked**)
- **Area:** `MobileBottomNavEnhanced.tsx`, `src/domain/mobileNavPrefs.ts` *(packed)*, `pinnedLandingSpecies` setting, Getting Started exit route

### What Should Happen
1. **`Home` must ALWAYS stay visible on the main phone bottom bar** — never buried inside `More`!
2. **Label it `Home`** (or verify canonical label with owner — owner noted *"the home page, which somebody has now called all species"*).
3. **Remove/confirm removal of landing anywhere other than `Home`** (owner expected the ability to land on a single species page instead of `Home` to have already been removed!).

### What Currently Happens (Observed Live + Source)
- In the owner's Chrome screenshot (`10:10`), the bottom nav shows **`Dashboard | Herd | Breeding | Pedigree | More`** — **`Home` (`All Species`) is completely hidden inside `More`!**
- `src/components/MobileBottomNavEnhanced.tsx:60` labels `ROUTES.home` as **`All Species`**.
- `pinnedLandingSpecies` is **still wired up across multiple files** in this snapshot:
  - `src/components/settings-sync/SpeciesStandardsSection.tsx:105–112` (UI dropdown)
  - `src/components/settings-sync/useSettingsSyncFormState.ts:31`
  - `src/components/settings-sync/useSettingsSaveFeedback.ts:150, 186`
  - `src/components/home/HomeSummaryStrip.tsx:43`
  - `src/App.tsx:723`
- **Verify on full repo (`A3-5`):** Check `src/domain/mobileNavPrefs.ts` (`DEFAULT_MOBILE_PINNED_SLOTS` — packed in this lean snapshot!) **and** check why this session landed on the Rabbit `Dashboard` instead of `Home` (post-Getting-Started redirect or `pinnedLandingSpecies`).

---

## FIX-003 — Mobile Layout & Copy Bugs Confirmed in Live Chrome Screenshots (`SpeciesDashboard`)

- **Status:** Open (verify on full repo `AskKim/A3-5` — remember homepage/dashboard may also have mid-WO changes)
- **Reported by:** Owner (2026-12-30) — cross-linked: **`IDEA-031`**, **`IDEA-032`**, **`IDEA-033`**, **`IDEA-035`**, **`IDEA-037`**
- **Area:** `SampleHerdTourCard.tsx`, `HomeSpeciesScreen.tsx:468–484`, `SpeciesDashboardHubView.tsx`, `SpeciesPulseStrip.tsx`, `DashboardLayoutPresetsBar.tsx`, `MobileBottomNavEnhanced.tsx` — confirmed visually in:
  - `public/assets/aistudio/Screenshot_20261230_101034_Chrome_f631a284.jpg`
  - `public/assets/aistudio/Screenshot_20261230_101722_Chrome_34e09a36.jpg`

### Visual Issues Seen Directly on Phone
1. **`SampleHerdTourCard` broken close button (`Screenshot 1`):** The **`×`** button sits stranded on its own row *above* `← Back` and `Next →` instead of tucked cleanly in the top-right corner of the card.
2. **Awkward sparse gaps & left-floating buttons (`Screenshot 1`):** `Today's Wrap-Up` and `Snap Animal Photo` float lonely along the left edge with wide empty vertical space around the Quick Tour card; `The Free Pedigree Project` wraps to 2 lines with a tall bordered hamburger button on the right.
3. **Active bottom-nav tab looks like an alert (`Screenshots 1 & 2`):** Bright terracotta/orange pill behind the active `Dashboard` icon reads like a warning badge instead of calm current-page navigation.
4. **Identical preset subtitles (`Screenshot 2`):** Both **`Daily Chores`** and **`Show Season`** (currently selected!) read **`Tasks + Breedings`** underneath — indistinguishable while `Shows` is hidden!
5. **`Bench Mode` + unexplained `BCS` (`Screenshot 2`):** Shows `Bench Mode` / `Fast row weights, BCS & trims` (front-runner rename is **`Clipboard`** with plain helper text — no unexplained acronym `BCS`).
6. **`Memo Pad` double-bold subtitle (`Screenshot 2`):** **`Open the permanent Memo Pad`** renders in bold title weight matching **`Memo Pad`** (visually confirms `IDEA-012`!).
7. **Awkward wrapping on module card `#1` (`Screenshot 2`):** `Upcoming Kindlings & Breeding Record` wraps with a large `↑ ↓` pill beside `Open Breeding Record` at the bottom.
8. **Misplaced intro on `HomeSpeciesScreen.tsx` (source check):** Lines 468–484 render the *"Choose a livestock species below..."* intro **below** the species cards despite its own comment saying it belongs above them (`IDEA-009`).

---

## FIX-004 — "Banner Hell": Slow-Open Alert Uses Save-Failure Banner, Oversized Offline Banner, & 9-File `Open Recovery & Backups` Drift

- **Status:** Open (verify & fix on full repo `AskKim/A3-5`)
- **Reported by:** Owner (2026-12-30) — cross-linked: **`IDEA-030`**, **`IDEA-036`** — confirmed visually in `public/assets/aistudio/Screenshot_20261230_102028_Chrome_c50b8f54.jpg`
- **Area:** `src/App.tsx` (boot-locked shell — touch carefully on full repo!), slow-open message producer *(packed)*, 9 files using `Open Recovery & Backups`

### What Currently Happens (~75% of Phone Viewport Eaten by Stacked Banners!)
1. **Giant terracotta `role="alert"` box (`src/App.tsx:942–975`, `data-save-failure-banner`):**
   - Renders **`"This workspace holds 297 rows. Opening it took 6 seconds on this device."`** with **`[Open Recovery & Backups]`** + `Dismiss`.
   - A routine slow open should **never** wear the scary *save-failure* alert box — and `"297 rows"` is raw developer jargon! *(Verify the message producer inside packed `src/hooks/` or `src/storage/` on full repo `A3-5`.)*
2. **Oversized mobile offline banner (`src/App.tsx:1013–1037`):**
   - Renders **`"Unreachable or captive Wi-Fi — saving locally."`** + **`[Try again]`** right beneath Banner 1.
   - Wastes massive phone height telling users an **offline-first app (with no cloud save yet!)** is saving locally — uses scary jargon (`"captive Wi-Fi"`), and its pseudo-airplane wording (`"Manual Offline — network held"`, `"Offline held"`) blurs the fact that **pseudo-airplane pauses *app updates*, NOT sharing!**
3. **Also spotted right underneath (`src/App.tsx:1039–1047`):** `"A newer offline helper was downloaded."` adds yet another banner box (`offlineHelperDownloaded`) — jargon + extra stacking!
4. **9-file dead button label (`Open Recovery & Backups`):** Matches no nav/menu label (real destination is **`Import / Export`**). Confirmed across:
   - `src/App.tsx:963`
   - `src/components/StorageWarningBanner.tsx:56`
   - `src/components/AsyncErrorToastHost.tsx:172`
   - `src/components/GettingStartedScreen.tsx:820`
   - `src/components/hub/HubImportsHeader.tsx:67`
   - `src/components/breeding/KindlingCsvImportCard.tsx:241`
   - `src/components/SuggestionsBacklogScreen.tsx:241`
   - `src/components/animalEditor/AnimalEditorSaveFeedback.tsx:229, 235`
   - `src/components/animalEditor/animalEditorSaveHandlers.ts:154, 159`

### What Should Happen
- **Stop using the save-failure banner for a routine 6-second open** — tuck performance timing quietly into **`Rescue Toolbox` → Diagnostics** (or a single subtle muted line if truly extreme).
- **Replace the giant offline banner** on mobile with either nothing (offline local saving is expected!) or a tiny **1-line subtle icon/chip** in the header — zero `"captive Wi-Fi"` jargon, zero useless `"Try again"` button when no online feature is active, and accurate wording for **pseudo-airplane mode** (*"Updates paused"*).
- **Unify all 9 `Open Recovery & Backups` labels** to **`Open Import / Export`** (matching `IDEA-017` & `IDEA-024`).
- **Verify on full repo (`A3-5`):** Check `BOOT_ENTRY_LOCK_CHECKSUMS` before editing `src/App.tsx`!

---

## FIX-005 — Quick Tour Step 4 Tells Users to Remove Sample Animals in `Getting Started` (Wrong & Impossible)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Owner (2026-12-30) — confirmed live on phone! Cross-linked: **`IDEA-006`**, **`IDEA-028`**, **`IDEA-033`**, **`IDEA-038`**.
- **Area:** `src/components/speciesDashboard/SampleHerdTourCard.tsx:38–66` (`WO-14`), mounted at `src/components/speciesDashboard/SpeciesDashboardHubView.tsx:207`

### What Currently Happens
Step 4 of `SampleHerdTourCard` tells keepers to *"remove the sample herd in Settings or Getting Started."*
- **Three real issues:** (1) Getting Started (`Quick Start`) can only be accessed *before* the Quick Tour — it is already closed once you're on the tour! (2) Getting Started only **adds** sample animals; it has **no** way to remove them. (3) The 4-step stub itself looks caught mid-development and docks on top of the **Rabbit page** (`SpeciesDashboardHubView.tsx:207`) while `Home` is buried in `More` (`FIX-002`).

### What Should Happen
Change `SampleHerdTourCard.tsx:63` to point to the real places where sample data can actually be removed: **`Home or Settings`**, and overhaul/relocate the stub out of the Rabbit page top slot (see **`IDEA-038`** — verify on full repo `A3-5`).

---

## FIX-006 — `Bench` `Reset Sheet` Button Wipes Session Checkmarks Instantly (`confirmClearSession` Dialog Is Dead Code)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division B sweep (2026-12-30) — cross-linked: **`IDEA-040`**, **`IDEA-050`**
- **Area:** `src/components/bench/BenchHeaderSection.tsx`, `src/components/BenchScreen.tsx`

### What Should Happen
Tapping **`Reset Sheet`** should open the existing `confirmClearSession` confirmation box (*"Clear session checkmarks for [Species]? Saved records stay untouched."* with `Cancel` focused and `Escape` dismissal) so one cold/gloved mis-tap cannot wipe an entire round's progress checkmarks.

### What Currently Happens
A confirmation UI is **already built and rendered** (`BenchHeaderSection.tsx:282–322`), complete with focus management and `Escape` handling (`BenchScreen.tsx:220–231`) — **but it is completely unreachable!**
- `BenchHeaderSection.tsx:209–224` (`Reset Sheet` button `onClick`) directly calls `setLoggedSessionMap({})`, `actionNotice.dismiss()`, `undoToast.dismiss()`, and `clearBenchSessionFn(speciesProfile.name)`.
- `grep -rnIE 'setConfirmClearSession|confirmClearSession' src/` confirms `setConfirmClearSession(true)` is **never called anywhere in `src/`**.

### Notes for When Fixing on Full Repo (`A3-5`)
- Wire `Reset Sheet` `onClick` to `setConfirmClearSession(true)` (and verify whether any tests click `Reset Sheet` expecting immediate clear without confirming).

---

## FIX-007 — `Bench` `Move to Archived` Fires Instantly on One Tap (No Confirm, No Undo)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division B sweep (2026-12-30) — cross-linked: **`IDEA-040`**, **`IDEA-050`**
- **Area:** `src/components/bench/BenchEntryCard.tsx:327–348`, `src/components/BenchScreen.tsx`

### What Should Happen
Archiving a live animal during barn rounds should require a quick confirmation **or** provide a generous `UndoToastBanner` reversal, and should sit visually separated from routine read actions (`Open Profile`, `Pedigree / Print`).

### What Currently Happens
- `BenchEntryCard.tsx:327–348` renders **`Move to Archived`** in the exact same row right next to `Open Profile` (`:309–316`) and `Pedigree / Print` (`:317–326`).
- One tap immediately runs `await onArchiveAnimal(activeAnimal.id)` and advances the queue to the next animal — **zero confirmation prompt and zero Undo toast** (only `commitBenchEntry` uses `undoToast` at `BenchScreen.tsx:615–661`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Check `onArchiveAnimal` caller on full repo (`A3-5`) to see if an unarchive/undo token already exists; either wire `UndoToastBanner` with 12–15s pauseable undo, add `ConfirmDeletePrompt` (adapted for Archive), or move it into an overflow / secondary row.

---

## FIX-008 — Concrete `Bench` / `WeightField` / `QuickSnapPhotoButton` Mobile Input & Styling Defects

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division B sweep (2026-12-30) — cross-linked: **`IDEA-041`**, **`IDEA-045`**
- **Area:** `src/components/BenchScreen.tsx:94`, `src/components/WeightUnitSelect.tsx:76, 87`, `src/components/bench/BenchEntryCard.tsx:367`, `src/components/speciesDashboard/QuickSnapPhotoButton.tsx:140, 153`

### Exact Defects Observed
1. **`BenchScreen.tsx:94`:** `BenchTableWeightInput` hardcodes `inputMode="text"` regardless of unit — suppressing the phone's numeric keypad even for decimal units (`lbs`, `kg`, `grams`, `lbs_oz`). Compare `WeightUnitSelect.tsx:69`, which correctly uses `inputMode={unit === 'lbs_oz_hash' ? 'text' : 'decimal'}`.
2. **`WeightUnitSelect.tsx:76, 87`:** Both the number input and unit `<select>` carry `basis-full` (forcing the unit dropdown onto a second full-width row even beside ample room) and cramped horizontal padding (`px-1` / `pl-1` = 4px on mobile).
3. **`BenchEntryCard.tsx:367`:** The Weight block uses `p-1 sm:p-4` (only 4px padding on phones), unlike the other three entry cards which use `CLASSES.d` (`p-4`).
4. **`QuickSnapPhotoButton.tsx:140, 153`:** `<p role="alert">{errorMessage}</p>` and `<h2>Attach Photo to Animal</h2>` render with zero typography/color/layout styling classes.

### Notes for When Fixing on Full Repo (`A3-5`)
- Verify `weightUnitSingleSource.test.ts` (noted in `BenchTableMode.tsx:6`) before changing `BenchTableWeightInput` in `BenchScreen.tsx`.
- Verify `WeightField` layout at 390px + 200%/400% zoom before switching `basis-full` to responsive flex sizing.

---

## FIX-009 — Hidden `Calendar` `MonthGrid` Expands to `2,200px` Wide on Phones Under `384px`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division B Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-054`**
- **Area:** `src/components/calendar/MonthGrid.tsx:135` *(hidden module `calendar` — upcoming release)*

### What Should Happen
On a narrow Android phone (e.g., `360px` wide — `< 24rem` / `384px`), the monthly calendar should either fit cleanly inside the viewport, show a stacked/agenda day list, or allow gentle horizontal scrolling across a readable width — never turning a 7-column calendar into a `2,200px`-wide strip.

### What Currently Happens
- `src/components/calendar/MonthGrid.tsx:135` applies: **`min-w-[760px] max-[24rem]:min-w-[2200px]`**.
- Because `24rem` = `384px`, any phone narrower than `384px` (including common `360px` Android phones and split-screen panes!) blows the calendar grid out to **2,200 CSS pixels wide** — over **6× wider than the screen**, making sideways panning and day selection painful.

### Notes for When Fixing on Full Repo (`A3-5`)
- Check `git blame` / any mobile reflow test notes on full repo (`A3-5`) to learn why `max-[24rem]:min-w-[2200px]` was introduced (likely to prevent text truncation inside cells without switching to a mobile Agenda/List view).
- Replace with a mobile-first list/agenda fallback or scrollable week strip below `sm:`/`640px`, keeping the 7-column grid for tablets and laptops.

---

## FIX-010 — `AnimalEditorFooter` Leaks Dead Backup Path (`Hub → System Backup`) & Has Sub-44px Controls

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division B Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-060`**
- **Area:** `src/components/animalEditor/AnimalEditorFooter.tsx:35, 150, 176, 186`

### What Should Happen
1. Backup guidance should name the current **`Import / Export`** room (never an obsolete `"Hub → System Backup"` path).
2. All footer buttons — especially **`Keep editing`** and **`Discard changes`** in the unsaved-changes guard — should meet generous `min-h-[44px]` touch sizing and legible text (`>= 12px` / `text-xs`) on phones and tablets.

### What Currently Happens
- **`AnimalEditorFooter.tsx:35`:** Renders **`"Backups: Hub → System Backup."`** — a dead navigation path leak from before the 3-room contract (`Settings` / `Import / Export` / `Rescue Toolbox`).
- **`AnimalEditorFooter.tsx:186`:** **`Keep editing`** uses **`min-h-[32px]`** even on mobile (`text-[11px]`).
- **`AnimalEditorFooter.tsx:176`:** **`Discard changes`** drops to **`sm:min-h-[32px]`** (`text-[11px]`) on tablets/wider screens.
- **`AnimalEditorFooter.tsx:150`:** **`Delete Animal`** uses **`min-h-[42px]`** (2px shy of the 44px barn-side target floor).

### Notes for When Fixing on Full Repo (`A3-5`)
- Update `:35` to point to **`Import / Export`** (check exact copy consistency with `IDEA-036` and Division P sweep).
- Bump `:150`, `:176`, and `:186` to `min-h-[44px]` and `text-xs` (or `text-sm`), verifying modal footer fit at 360px phone height + open soft keyboard.

---

## FIX-011 — `GeneticsScreen` `Load in Logger` Drops Both `sireId` and `damId`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division C sweep (2026-12-30) — cross-linked: **`IDEA-063`**
- **Area:** `src/components/GeneticsScreen.tsx:38, 49, 252`, `src/components/routes/genetics.tsx:30` *(hidden module `genetics` — upcoming release)*

### What Should Happen
Tapping **`Load in Logger`** from either `GoalFinderPanel` or `ComparisonTableSection` inside **Genetics Lab** should navigate to **`Breeding Lab`** with that chosen Sire and Dam **already pre-selected** in the pairing logger — matching how the same matrix works inside `BreedingLabsPanels.tsx:80` (`handleLoadPairingFromMatrix`).

### What Currently Happens
- Both `GoalFinderPanel.tsx:200` and `ComparisonTableSection.tsx:332` call `onLoadPairingInLogger(sireId, damId)` with the real IDs.
- **`src/components/GeneticsScreen.tsx:252`** silently throws away both arguments: `onLoadPairingInLogger={() => onOpenBreeding()}`.
- **`src/components/routes/genetics.tsx:30`** only defines `onOpenBreeding={() => navigate('breeding')}` with no pending-pairing handoff.

### Notes for When Fixing on Full Repo (`A3-5`)
- Pass `(sireId, damId)` through `onOpenBreeding` / `store` pending-pairing state (matching the `BreedingLabsPanels` handoff pattern — verify packed store shape on full repo `A3-5`).

---

## FIX-012 — Hardcoded `"Add Rabbit"` Button Inside Multi-Species `GeneticsScreen` & `PairingComparisonMatrix`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division C sweep (2026-12-30) — cross-linked: **`IDEA-063`**, **Division L**
- **Area:** `src/components/GeneticsScreen.tsx:193`, `src/components/pairingComparisonMatrix/PairingComparisonMatrix.tsx:287`

### What Should Happen
Empty-state add buttons should use the active species name (e.g., `Add {speciesProfile.name}` — `"Add Goat"`, `"Add Rabbit"`, etc.) and meet `min-h-11` (`44px`) touch sizing.

### What Currently Happens
- `GeneticsScreen.tsx:193` renders literal **`Add Rabbit`** (`min-h-[34px]`) even when viewing Goats or any other species.
- `PairingComparisonMatrix.tsx:287` renders literal **`Add Rabbit`** (`min-h-[34px]`) even when viewing Goats or any other species.

### Notes for When Fixing on Full Repo (`A3-5`)
- Replace both literal labels with `Add ${speciesProfile.name}` (keeping `onAddRabbit ?? onAddAnimal` prop alias intact if needed for caller compatibility) and bump to `min-h-11`.

---

## FIX-013 — Garbled Hint Sentence & Rabbit-Isms in `PedigreeControlsPanel`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division C sweep (2026-12-30) — cross-linked: **`IDEA-062`**, **Division L**
- **Area:** `src/components/pedigree/PedigreeControlsPanel.tsx:536`

### What Should Happen
A clean, plain-English, species-aware sentence telling keepers how to set an animal's own parents (using `speciesProfile.offspringLabel` / species birth term rather than rabbit-only `"kits"` and `"kindling"`).

### What Currently Happens
- **`PedigreeControlsPanel.tsx:536`** renders:
  `Set an animal's own parents in Herd → the animal → Edit → Parents → {parentLabels.sire} / {parentLabels.dam} → Save {speciesProfile.name} "More details (optional) — genetics, registry numbers and notes"; a logged breeding fills the parents of the kits it creates at kindling, never the adult's own.`
- `Save {speciesProfile.name}` runs straight into the quoted section title with **no punctuation or word between them**, and `"kits"` / `"kindling"` are hardcoded for all species.

### Notes for When Fixing on Full Repo (`A3-5`)
- Clean up the copy to match the actual `AnimalEditor` section name (verify current editor heading on full repo `A3-5`) and use species-aware offspring/birth wording.

---

## FIX-014 — `Assign Parent` Dialog Hides Search Box Unless `Include Archived` Is Checked

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division C sweep (2026-12-30) — cross-linked: **`IDEA-067`**
- **Area:** `src/components/pedigree/PedigreeLinkParentDialog.tsx:139–155`, `src/components/pedigree/usePedigreeDialogs.ts:250`

### What Should Happen
Keepers linking a parent from a large active herd should be able to **search immediately** without having to check `Include Archived` first.

### What Currently Happens
- **`PedigreeLinkParentDialog.tsx:139`** gates the entire search `<input>` behind `{includeArchivedInLink && (...)}`.
- **`usePedigreeDialogs.ts:250`** returns unfiltered `base` whenever `!includeArchivedInLink`, ignoring `linkSearchQuery` completely.
- Any breeder with 30+ active bucks/does cannot search by name, tattoo, or breed unless they first enable archived animals.

### Notes for When Fixing on Full Repo (`A3-5`)
- Show the search box unconditionally (or whenever `allSafeLinkCandidates.length > 6`) and remove the `if (!includeArchivedInLink) return base;` early return in `usePedigreeDialogs.ts:250`.

---

## FIX-015 — Hidden `Growth & Survival Lab` Route Never Passes `onOpenBreedingOutcome` (`Log / Edit Litter Weights` Is Dead)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D sweep (2026-12-30) — cross-linked: **`IDEA-080`**
- **Area:** `src/components/routes/growth.tsx:23–33`, `src/components/GrowthAndSurvivalScreen.tsx:69–76` *(hidden module `growth` — upcoming release)*

### What Should Happen
When a keeper opens a parent's litter drilldown inside the dedicated **Growth & Survival Lab** screen (`growth` route), the **`Log / Edit Litter Weights`** button (`GrowthSurvivalPanels.tsx:472–480`) should appear and let them jump straight into logging or editing that litter's weight milestones.

### What Currently Happens
- `GrowthAndSurvivalLab.tsx:78` declares optional `onOpenBreedingOutcome?: (record: BreedingRecord) => void`, and `GrowthSurvivalPanels.tsx:472–480` conditionally renders **`Log / Edit Litter Weights`** only when that prop is passed.
- **`src/components/GrowthAndSurvivalScreen.tsx:69–76`** neither accepts nor passes `onOpenBreedingOutcome`.
- **`src/components/routes/growth.tsx:23–33`** never supplies `onOpenBreedingOutcome` either.
- Result: the entire quick-log bridge inside the standalone Growth & Survival Lab screen is silently hidden/dead!

### Notes for When Fixing on Full Repo (`A3-5`)
- Either navigate to `breeding` with a pending outcome record ID (matching the `handleLoadPairingFromMatrix` pattern) or mount `LitterOutcomeModal` / lightweight milestone drawer directly inside the `growth` route.

---

## FIX-016 — `Rebreed` Button Ignores the Keeper's Saved Rest-Window Preset

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D sweep (2026-12-30) — cross-linked: **`IDEA-075`**
- **Area:** `src/components/breeding/useBreedingBindings.tsx:567` vs. `src/components/breeding/PairingLoggerSection.tsx:187–196` & `src/components/herd/ParentScorecardCard.tsx:46`

### What Should Happen
Pressing **`Rebreed`** on a past litter row should evaluate the dam's rest status using the **same rest window** the keeper picked in `PairingLoggerSection` (and sees on `ParentScorecardCard`) via `loadRestWindowDays(speciesProfile.name)`.

### What Currently Happens
- `PairingLoggerSection.tsx:187–196` lets keepers choose a rest window preset (`saveRestWindowDays`) and displays `Rested` / `Resting` using `loadRestWindowDays(speciesProfile.name)`.
- `ParentScorecardCard.tsx:46` also reads `loadRestWindowDays(speciesKey)`.
- **`useBreedingBindings.tsx:567`** (`handleRebreedPair`) ignores `loadRestWindowDays` completely and passes **`damRestDays: effectiveSchedule.profile.rebreedDaysAfterBirth`**!
- Keepers who customize their rest window get contradictory `"Rested"` / `"Resting"` messages between the ledger `Rebreed` button and the dam rest indicator right above it.

### Notes for When Fixing on Full Repo (`A3-5`)
- Verify packed `src/domain/breedingRestWindow.ts` & `src/domain/rebreedPrefill.ts` on full repo (`A3-5`), then align `handleRebreedPair` to read `loadRestWindowDays(speciesProfile.name)` (falling back to `effectiveSchedule.profile.rebreedDaysAfterBirth` only when unset).

---

## FIX-017 — `LitterOutcomeModal` Auto-Flips Status to `Born` on Open & Guesses Alternating `Male` / `Female` Newborn Sexes

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D sweep (2026-12-30) — cross-linked: **`IDEA-075`**, **`IDEA-077`**
- **Area:** `src/components/breeding/useBreedingOutcomeModal.ts:277, 286`

### What Should Happen
1. Opening `Record births / counts` on a **`Bred`** or **`Palpated Positive`** record should keep its **current status** until the keeper explicitly chooses `Born` / `Weaned` / `Missed` (so editing notes, ultrasound scans, or foster info never accidentally pretends a birth happened).
2. Newly generated placeholder offspring rows should default to **`Unknown`** sex (never randomly guessing `Male`/`Female` for unsexed newborns!).

### What Currently Happens
- **`useBreedingOutcomeModal.ts:286`:** `setOutStatus(rec.status === 'Bred' || rec.status === 'Palpated Positive' ? 'Born' : rec.status)` silently flips pregnant/bred records to **`Born`** on open.
- **`useBreedingOutcomeModal.ts:277`:** `sex: i % 2 === 0 ? 'Male' : 'Female'` fabricates alternating sexes for every new kit row — polluting Herd sex filters and the **`Growout Space Estimate`** (`LitterOutcomeGrowoutPanel`) with fake data!

### Notes for When Fixing on Full Repo (`A3-5`)
- Verify whether any unit tests or keeper walks rely on auto-flipping to `'Born'` or alternating `'Male'`/`'Female'` drafts; update them alongside defaulting new drafts to `'Unknown'` (or keeping `'Born'` only when triggered from a `"Record Birth"` quick-checkoff action).

---

## FIX-018 — `TaskCheckoffTray` Duplicate `Cancel`/`Dismiss` Buttons, Sub-44px Birth Tray & Hardcoded `kits`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D sweep (2026-12-30) — cross-linked: **`IDEA-075`**, **`IDEA-084`**
- **Area:** `src/components/speciesDashboard/TaskCheckoffTray.tsx:21, 123–138, 232, 246, 324, 374, 381`

### What Should Happen
1. The palpation prompt should have **one** clear cancel button (not two identical `Cancel` + `Dismiss` buttons).
2. `BirthCheckoffTray` inputs and buttons should match `WeaningTray`'s **`min-h-[44px]`** barn-side sizing.
3. `WeaningTray` should use `speciesProfile.offspringLabel` (pluralized) instead of hardcoded **`kits`**.

### What Currently Happens
- **`TaskCheckoffTray.tsx:123–138`:** Renders **`Cancel`** AND **`Dismiss`** side-by-side, both wired identically to `onCancelPalpationChoice`.
- **`TaskCheckoffTray.tsx:21, 324, 374, 381`:** `BirthCheckoffTray` uses `min-h-[36px]` inputs and **`min-h-[34px]`** `Cancel` / `Save & Complete` buttons (while `WeaningTray` above it uses `min-h-[44px]`).
- **`TaskCheckoffTray.tsx:232, 246`:** Hardcodes **`Weaned (kits)`** and **`Enter 0 if no kits were weaned.`** for all species.

### Notes for When Fixing on Full Repo (`A3-5`)
- Remove the duplicate `Dismiss` button, raise `BirthCheckoffTray` inputs/buttons to `min-h-[44px]`, and pass `offspringLabelPlural` into `WeaningTray`.

---

## FIX-019 — Hardcoded Rabbit-Isms, Missing Ultrasound Due Date & Sub-44px Controls Across Breeding & Profile Views

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D sweep (2026-12-30) — cross-linked: **`IDEA-075`**, **`IDEA-079`**, **`IDEA-080`**, **`IDEA-082`**, **Division L**
- **Area:** Multiple breeding, growth, and animal-profile components listed below

### Exact Defects Observed
1. **`src/components/herd/animalProfile/AnimalProfileBreeding.tsx:68, 86, 87`:**
   - `:68` hardcodes **`Kindling:`** instead of `speciesProfile.birthEventLabel` and ignores `breed.ultrasoundProjectedDueIso`.
   - `:86` **`Open breeding`** button calls `onStartBreedingForAnimal(activeAnimal.id)` (starts a *new* pairing rather than opening that breeding record!), and uses `min-h-[36px]` (`:87`) / `min-h-[40px]` (`:38`).
2. **Hardcoded `"kit"` / `"kits"` / `"Kindling"` in multi-species breeding views:**
   - `src/components/breeding/BreedingLedgerSection.tsx:239, 259, 282, 300, 309` (`kit`, `kits in the herd`, `Add weaned kits to the herd`, `weaned kit`)
   - `src/components/breeding/litterOutcome/LitterOutcomeModal.tsx:291` (`aria-label="Close Update Kindling dialog"`)
   - `src/components/breeding/litterOutcome/LitterOutcomeHerdToggle.tsx:47, 48, 59, 61, 62, 63, 72, 78` (`kits`, `kit record`)
   - `src/components/breeding/litterOutcome/LitterOutcomeOffspringPanel.tsx:380` (`joins the Herd as <strong>Kit</strong>`)
   - `src/components/breeding/litterOutcome/LitterOutcomeFooter.tsx:61` (`aria-label="No kits at all?"`)
   - `src/components/breeding/useBreedingOutcomeModal.ts:276` (hardcoded `-K${i}` placeholder tattoo suffix)
3. **`src/components/breeding/GrowthChartPlot.tsx:141`:** ADG Y-axis tick hardcodes **`g/d`** regardless of the keeper's active weight unit (`lbs_oz`, `lbs`, `oz`), contradicting `:409` (`formatRateOfGain(..., unit)`).
4. **`src/components/speciesDashboard/SpeciesBreedingsBlock.tsx:123–125, 154`:** Omits `ultrasoundProjectedDueIso` & `ultrasoundResult` (unlike `BreedingLedgerSection.tsx:218–222`) and uses **`min-h-[32px]`** on `Shift {staleCount} Post-Birth Task(s)`.
5. **Sub-44px breeding controls (spot-logged alongside `IDEA-077`, `IDEA-080`, `IDEA-083`):**
   - `BreedingScreen.tsx:373` (`min-h-[30px]` cert note input)
   - `LitterMilestonesPanel.tsx:79, 92, 146, 165` (`min-h-[28px]` / `min-h-[34px]`)
   - `LitterOutcomeOffspringPanel.tsx:316, 329, 444` (`min-h-[34px]` / `min-h-[36px]`)
   - `LitterOutcomeFooter.tsx:76, 87, 102, 115, 123` (`min-h-[36px]` / `min-h-[40px]`)
   - `BreedingCalendarPanelPart1.tsx:49, 60, 72, 81, 95, 109` (`min-h-[34px]` / `min-h-[36px]`)
   - `GrowthChartPlot.tsx:118`, `GrowthSurvivalTab.tsx:561`, `GrowthAnimalPicker.tsx:184` (`min-h-[34px]` `Open Herd`)

### Notes for When Fixing on Full Repo (`A3-5`)
- Split into small focused patches (profile deep-link, offspring/birth-event wording sweep, ADG Y-axis unit fix, `44px` tap-target bump) and double-check `AnimalProfileBreeding` against Division L multi-species naming.
- *Cross-linked follow-up detail (bundle with the matching bug, do not double-fix):* `LitterOutcomeHerdToggle` / `LitterOutcomeOffspringPanel` / `LitterOutcomeFooter` → **`FIX-030`**; `GrowthSurvivalTab:561`, `GrowthAnimalPicker:184` & `SpeciesBreedingsBlock:154` → **`FIX-031`** (and `SurvivalParentPerformancePanel` / `LitterMilestonesPanel` → **`FIX-027`**); `BreedingCalendarPanelPart1:49–109` → **`FIX-032`**.

---

## FIX-020 — Switching Species Silently Wipes Saved Pairing Drafts on the Destination Species

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-077`**, **`IDEA-088`**
- **Area:** `src/components/breeding/useBreedingBindings.tsx:198–235, 277–283`

### What Should Happen
Half-typed breeding pairing drafts saved per species (`breeding-logger:<restore>|<species>`) should restore cleanly when switching species (e.g., Rabbit → Goat) and never be erased until the keeper submits or explicitly clears them.

### What Currently Happens
- `breedingDraftKey` includes `speciesProfile.name` (`useBreedingBindings.tsx:198`).
- The restore `useEffect` (`:201–224`) runs **only once on mount** (`[]` deps + `breedingDraftCheckedRef.current = true`).
- When the keeper switches species, `useSpeciesReset` (`:277–283`) clears `sireId`/`damId`/`quickSireName`/`quickDamName`/`notes`.
- The save `useEffect` (`:225–235`) then re-runs with the **new** species' `breedingDraftKey` and all-blank fields, hitting **`clearFormDraft(breedingDraftKey)`** (`:228`) and silently deleting any saved draft on the destination species without ever restoring it!

### Notes for When Fixing on Full Repo (`A3-5`)
- Re-key the restore guard by `breedingDraftKey` (tracking the last hydrated key in a ref) and pause clearing/writing until the new species key has been checked.

---

## FIX-021 — `preselectedGrowthAnimalIds` Drops Sires (`Male`), Only Preselecting Dams (`Female`)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-082`**, **`IDEA-088`**
- **Area:** `src/components/breeding/useBreedingBindings.tsx:286–296`

### What Should Happen
Sending a single animal into `BreedingScreen` via `preselectedGrowthAnimalIds` should preselect **either** a dam (`Female`) **or** a sire (`Male`) and scroll to the pairing logger.

### What Currently Happens
- `useBreedingBindings.tsx:289` checks only **`if (target && target.sex === 'Female')`**, then calls `onConsumePreselectedGrowthAnimalIds?.()` unconditionally (`:295`).
- Any single `Male` animal passed in is silently dropped with no message.

### Notes for When Fixing on Full Repo (`A3-5`)
- Handle `target.sex === 'Male'` symmetrically (`setQuickAddSire(false)`, `setSireId(target.id)`, expand `includeArchivedParents` if needed, `scrollLoggerIntoView()`).

---

## FIX-022 — Breeding Ledger Rows Cannot Open the Pairing Editor (`loadPairingIntoLogger` Unreachable on `/breeding`)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-088`**
- **Area:** `src/components/breeding/BreedingLedgerSection.tsx:327–418`, `src/components/breeding/useBreedingBindings.tsx:298–351`

### What Should Happen
From any row in the Breeding Ledger, keepers should be able to edit the pairing's core details (sire/dam, bred date, initial status, service fee, notes) — not just birth outcomes or delete/rebreed.

### What Currently Happens
- `loadPairingIntoLogger` (`useBreedingBindings.tsx:298–317`) is fully implemented (complete with `_rev` conflict guard and `Cancel edit` banner in `PairingLoggerSection.tsx:328–344`).
- Grep confirmed **`BreedingLedgerSection.tsx` never receives or calls it** — the only caller in `src/` is `SpeciesDashboardHubView.tsx:115` via `EDIT_PAIRING_SESSION_KEY`.
- Result: on `/breeding`, a keeper who mistyped a breeding date or picked the wrong buck must delete the entire pairing (and its linked tasks) and re-enter it!

### Notes for When Fixing on Full Repo (`A3-5`)
- Pass `loadPairingIntoLogger` into `BreedingLedgerSection` and add a calm `min-h-[44px]` **`Edit details`** action (scrolling to `#pl`).

---

## FIX-023 — `KindlingCsvImportCard` Label/Size Drift, `BreedingCalendarPanelPart2/3` Sub-44px + UTC Clock & Ledger Layout Quirks

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-004`**, **`IDEA-085`**, **`IDEA-090`**, **`IDEA-092`**, **`IDEA-095`**
- **Area:** `src/components/breeding/KindlingCsvImportCard.tsx:153, 239, 241`, `src/components/breedingCalendar/BreedingCalendarPanelPart2.tsx:25`, `src/components/breedingCalendar/BreedingCalendarPanelPart3.tsx:33, 43, 64, 78, 92, 110, 139, 145, 181, 190, 199, 204, 231`, `src/components/breeding/BreedingLedgerSection.tsx:101, 248`

### Exact Defects Observed
1. **`KindlingCsvImportCard.tsx:239, 241`:** Another **`Open Recovery & Backups`** label drift (reinforces `FIX-004`!) plus **`sm:min-h-[30px]`** sub-44px desktop/tablet button and `"from Exporters"` jargon (`:153`).
2. **`BreedingCalendarPanelPart2.tsx:25`:** `No thanks` weather prompt button uses **`min-h-[32px]`**.
3. **`BreedingCalendarPanelPart3.tsx`:**
   - `:33, 43` expose raw vendor name `(Open-Meteo)` in the main drawer heading.
   - `:231` prints raw **`UTC`** timestamp (`Updated ... UTC`) instead of local readable time.
   - `:64, 78, 92, 110, 139, 145, 181, 190, 199, 204` use **`min-h-[32px]`** / **`min-h-[36px]`** / **`sm:min-h-[36px]`** controls and inputs.
4. **`BreedingLedgerSection.tsx:101, 248`:**
   - `:101` search wrapper uses `flex-1 basis-full sm:w-56` (missing `sm:basis-auto`), forcing the search input onto its own full row on wide screens.
   - `:248` renders raw lowercase enum text **`Fee earned:`** / **`Fee paid:`** instead of plain labels (`Stud fee earned:` / `Service fee paid:`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Bundle with the `FIX-004` / `FIX-019` label and `44px` tap-target sweeps; format `weatherBundle.fetchedAtIso` in the user's local timezone.

---

## FIX-024 — Reopening `LitterOutcomeModal` Silently Resets `Add Kits to Herd` to `true` (+ 5 Hardcoded `16`-Kit Cap Sites)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-089`**
- **Area:** `src/components/breeding/useBreedingOutcomeModal.ts:105, 158, 320, 358–366, 407`, `src/components/breeding/BreedingLedgerSection.tsx:196`, `src/components/breeding/litterOutcome/LitterOutcomeModal.tsx:167`

### What Should Happen
1. If a keeper deliberately unchecked `Add to herd` to track a litter as **totals only** (common for commercial/meat litters), reopening that litter to log a 21-day weight or note should **not** silently turn herd-record creation back ON.
2. Large litters (`> 16` young) should never be silently truncated without telling the keeper.

### What Currently Happens
- **`useBreedingOutcomeModal.ts:320`** unconditionally runs **`setOutAddKitsToHerd(true)`** every time the modal opens, causing `:365` to regenerate offspring review drafts and `:408, 458` to submit `registerJuniorCount: survivorKits` when the keeper clicks Save — creating unwanted animal records unless they spot and uncheck it again!
- Grep confirmed **5 silent `Math.min(16, ...)` cap sites**: `useBreedingOutcomeModal.ts:105, 158, 407`, `BreedingLedgerSection.tsx:196`, and `LitterOutcomeModal.tsx:167`.

### Notes for When Fixing on Full Repo (`A3-5`)
- Add a persisted flag on `BreedingRecord` (or derive cautiously when `existingLitterKits.length === 0 && actualBirthDateIso && liveCount > 0`) — verify packed `src/domain/models` & `litterKitCount.ts` on full repo (`A3-5`). Also verify whether negative `fosteredCount` at `useBreedingOutcomeModal.ts:449` is intentionally used for foster-OUT in packed `fosterPairing.ts`.

---

## FIX-025 — Empty ADG Chart Frame With Single Weight Point, Missing `autoCorrect="off"`, & Micro-Text / Hover-Only Growth Units

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-094`**, **`IDEA-096`**
- **Area:** `src/components/breeding/GrowthChartPlot.tsx:97–124, 288–301`, `src/components/breeding/GrowthSurvivalPanels.tsx:44–46, 100, 106, 225, 245`, `src/components/breeding/PairingLoggerSection.tsx:241, 247–248, 388–396, 444–452, 538–545, 617–624`

### Exact Defects Observed
1. **`GrowthChartPlot.tsx:97–124, 288–301`:** When an animal has only **1 weight point**, `plottedSeries.every((s) => s.points.length === 0)` is `false`, so in **`ADG` mode** (which filters to `segmentAdgGramsPerDay !== null` at `:295`), the chart skips the empty state and renders **blank axes with zero dots or explanation**.
2. **`GrowthSurvivalPanels.tsx:100, 106, 225, 245`:**
   - `:225` adds `max-[13rem]:text-[9px]` tiny micro-text on very narrow views.
   - `:44–46, 100, 106, 245` keep the alternate unit (e.g. `g/d` vs `oz/d`) solely in hover **`title="..."`**, invisible on touch phones.
3. **`PairingLoggerSection.tsx:388–396, 444–452, 617–624`:** Quick-typed parent names and breeding notes omit **`autoCorrect="off"`** (unlike `QuickJumpDialog`), letting swipe/voice typing mangle tattoos or herd names; `:538–545` uses raw `type="date"` (links to `IDEA-053`); and `:247–248` uses `"check your device storage"` wording.

### Notes for When Fixing on Full Repo (`A3-5`)
- Update `GrowthChartPlot`'s empty check to inspect `chartMode`-filtered points (showing *"Add a second weight check to calculate daily gain"* in ADG mode). Add `autoCorrect="off"` on quick parent inputs and bump narrow text floor in `GrowthSurvivalPanels`.

---

## FIX-026 — `LitterOutcomeCountsPanel` iPhone Missing Minus Key (Foster-OUT Blocked!), `grid-cols-4` Crush & Sub-44px Date/Scan Fields

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 3 sweep (2026-12-30) — cross-linked: **`IDEA-097`**, **`IDEA-098`**
- **Area:** `src/components/breeding/litterOutcome/LitterOutcomeCountsPanel.tsx:69, 103, 108, 157, 173, 197, 208`, `src/components/breeding/litterOutcome/LitterOutcomeDateFields.tsx:82, 100, 116, 125, 167, 175`

### What Should Happen
1. Keepers on **iPhone 15 / iOS Safari** must be able to record **foster-OUT** counts effortlessly without hunting for a missing `−` key.
2. All 4 count fields should sit cleanly in a **`grid-cols-2 sm:grid-cols-4`** layout at `min-h-[44px]`.

### What Currently Happens
- **`LitterOutcomeCountsPanel.tsx:103, 108`:** Labels the field **`(use + for in, − for out)`** while setting **`inputMode="numeric"`** on `<input type="number">` — **iOS Safari's numeric keypad has NO minus (`−`) button**, blocking foster-OUT entry on iPhones!
- **`LitterOutcomeCountsPanel.tsx:69`:** Uses **`grid-cols-4`** at all widths (no `grid-cols-2 sm:grid-cols-4`), crushing all 4 inputs and labels into ~75px columns on narrow phones.
- **`LitterOutcomeCountsPanel.tsx:173, 197`** use **`min-h-[38px]`**, **`LitterOutcomeDateFields.tsx:100, 125, 175`** use **`min-h-[40px]`**, and `:116, 167` / `:157, 208` use raw `type="date"` (links to `IDEA-053`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Replace signed entry with a clean **`Foster In (+)` / `Foster Out (−)`** toggle + positive integer input (`IDEA-097`), change `:69` to `grid-cols-2 sm:grid-cols-4`, and bump all inputs/selects to `min-h-[44px]`.

---

## FIX-027 — `SurvivalParentPerformancePanel` Hardcoded `3w/6w/8w` Columns + `nowrap` Names & Tiny `LitterMilestonesPanel` Toggle

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 3 sweep (2026-12-30) — cross-linked: **`IDEA-080`**, **`IDEA-081`**, **`IDEA-098`**
- **Area:** `src/components/breeding/GrowthSurvivalPanels.tsx:346–348, 385`, `src/components/breeding/litterOutcome/LitterMilestonesPanel.tsx:107, 151, 181–195`

### Exact Defects Observed
1. **`GrowthSurvivalPanels.tsx:346–348`:** Table headers hardcode **`3w Avg` / `6w Avg` / `8w Avg`** for all species (rabbit-only milestones).
2. **`GrowthSurvivalPanels.tsx:385`:** Inline `style={{ whiteSpace: 'nowrap' }}` on parent-name buttons forces long registered names to widen the entire table sideways unnecessarily.
3. **`LitterMilestonesPanel.tsx:181–195`:** The **`Input: Total Litter / Avg per <offspring>`** switch is a bare underlined `<button>` (~16px tall, no padding or border) — very hard to tap with barn gloves! Also `:151` hardcodes `max={50}`, and `:107` hides the column labels (`aria-hidden="true"`) from screen readers.

### Notes for When Fixing on Full Repo (`A3-5`)
- Bump the `Total / Avg` mode switch to a `min-h-[44px]` segmented button pair, add real field labels per milestone row on phones, allow wrapping parent names, and drive `3w/6w/8w` labels from `speciesProfile`.

---

## FIX-028 — Raw `YYYY-MM` in `NestboxPlannerStrip`, Hardcoded `"nestbox"` Warning & Crammed Error Slot in `LitterOutcomeDateFields`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 3 sweep (2026-12-30) — cross-linked: **`IDEA-079`**, **`IDEA-099`**
- **Area:** `src/components/breeding/NestboxPlannerStrip.tsx:83, 87`, `src/components/breeding/litterOutcome/LitterOutcomeDateFields.tsx:145–157, 190, 214`

### Exact Defects Observed
1. **`NestboxPlannerStrip.tsx:83, 87`:** Renders raw **`2026-12`** (`Nestboxes Needed This Month (2026-12)` / `No active breedings due in 2026-12.`) instead of readable **`December 2026`**, and hardcodes `"Nestboxes"` for all species.
2. **`LitterOutcomeDateFields.tsx:214`:** `Missed` cleanup warning hardcodes **`nestbox`** for every species.
3. **`LitterOutcomeDateFields.tsx:145–157`:** Renders the catch-all **`outConflictError`** (tattoo clashes, save failures, storage-full errors!) *inside the half-width `Birth Date` grid column* instead of spanning full-width cleanly above the Save button.
4. **`LitterOutcomeDateFields.tsx:190`:** Post-birth task-shift checkbox `<label>` lacks `min-h-[44px]`.

### Notes for When Fixing on Full Repo (`A3-5`)
- Format `yearMonth` using local month/year name, move `outConflictError` to a full-width `role="alert"` strip above the footer, neutralize `"nestbox"`, and add `min-h-[44px]`.

---

## FIX-029 — Async `FosterPairSection` Mount Race Can Overwrite Typed Notes & Hardcoded 10-Day Nurse-Dam Limit

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 3 sweep (2026-12-30) — cross-linked: **`IDEA-076`**, **`IDEA-097`**
- **Area:** `src/components/breeding/litterOutcome/FosterPairSection.tsx:55–60, 129–133`

### What Should Happen
1. Opening a litter outcome modal and immediately typing into the **Notes** box should **never** get overwritten when a lazily imported helper chunk finishes loading!
2. Keepers fostering an orphan onto a mother whose litter is slightly older than 10 days (or hand-raising) should be able to widen the candidate list calmly.

### What Currently Happens
- **`FosterPairSection.tsx:55–60`** is loaded via dynamic `import()` (`:9–10`) and runs **`setOutNotes(stripFosterPairNote(raw))`** on mount — *even when `fosteredDelta === 0`* (before `:105` returns `null`)! On slower/older phones or cold offline loads, a keeper who begins typing in `Notes` before the chunk finishes arrives gets their typed notes **silently wiped and replaced** by `editingRecord.notes`!
- **`FosterPairSection.tsx:131`** locks eligible foster mothers to **`within 10 days of this litter date`** with no override toggle.

### Notes for When Fixing on Full Repo (`A3-5`)
- Perform `stripFosterPairNote` / `parseFosterPairNote` **synchronously** when `openOutcomeModal` runs (or guard `setOutNotes` so it never overwrites dirty user edits!), and add an optional `"Show wider window"` toggle on the nurse-dam picker.

---

## FIX-030 — Duplicate `outConflictError`, 3-Row Name Textareas, Voice-Hostile `"override"` Gate & Hardcoded `"Kit"` / `"kits"`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 4 sweep (2026-12-30) — cross-linked: **`FIX-028`**, **`IDEA-102`**
- **Area:** `src/components/breeding/litterOutcome/LitterOutcomeOffspringPanel.tsx:134, 212–223, 299–329, 380, 391–461`, `src/components/breeding/litterOutcome/LitterOutcomeHerdToggle.tsx:47–48, 59–74`, `src/components/breeding/litterOutcome/LitterOutcomeFooter.tsx:61, 65, 76, 87, 89, 102, 115, 123`

### Exact Defects Observed
1. **Duplicate error rendering (`LitterOutcomeOffspringPanel.tsx:450–461`):** Renders `outConflictError` a *second* time whenever `outOffspringDrafts.length > 0` (already shown inside the half-width `Birth Date` column at `LitterOutcomeDateFields.tsx:145–157` — **`FIX-028`**).
2. **Cramped / oversized offspring row inputs:** `LitterOutcomeOffspringPanel.tsx:299–306` uses a **3-row `<textarea>`** for every offspring's **Name** (bloating phone scroll on 8–12 young!), while `:316` tattoo input & `:329` sex select drop to **`min-h-[34px]`**, `:444` override input is **`min-h-[36px]`**, `:134` `Go to the Herd page` is **`min-h-[40px]`**, and `:212–223` / `:307–321` omit **`autoCorrect="off"`**.
3. **Voice/swipe-hostile duplicate-ID gate (`:391–448`):** Requires typing the literal English word **`override`** (`"Type override to confirm"`) instead of a `44px` checkbox confirmation.
4. **Hardcoded rabbit wording across three outcome sub-panels:** `LitterOutcomeOffspringPanel.tsx:380` hardcodes **`as Kit`** for every species; `LitterOutcomeHerdToggle.tsx:47–48, 59–74` hardcodes **`kits` / `kit`** everywhere; `LitterOutcomeFooter.tsx:61, 65, 89` hardcodes `aria-label="No kits at all?"` (plus `min-h-[36px]` confirm buttons at `:76, 87` and `min-h-[40px]` footer actions at `:102, 115, 123`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Render `outConflictError` **once** full-width above the footer (`FIX-028`), swap Name `<textarea>` to a single-line `min-h-[44px]` input, bump all controls to `min-h-[44px]`, replace literal `"override"` typing with a plain checkbox + reason, and use `speciesProfile.offspringLabel` / `pluralizeSpeciesLabel` everywhere.

---

## FIX-031 — Color-Only Survival Curves, Incomplete Season Point Readout, `SpeciesBreedingsBlock` Naive Plural & `GrowthAnimalPicker` Gaps

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 4 sweep (2026-12-30) — cross-linked: **`FIX-027`**, **`IDEA-080`**, **`IDEA-081`**, **`IDEA-103`**
- **Area:** `src/components/breeding/GrowthSurvivalTab.tsx:309, 391–427, 515–547, 561`, `src/components/breeding/GrowthAnimalPicker.tsx:137–144, 184, 239`, `src/components/speciesDashboard/SpeciesBreedingsBlock.tsx:127, 130, 154`

### Exact Defects Observed
1. **Color-only survival chart lines (`GrowthSurvivalTab.tsx:391–427`):** `Live Birth %` and `Weaning Survival %` differ solely by stroke color (sage vs. terracotta, no dashed/solid or circle/square marker difference).
2. **Incomplete season readout (`GrowthSurvivalTab.tsx:515–547`):** Tapping a season point prints `8w Avg` only — dropping `3w` and `6w` even though `InspectedSeasonPoint` (`:45–47`) already holds them — and omits `aria-live="polite"`.
3. **Hardcoded `3w · 6w · 8w` labels (`GrowthSurvivalTab.tsx:309, 535`):** Same rabbit-only milestone leak as `FIX-027`.
4. **`GrowthAnimalPicker.tsx:137–144, 239`:** Search input omits `autoCorrect="off"`, and empty-weight rows show cryptic **`No wt`** *(and `:184` + `GrowthSurvivalTab.tsx:561` `Open Herd` remain `min-h-[34px]`, already flagged in `IDEA-080`)*.
5. **`SpeciesBreedingsBlock.tsx:127, 130, 154`:** Naively appends **`s`** (`${speciesProfile.offspringLabel.toLowerCase()}s`) instead of calling `pluralizeSpeciesLabel`, and **`Shift Post-Birth Task(s)`** (`:154`) is **`min-h-[32px]`**.

### Notes for When Fixing on Full Repo (`A3-5`)
- Add dash/marker encoding + `aria-live="polite"` full-milestone readout in `GrowthSurvivalTab`, use `pluralizeSpeciesLabel` + `min-h-[44px]` in `SpeciesBreedingsBlock`, add `autoCorrect="off"` + plain `"No weight"` in `GrowthAnimalPicker`.

---

## FIX-032 — Hidden `SchedulerGantt` Touch/Jargon Gaps & `BreedingCalendarPanelPart1` Sub-44px Header Controls

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division D Pass 4 sweep (2026-12-30) — cross-linked: **`IDEA-054`**, **`FIX-023`**, **`IDEA-103`**
- **Area:** `src/components/schedulerGantt/SchedulerGanttImplementation.tsx:551–583, 603–680, 766–804, 830`, `src/components/schedulerGantt/SchedulerGanttChart.tsx:64, 87, 104, 113, 237–242`, `src/components/breedingCalendar/BreedingCalendarPanelPart1.tsx:49, 60, 72, 81, 95, 109`

### Exact Defects Observed
1. **`SchedulerGanttImplementation.tsx`:** Toolbar, escalation, inspector, and unscheduled buttons (`:583, 603, 610, 631, 649, 671, 766, 774, 782, 789, 801`) are **`min-h-[30px]`–`[34px]`**, `Schedule Today` (`:830`) is a bare underlined text button, `:559` hardcodes **`nestbox`**, and keeper-facing copy exposes developer jargon (**`Smart Priority Escalation`**, **`Apply Smart Escalations`**, **`LAN P2P Outbox`**). *(Cross-check full P2P/Tasks drawer in Divisions E & K.)*
2. **`SchedulerGanttChart.tsx`:** Combines `min-w-[720px]` sideways scroll (`:64`, previously noted in `IDEA-054`) with an **`8×20px` (`w-2 h-5`)** mouse-only edge resize handle (`:237–239`) and tiny **`text-[9px]` / `text-[10px]`** labels (`:87, 104, 113, 242`).
3. **`BreedingCalendarPanelPart1.tsx`:** Month prev/next arrows (`:49, 60`) are **`min-h-[34px]`** and `Today` / `Moon Phases` / `Holidays` / `Weather` buttons (`:72, 81, 95, 109`) are **`min-h-[36px]`**.

### Notes for When Fixing on Full Repo (`A3-5`)
- Raise all controls to `min-h-[44px]`, replace `8×20px` resize handle with tappable `44px` nudge controls on mobile cards (`IDEA-103`), swap jargon for calm barn English, and keep P2P drawer wording synced with Division K & Division P.

---

## FIX-033 — `AnimalProfileHeader` Hides Entire COI Value When `showShowBreederTerms === false`, Cramped Print Checkbox & Cull Jargon

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 1 sweep (2026-12-30) — cross-linked: **`IDEA-115`**
- **Area:** `src/components/herd/animalProfile/AnimalProfileHeader.tsx:70, 277, 303–320`

### Exact Defects Observed
1. **Blank COI value cell (`AnimalProfileHeader.tsx:303–320`):** When `showShowBreederTerms === false` (beginner / non-show keepers), the label changes to **`Inbreeding`**, yet the entire numeric value block right below it is wrapped inside `{showShowBreederTerms && (...)}` — leaving an **empty cell** under the `Inbreeding` label!
2. **Sub-44px checkbox row (`:277`):** The `Print primary photo on the PDF pedigree` checkbox wrapper omits `min-h-11` / generous tap-target sizing.
3. **Harsh/unexplained jargon (`:70`):** Displays **`Hard cull (terminal)`** / **`Soft cull (to sell)`** without calm plain-language framing.

### Notes for When Fixing on Full Repo (`A3-5`)
- Always render the inbreeding value cell (keeping show-breeder extras behind `showShowBreederTerms`, not the whole number!), bump the photo-print checkbox row to `min-h-11`, and soften cull labels in coordination with **Division P**.

---

## FIX-034 — More Dead `Hub → System Backup` Leaks, Contradictory Delete Copy & Naive Species Plurals

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 1 sweep (2026-12-30) — cross-linked: **`FIX-010`**, **`IDEA-109`**
- **Area:** `src/components/herd/HerdBulkActionBar.tsx:260, 350, 351, 357, 467`, `src/components/animalEditor/DeleteAnimalDialog.tsx:68`, `src/components/herd/herdScreenView/HerdFilterBar.tsx:96–97`

### Exact Defects Observed
1. **Two more dead `Hub → System Backup` navigation leaks (same family as `FIX-010`):**
   - `HerdBulkActionBar.tsx:467`: *"Delete archives these animals and clears photos, weights, care logs, notes and cage. Backups: Hub → System Backup."* — **also contradicts itself** (*"archives"* vs. *"clears photos, weights, care logs, notes and cage"*!).
   - `DeleteAnimalDialog.tsx:68`: *"Hub → System Backup. Delete clears {animalName}'s details..."*
   - *(Note for Division P sweep: `"01 · System Backup"` also appears in `HubNativeRestoreSection.tsx:140, 347`, `useImportExportHubScreenState.ts:247`, `keeperHelpDocumentation.ts:76, 135`, `ImportExportHubScreen.tsx:430`, and `HubBackupPanel.tsx:206`.)*
2. **Naive `+ 's'` plurals:** `HerdBulkActionBar.tsx:260, 350, 351, 357` and `HerdFilterBar.tsx:96–97` naively append `'s'` to `speciesProfile.name`, `maleLabel`, and `femaleLabel` (breaks irregular terms like *ewe/ram*, *does/bucks*, or multi-word names).

### Notes for When Fixing on Full Repo (`A3-5`)
- Point both backup reminders to **`Import / Export`** (verify exact destructive vs. archive behavior on full repo `A3-5` before finalizing the copy at `HerdBulkActionBar.tsx:467`), and swap naive `+ 's'` for `pluralizeSpeciesLabel`.

---

## FIX-035 — Hidden `CalendarScreen` Leaks Hidden `Shows` Module, Drops Clicked Date & Uses Sub-44px Controls + Rabbit-Only Grid Labels

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 1 sweep (2026-12-30) — cross-linked: **`FIX-009`**, **`IDEA-101`**, **`IDEA-113`**
- **Area:** `src/components/calendarScreen/useCalendarScreen.tsx:64, 68`, `src/components/CalendarScreen.tsx:55, 66, 78, 94, 114, 122, 132–134`, `src/components/calendarScreen/CalendarDayPanel.tsx:60, 63, 66, 88`, `src/components/calendarScreen/CalendarAgenda.tsx:31, 34, 37`, `src/components/calendar/MonthGrid.tsx:67–75`

### Exact Defects Observed
1. **Unconditional hidden-module leak:** `useCalendarScreen.tsx:64` computes `showsOpen = isAppRouteEnabled('shows')`, then **line 68 unconditionally puts `{ id: 'shows', label: 'Shows' }` inside `enabledCategories`** (same pattern for `tasksOpen` and `breedingOpen`). `CalendarScreen.tsx:132–134` also unconditionally renders **`Shows: {s.visibleCounts.showCount}`**.
2. **Dropped date on empty-day quick-adds:** `CalendarDayPanel.tsx:60, 63, 66` (`Add Task` / `Add Show` / `Add Breeding`) call `openTask()` / `openShow()` / `openBreeding()` **without passing `selectedCell.dateIso`** — unlike the separate button at `:88`.
3. **Sub-44px touch targets:** `CalendarScreen.tsx:55, 66` (`34px`), `:78, 114, 122` (`36px`), `:94` (`32px`); `CalendarDayPanel.tsx:60, 63, 66` (`min-h-[34px]`); `CalendarAgenda.tsx:31, 34, 37` (`min-h-[34px]`).
4. **Hardcoded rabbit words in shared grid:** `MonthGrid.tsx:67–75` `TASK_SHORT_LABELS` hardcodes **`nestbox`**, **`kindl`**, **`palp`**, and **`Pre-Kindling`**. *(See **`FIX-009`** for `MonthGrid.tsx:135` `2200px` mobile blowup — do not duplicate.)*

### Notes for When Fixing on Full Repo (`A3-5`)
- Gate `enabledCategories` and visible summary counters by `isAppRouteEnabled(...)`, pass `selectedCell.dateIso` to all three empty-day buttons, lift controls to `min-h-[44px]`, and source `TASK_SHORT_LABELS` from species profile / neutral wording.

---

## FIX-036 — `HerdCareJournal` `p-1` Phone Crush, Hardcoded Rabbit BCS Scale, Unexplained Vet Acronyms & Sticky Footer Class

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 1 sweep (2026-12-30) — cross-linked: **`FIX-008`**, **`IDEA-115`**
- **Area:** `src/components/herd/HerdCareJournal.tsx:45, 316, 550, 561, 571, 578, 617`

### Exact Defects Observed
1. **Phone padding crush (`:316`):** Uses **`p-1 sm:p-4`** (4px padding on phones — mirrors `FIX-008` `BenchEntryCard.tsx:367`).
2. **Hardcoded rabbit BCS scale (`:578`):** Prints **`"1–9 scale: 1 = thin, 5 = ideal, 9 = obese"`** for every species even though **line 45 imports `resolveBodyConditionScale`**. *(Confirm species-specific BCS scales with real testers before generalizing — never guess!)*
3. **Unexplained acronyms (`:550, 561, 571`):** Uses **`BCS`**, **`FAMACHA`**, and **`FEC (EPG)`** without brief plain-English hints for beginners.
4. **Suspicious sticky save bar (`:617`):** Uses `className="sticky l z-(--z-sticky) ..."` with no `bottom-0` in the class string. A quick grep of `src/index.css` found no `.l` sticky utility rule — **verify on full repo (`A3-5`)** whether `.l` is defined in another stylesheet or if the bar fails to stick!

### Notes for When Fixing on Full Repo (`A3-5`)
- Change `p-1 sm:p-4` to `p-3 sm:p-4`, wire `resolveBodyConditionScale` into `:578`, add 1-line plain captions inline + a **tappable `"What is BCS?"` explainer** (*owner requirement, 2026-12-30 — never hover-only `title`!*), and fix `:617` to `sticky bottom-0` if `.l` is unstyled.

---

## FIX-037 — `HerdListCardRow` `(in dev)` Leak, Cryptic Carrier Prefixes, `9px` Photo Badge, Unexplained `0/14` COI & Missing `autoCorrect="off"`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 1 sweep (2026-12-30) — cross-linked: **`IDEA-111`**
- **Area:** `src/components/herd/HerdListCardRow.tsx:100, 102, 105, 113, 173, 202`, `src/components/herd/herdScreenView/HerdFilterBar.tsx:31–42`

### Exact Defects Observed
1. **Dev-status leak on keeper rows (`HerdListCardRow.tsx:100`):** Renders **`Rufus: ${a.rufusLevel} (in dev)`** directly onto production herd cards.
2. **Cryptic abbreviations (`:102, 105, 113`):** Displays **`Conf:`**, **`Susp:`**, and **`Cleared:`** instead of readable plain words (`Confirmed carrier`, `Possible carrier`, `Cleared`).
3. **Micro-text photo count (`:173`):** Photo-count badge drops to **`text-[9px]`**.
4. **Misleading bare `COI 0.0% · 0/14` (`:202`):** Omits the unknown-vs-unrelated caveat that `AnimalProfileHeader.tsx:355` carefully explains.
5. **Missing `autoCorrect="off"` (`HerdFilterBar.tsx:31–42`):** Main herd search input omits `autoCorrect="off"` (risking phone autocorrect mangling tattoos, ear tags, and prefix names).

### Notes for When Fixing on Full Repo (`A3-5`)
- Remove `(in dev)` from keeper view (or hide behind a clean label/flag), expand carrier prefixes, lift photo badge to readable sizing (`text-[11px]`+ with high contrast), add the short COI caveat / `"Unknown"` display when `0/14`, and add `autoCorrect="off"` + `autoCapitalize="none"` to herd search.

---

## FIX-038 — `SpeciesMemoScreen` & `Journal` Sub-44px Controls, `All Species` Drift, Markdown Jargon & Ungated `Feed` Action

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 1 sweep (2026-12-30) — cross-linked: **`FIX-002`**, **`IDEA-058`**, **`IDEA-112`**, **`IDEA-117`**
- **Area:** `src/components/SpeciesMemoScreen.tsx:416, 451, 470, 483, 497, 518, 547–597, 609, 667–676, 707, 737, 765, 773, 834, 879` · `src/components/journal/{JournalEditorToolbar.tsx:75–128, 138, 158, 178, 193, JournalEditorForm.tsx:82, 89, 122, 138, 154, 185, 206, JournalEditorAttachments.tsx:43, 71, JournalEntryCard.tsx:105, 137, 150, 184, 195, 203, JournalSearchFilterSection.tsx:70, 115, 132, 155, JournalHeaderSection.tsx:40, 49, 69, 77, 85, 93, JournalEntryDeleteControl.tsx:53}`

### Exact Defects Observed
1. **`SpeciesMemoScreen.tsx`:**
   - `:416` `BackControl` still says **`All Species`** (drift vs. **`Home`**, `FIX-002`).
   - Sub-44px controls: `:451, 497, 518` (`38px`); `:470, 483, 549, 559, 609, 707` (`34px`); `:737` emojis (`32px`); `:765, 773` confirm-clear (**`min-h-[30px]`**); `:834` preview checklist toggle button omits `min-h-11 min-w-11`.
   - `:547–597` formatting hints live only in hover **`title`**; `:879` exposes **`(scripts disabled)`** jargon.
   - `:667–676` renders **`Build Feed Run List`** unconditionally even when the hidden `feed` module may be disabled (*verify gating on full repo `A3-5`*).
2. **`Journal` (`src/components/journal/`):**
   - `JournalEditorToolbar.tsx`: `:75–128` ALL **`min-h-[30px]`**, `:178` emojis **`28px`**, `:138, 158` Write/Preview omit `min-h`, `:193` raw markdown placeholder, **no draft autosave**.
   - `JournalEditorForm.tsx`: `:82` **`(no scripts or raw HTML)`** jargon; `:89` (`36px`), `:122, 138` (`38px`), `:154` color chips (`30px`), `:185` stars (`32px`), `:206` pin (`32px`).
   - `JournalEditorAttachments.tsx`: `:43` hardcoded rabbit examples **`"molt, Nationals, kindling"`**; `:71` unsearchable `max-h-28` checkbox list of *all* animals.
   - `JournalEntryCard.tsx`: `:105` stars (`p-1.5`), `:137, 150` Pin/Edit (`32px`), `:184, 195` tag/animal buttons omit `min-h`, `:203` hover-only `"Unknown Animal"` `title`.
   - `JournalSearchFilterSection.tsx`: `:70` (`28px`), `:115, 132` (`30px`), `:155` (`32px`).
   - `JournalHeaderSection.tsx`: `:40, 49` (`34px`), `:69, 77, 85` (`38px`), `:93` (`40px`).
   - `JournalEntryDeleteControl.tsx`: `:53` (`32px`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Standardize controls to `min-h-[44px]`, align `BackControl` to **`Home`**, swap jargon for plain keeper copy, gate `Build Feed Run List` cleanly, and add Journal autosave + searchable animal picker (`IDEA-112`, `IDEA-117`).

---

## FIX-039 — Misleading Offline Keepsake Error, `AnimalExitDialog` Wrapper/Raw Date, `AnimalProfileTop` Sub-44px, `Tasks` Copy & Missing `Escape`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 1 sweep (2026-12-30) — cross-linked: **`IDEA-053`**, **`IDEA-107`**, **`IDEA-110`**, **`IDEA-115`**
- **Area:** `src/components/herd/animalProfile/AnimalProfileMemorial.tsx:98`, `src/components/herd/animalProfile/AnimalExitDialog.tsx:40, 104, 151, 155, 180–188, 241`, `src/components/herd/animalProfile/AnimalProfileTop.tsx:218, 337, 346, 386, 395`, `src/components/tasks/TasksCsvImportCard.tsx:107`, `src/components/tasksScreen/OverdueTasksPanel.tsx:62, 110–150`, `src/components/tasksScreen/TaskListPanel.tsx:210–215`

### Exact Defects Observed
1. **Misleading offline error (`AnimalProfileMemorial.tsx:98`):** Shows **`"Print Keepsake needs internet the first time."`** on chunk-load failure — confusing offline-first users when the actual cause is a failed local/cached script load (not an internet requirement after install/cache).
2. **`AnimalExitDialog.tsx`:** `:104` wraps `<DialogShell>` inside an extra `fixed inset-0` overlay `<div>`; `:151, 241` exposes raw **`(YYYY-MM-DD)`** alongside raw `type="date"` (`:155`); `:40, 180–188` checkbox lacks generous `min-h-11` wrapper sizing.
3. **`AnimalProfileTop.tsx`:** Action buttons at `:218, 337, 346` drop to **`min-h-[36px]`**, and `:386, 395` to **`min-h-[38px]`**.
4. **`TasksCsvImportCard.tsx:107`:** Exposes developer/internal phrasing **`"from Exporters"`**.
5. **`OverdueTasksPanel.tsx` & `TaskListPanel.tsx`:** `clearOverdueConfirmOpen` (`OverdueTasksPanel.tsx:110–150`) has **no `Escape` handler or focus return** (unlike `pushOverdueConfirmOpen` at `TasksScreen.tsx:283–301`); `Push all overdue to Tomorrow` (`:62`) has **no Undo**; `TaskListPanel.tsx:210–215` renders `linkedBreedingLabel` as a static `<span>` instead of a clickable link.

### Notes for When Fixing on Full Repo (`A3-5`)
- Reword memorial error to honest retry/refresh guidance, drop the redundant `fixed inset-0` wrapper in `AnimalExitDialog`, lift sub-44px profile/dialog controls, add `Escape`/focus-return + Undo on overdue actions, and wire `linkedBreedingLabel`.

---

## FIX-040 — `Sale Sheet` Silent Disabled Button, `CalendarIntegrationModals` Sub-44px/`.ICS` Jargon & Sidecar Recurrence Backup Risk *(Verify)*

- **Status:** Open (for fix/verification on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 1 sweep (2026-12-30) — cross-linked: **`IDEA-107`**, **`IDEA-109`**, **`IDEA-113`**
- **Area:** `src/components/herd/HerdBulkActionBar.tsx:306–320, 453`, `src/components/CalendarIntegrationModals.tsx:44, 162, 195–213, 279, 288, 301`, `src/components/tasksScreen/TasksScreen.tsx:131–135, 564`

### Exact Defects Observed
1. **Silent disabled `Sale Sheet` button (`HerdBulkActionBar.tsx:306–320`):** Disabled when only **1 animal** is selected with **no explanation** — the inline hint only renders when `> 8` are selected (`:453`).
2. **`CalendarIntegrationModals.tsx`:** Buttons at `:162` (`38px`), `:279, 288, 301` (`40px`), and `:44` (`42px`) are below `44px`; `:195–213` cramps the inline **`Google Calendar Web`** link; exposes raw **`.ICS`** jargon without plain-language explanation.
3. **Sidecar recurring-chore storage — Data Entrapment / Backup Risk (`TasksScreen.tsx:131–135, 564`):** Code comment admits repeat intervals (`7d`/`14d`/`30d`/`90d`) live *off* the task row inside a `localStorage` map (`readRecurringChoreDaysMap()` keyed by task ID, written via `setTaskRecurrenceDays`). **Verify `src/domain/recurringChore.ts` on full repo (`AskKim/A3-5`)** to confirm whether JSON backups, CSV exports, and future sync include or **silently drop** recurrence!

### Notes for When Fixing on Full Repo (`A3-5`)
- Show a crisp `"Sale Sheet needs 2–8 animals"` hint whenever count is `1` or `> 8`, bring `CalendarIntegrationModals` buttons to `min-h-[44px]` with plain calendar wording, and audit/migrate recurring intervals onto `WorkspaceTask` (`IDEA-107`).

---

## FIX-041 — Literal `[object Object]` Class Bug in `visibility.tsx` Strips Card Borders & Backgrounds

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 2 sweep (2026-12-30)
- **Area:** `src/components/herd/animalEditorSections/visibility.tsx:74, 185`

### Exact Defects Observed
- **Line 74 (`Needs review` card):** Inside a template literal `` `${needsAttention ? '...' : {EDITOR_CANVAS_FRAME_CLASS}}` `` — wrapping `EDITOR_CANVAS_FRAME_CLASS` in `{...}` turns it into an object literal, producing the string **`[object Object]`** as `className` whenever `needsAttention === false`!
- **Line 185 (`Mark Available For Sale` card):** Exact same bug — `` `${forSale ? '...' : {EDITOR_CANVAS_FRAME_CLASS}}` `` produces **`[object Object]`** whenever `forSale === false`!

### Notes for When Fixing on Full Repo (`A3-5`)
- Remove the stray `{}` around `EDITOR_CANVAS_FRAME_CLASS` on lines 74 and 185 (or use `EDITOR_CANVAS_FRAME_CLASS` directly without braces inside `${...}`).

---

## FIX-042 — `WeightRangeBadge` Duplicate HTML `id="min"`/`id="max"`, Missing Units & Cryptic `'Failed'` Error

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-119`**
- **Area:** `src/components/herd/animalProfile/WeightRangeBadge.tsx:57–60, 64–70`

### Exact Defects Observed
1. **Hardcoded duplicate IDs (`:64–68`):** `<label htmlFor={name}>{name}<input id={name} .../></label>` emits bare `id="min"` and `id="max"` (invalid duplicate DOM IDs if more than one badge renders) with bare lowercase `min` / `max` labels and no weight unit shown (`lb` / `kg` / `oz` / `g`).
2. **Cryptic 1-word error (`:57–60`):** Displays **`Failed`** instead of telling the keeper why (invalid number vs. `min > max` vs. save failure).

### Notes for When Fixing on Full Repo (`A3-5`)
- Scope input IDs with `useId()`, label `"Min weight (${weightUnit})"` / `"Max weight (${weightUnit})"`, add `inputMode="decimal"`, and give plain specific validation messages (`IDEA-119`).

---

## FIX-043 — `AnimalProfile` Pass 2 Hardcoded `Rabbit Note:`, `CLASSES.b` `36px`, Jargon & Micro-Text

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 2 sweep (2026-12-30)
- **Area:** `src/components/herd/animalProfile/AnimalProfileCare.tsx:33, 132`, `src/components/herd/animalProfile/classes.ts:17`, `src/components/herd/animalProfile/AnimalProfileLineage.tsx:54, 94, 98`, `src/components/herd/animalProfile/AnimalProfileGenetics.tsx:59, 139, 150`, `src/components/herd/animalProfile/AnimalProfileShows.tsx:96, 103, 109, 114, 176`

### Exact Defects Observed
1. **`AnimalProfileCare.tsx:132`:** Hardcodes **`Rabbit Note:`** for every species! (`CLASSES.b` used at `:33` for `Show Health Watch` is `min-h-[36px]`, defined in `classes.ts:17`.)
2. **`AnimalProfileLineage.tsx:94`:** Naive **`${speciesProfile.offspringLabel}s`** plural; `:54, 98` parent/offspring link buttons omit `min-h-[44px]`.
3. **`AnimalProfileGenetics.tsx:59`:** `Save Inferred Alleles` is **`min-h-[34px]`**; `:150` jargon **`Cleared Pedigree Branch Firewalls Active`**; `:139` raw `[Gen X, status]`.
4. **`AnimalProfileShows.tsx:96, 103, 109, 114, 176`:** Micro-text **`text-[10px]` / `text-[10.5px]`** on award badges, points, and E-Leg certificate captions.

### Notes for When Fixing on Full Repo (`A3-5`)
- Change `Rabbit Note:` to `${speciesProfile.name} Note:` (or `Notes:`), raise `CLASSES.b` and `Save Inferred Alleles` to `min-h-[44px]`, use `pluralizeSpeciesLabel`, plain-language the pedigree firewall heading, and lift micro-text badges to readable `text-[11px]+`.

---

## FIX-044 — `AnimalEditorSections` Sub-44px Controls, Missing `autoCorrect="off"`, Jargon, Naive Plurals & `Kit/Junior` Leak

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-053`**, **`IDEA-118`**
- **Area:** `src/components/herd/animalEditorSections/identity.tsx:31, 37, 113–125`, `classification.tsx:153`, `lineage.tsx:99, 125, 209, 241, 244, 259`, `saleLoss.tsx:40–75, 107–128`

### Exact Defects Observed
1. **`identity.tsx`:** `:31` jargon **`"Disjoint edits will merge automatically on save."`**; `:37` `Load Latest From Other Tab` **`min-h-[32px]`**; `:113–125` tattoo/ID input omits **`autoCorrect="off"`**.
2. **`classification.tsx:153`:** Hardcodes **`Kit/Junior here apply only without one.`** for every species.
3. **`lineage.tsx`:** `:99, 125` naive **`${maleLabel}s` / `${femaleLabel}s`**; `:209` cull-kind radios **`min-h-[32px]`**; `:241` raw `type="date"` + `:244, 259` `min-h-[38px]`.
4. **`saleLoss.tsx`:** `:40–75, 107–128` ALL **`min-h-[40px]`** + raw `type="date"` (`Sold Date`, `Date Deceased`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Replace `"Disjoint edits..."` with plain English, add `autoCorrect="off"` on tattoo input, raise all buttons/radios/inputs to `min-h-[44px]`, use `speciesProfile.offspringLabel` & `pluralizeSpeciesLabel`, and adopt segmented date fields (`IDEA-053`).

---

## FIX-045 — `AnimalPhotoGallery` `"Photo Compare needs internet."`, Unstyled `Cover Focal Point` & `HerdOverlays` PDF Override Bug

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-039`**, **`IDEA-118`**, **`IDEA-122`**
- **Area:** `src/components/AnimalPhotoGallery.tsx:174, 567–581`, `src/components/herd/HerdOverlays.tsx:62, 695, 718, 731, 776`

### Exact Defects Observed
1. **Misleading offline error (`AnimalPhotoGallery.tsx:174`):** Shows **`'Photo Compare needs internet.'`** on lazy chunk-load failure — exact same offline-first error bug as `AnimalProfileMemorial.tsx:98` (`FIX-039`).
2. **Unstyled / unlabeled `Cover Focal Point` (`AnimalPhotoGallery.tsx:567–581`):** `<select>` has no visible label and bare **`className="min-h-11 border"`** (no rounded corners, padding, or theme surface).
3. **PDF ignores keeper's typed override (`HerdOverlays.tsx:695`):** `companionFamilyName: resolvedBirthCertSubject.buyerName || birthCertOptions.companionFamilyName` silently overwrites the keeper's typed family name in the PDF download whenever `buyerName` already exists — contradicting the live preview at **`:575`**!
4. **Sub-44px print-toolbar controls (`HerdOverlays.tsx:62, 718, 731, 776`):** `min-h-[30px]` inputs/select for Birth Certificate & Showcase options, plus `SHOWCASE_CHECK_LABEL` omits `min-h-11`.

### Notes for When Fixing on Full Repo (`A3-5`)
- Reword `:174` to honest retry copy, style & visibly label `Cover Focal Point`, swap `:695` precedence to `birthCertOptions.companionFamilyName || resolvedBirthCertSubject.buyerName`, and lift print-toolbar inputs/labels to `min-h-11`.

---

## FIX-046 — Remaining `Herd`, `Journal` & `CalendarImport` Pass 2 Sub-44px, Hardcoded `'Rabbit'`, Dead Settings Hint & Jargon

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-120`**, **`IDEA-121`**
- **Area:** `src/components/herd/HerdCarrierFilter.tsx:43, 50, 52–60, 59, 77`, `HerdListCard.tsx:101–102`, `HerdPendingDraftBanner.tsx:29`, `LegEntryButton.tsx:28`, `src/components/journal/JournalEditorActions.tsx:29, 36`, `JournalEmptyState.tsx:41, 50`, `JournalRichTextBody.tsx:45–59`, `editorState.ts:27`, `src/components/calendarImport/CalendarImportSections.tsx:195, 305, 320, 489`

### Exact Defects Observed
1. **`HerdCarrierFilter.tsx`:** `:43, 59` **`min-h-[36px]`**, `:77` **`min-h-[32px]`**, trait search omits **`autoCorrect="off"`**, `:50` jargon **`Homozygous Non-Carrier`**.
2. **`HerdListCard.tsx:101–102`:** Naive **`${speciesName}s`** plurals (3×).
3. **`HerdPendingDraftBanner.tsx:29`:** Drops to `sm:min-h-[36px]`; **`LegEntryButton.tsx:28`:** `min-h-[42px]`.
4. **`Journal` Pass 2:** `JournalEditorActions.tsx:29, 36` (`38px`); `JournalEmptyState.tsx:41` (`38px`), `:50` (`36px`); `JournalRichTextBody.tsx:45–59` checklist button has no `min-h-11 min-w-11` (`w-4 h-4`!); **`editorState.ts:27` hardcodes `createJournalEntryDraft('Rabbit')`** regardless of active species!
5. **`CalendarImportSections.tsx`:** `:195` tells keepers to tick *"My calendar titles have no species code"* in Settings with **no direct link**; `:305` raw `type="date"`; `:320, 489` `<details><summary>` omit `min-h-11`.

### Notes for When Fixing on Full Repo (`A3-5`)
- Lift controls to `min-h-[44px]`, pass active species name into `createJournalEntryDraft`, swap naive plurals & jargon, add `autoCorrect="off"`, and link `:195` directly to that Settings toggle.

---

## FIX-047 — Broken `role="st"` on Active Medication Withdrawal Banner & Sub-44px Save/Warning Buttons (`AnimalEditorSaveFeedback`, `EditorWarning`)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 3 sweep (2026-12-30) — cross-linked: **`IDEA-123`**
- **Area:** `src/components/animalEditor/AnimalEditorSaveFeedback.tsx:5, 79, 165, 202, 210`, `src/components/animalEditor/EditorWarning.tsx:69–70`

### Exact Defects Observed
1. **Invalid ARIA role on safety banner (`AnimalEditorSaveFeedback.tsx:79`):** The **Active Medication Withdrawal** alert renders **`role="st"`** (also typo in header comment `:5`, `"withdrawal st"`) — almost certainly from a global find/replace of `status` → `st`. Screen readers ignore `role="st"` instead of announcing a critical medication withdrawal warning before marking an animal `Sold` or `Culled`!
2. **Sub-44px conflict & warning buttons:**
   - `AnimalEditorSaveFeedback.tsx:165, 202, 210`: `Reload This Animal` and `Overwrite With My Edits` use **`min-h-[36px]`**.
   - `EditorWarning.tsx:69–70`: Shared `EditorWarning` buttons (used for **Withdrawal Hold** and **Over-Capacity** confirmations) use **`min-h-[36px]`**.

### Notes for When Fixing on Full Repo (`A3-5`)
- Change `role="st"` at `:79` to `role="status"` (or `role="alert"` for withdrawal safety) and fix the `:5` comment typo.
- Lift conflict & `EditorWarning` buttons to `min-h-[44px]`.

---

## FIX-048 — `animalEditor` & `animalPhotoGallery` Sub-44px Controls (`24px` Trash Button!), Duplicate `<datalist>` ID, Bare Buttons & Micro-Text

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 3 sweep (2026-12-30) — cross-linked: **`IDEA-123`**, **`IDEA-124`**
- **Area:** `src/components/animalEditor/{AnimalEditorPhotoSection.tsx:123, EarNumberCollisionDialog.tsx:86, 118, 125, 133, 141, AnimalEditorOffloadPrompt.tsx:46, 79, 98, DeleteAnimalDialog.tsx:69, 81, 89, 117, 126, 141, AnimalEditorBasicFields.tsx:58, 172, AnimalEditorCageField.tsx:36–48}` · `src/components/animalPhotoGallery/{AnimalPhotoPrimaryPicker.tsx:13, 69, 98, 121, AnimalPhotoShowcase.tsx:73, 95, AnimalPhotoUploadHeader.tsx:53}`

### Exact Defects Observed
1. **`AnimalEditorPhotoSection.tsx:123`:** Remove-staged-photo trash button is **`w-6 h-6` (`24×24px`!)** — tiny thumb trap right on the thumbnail corner.
2. **`EarNumberCollisionDialog.tsx:86, 118, 125, 133, 141`:** All 5 dialog buttons use **`min-h-[40px]`** (4px below the `44px` barn-side floor).
3. **`AnimalEditorOffloadPrompt.tsx:79, 98`:** `Keep in Archived Tab` and `Offload photos and logs` use **`min-h-[42px]`**; `:46` uses `"offload"` jargon (and points to `"Import/Export → Offloaded animals"` — verify exact label on full repo `A3-5`).
4. **`DeleteAnimalDialog.tsx`:** `:81, 89` (`38px`), `:117, 126` (`40px`), `:141` `Delete its details` (`30px`); `:69` mentions **`"wool harvests"`** even while the `wool` module is hidden/gated! *(Dead `Hub → System Backup` path at `:68` already logged in `FIX-034`.)*
5. **`AnimalEditorBasicFields.tsx:58, 172`:** Segmented birth-date container and `Show Legs Won` input use **`min-h-[42px]`**.
6. **`AnimalEditorCageField.tsx:36–48`:** Hardcoded non-unique `<datalist id="cage-suggestions">`, missing **`autoCorrect="off"`**, and rabbit-only placeholder `"e.g. Hutch R-07"`.
7. **`AnimalPhotoPrimaryPicker.tsx`:** `:13` `MOVE_BTN_CLASS = 'min-h-11 min-w-11 border'` & `:69` `Compare 2 Photos` (`min-h-11 px-3 rounded border`) render **unstyled bare borders**; `:121` **`text-[10px]`** on `Set Primary`; `:98` hover-only `title="Photo metadata synced — restore ZIP backup for image"`.
8. **`AnimalPhotoShowcase.tsx:73, 95` & `AnimalPhotoUploadHeader.tsx:53`:** `min-h-[24px]` zoom wrapper when image is missing, **`text-[10px]`** `Loading full photo...`, and **`text-[10px]`** + jargon **`Auto-Optimize: ${preset.maxDimension}px WebP`**.

### Notes for When Fixing on Full Repo (`A3-5`)
- Lift controls to `min-h-[44px]` (`44×44` icon target on staged photo remove), scope `<datalist id={...}>` with `baseId`, add `autoCorrect="off"`, gate `"wool harvests"` behind `isAppRouteEnabled('wool')`, match theme styling on `AnimalPhotoPrimaryPicker` buttons, and replace `text-[10px]` micro-labels with `text-[11px]+` plain language.

---

## FIX-049 — Multi-Species `Broken` Warning Check *(Verify)*, `Ownership.tsx` DOM-ID Scraping & Raw `YYYY-MM-DD` / Missing `autoCorrect="off"`

- **Status:** Open (for fix/verification on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 3 sweep (2026-12-30) — cross-linked: **`IDEA-041`**, **`IDEA-053`**, **`IDEA-123`**, **Division L**
- **Area:** `src/components/animalEditor/AnimalEditorSpeciesFields.tsx:78, 134–144`, `src/components/animalEditor/Ownership.tsx:37–73, 138, 147`, `src/components/animalEditor/AnimalEditorDetailsFields.tsx:50, 172–197`

### Exact Defects Observed
1. **`AnimalEditorSpeciesFields.tsx:78, 134–144`:** Calls **`shouldWarnBrokenFromSolidParents(variety, sireVariety, damVariety)`** unconditionally inside the multi-species editor *(verify on full repo `A3-5` whether packed `src/domain/arbaBreeds.ts` guards `speciesProfile.name === 'Rabbit'` so goats/other breeds with `"Broken"` or solid names don't get false rabbit warnings!)*.
2. **`Ownership.tsx` *(hidden module `ownership`)*:**
   - `:37–73` `save()` reads form values via **`document.getElementById(`${baseId}-ownership-...`)`** instead of controlled state/callbacks — brittle if markup or IDs ever shift.
   - `:138` raw **`type="date"`** (`IDEA-053`); `:147` raw **`YYYY-MM-DD`** error text.
3. **`AnimalEditorDetailsFields.tsx`:** `:50` raw **`(YYYY-MM-DD)`** date error; `:172–197` `Registration #` and `Grand Champion #` inputs omit **`autoCorrect="off"`** (`IDEA-041`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Verify `shouldWarnBrokenFromSolidParents` species guard in `arbaBreeds.ts`, switch `Ownership.tsx` to callback/state wiring before releasing `ownership`, adopt segmented dates (`IDEA-053`), and add `autoCorrect="off"` on registry ID fields.

---

## FIX-050 — `AnimalSubsetExportPanel` Raw Internal IDs, `JSON Subset` Jargon, Small Checkbox & Missing Focus Trap

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division E Pass 3 sweep (2026-12-30) — cross-linked: **`IDEA-124`**
- **Area:** `src/components/AnimalSubsetExportPanel.tsx:234–237, 244–251, 274, 304–318`

### Exact Defects Observed
1. **Raw internal IDs (`:234–237`):** Displays `subset.missingAncestorIds.slice(0, 5).join(', ')` directly to keepers (cryptic UUIDs/internal keys).
2. **Small checkbox tap row (`:244–251`):** `Include photos (larger file)` `<label>` omits **`min-h-11`**.
3. **Developer jargon (`:274`):** Primary button says **`Download JSON Subset`** (`Preparing JSON Subset...`).
4. **Custom modal without focus trap / focus return (`:304–318`):** Builds a manual `fixed inset-0` overlay with `window.addEventListener('keydown')` instead of reusing **`DialogShell`** + **`useAccessibleDialog`**.

### Notes for When Fixing on Full Repo (`A3-5`)
- Replace raw missing ancestor IDs with a calm count (*"2 linked ancestors aren't in this copy"* + expandable details if needed), swap button copy to **`Download Selected Animals`**, add `min-h-11` on the photo toggle row, and switch modal mode to `DialogShell` + `useAccessibleDialog`.

---

## FIX-051 — `JudgeExpensesTab` Leaks Ungated `Open Mileage Tax Log` Link Into Hidden `economics`, Hardcoded `'ARBA'` Defaults & Sub-44px Controls Across Judge Views

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F sweep (2026-12-30) — cross-linked: **`IDEA-133`**, **`IDEA-134`**, **`IDEA-137`**, **Division L**
- **Area:** `src/components/judge/JudgeExpensesTab.tsx:101–109`, `src/components/routes/judge.tsx:30`, `src/components/JudgeNotebookScreen.tsx:497, 568, 676`, `src/components/judge/{JudgeHeader.tsx, JudgeShowsTab.tsx, JudgeContractsTab.tsx, JudgeClubsTab.tsx, JudgeAssignmentModal.tsx, JudgeClubModal.tsx, JudgeExpenseModal.tsx}` *(hidden module `judge` — upcoming release)*

### Exact Defects Observed
1. **Hidden-module link leak (`JudgeExpensesTab.tsx:101–109`):** Checks only `{onOpenEconomics && (` without `isAppRouteEnabled('economics')`, unlike `JudgeShowsTab.tsx:91` (`const economicsEnabled = isAppRouteEnabled('economics') && Boolean(onOpenEconomics)`). Because `routes/judge.tsx:30` always passes `onOpenEconomics={() => navigate('economics')}`, tapping **`Open Mileage Tax Log`** navigates to a disabled route while `economics` is hidden!
2. **Hardcoded `'ARBA'` fallback (`JudgeNotebookScreen.tsx:497, 568`):** Silently saves blank `sanctioningBody` as `'ARBA'` on assignment and club creation for **every species** (goats, sheep, cattle, etc.).
3. **Broad `aria-invalid` attribution:** `JudgeAssignmentModal.tsx:110, 206, 223`, `JudgeClubModal.tsx:98`, and `JudgeExpenseModal.tsx:164, 197` bind `aria-invalid={Boolean(*Error)}` across multiple inputs whenever *any* error is present (e.g. an end-date error marks `Show Name` invalid).
4. **Sub-44px controls & raw `type="date"` across `judge/*`:**
   - `JudgeNotebookScreen.tsx:676` (`40px` back button).
   - `JudgeHeader.tsx:76` (`38px`), `:97, 119, 129, 138, 291` (`40px`), `:157` (`36px`).
   - `JudgeShowsTab.tsx:167, 177, 193, 211, 240` (`40px`), `:223` (`42px`), `:309, 339, 361` (`36px`), `:406, 429, 452` (**`min-h-[30px]`** quick action buttons!).
   - `JudgeContractsTab.tsx:52` (`40px`), `:120, 128` (`34px`).
   - `JudgeExpensesTab.tsx:105, 213, 226, 247` (`34px`), `:131, 140` (`40px`), `:153` (`42px`).
   - `JudgeClubsTab.tsx:67, 91` (`40px`), `:74` (`42px`), `:120, 141, 186` (`34px`).
   - `JudgeAssignmentModal.tsx:80` (`38px`), `:112–484` (`40px`), `:528` (`34px`), raw `type="date"` (`:200, 218, 327, 341, 371, 522`), checkbox rows without `min-h-11` (`:496, 508`).
   - `JudgeClubModal.tsx:71` (`38px`), `:100–185` (`40px`).
   - `JudgeExpenseModal.tsx:76` (`38px`), `:103–199` (`40px`), `:242` (`34px`), raw `type="date"` (`:120, 236`), checkbox rows without `min-h-11` (`:204, 221, 246`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Guard `JudgeExpensesTab.tsx:101` with `isAppRouteEnabled('economics')`, default blank `sanctioningBody` to `''` (or species default), scope `aria-invalid` to the failing field, bump controls to `min-h-[44px]`, and adopt segmented dates (`IDEA-053`).

---

## FIX-052 — `ELegsScreen` Hardcoded `Add Rabbit`, Sub-44px Controls (`28px` Link!), `text-[10px]` Micro-Labels & Raw `type="date"`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F sweep (2026-12-30) — cross-linked: **`IDEA-129`**, **`IDEA-131`**, **`IDEA-137`**, **Division L**
- **Area:** `src/components/ELegsScreen.tsx:176, 545, 554, 556, 632, 643, 655, 752, 775, 780, 785, 790, 808, 815, 844, 855, 898, 919`, `src/components/routes/e-legs.tsx:47` *(hidden module `e-legs` — upcoming release)*

### Exact Defects Observed
1. **Hardcoded `"Add Rabbit"` (`ELegsScreen.tsx:556`):** Shown inside a multi-species screen when empty (`routes/e-legs.tsx:47` also still passes `onAddRabbit` instead of `onAddAnimal`).
2. **Sub-44px controls:** `:632` animal link **`min-h-[28px]`**; `:545, 554, 655, 752, 780, 790, 808, 815, 844, 855` **`min-h-[34px]`**; `:919` `Save certificate` **`min-h-[36px]`**.
3. **Micro-text:** `:643` leg badge **`text-[10px]`**; `:898` `Remove` button **`text-[10px]`**.
4. **Input hygiene:** `:775` raw **`type="date"`** (`IDEA-053`); `:785` `Judge, club or certificate number` lacks **`autoCorrect="off"`** (`IDEA-041`).
5. **Silent leg cap (`:176`):** `Math.min(20, Math.floor(entry.result.legsEarned || 0))` silently caps `legChecks` slots at 20.
6. *Existing human-queue items cross-referenced (not duplicated here):* `decision-shows-gc-eligibility-and-copy`, `call-l1-archived-label`, `call-l2-certificate-count`, `call-l3-back-to-home` *(note `routes/e-legs.tsx:41` now navigates to `'home'`)*, and `call-l4-blank-certificate`.

### Notes for When Fixing on Full Repo (`A3-5`)
- Replace `Add Rabbit` with `Add ${speciesProfile.name}`, lift controls to `min-h-[44px]`, bump `text-[10px]` to `text-xs`/`text-[11px]+`, switch to segmented date (`IDEA-053`), and add `autoCorrect="off"` on judge/certificate input.

---

## FIX-053 — `ShowsScreen` Silent `50`-Animal Cap, Lost Exhibitor Info, Unconfirmed Delete on Empty Shows, Past-Show Preflight Noise & Hardcoded `#1` / `ARBA`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F sweep (2026-12-30) — cross-linked: **`IDEA-126`**, **`IDEA-127`**, **`IDEA-128`**, **`IDEA-129`**, **`IDEA-132`**, **`IDEA-137`**
- **Area:** `src/components/ShowsScreen.tsx:254–274, 284–294, 475, 494, 619`, `src/components/speciesDashboard/{SpeciesShowsHeader.tsx:52–54, SpeciesShowsList.tsx:138, 162–177, SpeciesShowFieldsGrid.tsx:144, 180, 194, SpeciesShowResultsEditor.tsx:125, 149, 171–215, 224}` *(hidden module `shows` — upcoming release)*

### Exact Defects Observed
1. **Silent `50`-animal truncation (`ShowsScreen.tsx:475, 494`):** `showAnimalIds.slice(0, 50)` silently drops animal #51+ on save with zero warning message or checkbox limit.
2. **Exhibitor details reset every preview (`ShowsScreen.tsx:284–294`):** `exhibitorAddress`, `exhibitorPhone`, `exhibitorEmail`, `exhibitorArbaNumber`, `secretaryEmail`, and `entryFeePerAnimal` reset to `''` every time Entry Form or Remark Cards preview opens (forcing re-typing for every show!).
3. **Unconfirmed delete on shows with entered animals (`SpeciesShowsList.tsx:162–177`, `ShowsScreen.tsx:167–173`):** `showDeleteLossMessage` returns `null` when `results` is empty — so a planned show with 10 entered animals, location, deadline, and entry date deletes immediately with **zero confirm and zero Undo**.
4. **Preflight checks past shows (`ShowsScreen.tsx:254–274`):** `showEntryPreflightByShow` checks *every* show regardless of `eventDateIso < today`, surfacing noisy blockers on shows already completed in prior years.
5. **Hardcoded `#1` block badge (`SpeciesShowsHeader.tsx:52–54`, `ShowsScreen.tsx:619`):** Passes `index={0}` on the standalone `Shows & Events` screen, printing a stray `#1` beside the section heading.
6. **Rabbit-ism, hover-only award codes & phone input polish:**
   - `SpeciesShowsList.tsx:138` hover-only `title="Preview, print, or email ARBA Show Entry Form"` hardcodes **`ARBA`**.
   - `SpeciesShowResultsEditor.tsx:149` award codes (`BOB`, `BOS`, `BIS`, `GCH`, `BOV`, `BOSV`, `RIS`) hide full names in hover-only **`title={opt.label}`** (invisible on phones — cross-link `decision-shows-gc-eligibility-and-copy`).
   - `SpeciesShowFieldsGrid.tsx:144, 180` raw `type="date"` (`IDEA-053`); `:194` & `SpeciesShowResultsEditor.tsx:125, 224` missing `autoCorrect="off"` (`IDEA-041`); `SpeciesShowResultsEditor.tsx:163` `grid-cols-3` crushes `Legs` / `Points` / `Cert #` on narrow phones.

### Notes for When Fixing on Full Repo (`A3-5`)
- Show a clear notice if `showAnimalIds.length > 50` (or lift cap), persist exhibitor defaults in settings (`IDEA-127`), require confirm/Undo when deleting shows with entered animals, filter preflight to upcoming shows (`!eventDateIso || eventDateIso >= today`), hide `#1` when `reorderControls === null`, add `autoCorrect="off"`, and switch `shw-r3` to `grid-cols-2 sm:grid-cols-3`.

---

## FIX-054 — `Bench` Hardcoded `"Tap a rabbit"`, Sub-44px Controls, Unused `BenchTreatmentPresetChips.tsx` & `otherBlocks` `38px` Shows Button

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F sweep (2026-12-30) — cross-linked: **`FIX-003`**, **`IDEA-041`**, **`IDEA-053`**, **`IDEA-135`**, **`IDEA-137`**, **Division L**
- **Area:** `src/components/bench/{BenchQueueList.tsx:57, BenchEmptyQueue.tsx:82, benchClasses.ts:22, benchHelpers.ts:18, BenchQuickAddModal.tsx:346, 361, 416}`, `src/components/BenchTreatmentPresetChips.tsx`, `src/components/speciesHubBlocks/otherBlocks.tsx:280`

### Exact Defects Observed
1. **Hardcoded `"Tap a rabbit"` (`BenchQueueList.tsx:57`):** Appears in multi-species `Bench`/`Clipboard` walkthrough queue (should use `speciesProfile.name.toLowerCase()` or `"animal"`).
2. **Sub-44px controls:** `BenchEmptyQueue.tsx:82` `Reset Bench Filters` (`min-h-[40px]`), `benchClasses.ts:22` `CLASSES.g` (`min-h-[42px]`), and `speciesHubBlocks/otherBlocks.tsx:280` `Open Shows & Events` (`min-h-[38px]`).
3. **`BenchQuickAddModal.tsx` input hygiene:** `:346, 361` (`Name`, `Tattoo/ID`) omit **`autoCorrect="off"`** (`IDEA-041`); `:416` raw **`type="date"`** (`IDEA-053`).
4. **Unexplained `BCS` & orphaned component:** `benchHelpers.ts:18` still shows bare **`BCS`** (`FIX-003`); `grep` confirms **`BenchTreatmentPresetChips.tsx`** has **zero callers in `src/`** *(verify on full repo `AskKim/A3-5` before deleting or wiring into `BenchEntryCard` — see `IDEA-135`)*.

### Notes for When Fixing on Full Repo (`A3-5`)
- Swap `"Tap a rabbit"` to species-aware copy, bump `40px`/`42px`/`38px` controls to `min-h-[44px]`, add `autoCorrect="off"` in `BenchQuickAddModal`, and wire or retire `BenchTreatmentPresetChips.tsx`.

---

## FIX-055 — `ShowsTransferCard` `(.JSON)` Jargon & 2-Step Import Reveal, Cramped `px-1` Show Action Buttons & Missing Withdrawal Clear Date

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F sweep (2026-12-30) — cross-linked: **`IDEA-132`**, **`IDEA-136`**
- **Area:** `src/components/shows/ShowsTransferCard.tsx:72, 99, 107, 109–122`, `src/components/speciesDashboard/{SpeciesShowsList.tsx:139, 148, 156, 173, SpeciesShowResultsEditor.tsx:94–97}` *(hidden module `shows` — upcoming release)*

### Exact Defects Observed
1. **Developer jargon & 2-tap file picker (`ShowsTransferCard.tsx`):** `:99, 107` label buttons **`Export Shows (.JSON)`** / **`Import Shows (.JSON)`**; `:104–122` requires tapping `Import Shows (.JSON)` only to reveal a *second* button `Choose Shows File`; `:72` outputs `"Rows read: X. Rows added: Y. Already here: Z. Failed: W."`.
2. **Cramped `4px` horizontal padding (`SpeciesShowsList.tsx:139, 148, 156, 173`):** `Entry Form`, `Remark Cards`, `Results`, and `Remove` all use **`px-1`**.
3. **Missing withdrawal clear date in results editor (`SpeciesShowResultsEditor.tsx:94–97`):** Prints `Withdrawal Hold (${wEval.medicationSummary})` without `formatReadableDate(wEval.clearDateIso)` (unlike `SpeciesShowFieldsGrid.tsx:254` right above it!).

### Notes for When Fixing on Full Repo (`A3-5`)
- Plain-English buttons + 1-tap file picker + warm summary copy in `ShowsTransferCard`, widen `SpeciesShowsList` button padding to `px-2.5` or `px-3`, and include `clears ${formatReadableDate(wEval.clearDateIso)}` in `SpeciesShowResultsEditor.tsx:96`.

---

## FIX-056 — `JudgeContractsTab` Mobile Horizontal Table & Raw ISO Dates, `JudgeHeader` `24px` Year `<select>`, Missing `tabpanel` Wiring & Unlinked Settings Hint

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F sweep (2026-12-30) — cross-linked: **`IDEA-134`**
- **Area:** `src/components/judge/{JudgeContractsTab.tsx:59–139, JudgeExpensesTab.tsx:182, JudgeExpenseModal.tsx:108, JudgeHeader.tsx:104, 149–159, 254–302}` *(hidden module `judge` — upcoming release)*

### Exact Defects Observed
1. **Desktop-only table on phones (`JudgeContractsTab.tsx:59–139`):** 6-column `overflow-x-auto` table with no stacked mobile card fallback.
2. **Raw `YYYY-MM-DD` strings:** `JudgeContractsTab.tsx:82, 94, 102, 111`, `JudgeExpensesTab.tsx:182`, and `JudgeExpenseModal.tsx:108` display raw ISO dates instead of `formatReadableDate(...)`.
3. **Tiny native `<select>` (`JudgeHeader.tsx:104`):** Year dropdown uses **`min-h-[24px]`**.
4. **Incomplete tab ARIA & dead Settings reference:** `JudgeHeader.tsx:254–302` renders `role="tablist"` / `role="tab"` without `aria-controls` or `role="tabpanel"`; `:150` says `"hidden in App Settings"` with no shortcut button.

### Notes for When Fixing on Full Repo (`A3-5`)
- Add responsive stacked cards (`md:hidden` / `hidden md:block`) to `JudgeContractsTab`, format dates with `formatReadableDate`, raise Year `<select>` height to `min-h-[40px]`/`44px`, and wire `aria-controls` / `tabpanel` IDs.

---

## FIX-057 — `JudgeNotebookScreen` Closes Assignment, Club & Expense Modals Unconditionally Even When Save Fails

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F sweep (2026-12-30) — cross-linked: **`IDEA-134`**
- **Area:** `src/components/JudgeNotebookScreen.tsx:490–526, 563–577, 611–630` *(hidden module `judge` — upcoming release)*

### What Should Happen
Just like `ShowsScreen.tsx:516` (`if (saved !== false)`) and `ELegsScreen.tsx:507` (`if (saved)`), submitting a judge assignment, club contact, or expense should **only close the dialog and discard form state when the save actually succeeds** — keeping all typed text on screen with a clear inline error if storage fails or hits a conflict.

### What Currently Happens
- **`handleSubmitAssignment` (`:490–526`):** `await onSaveJudgeAssignment(...)` ignores the return value and immediately calls `closeAssignmentModal()`.
- **`handleSubmitClub` (`:563–577`):** `await onSaveJudgeClub(...)` ignores the return value and immediately calls `closeClubModal()`.
- **`handleSubmitExpense` (`:611–630`):** `await onSaveJudgeExpense(...)` ignores the return value and immediately calls `closeExpenseModal()`.

### Notes for When Fixing on Full Repo (`A3-5`)
- Capture `const saved = await onSaveJudge*(...)`, check `if (saved === false || saved === null)` (verifying packed store action return shapes on full repo `AskKim/A3-5`), show an inline `set*Error('Could not save — please try again.')`, and only close on success.

---

## FIX-058 — `BenchTableMode` Save Errors Are Invisible (`<ActionNotice>` Unmounted in Table Mode!), Drops Batch Undo & Lacks Withdrawal Flags

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-139`**, **`IDEA-135`**, **Division O**
- **Area:** `src/components/bench/BenchTableMode.tsx:153, 157, 162, 170–172, 228, 309–314, 361, 366–410`, `src/components/BenchScreen.tsx:767–778`, `src/components/bench/BenchEntryCard.tsx:754–758`

### Exact Defects Observed
1. **Silent save failures in Table mode (`BenchTableMode.tsx:403–410`, `BenchScreen.tsx:767–778`):** On a partial or failed batch save, `useBenchTable` calls `actionNotice.showError(...)`, **but `<ActionNotice>` is only rendered inside `BenchEntryCard.tsx:754–758`**, which `BenchScreen` unmounts when `viewMode === 'table'`. Keepers see `"Saved 6 weights."` with **zero error message** when row 7 fails!
2. **No batch Undo (`BenchTableMode.tsx:309–314, 366–402`):** Unlike Card mode (`BenchScreen.tsx:615`), `useBenchTable` drops `undoToken` / `onRevertEntry` completely — saving 20 weights at once offers zero Undo.
3. **No per-row birth-date guard (`BenchTableMode.tsx:361`):** Applies the shared `entryDateIso` to every row without checking whether that date is before an animal's birth date.
4. **Mobile table & jargon gaps:** `min-w-[620px]` (`:162`) scrolls `Name` off-screen while typing `Notes`; omits `Withdrawal Hold` badges (risking blind entries on medicated stock before a show); leaks `"New Wt"` / `"Last Wt"` / `"BCS"` / `"lb/oz"` jargon (`:153, 157, 170–172, 228`) with zero `BCS` explainer.

### Notes for When Fixing on Full Repo (`A3-5`)
- Render `<ActionNotice>` inside `BenchTableMode` (or lift it to `BenchScreen`), collect `undoToken[]` for one-tap batch Undo, validate `dateIso >= birthDateIso` per row, pin the `Name` column (or stack on phones), show `Withdrawal Hold` inline, and swap abbreviations to plain English.

---

## FIX-059 — `BenchScreen` Custom `BCS` Cap (`20`) Contradicts `1–9` Label, `QR Scan` Ejects Out of `Bench` & Rabbit-Only Copy/Controls

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-003`**, **`FIX-007`**, **`FIX-008`**, **`IDEA-138`**, **`IDEA-140`**, **Division L**
- **Area:** `src/components/BenchScreen.tsx:426–433, 531–541, 897`, `src/components/bench/BenchEntryCard.tsx:247, 411, 450, 482, 494, 562–569, 616, 661, 687`

### Exact Defects Observed
1. **Contradictory `BCS` cap (`BenchScreen.tsx:426–433` vs. `BenchEntryCard.tsx:450, 482`):** `effectiveBcs` silently clamps custom `BCS` to **`Math.min(20, ...)`** even though the label says **`Custom (1–9)`** and hardcodes rabbit-ish `1–9` (dairy goats & sheep use **`1–5`** with half-points!).
2. **`Scan Card` leaves `Bench` (`BenchScreen.tsx:897`):** `QrCardScannerModal`'s `onSelectAnimal` calls `onOpenAnimal(animalId)`, ejecting the keeper out of the `Bench`/`Clipboard` walkthrough into the full Animal Profile instead of jumping straight to that animal inside the queue.
3. **Sub-44px & input hygiene in `BenchEntryCard.tsx`:** `:494` `Custom (1–9)` input is **`min-h-[36px]`**; `:616` over-capacity checkbox is `w-4 h-4` without `min-h-[44px]` label target; `:562–569` custom cage label lacks **`autoCorrect="off"`** (`IDEA-041`); `:411` cryptic `"Same Wt"`.
4. **Hardcoded rabbit-isms & silent wrap:** `:247` `'Unassigned Cage'`; `:687` rabbit-only placeholder (`"Slight molt on rump, trimmed dewclaws, clean hocks..."`); `:661` hardcoded `'Nail trim'` match; `BenchScreen.tsx:531–541` `Skip`/`Prev` wrap cyclically with no `"end of list"` cue.

### Notes for When Fixing on Full Repo (`A3-5`)
- Read the species' real `BCS` min/max scale (`1–5` goats/sheep vs. configured rabbit scale — verify `src/domain/bodyConditionScale.ts` on full repo `A3-5`), jump to the scanned animal inside `Bench` (`setActiveAnimalId(animalId)` + filter notice if filtered out), raise targets to `min-h-[44px]`, add `autoCorrect="off"`, and swap rabbit-only copy to `speciesProfile` terms.

---

## FIX-060 — `BenchHeaderSection` Sub-44px Controls, Raw `YYYY-MM-DD`, Missing `autoCorrect="off"`, Naive `'animals'` Plural & Inconsistent `Reset Sheet`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-003`**, **`FIX-006`**, **`IDEA-041`**, **`IDEA-053`**, **`IDEA-141`**, **Division L & P**
- **Area:** `src/components/bench/BenchHeaderSection.tsx:164–170, 203–207, 212–216, 235, 392, 453, 472, 483–495, 503`, `src/components/bench/benchHelpers.ts:18–20`

### Exact Defects Observed
1. **Sheet-wide `Entry date` shifts `min` per selected animal (`BenchHeaderSection.tsx:203–207`):** Raw `type="date"` **`min-h-[38px]`** sets `min={activeRow?.animal.birthDateIso}` even though the date applies to the entire `Bench` session & Table mode.
2. **Live `Reset Sheet` drops `lastEntryTemplate` (`:212–216`):** Unlike the dead `confirmClearSession` block (`:304–312`, **`FIX-006`**), the live click handler wipes `lastEntryTemplate` along with session checkmarks.
3. **Raw ISO date (`:235`):** Shows `pendingPriorDaySession.dateKey` (`YYYY-MM-DD`) instead of `formatReadableDate(...)`.
4. **Sub-44px winter-glove targets & missing `autoCorrect="off"`:** `:392` search is **`min-h-[42px]`** with no `autoCorrect="off" autoCapitalize="off" spellCheck={false}`; `:453, 472` focus mode & `Unassigned` chips are **`min-h-[36px]`**; `:483–495` `Auto-advance` checkbox is `w-4 h-4` with no `min-h-[44px]` label target.
5. **Naive plural & rabbit/jargon labels:** `:503` `animal{queue.length === 1 ? '' : 's'}`; `:164–170` `"Bench"` / `"Walk down each cage row... nail trims"`; `benchHelpers.ts:18–20` hardcodes `'BCS'`, `'Nail Trim'`, and `'Cage Move'`.

### Notes for When Fixing on Full Repo (`A3-5`)
- Wire `Reset Sheet` to `confirmClearSession` (`FIX-006`), keep `lastEntryTemplate` consistently, format prior-day date with `formatReadableDate`, switch to segmented date (`IDEA-053`), bump controls to `min-h-[44px]`, add `autoCorrect="off"`, and use species-aware labels.

---

## FIX-061 — `AnimalProfileShows.tsx` Leaves Orphaned `"E-Leg Certificates (N)"` Heading When `e-legs` Module Is Hidden

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-043`**, **`IDEA-142`**
- **Area:** `src/components/herd/animalProfile/AnimalProfileShows.tsx:28, 143–184`, `src/components/ModuleOwned.tsx:49`

### Exact Defects Observed
- The comment at `AnimalProfileShows.tsx:28` promises *"the vault's thumbnails become plain markers while that module is hidden"*, **but `<ModuleOwned moduleId="e-legs">` (`ModuleOwned.tsx:49`) returns `null` when `e-legs` is hidden** — leaving the heading **`"E-Leg Certificates (N)"` (`:145–147`) orphaned above empty space**!

### Notes for When Fixing on Full Repo (`A3-5`)
- When `e-legs` is hidden, either show calm read-only text markers (caption + cert # + date, no clickable viewer) so earned records stay visible per the comment's intent, **or** wrap the heading inside `<ModuleOwned>` too (verify desired behavior with owner when converting to WO).

---

## FIX-062 — Unbacked `Bench` Sidecar `localStorage` Key (`pedigree.benchViewMode.v1`) & Non-Persistent `focusMode`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-121`**, **`IDEA-141`**, **`IDEA-143`**, **Division K & O**
- **Area:** `src/components/bench/BenchTableMode.tsx:42`, `src/components/BenchScreen.tsx:173, 180`

### Exact Defects Observed
1. **Additional sidecar `localStorage` key:** `BenchTableMode.tsx:42` persists `pedigree.benchViewMode.v1` outside the main backup/workspace store (add alongside `benchSession` in Division K/O's device-only vs. backed-up sidecar audit!).
2. **`focusMode` resets every visit (`BenchScreen.tsx:173`):** Keepers who routinely open `Bench`/`Clipboard` for `Weights` or `Nail Trim` are bounced back to `'all'` on every reload.

### Notes for When Fixing on Full Repo (`A3-5`)
- Classify `pedigree.benchViewMode.v1` and `benchSession` explicitly as device-local prefs (or migrate `focusMode` preference cleanly alongside `viewMode`), keeping the device-only vs. backed-up inventory honest in `Import / Export` and `Rescue Toolbox`.

---

## FIX-063 — `QrCardScannerModal` Breaks on iOS Safari (iPhone 15!) & Firefox (`BarcodeDetector`-Only), `Bench` Drops `onSelectCage` & Jargon Paste Fallback

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F Pass 3 sweep (2026-12-30) — cross-linked: **`IDEA-066`**, **`IDEA-125`**, **`IDEA-138`**, **`IDEA-144`**, **Division J & O**
- **Area:** `src/components/common/QrCardScannerModal.tsx:52–58, 147, 179–181, 304–321, 411`, `src/components/BenchScreen.tsx:888–899` *(hidden module `qr-codes` — affects upcoming release & owner's iPhone 15!)*

### Exact Defects Observed
1. **iOS Safari & Firefox incompatibility (`QrCardScannerModal.tsx:52–58`):** Relies solely on native `window.BarcodeDetector` with zero fallback decoder. On **iPhone 15 / iOS Safari** (and Firefox), tapping `Scan Card` immediately fails with `"This browser does not have built-in QR scanning. Paste the card link below instead."`
2. **Cage QR scan dead-end in `Bench` (`BenchScreen.tsx:888–899` → `QrCardScannerModal.tsx:179–181`):** `BenchScreen` never passes `onSelectCage`, so scanning a cage card displays `"Open the Facility Board to manage this cage."` — even when `cages` is hidden!
3. **Jargon & input hygiene:** `:411` placeholder is `?route=herd&animalId=...` (useless to a keeper in a barn, lacks `autoCorrect="off" autoCapitalize="off" spellCheck={false}` and any ear-tag/name lookup); `:321` says `"inside this workspace only"`; `:305` uses `z-50` instead of `z-(--z-modal)`.
4. **Same-origin restriction risk (`:147`):** Passes `window.location.origin` to `parseAppQrDeepLink(rawValue, origin)` — **verify on full repo (`A3-5`)** that show-day cross-phone buyer QR handoffs (`askkim.github.io/Pedigree` ↔ local dev ↔ portable app) don't reject valid cards.

### Notes for When Fixing on Full Repo (`A3-5`)
- Add a lightweight offline fallback QR decoder (or native camera file-input decode) for Safari/Firefox, pass `onSelectCage` from `BenchScreen` to filter the queue to that cage/row, add ear-tag/name quick lookup alongside paste, switch copy to plain English, and use `z-(--z-modal)`.

---

## FIX-064 — `src/app/moduleCrosstalk.ts` Is Stale for Division F (`bench`, `judge`, `shows`, `e-legs`)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F Pass 3 sweep (2026-12-30) — cross-linked: **`FIX-051`**, **`IDEA-147`**, **Division M**
- **Area:** `src/app/moduleCrosstalk.ts:34–37, 104, 108–109, 119`

### Exact Defects Observed
- **`bench: ['herd']` (`:104`):** Omits `cages` and `qr-codes` (both actively checked at `BenchScreen.tsx:143, 150`).
- **`judge: []` (`:119`):** Contradicts `JudgeShowsTab.tsx:91` and `JudgeExpensesTab.tsx:101` linking out to `economics` (mileage tax log).
- **`shows` / `e-legs` (`:108–109`):** Neither notes `pedigree` reading show honors & E-Legs (`PedigreeControlsPanel.tsx:248–281`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Update `MODULE_TALKS_TO` alongside the `FIX-051` gating fix so Admin's module chart accurately reflects real cross-module edges as hidden modules turn on.

---

## FIX-065 — `ShowsScreen` Ignores Existing `snapshot.settings.breeder*` Contact Info & `HerdSaleSheetModal` Uses `z-50` + Naive `'animals'` Plural

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division F Pass 3 sweep (2026-12-30) — cross-linked: **`FIX-053`**, **`IDEA-127`**, **`IDEA-145`**
- **Area:** `src/components/herd/HerdSaleSheetModal.tsx:33–39, 96, 106`, `src/components/ShowsScreen.tsx:284–294`

### Exact Defects Observed
1. **Missed reuse of existing settings (`ShowsScreen.tsx:284–294` vs. `HerdSaleSheetModal.tsx:33–39`):** `snapshot.settings` **already stores `breederName`, `breederPhone`, `breederEmail`, and `breederWebsite`**, yet `ShowsScreen` resets exhibitor contact info to `''` on every Entry Form / Remark Card preview instead of pre-filling from `snapshot.settings`!
2. **Minor polish in `HerdSaleSheetModal.tsx`:** `:96` uses `z-50` instead of `z-(--z-modal)`; `:106` prints `Sale Sheet ({selectedIds.length} animals)` (naive plural).

### Notes for When Fixing on Full Repo (`A3-5`)
- Pre-fill `ShowsScreen` exhibitor defaults from `snapshot.settings.breeder*` (only adding new fields for address / registry # / usual secretary email if truly missing — verify `WorkspaceSettings` on full repo `A3-5`), use `z-(--z-modal)`, and fix pluralization in `HerdSaleSheetModal`.

---

## FIX-066 — `FeedLedger` Silent Save / Allocation / Purge Failures & Stale Recall Modal on Species Switch

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G sweep (2026-12-30) — cross-linked: **`IDEA-149`**, **`IDEA-151`**
- **Area:** `src/components/feed-ledger/useFeedLedgerBindings.tsx:156–168, 447–449, 513–516, 527–530`, `src/components/feed-ledger/FeedLedgerBiosecurityTab.tsx:167` *(hidden module `feed`)*

### Exact Defects Observed
1. **Silent save/log failures (`useFeedLedgerBindings.tsx:447–449, 513–516, 527–530`):** In `handleSubmitBatch`, `handleSubmitAllocation`, and `handleSaveRecallFlag`, when `onSaveFeedBatch` or `onLogFeedAllocation` returns `false`, **no error message is shown** (`modalError` / `allocFeedback` stay empty), leaving the keeper wondering whether the save worked.
2. **Stale recall modal across species switch (`useFeedLedgerBindings.tsx:156–168`):** `useSpeciesReset` clears other modal/filter state when switching species, **but does not reset `exposureModalBatch`** — so a Rabbit recall exposure modal can remain open on top of Goats!
3. **Silent biosecurity purge (`FeedLedgerBiosecurityTab.tsx:167`):** `onRunBiosecurityPurge` runs with zero status, count, success, or failure banner afterward.

### Notes for When Fixing on Full Repo (`A3-5`)
- Verify `store.saveFeedBatch`, `logFeedAllocation`, and `runFeedTagBiosecurityAutoPurge` return shapes on full repo (`A3-5`), surface plain-English error/success banners on every path, and reset `exposureModalBatch` inside `useSpeciesReset`.

---

## FIX-067 — `FeedLedger` Inverted `text-base` Label Hierarchy, `"workspace cell signal"` Find/Replace Scar & `ARBA`-Only Watch Copy

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G sweep (2026-12-30) — cross-linked: **`IDEA-148`**, **Division L & P**
- **Area:** `src/components/feed-ledger/FeedLedgerInventoryTab.tsx:267, 273, 279`, `src/components/feed-ledger/FeedLedgerHeader.tsx:170, 182, 192, 197`, `src/components/feed-ledger/FeedLedgerAllocationsTab.tsx:419`, `src/components/feed-ledger/FeedLedgerBiosecurityTab.tsx:306, 425–426`

### Exact Defects Observed
1. **Inverted type hierarchy (codemod `text-base` scar):** `text-base` (16px) field labels sit right above `text-xs` (12px) data values at `FeedLedgerInventoryTab.tsx:267, 273, 279` (`Mill Lot #`, `Mill / Plant`, `Mfr Date`), `FeedLedgerHeader.tsx:170, 182`, and `FeedLedgerAllocationsTab.tsx:419` (`({al.targetType})`).
2. **Global `barn` → `workspace` find/replace scar (`FeedLedgerBiosecurityTab.tsx:426`):** Reads `"even without workspace cell signal"` instead of plain barn/no-service wording.
3. **Rabbit/ARBA-only copy (`FeedLedgerBiosecurityTab.tsx:425`):** Hardcodes `"ARBA feed-issue watch links"` for every species.
4. **Sub-44px link & naive copy:** `FeedLedgerBiosecurityTab.tsx:306` `Open Inventory` is `min-h-[34px]`; `FeedLedgerHeader.tsx:192` says `"Feeds"` and `:197` renders singular `"batch low stock"` even when 2+ batches are low.

### Notes for When Fixing on Full Repo (`A3-5`)
- Restore clear label/value sizing (`text-xs` muted label → `text-sm`/`text-base` value), fix `"workspace cell signal"`, gate `ARBA` links to rabbits, fix pluralization, and bump `Open Inventory` to `min-h-11`.

---

## FIX-068 — `FeedLedger` Layout, Dev Jargon, Sub-44px Controls, Raw Dates & Missing `autoCorrect="off"`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G sweep (2026-12-30) — cross-linked: **`IDEA-148`**, **`IDEA-150`**, **`IDEA-151`**, **Division P**
- **Area:** `src/components/FeedLedgerScreen.tsx:52–71`, `src/components/feed-ledger/FeedLedgerHeader.tsx:95, 107`, `FeedLedgerBatchModal.tsx:81–82, 90, 115, 127, 133, 138, 145, 150`, `FeedLedgerBatchModalFormSections.tsx:36, 42, 51, 57, 66, 71, 76, 99, 106, 122, 127–128, 172, 192, 209, 226, 242, 251, 257`, `FeedLedgerBatchModalOcrCapture.tsx:43, 63, 104, 119, 162, 183`, `FeedLedgerInventoryTab.tsx:218, 224, 337, 352`, `FeedLedgerAllocationsTab.tsx:194, 265, 310, 336, 348`, `FeedLedgerTagPhotoLightbox.tsx:82`, `useFeedLedgerBindings.tsx:487`, `src/components/speciesDashboard/SpeciesFeedBlock.tsx:47, 59–61, 76, 85, 93, 99, 109, 125`

### Exact Defects Observed
1. **Awkward button placement (`FeedLedgerScreen.tsx:52–71`):** `Build Feed Run List` renders *above* the page header and Back button.
2. **Scary developer jargon:** `FeedLedgerHeader.tsx:95` (`"before compression, and auto-purge tag photos after indexing"`), `:107` (`"Export Ledger (.CSV)"`); `FeedLedgerBatchModal.tsx:81–82` (`"Pre-compression OCR reads mill lot stamps at full resolution before shrinking the stored tag photo cleanly for offline SQLite."`); `FeedLedgerBatchModalOcrCapture.tsx:43` (`"(Pre-Compression OCR)"`), `:104` (`"({ocrResult.engine} · {ocrResult.confidence}% conf.)"`).
3. **Sub-44px controls & micro-text:** `FeedLedgerBatchModal.tsx:90` (`38px`), `:115, 127, 138, 150` (`42px`); `FeedLedgerBatchModalFormSections.tsx` (all inputs `42px`, `:76` checkbox lacking `44px` label); `FeedLedgerBatchModalOcrCapture.tsx:63` (`40px`), `:119` lot pills (`32px`), `:162` `Remove Photo` (`34px`), `:183` `text-[10.5px]`; `FeedLedgerInventoryTab.tsx:218, 224` `text-[10.5px]`, `:352` recall note (`38px`); `FeedLedgerTagPhotoLightbox.tsx:82` (`38×38px`); `SpeciesFeedBlock.tsx:47` (`38px`), `:76` tiny `Trace Lots` link, `:85, 93, 99` `text-[10.5px]`, `:125` `text-[11px]`.
4. **Raw dates, missing `autoCorrect="off"`, hover-only notes & rabbit-isms:** Raw `type="date"` (`FeedLedgerBatchModal.tsx:145`, `FeedLedgerBatchModalFormSections.tsx:66`, `FeedLedgerAllocationsTab.tsx:194`); raw ISO dates (`FeedLedgerAllocationsTab.tsx:265`, `useFeedLedgerBindings.tsx:487`); missing `autoCorrect="off"` on lot/mill codes & text fields (`FeedLedgerBatchModal.tsx:133`, `FeedLedgerBatchModalFormSections.tsx:36, 51, 99, 122, 251`, `FeedLedgerAllocationsTab.tsx:310, 336, 348`, `FeedLedgerBiosecurityTab.tsx:437`); hover-only `title={batch.notes}` + `line-clamp-2` (`FeedLedgerInventoryTab.tsx:337`); rabbit-only `"Show Hutch 17% Pellet"` (`FeedLedgerBatchModalFormSections.tsx:127`), `"sewn bag tag"` / `"cage intake"` (`SpeciesFeedBlock.tsx:109`), and stray `#1` badge (`SpeciesFeedBlock.tsx:59–61`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Keep `<input type="file" capture="environment">` (`FeedLedgerBatchModalOcrCapture.tsx:54`) — works natively on **iPhone 15 / iOS Safari** (unlike `FIX-063`!). Move `Build Feed Run List` into the header action group, rewrite jargon in calm barn English, bump controls to `min-h-11`, add `autoCorrect="off"` on codes/lots/mills, and switch raw dates to `formatReadableDate` / segmented date entry (`IDEA-053`).

---

## FIX-069 — `FeedRecallExposureModal` Uses `z-50`, Ignores Hidden `cages` Module & Renders `text-[10px]` Badges

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G sweep (2026-12-30) — cross-linked: **`IDEA-149`**, **Division M**
- **Area:** `src/components/feed-ledger/FeedRecallExposureModal.tsx:100, 148, 216`

### Exact Defects Observed
1. **Modal stacking bug (`:100`):** Uses `z-50` instead of `z-(--z-modal)` (same drift as `FIX-063`, `FIX-065`).
2. **Ungated hidden module (`:148`):** Shows `"Cages / Pens"` even when `isAppRouteEnabled('cages')` is `false`.
3. **Micro-text badge (`:216`):** Status badge drops to `text-[10px]`.

### Notes for When Fixing on Full Repo (`A3-5`)
- Switch to `z-(--z-modal)`, gate `"Cages / Pens"` behind `isAppRouteEnabled('cages')`, and bump badge sizing to readable text with shape/text contrast.

---

## FIX-070 — `FacilityPenCard` & `SpeciesCagesList` Instant Cage Delete & `24px` Instant Occupant Unassign (Zero Confirm / Undo)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G sweep (2026-12-30) — cross-linked: **`IDEA-152`**, **Division B**
- **Area:** `src/components/facility/FacilityPenCard.tsx:219–236, 269`, `src/components/speciesDashboard/SpeciesCagesList.tsx:129–143`, `src/components/speciesDashboard/CageOccupantChips.tsx:52` *(hidden module `cages`)*

### Exact Defects Observed
1. **Instant cage delete:** Both `FacilityPenCard.tsx:219–236` (`onDeleteCage(cage.id)`) and `SpeciesCagesList.tsx:129–143` (`store.deleteCage(c.id)`) delete immediately with **zero confirmation prompt and zero Undo toast**.
2. **Instant `24×24px` occupant `×` unassign:** Both `FacilityPenCard.tsx:269` and `CageOccupantChips.tsx:52` place a tiny `24×24px` `×` right next to the animal name that unassigns immediately on one accidental gloved tap.

### Notes for When Fixing on Full Repo (`A3-5`)
- Reuse `ConfirmDeletePrompt` (`Keep` focused + `Escape`) for deleting pens/cages, verify whether `store.deleteCage` preserves animals safely on full repo (`A3-5`), and add Undo toast + bigger `44px` target (or an explicit move/remove sheet) for occupant removal.

---

## FIX-071 — `FacilityPenBoard` Auto-Task Maintenance Ungated by `tasksEnabled`, Silent Failed Edit Save & Uneditable `editDraft.notes`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G sweep (2026-12-30) — cross-linked: **`IDEA-152`**, **Division M**
- **Area:** `src/components/FacilityPenBoard.tsx:164, 177–187, 258, 374, 452–464`, `src/components/facility/FacilityPenEditDraft.tsx:32, 58`

### Exact Defects Observed
1. **Inconsistent `tasksEnabled` gate:** `FacilityPenBoard.tsx:374` checks `tasksEnabled`, yet the auto-schedule maintenance reminder toggle (`:452–464`) and `onSaveTask(nextTask)` (`:258`) are **not** gated by `tasksEnabled`!
2. **Silent failed pen edit (`:177–187`):** `savePenEditedCage` shows **no error message** when `saved === false`.
3. **Hidden/lost `notes` field (`FacilityPenEditDraft.tsx:32, 58`):** `editDraft.notes` exists in state and is persisted at `FacilityPenBoard.tsx:164`, **but there is NO `<input>` or `<textarea>` for `notes` inside `FacilityPenEditDraft.tsx`!**

### Notes for When Fixing on Full Repo (`A3-5`)
- Gate maintenance reminder toggle & task writes on `tasksEnabled`, display a clear error banner when `savePenEditedCage` fails, and expose a real `Notes` textarea in `FacilityPenEditDraft.tsx`.

---

## FIX-072 — Facility / Cages Widespread `24–38px` Tap Targets, `grid-cols-3` Phone Crush, Raw Dates & Stray `#1` Badge

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G sweep (2026-12-30) — cross-linked: **`IDEA-152`**, **`IDEA-153`**, **Division B & L**
- **Area:** `src/components/FacilityPenBoard.tsx:361, 382, 404, 420, 442, 497, 502, 528, 614, 629, 723`, `src/components/facility/FacilityPenCard.tsx:135, 181, 197, 215, 233, 257, 301, 315, 324, 350, 365`, `src/components/facility/FacilityPenAssignment.tsx:74, 121, 128`, `src/components/facility/FacilityPenEditDraft.tsx:88, 91, 98, 101, 108, 128, 153, 180, 196, 248`, `src/components/speciesDashboard/CagesNewCageForm.tsx:102, 134`, `src/components/speciesDashboard/SpeciesCagesHeader.tsx:58, 72, 86, 96, 106, 118–120`, `src/components/speciesDashboard/SpeciesCagesList.tsx:125, 140, 156, 164, 173, 181, 189, 220, 240, 279, 287`

### Exact Defects Observed
1. **Severe sub-44px tap targets:**
   - `FacilityPenBoard.tsx`: `:361` (`30px` filters), `:382` (`32px` select), `:404, 420, 442` (`32px` print buttons), `:528` (`26px` unregistered chips), `:614, 629` (`28px` row prints), `:723` (`38px` close).
   - `FacilityPenCard.tsx`: `:181, 197, 215, 233` (`32×32px`), `:315, 324` (`26×26px` `−1`/`+1`), `:365` (`28px` `Log Done`).
   - `FacilityPenAssignment.tsx`: `:74` (`32px`), `:121, 128` (`28px` `Assign Anyway` / `Cancel`).
   - `FacilityPenEditDraft.tsx` & `CagesNewCageForm.tsx`: controls at `32–38px`; `CagesNewCageForm.tsx:102` bare toggle lacks `aria-expanded` & `min-h-11`.
   - `SpeciesCagesHeader.tsx`: `:58, 72` (`32px` Board/List toggle), `:86, 96` (`sm:min-h-[38px]`), `:106` (`38px` `Add Location`).
   - `SpeciesCagesList.tsx`: `:125, 140, 220` (`36px`), `:156, 164, 173` (`34px`), `:181, 189, 279, 287` (`32px`).
2. **Micro-text & phone crush:** `FacilityPenBoard.tsx:497` (`10px`), `:502` (`10.5px`); `FacilityPenCard.tsx:135` (`10px`), `:257, 301, 350` (`10.5px`); `FacilityPenEditDraft.tsx:88, 98, 108, 128` (`10.5px`), `:180` **`grid-cols-3`** phone crush; `CagesNewCageForm.tsx:134` **`grid-cols-3`** phone crush.
3. **Raw dates, missing `autoCorrect="off"`, rabbit-isms & stray badge:** Raw `type="date"` (`FacilityPenEditDraft.tsx:248`); missing `autoCorrect="off"` (`FacilityPenEditDraft.tsx:91, 101, 153, 196`, `CagesNewCageForm.tsx`, `SpeciesCagesList.tsx`); rabbit-only `"4 oz/head"` / `"Hutch R-09"` (`CagesNewCageForm.tsx`) & `"Move from Another Cage"` (`SpeciesCagesList.tsx:240`); stray `#1` badge (`SpeciesCagesHeader.tsx:118–120`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Lift interactive targets to `min-h-11` (except the owner-exempted `HomeSpeciesCard` tiny reorder arrows), stack `grid-cols-3` into `grid-cols-1 sm:grid-cols-3`, add `autoCorrect="off"` to pen/row/code inputs, remove stray `#1` badge, and swap rabbit-only placeholders to species-aware copy.

---

## FIX-073 — `HealthWatchUi` Raw `YYYY-MM-DD` Dates, Unbacked `healthWatchPins` Sidecar, `OFFLINE-SURFACE-1` Exclusion & Zero Undo on `Better`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G sweep (2026-12-30) — cross-linked: **`IDEA-155`**, **Division K & O**
- **Area:** `src/components/HealthWatchUi.tsx:8–11, 71, 101, 273, 325–326, 330`

### Exact Defects Observed
1. **Raw ISO dates (`:71, 101, 273, 325–326`):** Displays raw `pin.checkInIso` (`YYYY-MM-DD`) instead of `formatReadableDate`.
2. **Unbacked `localStorage` sidecar:** Persists active watch pins via `src/domain/healthWatchPins` outside main backup/store *(verify exact key and backup inclusion on full repo `A3-5`!)*.
3. **Offline availability risk (`:8–11`):** Explicitly marked excluded from offline precache (`OFFLINE-SURFACE-1`) — verify whether a keeper in a dead-zone barn can open Health Watch without a prior online visit!
4. **Zero Undo on `Better` (`:330`):** Clears the sick/watch pin immediately on one tap with no Undo toast.

### Notes for When Fixing on Full Repo (`A3-5`)
- Otherwise exemplary (`min-h-11`, ARIA). Audit `healthWatchPins` in Division K/O, format dates with `formatReadableDate`, add Undo toast on `Better`, and revisit `OFFLINE-SURFACE-1` precaching.

---

## FIX-074 — `HealthReference` Sub-44px Controls, `D:\\` Double-Backslash Bug, Technical Jargon, `toLocaleDateString` & iOS Safari PDF `<iframe>` Risk

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G sweep (2026-12-30) — cross-linked: **`IDEA-156`**, **Division J, O & P**
- **Area:** `src/components/HealthReferencePanel.tsx:150, 248`, `src/components/settings-sync/HealthReferenceCards.tsx:108, 115, 199–200, 213, 226, 291, 351, 372, 415, 480, 493, 536`, `src/components/healthReference/HealthReferenceBackupReminder.tsx:40, 49, 57, 82`, `src/components/healthReference/HealthReferencePdfFolder.tsx:74, 78–84, 102, 111, 120, 132, 151, 169, 175, 181, 192, 217`, `src/components/healthReference/HealthReferencePdfList.tsx:52, 67, 92, 102, 127, 136, 143–148`

### Exact Defects Observed
1. **Literal double backslash in placeholder (`HealthReferencePdfFolder.tsx:175`):** JSX attribute renders `D:\\Livestock\\Vet-Guides` instead of `D:\Livestock\Vet-Guides`.
2. **iOS Safari inline `blob:` PDF `<iframe>` risk (`HealthReferencePdfList.tsx:143–148`):** Previews vet PDFs inside `<iframe src={objectUrl}>` with no `"Open / Share PDF"` fallback — **verify on owner's iPhone 15 / iOS Safari**, where inline `blob:` PDF iframes frequently fail or clip to page 1.
3. **Technical / insider jargon:** `HealthReferenceCards.tsx:199–200` (`allowedLanguages` / `APP_LOCALE` raw codes), `HealthReferenceBackupReminder.tsx:40` (`"Pedigree .ZIP backups"`), `HealthReferencePdfFolder.tsx:74` (`"Merck/extension PDFs"`), `:78–84` (`"Needs re-authorization"` / raw `permissionState`), plus `HealthReferencePdfList.tsx:92` `toLocaleDateString('en-US')` instead of `formatReadableDate`.
4. **Sub-44px controls & micro-text:** `HealthReferencePanel.tsx:150` (un-sized `Dismiss`), `:248` (`40×40px`); `HealthReferenceCards.tsx:115, 415, 536` (`36px`), `:213, 226, 372, 493` (`32px`), `:291` (`sm:min-h-[34px]`), `:351, 480` (`text-[10px]`), `:108` missing `autoCorrect="off"`; `HealthReferenceBackupReminder.tsx:49, 57` (`36px`), `:82` (`30px`); `HealthReferencePdfFolder.tsx:102, 111, 120` (`sm:min-h-[34px]`), `:132, 151` (`sm:min-h-[36px]`), `:181, 192, 217` (`38px`), `:169` missing `autoCorrect="off"`; `HealthReferencePdfList.tsx:52, 67` (`36px`), `:102, 127` (`34px`), `:136` (`sm:min-h-[34px]`).
5. **Note on file location:** `HealthReferenceCards.tsx` lives inside `src/components/settings-sync/` — watch during **Division P** Settings untangling and Module Hider boundary checks.

### Notes for When Fixing on Full Repo (`A3-5`)
- Fix the `D:\\` literal, add a one-tap `"Open / Share PDF"` fallback alongside preview on Safari/mobile, smooth jargon into plain English, replace `toLocaleDateString('en-US')` with `formatReadableDate`, add `autoCorrect="off"` on domain/path inputs, and bump controls to `min-h-11`. *(Also minor polish noted in `WithdrawalPoster.tsx:86` and `VetPacketButton.tsx:54` hover-only `title` attributes — otherwise both files are exemplary!)*

---

## FIX-075 — `WoolHarvestPanel` Baseline Hygiene & Wool Panel Fixes

- **Status:** Open — **Unparked by owner (2026-12-30)** *(scheduled in Tier 1 `T1-17`; verify `IAGARB` / `325g` rules with real wool-breed keepers when building!)*
- **Reported by:** Division G sweep (2026-12-30) — cross-linked: **`IDEA-157`**, **Division L**
- **Area:** `src/components/WoolHarvestPanel.tsx:164, 218, 224, 236, 248, 283, 301, 311, 364, 385, 399, 406, 414, 475–477` *(hidden module `wool`)*

### Exact Defects Observed
1. **Baseline phone/input defects:** `:218` `p-1 sm:p-4`, `:224` raw `type="date"`, `:164` (`38px`), `:236, 248, 283, 301, 311, 399, 406, 414, 477` (`36px`), `:385` (`34px`).
2. **Touch & safety gaps:** `:364` hover-only `title={pos.guidance}`, `:475` instant delete with zero confirmation or Undo.
3. **Hardcoded breed/org assumptions:** Embeds `IAGARB` / `325g` rules *(verify with a real wool-breed tester before keeping, editing, or shipping!)*.

---

## FIX-076 — `src/app/moduleCrosstalk.ts` Is Stale for Division G (`feed`, `cages`, `healthReference`, `withdrawal-poster`)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G sweep (2026-12-30) — cross-linked: **`FIX-064`**, **`IDEA-158`**, **Division M**
- **Area:** `src/app/moduleCrosstalk.ts:97, 113, 121, 136, 148`

### Exact Defects Observed
- **`feed: ['herd', 'economics']` (`:113`):** Omits `cages`, `breeding` (reads litters/breedings), `memo` (`FeedRunListSheet` reads `memoText` & `loadMemoPinPreference`!), and `ocr-parser` (tag OCR).
- **`cages: ['dashboard', 'herd', 'bench', 'breeding']` (`:148`):** Omits `feed`, `tasks` (`onSaveTask` maintenance scheduling!), `cage-cards`, and `qr-codes`.
- **`healthReference: ['herd']` (`:121`):** Omits reciprocal `dashboard` edge (already listed at `:97` `dashboard -> healthReference`).
- **`withdrawal-poster: ['dashboard']` (`:136`):** Omits `herd` (reads care logs) and cross-surfaces (`bench` / `shows` withdrawal holds once unified per `IDEA-154`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Update `MODULE_TALKS_TO` alongside Division F's `FIX-064` so Admin's module graph stays honest as hidden modules turn on. Also verify `loadMemoPinPreference` (`src/domain/memoTemplates.ts`) during Division K/O sidecar `localStorage` audit.

---

## FIX-077 — `FeedLedgerScreen` Places `FeedLedgerBurnRateCard` Above Header & `FeedRunListSheet` Is Excluded from Offline Precache + Uses `z-50`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-068`**, **`IDEA-160`**, **Division K & O**
- **Area:** `src/components/FeedLedgerScreen.tsx:52–78`, `src/components/FeedRunListSheet.tsx:10–12, 76`

### Exact Defects Observed
1. **Above-the-fold inversion (`FeedLedgerScreen.tsx:52–77`):** Not only does `Build Feed Run List` sit above the page header/Back button (`FIX-068`), **`FeedLedgerBurnRateCard` (`:72–77`) ALSO renders above `FeedLedgerHeader` (`:78`)**, pushing the page title, Back button, and tabs down off a phone's first screen!
2. **Offline dead-zone risk (`FeedRunListSheet.tsx:10–12`):** Folded into the excluded `DailyBarnWrapUpSheet` lazy chunk in `vite.config.ts` so it **never enters the service-worker precache** — a keeper at the feed mill or barn without signal may not be able to open their feed run list!
3. **Modal stacking drift (`FeedRunListSheet.tsx:76`):** Uses `z-50` instead of `z-(--z-modal)` (same pattern as `FIX-063`, `FIX-065`, `FIX-069`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Move `FeedLedgerHeader` to the top of `FeedLedgerScreen`, place `FeedLedgerBurnRateCard` and `Build Feed Run List` cleanly below/inside the header/overview, switch `FeedRunListSheet` to `z-(--z-modal)`, and evaluate precaching `FeedRunListSheet` separately from `DailyBarnWrapUpSheet`.

---

## FIX-078 — Full-Screen `FacilityPenBoard` Drops `<SaveFailureNotice scope="cages" />` & `AnimalEditorCageField` Duplicate `<datalist>` / Missing `autoCorrect="off"`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-048`**, **`FIX-066`**, **`IDEA-161`**, **Division M**
- **Area:** `src/components/speciesDashboard/SpeciesDashboardOverlays.tsx:631–661`, `src/components/speciesHubBlocks/otherBlocks.tsx:240`, `src/components/animalEditor/AnimalEditorCageField.tsx:38–40, 48, 60`

### Exact Defects Observed
1. **Missing save-failure banner on full-screen board:** `speciesHubBlocks/otherBlocks.tsx:240` properly mounts `<SaveFailureNotice scope="cages" />`, **but `SpeciesDashboardOverlays.tsx:631–661` mounts full-screen `FacilityPenBoard` with zero `<SaveFailureNotice scope="cages" />`!** (`FeedLedgerScreen.tsx` & `routes/feed.tsx` also omit `<SaveFailureNotice scope="feed" />` — verify on full repo `A3-5` whether `store.saveFeedBatch` / `logFeedAllocation` report into `SaveFailureNotice`.)
2. **Duplicate `<datalist>` ID & form hygiene (`AnimalEditorCageField.tsx:38–40, 48, 60`):** Hardcoded `id="cage-suggestions"` (cross-ref `FIX-048`), missing `autoCorrect="off"` (`:38`), rabbit-only `"e.g. Hutch R-07"` placeholder (`:40`), and `text-[11px]` capacity warning (`:60`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Mount `<SaveFailureNotice scope="cages" />` inside full-screen `FacilityPenBoard`, verify `feed` save-failure reporting, use `useId()` for the datalist ID, add `autoCorrect="off"`, and switch to species-aware placeholder copy.

---

## FIX-079 — `SpeciesShowWithdrawalWarning` Assumes `clearDateIso` Always Exists (Missing `"Missing Clear Date — HOLD"` Guard)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division G Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-047`**, **`FIX-055`**, **`IDEA-154`**, **`IDEA-159`**
- **Area:** `src/components/speciesDashboard/SpeciesShowWithdrawalWarning.tsx:48–50` *(compare `src/components/WithdrawalPoster.tsx:71–73`)*

### Exact Defects Observed
- `WithdrawalPoster.tsx:71–73` explicitly highlights missing withdrawal clear dates as **`missing clear date — HOLD`**.
- `SpeciesShowWithdrawalWarning.tsx:48–50` calls `formatReadableDate(c.evaluation.clearDateIso)` unconditionally inside the warning copy — if a conflict ever has an empty/unknown `clearDateIso`, the message won't shout **`Missing clear date — HOLD`**!

### Notes for When Fixing on Full Repo (`A3-5`)
- Verify `ShowWithdrawalConflictEvaluation` on full repo (`A3-5`) and ensure blank/missing `clearDateIso` always prints **`Missing clear date — HOLD`** (never blank or cleared).

---

## FIX-080 — Invalid `<span>` Inside `<option>` in `CrmOptionList.tsx` Breaks Privacy Blur & Picker Rendering

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H sweep (2026-12-30) — cross-linked: **`IDEA-163`**, **`IDEA-165`**, **`IDEA-172`**
- **Area:** `src/components/client-crm/CrmOptionList.tsx:31–33`

### Exact Defects Observed
- Renders `<option key={c.id} value={c.id}><span className="privacy-sensitive">{c.fullName}</span></option>`.
- HTML forbids child elements inside `<option>` — triggers DOM nesting warnings, silently fails to apply Privacy Blur to native `<select>` option text, and risks broken pickers on mobile / iOS Safari.

### Notes for When Fixing on Full Repo (`A3-5`)
- Remove the nested `<span>` inside `<option>` and apply privacy-sensitive handling at the `<select>` / container level or inside a custom searchable picker (`IDEA-165`).

---

## FIX-081 — Ungated `CRM Reports` Button Navigates to Hidden `reports` Route

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H sweep (2026-12-30) — cross-linked: **`IDEA-159`**, **`IDEA-163`**, **`IDEA-174`**
- **Area:** `src/components/client-crm/ClientCrmHeader.tsx:68–75`, `src/components/routes/crm.tsx:31`

### Exact Defects Observed
- `CRM Reports` renders unconditionally and invokes `onOpenReports` → navigates to `reports` even when `reports` is hidden by `ModuleHider`.
- Contrast with the good gating pattern in `JudgeShowsTab.tsx:91` (`isAppRouteEnabled('economics') && Boolean(onOpenEconomics)`).

### Notes for When Fixing on Full Repo (`A3-5`)
- Gate the button with `isAppRouteEnabled('reports') && Boolean(onOpenReports)` before turning on `crm`.

---

## FIX-082 — CRM Silent / Data-Loss Defects (`completedDateIso` Overwrite, Silent Payment Return, Stale `crmFormError`, Single `depositPaidDateIso`)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H sweep (2026-12-30) — cross-linked: **`IDEA-163`**, **`IDEA-166`**, **`IDEA-172`**
- **Area:** `src/components/ClientCrmScreen.tsx:195, 458–459, 496, 510`, `src/components/client-crm/ClientFormDialog.tsx`

### Exact Defects Observed
1. **Silent historical date overwrite (`ClientCrmScreen.tsx:458–459`):** Editing an already `'Picked Up / Completed'` reservation silently replaces `completedDateIso` with `todayIso`, destroying the original pickup date.
2. **Silent validation drop (`ClientCrmScreen.tsx:496`):** `if (addCents <= 0) return;` in `handleRecordPaymentSubmit` returns with **zero error message** to the user.
3. **Stale & unrendered form error (`ClientCrmScreen.tsx:195`, `ClientFormDialog.tsx`):** `openNewClientModal` forgets to clear `crmFormError`, and `ClientFormDialog.tsx` never renders `crmFormError` at all.
4. **Payment date overwrite (`ClientCrmScreen.tsx:510`):** Recording a second payment overwrites the single scalar `depositPaidDateIso` (no itemized payment history or refund/forfeit support).

### Notes for When Fixing on Full Repo (`A3-5`)
- Preserve existing `completedDateIso` on edit, show an explicit inline error when `addCents <= 0`, clear and render `crmFormError` in `ClientFormDialog`, and evaluate itemized payment records (`IDEA-166`). Verify `store.saveClientContact` / `store.completeReservationSale` behavior on full repo (`A3-5`).

---

## FIX-083 — Uneditable CRM Draft Fields & Filtered-Out Linked Animal / Pairing on Edit

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H sweep (2026-12-30) — cross-linked: **`FIX-071`**, **`IDEA-165`**, **`IDEA-171`**
- **Area:** `src/components/client-crm/ReservationFormDialog.tsx:162–166`, `src/components/client-crm/WaitlistFormDialog.tsx:217–222`, `src/components/client-crm/crmTypes.ts:103, 117, 120, 126, 131`, `src/components/ClientCrmScreen.tsx:260, 337, 340, 346, 351, 412, 445, 450, 456, 463`

### Exact Defects Observed
1. **Uneditable reservation fields (same `FIX-071` pattern):** `ReservationFormDialog.tsx` carries **zero inputs** for `pickOrder`, `reservedDateIso`, `depositPaidDateIso`, and `healthGuaranteeNotes` even though `crmTypes.ts` and `ClientCrmScreen.tsx` initialize and save them.
2. **Uneditable waitlist field:** `WaitlistFormDialog.tsx` carries **zero input** for `lastContactedDateIso`.
3. **Vanishing linked records on edit:** `ReservationFormDialog.tsx:162–166` filters Linked Animal strictly to `availableAnimals` (`isAnimalInHerd`), hiding the linked animal when editing a completed reservation for a sold animal. `WaitlistFormDialog.tsx:217–222` filters `Preferred Pairing / Litter` strictly to `activeBreedings` (`status !== 'Missed' && status !== 'Weaned'`), hiding a now-weaned pairing on edit.

### Notes for When Fixing on Full Repo (`A3-5`)
- Expose the hidden fields cleanly inside progressive-disclosure sections and always keep the currently linked animal/pairing visible as a selectable option while editing an existing record.

---

## FIX-084 — `CompleteSaleDialog` Missing `"Missing clear date — HOLD"` Guard & `ClientsTab` Unwarned Linked-Record Delete

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H sweep (2026-12-30) — cross-linked: **`FIX-079`**, **`IDEA-163`**, **`IDEA-165`**
- **Area:** `src/components/client-crm/CompleteSaleDialog.tsx:82–83`, `src/components/client-crm/ClientsTab.tsx:63–64, 157–169`

### Exact Defects Observed
1. **Withdrawal clear-date gap (`CompleteSaleDialog.tsx:82–83`):** Calls `formatReadableDate(completeSaleWithdrawal.clearDateIso)` unconditionally without `"Missing clear date — HOLD"` parity (`WithdrawalPoster.tsx:71–73`, `FIX-079`).
2. **Unwarned client delete (`ClientsTab.tsx:157–169`):** Deleting a client gives **zero warning** about linked `reservations` or `waitlist` entries even though `resCount` and `waitCount` are already computed right above at `:63–64`.

### Notes for When Fixing on Full Repo (`A3-5`)
- Add the `"Missing clear date — HOLD"` fallback inside `CompleteSaleDialog`, warn clearly with exact reservation/waitlist counts on delete, and verify `store.deleteClientContact` orphan/cascade handling on full repo (`A3-5`).

---

## FIX-085 — CRM Inverted `text-base`, Sub-44px Controls, Raw `type="date"`, Missing `autoCorrect="off"`, Truncated Names, Copy & `scope="screen"` Save Banner Note

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H sweep (2026-12-30) — cross-linked: **`FIX-067`**, **`IDEA-172`**, **`IDEA-173`**
- **Area:** `ClientCrmHeader.tsx:200`, `ClientsTab.tsx:75, 77, 131`, `ClientFormDialog.tsx:54–200`, `WaitlistFormDialog.tsx:61–291`, `ReservationFormDialog.tsx:62–345`, `PaymentDialog.tsx:66–109`, `CompleteSaleDialog.tsx:67, 93, 96, 102, 113`, `CrmClientPicker.tsx:33`, `CrmWorkspace.tsx:87, 100`, `SourceBreedersPanel.tsx:75, 182, 186`, `ClientCrmScreen.tsx:737`

### Exact Defects Observed
1. **Inverted `text-base` metadata (`FIX-067` pattern):** `ClientCrmHeader.tsx:200` (`text-base font-mono` date beside `text-xs` title) and `ClientsTab.tsx:131` (`text-base` reservation/waitlist count footer).
2. **Sub-44px controls & tiny checkboxes:** `34px` close `×` and `38px` inputs/selects across `ClientFormDialog`, `WaitlistFormDialog`, `ReservationFormDialog`, `PaymentDialog`, `CompleteSaleDialog`, and `CrmClientPicker`; un-sized checkboxes at `CompleteSaleDialog.tsx:102, 113`.
3. **Raw `type="date"` & missing `autoCorrect="off"`:** Raw `type="date"` at `WaitlistFormDialog.tsx:228, 242, 256`, `ReservationFormDialog.tsx:268, 282, 296, 310`, `PaymentDialog.tsx:94`, `CompleteSaleDialog.tsx:93`. Missing `autoCorrect="off"` on `CrmWorkspace.tsx:100`, `SourceBreedersPanel.tsx:75`, and name/email/tag/address/breed/variety/agreement/payment inputs.
4. **Mobile legibility & micro-text:** `ClientsTab.tsx:75, 77` uses `truncate` + hover-only `title` on client/ranch names (invisible on phones); `SourceBreedersPanel.tsx:182, 186` uses `text-[10px]` badges *(otherwise exemplary `min-h-11` / `aria-expanded` / `aria-controls`!)*.
5. **Copy, extension & save-failure note:** Rabbit-ism `"e.g. Black Doe #B14 or 1st Pick Buck from Fall Litter"` (`ReservationFormDialog.tsx:194`); jargon `(.CSV)` (`CrmWorkspace.tsx:87`); `.htm` extension (`ClientCrmScreen.tsx:737`, inconsistent with `.html` in `MileageTaxPanel.tsx:36`); **Pass 2 correction:** `src/components/saveFailureScope.ts:38–42` intentionally maps CRM saves to `scope="screen"` (carried by the top-level banner, *not* a per-screen `<SaveFailureNotice>` — do not invent `scope="crm"`).

---

## FIX-086 — `EconomicsHeaderBar` `"Back to Hub"` & `"workspace expenses"` Scar, Ungated `Link Feed Lot`, Missing `isSubmitting` Close Guard & Broad `aria-invalid`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H sweep (2026-12-30) — cross-linked: **`FIX-067`**, **`IDEA-167`**, **`IDEA-172`**, **`IDEA-173`**
- **Area:** `src/components/economics/EconomicsHeaderBar.tsx:151, 167`, `src/components/economics/economicsModals/LedgerEntryModal.tsx:78, 88, 135–147`, `src/components/economics/economicsModals/ProcessingModal.tsx:55, 82`, `src/components/economics/economicsModals/useEconomicsModals.ts:133–136`, `src/components/EconomicsLedgerScreen.tsx:190–223`

### Exact Defects Observed
1. **Obsolete nav & find/replace scar:** `EconomicsHeaderBar.tsx:151` says **`"Back to Hub"`** (pre-3-room label; should be `Back to {speciesProfile.name}`), and `:167` says **`"workspace expenses & receipts"`** (`barn` → `workspace` scar, same `FIX-067` pattern!).
2. **Ungated `Link Feed Lot` (`LedgerEntryModal.tsx:135–147`):** Displays `"Link Feed Lot (prevents double counting)"` even when the `feed` module is hidden (`youthBooks` *is* properly gated at `useEconomicsModals.ts:47–49`).
3. **Modal dismiss mid-save:** `useEconomicsModals.ts:133–136` (`closeLedger`, `closeProc`, `closeProject`) and `EconomicsLedgerScreen.tsx:190–223` lack an `isSubmitting` guard.
4. **Broad `aria-invalid`:** `LedgerEntryModal.tsx:78, 88` and `ProcessingModal.tsx:55, 82` apply `aria-invalid={Boolean(error)}` to multiple unrelated fields simultaneously.

---

## FIX-087 — `ProjectsTab` Instant Zero-Confirm `p-1` Feed-Log Delete, Misleading `"Its feed log entries stay."` Copy & Uneditable `ProjectBookModal` Fields

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H sweep (2026-12-30) — cross-linked: **`FIX-070`**, **`FIX-071`**, **`IDEA-170`**, **Division I**
- **Area:** `src/components/economics/ProjectsTab.tsx:235, 401–409`, `src/components/economics/economicsModals/ProjectBookModal.tsx`, `src/components/economics/ledgerDrafts.ts:88, 93, 232, 239`, `src/components/EconomicsLedgerScreen.tsx:552, 558, 591–594`

### Exact Defects Observed
1. **Instant zero-confirm delete (`ProjectsTab.tsx:401–409`):** Deletes a Youth Project Feed Log entry on one tap via an un-sized **`p-1` (~22×22px) trash button** (same `FIX-070` pattern!).
2. **Likely misleading delete reassurance (`ProjectsTab.tsx:235`):** Delete confirmation claims **`"Its feed log entries stay."`**, **yet `feedLogs` is embedded directly inside `YouthProjectBook`** (`EconomicsLedgerScreen.tsx:591–594`). *(Verify `store.deleteYouthProjectBook` on full repo `A3-5` before fixing copy or storage!)*
3. **Uneditable draft fields (`ProjectBookModal.tsx`):** `linkedBreedingIds` (`ledgerDrafts.ts:88, 232`, `EconomicsLedgerScreen.tsx:552`) and `notes` (`ledgerDrafts.ts:93, 239`, `EconomicsLedgerScreen.tsx:558`) have **zero inputs** in `ProjectBookModal.tsx`.

---

## FIX-088 — Economics / Processing / Projects / Ledger Sub-44px Controls, Wide Tables, Micro-Text, Raw Dates, Rabbit-Isms, Dead Props & `.htm`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H sweep (2026-12-30) — cross-linked: **`IDEA-168`**, **`IDEA-171`**, **`IDEA-172`**, **`IDEA-173`**
- **Area:** `EconomicsHeaderBar.tsx:251, 297`, `ProcessingTab.tsx:123–124, 131, 189, 275, 297, 325, 336, 341, 364, 405, 428, 488`, `ProjectsTab.tsx:148, 168, 171, 196, 204, 215, 227, 250, 261, 269, 277, 285, 318, 321–373`, `economicsModals/shared.ts:85–86`, `LedgerEntryModal.tsx:79, 172, 180, 198`, `ProcessingModal.tsx:142, 169–172`, `ProjectBookModal.tsx:161`, `LedgerFilterBar.tsx`, `LedgerKpiCards.tsx:76`, `LedgerTable.tsx:65, 119, 134, 174, 197`, `LedgerMargins.tsx:41, 52, 76, 93–94, 139, 156`, `EconomicsLedgerScreen.tsx`

### Exact Defects Observed
1. **Sub-44px controls & micro-text:** `32–40px` controls, un-sized `Dismiss`/butcher chips/animal links, tiny checkboxes (`ProjectBookModal.tsx:161`), and `text-[10px]` badges/labels across `EconomicsHeaderBar`, `ProcessingTab`, `ProjectsTab`, `economicsModals/shared.ts`, `LedgerEntryModal`, `ProcessingModal`, `LedgerFilterBar`, `LedgerTable`, and `LedgerMargins`.
2. **Wide phone tables:** `LedgerMargins.tsx:76, 139` renders 6-column and 5-column tables with no phone card layout (plus naive `(s)` plural at `:93–94`).
3. **Raw `type="date"`, missing `autoCorrect="off"` & `.htm`:** Raw `type="date"` in `ProjectsTab.tsx:318`, `economicsModals/shared.ts:85–86`, and `LedgerFilterBar.tsx`; missing `autoCorrect="off"`; `.htm` export extension in `ProjectsTab.tsx:196`.
4. **Rabbit-isms & dev jargon:** `Kit` / `"By cage zone"` / `"meat or pelt"` (`ProcessingTab.tsx:123–124, 131, 488`); `"nest box hay, or Buck stud service fee"` (`LedgerEntryModal.tsx:79`); `"Pelt Color & Fur Density Notes"` / `"Castors prime density"` (`ProcessingModal.tsx:169–172`); `"WebP/JPEG (~960px)"` (`LedgerEntryModal.tsx:172`); `"Compressed WebP/JPEG attachments"` (`LedgerKpiCards.tsx:76`).
5. **Dead props & save-failure note:** `LedgerFilterBar.tsx` carries unused props (`setLedgerDraft`, `setLedgerError`, `setLedgerModalOpen`) and unused `Plus` import. **Pass 2 correction:** `src/components/saveFailureScope.ts:38–42` intentionally maps Economics/Processing/Project Book saves to `scope="screen"` (top-level banner, not a per-screen `<SaveFailureNotice>`). **Owner decided `#8` (2026-12-30):** once a harvest batch is marked **`Processed`**, hide `Scheduled:` (`ProcessingTab.tsx:348–350`; also check `:191` dropdown & `ledgerDrafts.ts:148` default `scheduledDateIso: today`) and ensure it no longer stays open in **`Tasks`** *(verify linked task cleanup on full repo `A3-5`!)*. **Owner decided `#9` (2026-12-30):** adapt `ProjectsTab` heading/button to only enabled youth org(s) (`4-H` or `FFA`), dual wording only when both enabled — *verified: `ProjectsTab.tsx:120–152` already calls `formatYouthBooksLabel` (`EconomicsHeaderBar.tsx:52–56`); verify remaining tabs/modals/reports on full repo `A3-5`.*

---

## FIX-089 — `MileageEntryFormBottom` Ungated `Linked Show` & `Linked Client`, Hardcoded `'Rabbit'`, Missing `isSubmitting` Guard & CSV `try/catch`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H sweep (2026-12-30) — cross-linked: **`IDEA-169`**, **`IDEA-171`**, **`IDEA-172`**, **`IDEA-174`**
- **Area:** `src/components/mileageTax/MileageEntryFormBottom.tsx:91–126`, `src/components/mileageTax/shared.ts:47`, `src/components/mileageTax/useMileageTaxPanelState.ts:67–70, 118–129`, `src/components/mileageTax/useMileageTaxPanelActions.ts:48–49, 147`

### Exact Defects Observed
1. **Ungated dropdowns (`MileageEntryFormBottom.tsx:91–126`):** `Linked Show` and `Linked Client` `<select>`s render unconditionally even when `shows` or `crm` is hidden via `ModuleHider`.
2. **Hardcoded species (`mileageTax/shared.ts:47`):** `makeEmptyForm()` calls `createMileageLogDraft('Rabbit')` regardless of active species!
3. **Missing `isSubmitting` guard (`useMileageTaxPanelState.ts:67–70`):** `closeModal` can dismiss mid-save (unlike CRM).
4. **Dead lines, fallback scar & export error gap:** `useMileageTaxPanelActions.ts:48–49` has dead `void _formError; void foldSearchText;`; CSV export (`useMileageTaxPanelActions.ts:138–148`) lacks `try/catch` error notice (unlike `EconomicsLedgerScreen.tsx:344–366`). **Owner decided `#7` (2026-12-30):** wrap in `try/catch` — `downloadTextFile` (`webFileActions.ts:465`) is shared & healthy — **notify inline when just Mileage fails, globally for global issues, and *either way* tell the keeper how to unbreak it.** Also `useMileageTaxPanelState.ts:122` falls back to `'Workspace'`. *(Verify on full repo `A3-5` whether `generateAnnualMileageTaxHtml` filters `mileageLogs` by `yearLabel` / `purposeFilter` internally, as `useMileageTaxPanelState.ts:118–129` passes all `mileageLogs`!)*

---

## FIX-090 — Mileage `26–38px` Controls, Micro-Text, Raw Dates, Missing `autoCorrect="off"`, Raw Cents Input Trap & Unqualified IRS-Only Copy

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H sweep (2026-12-30) — cross-linked: **`IDEA-169`**, **`IDEA-173`**
- **Area:** `src/components/mileageTax/MileageTripList.tsx:37, 57, 104, 108, 113, 126`, `MileageEntryFormTop.tsx:35, 84, 122, 201, 209, 214`, `MileageEntryFormBottom.tsx:38, 51`, `MileageKpiCards.tsx:34, 48`, `MileageToolbar.tsx`, `MileageEntryModal.tsx`

### Exact Defects Observed
1. **Tiny tap targets:** `MileageTripList.tsx:57` clear-search `×` is **`min-h-[26px] min-w-[26px]`**; `MileageEntryFormTop.tsx:122` (`Use Odometer Delta`) uses `sm:min-h-[28px]`; `MileageEntryFormBottom.tsx:38` rate preset buttons use **`min-h-[28px]`**; widespread `34–38px` controls and un-sized checkboxes (`MileageEntryFormTop.tsx:201, 209`).
2. **Micro-text, raw dates & missing `autoCorrect="off"`:** `text-[10px]` badges (`MileageTripList.tsx:104, 108, 113`), raw `type="date"` (`MileageEntryFormTop.tsx:35`), missing `autoCorrect="off"`.
3. **Raw cents-per-mile trap (`MileageEntryFormBottom.tsx:51`):** Asks for integer **cents per mile** — easy for keepers to type `0.70` thinking dollars instead of `70` cents!
4. **Unqualified IRS-only claims & jargon:** `"100% IRS logged"` / `"Total Tax Deduction"` (`MileageKpiCards.tsx:34, 48`), `"Eligible IRS tax-deductible travel"` (`MileageEntryFormTop.tsx:214`) with no verify-with-accountant / jurisdiction disclaimer; `"Home Facility"` (`MileageEntryFormTop.tsx:84`); `"Contemporaneous Trip Ledger"` (`MileageTripList.tsx:37`); cryptic `"tolls/pkg"` (`MileageTripList.tsx:126`).

---

## FIX-091 — `src/app/moduleCrosstalk.ts` Is Stale for Division H (`economics`, `crm`)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H sweep (2026-12-30) — cross-linked: **`FIX-064`**, **`FIX-076`**, **`IDEA-174`**, **Division M**
- **Area:** `src/app/moduleCrosstalk.ts:114–115`

### Exact Defects Observed
- **`economics: ['herd', 'youth-4h-books', 'youth-ffa-books']` (`:114`):** Omits `breeding`, `feed`, and reciprocal `crm` (and optional `shows` / `judge` links once wired).
- **`crm: ['herd']` (`:115`):** Omits `breeding`, `tasks`, `economics`, and `reports` (all touched/linked from `ClientCrmScreen` / `ClientCrmHeader`!).

### Notes for When Fixing on Full Repo (`A3-5`)
- Update `MODULE_TALKS_TO` alongside Division F's `FIX-064` and Division G's `FIX-076` so Admin's module graph reflects real runtime connections.

---

## FIX-092 — `HubRestoreInspectionPanel` Omits CRM, Source Breeders & Mileage Tax Counts During Backup Restore Preview

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-175`**, **Division K & O**
- **Area:** `src/components/hub/HubRestoreInspectionPanel.tsx:244–260`

### Exact Defects Observed
- During backup restore inspection, `HubRestoreInspectionPanel.tsx:244–260` prints counts for `Feed Lots`, `Feed Logs`, `Ledger`, `Processing`, and `youthBooks`, **yet displays ZERO counts for `clientContacts`, `waitlistEntries`, `animalReservations`, `sourceBreeders`, or `mileageLogs`!**
- When a keeper bounces back after a browser wipe, they cannot verify that their buyers, deposits, reservations, source breeders, or mileage tax trips are safely inside the backup file before pressing **Confirm & Replace App Data**.

### Notes for When Fixing on Full Repo (`A3-5`)
- Verify the `restoreInspection` summary type and parser on full repo (`A3-5`), then display incoming CRM, Source Breeder, and Mileage counts whenever `> 0` (even if the module is currently hidden, so nothing in a backup looks missing!).

---

## FIX-093 — `moduleReferenceTable.ts` `youth-ffa-books` Copy-Paste Bug (`4-H` Twice!), `useReportsScreen` Hidden-Module Catalogue Leak & `.htm` Drift

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division H Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-176`**, **`FIX-085`**, **`FIX-088`**, **Division I & M**
- **Area:** `src/app/moduleReferenceTable.ts:571, 574`, `src/components/reportsScreen/useReportsScreen.ts:89–92, 205`, `src/components/speciesDashboard/SpeciesPulseStrip.tsx:309`

### Exact Defects Observed
1. **Copy-paste bug (`moduleReferenceTable.ts:574`):** `youth-ffa-books` (`evidence: 'untested'` at `:571`) repeats **`4-H books`** twice instead of **`FFA books`**: *"gated where the 4-H books tab, list and New Book button are drawn. With it off, 4-H books are neither listed nor created; 4-H books are unaffected."*
2. **Reports catalogue hidden-module leak (`useReportsScreen.ts:89–92`):** Passes `youth4hBooksEnabled` / `youthFfaBooksEnabled` into `buildReportCatalogForSpecies`, **yet omits `economics` / `crm` (and other hidden module) visibility flags** — **owner settled (2026-12-30)** under `decision-reports-catalogue-hidden-modules`: **filter hidden modules' reports out** (*"a plugin or module always owns its own content — when `wool` is hidden, wool reporting goes with it"*).
3. **`.htm` extension drift (`useReportsScreen.ts:205`):** Calls `buildReportFileName(reportForPrint, 'htm', ...)`, matching the `.htm` vs. `.html` inconsistency in `ClientCrmScreen.tsx:737` and `ProjectsTab.tsx:196`.
4. **Acronym leak on Dashboard pulse strip (`SpeciesPulseStrip.tsx:309`):** Reads **`"Client CRM & Deposits"`** (`CRM` unexplained for early testers — cross-ref Division P).

---

## FIX-094 — `HelpDocumentationModal` Ships Empty While 539 Lines of Drafted Guides Sit Unused in `keeperHelpDocumentation.ts` (+ Stale/Hardcoded Build Copy & Missed 4th Door)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division I sweep (2026-12-30) — cross-linked: **`IDEA-182`**, **Division P**
- **Area:** `src/components/HelpDocumentationModal.tsx:31–33, 66, 73–78, 89`, `src/components/keeperHelpDocumentation.ts:53, 76, 103, 135, 208, 212–218, 229, 291, 322, 382, 457, 485, 489`, `src/app/moduleReferenceTable.ts:110, 115` *(hidden module `documentation` — upcoming release)*

### Exact Defects Observed
1. **Unrendered drafted guides (`HelpDocumentationModal.tsx:31–33, 73–78`):** Re-exports `KEEPER_HELP_DOCS` (`:33`) — **539 lines of real plain-language guides** — yet only renders `DOCS_SECTION_NOTICE` (*"still being written, so this screen shows no guide content yet"*). Meanwhile `moduleReferenceTable.ts:110` repeats the stale claim that *"The guides are not written yet"*.
2. **Sub-44px modal buttons (`HelpDocumentationModal.tsx:66, 89`):** Close `X` button is `min-h-[38px] min-w-[38px]` and `Close Guide` is `min-h-[36px]`.
3. **Stale/hardcoded copy inside `keeperHelpDocumentation.ts`:**
   - `:76, 103, 135`: dead numbered hub labels (`01 · System Backup`, `02 · Imports, 2A · Native Restore & Herd CSV`).
   - `:53`: `"soft-culled"` / `"hard-culled"` jargon.
   - `:208, 485`: hardcodes build-time module assumptions (`"The Growth module is off in this build, so no chart shows."`, `"Show / Leg is left out while the shows module is off."`).
   - `:212–218`: stale **`Bench`** name (`Same Wt`, `Save & Next Cage`) before **`Clipboard`** rename (`IDEA-028`).
   - `:229, 322, 382, 457, 489`: rabbit-only framing (`"This guide uses Rabbit words"`, `"show for every species, including Rabbit"`).
   - `:291`: documents literal `"override"` typing gate verbatim.
4. **Incomplete door list (`moduleReferenceTable.ts:115`):** Says *"three doors check the id"* (Settings, About, Shortcuts), overlooking the **4th footer door** at **`src/App.tsx:1672–1681`**.

### Notes for When Fixing on Full Repo (`A3-5`)
- Render `KEEPER_HELP_DOCS` dynamically inside `HelpDocumentationModal` filtered/interpolated against live `isAppRouteEnabled(...)` flags + canonical labels (`IDEA-182`), bump `:66, :89` to `min-h-11`, and update `moduleReferenceTable.ts:110, 115`.

---

## FIX-095 — `ShortcutsHelpDialog` Has No Visible Phone Door, Stale/Jargon Descriptions, `38px` Controls & Comment Count Drift

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division I sweep (2026-12-30) — cross-linked: **`IDEA-187`**, **`decision-shortcuts-phone-door`** (`humanAttentionRegister.data.json:175`), **Division P**
- **Area:** `src/components/ShortcutsHelpDialog.tsx:49, 56, 59, 63, 64, 68, 93, 135, 145`, `src/App.tsx:1672–1689`

### Exact Defects Observed
1. **No phone-width door (`App.tsx:1672–1689`, `humanAttentionRegister.data.json:175`):** On 390px phones, header `?` is `hidden sm:inline-flex` and footer `Shortcuts (?)` is `hidden md:flex` — touch-only keepers have no visible button to reach `ShortcutsHelpDialog` (or its `Documentation` launcher once enabled!).
2. **Stale/jargon copy (`ShortcutsHelpDialog.tsx`):**
   - `:56`: `"All Species Home"` (canonical name is **`Home`** per `FIX-002` / `IDEA-031`).
   - `:59, 93`: **`Bench`** + `"cage-row entry"` + unexplained **`BCS`** (front-runner rename is **`Clipboard`** with plain helper text; `cages` gate `:92` skips the `BCS` acronym!).
   - `:63`: `"P&L margins, meat/pelt yields"` (rabbit/pelt framing + jargon — align with `IDEA-168`).
   - `:64`: `"Client CRM & Waitlist"` (`CRM` unexplained acronym).
   - `:68`: `"Import/Export"` (canonical **`Import / Export`** spacing).
3. **Sub-44px buttons & stale comment (`ShortcutsHelpDialog.tsx:49, 135, 145`):** Close `X` (`:135`) and `Open Full Documentation & Species Guides` (`:145`) both use **`min-h-[38px]`**; comment at `:49` says *"The sixteen rows"* while `SHORTCUT_HELP_ENTRIES` holds **17 rows**.

---

## FIX-096 — `DesktopSandboxSection` Sub-44px Controls (`32–34px`), `text-[10px]` Micro-Text, Missing Focus Trap/`Escape`, Missing `autoCorrect="off"`, Nerd Jargon & No Early-Preview Warning

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division I sweep (2026-12-30) — cross-linked: **`IDEA-177`**, **Division P**
- **Area:** `src/components/settings-sync/DesktopSandboxSection.tsx:162–167, 191–233, 210, 219, 227, 257–264, 273, 280, 288–291, 303, 315, 322–328, 342–350, 359, 368, 421`, `src/components/settings-sync/BackupInstallShortcutsSection.tsx:283`

### Exact Defects Observed
1. **Tiny buttons & micro-text:** `min-h-[32px]` (`:303, 315, 328`), `min-h-[34px]` (`:210, 219, 227, 359, 368, 421`), un-sized inline `Save`/`Cancel` (`:273, 280`), **`text-[10px]`** labels (`:288, 290`), and `text-[11px]` across almost every button/notice.
2. **Incomplete delete confirmation dialog (`:191–233`):** Uses `role="alertdialog"` inline with no `DialogShell` / focus trap / `Escape` dismissal or initial focus on `Cancel` (unlike `ConfirmDeletePrompt`), and `:322–326` explains disabled active-sandbox delete only inside hover-only `title="..."`.
3. **Missing `autoCorrect="off"`:** Rename (`:257–264`) and new-name (`:342–350`) inputs omit `autoCorrect="off"` — phone/tablet keyboard helpers can mangle kid names or herd labels.
4. **Heavy nerd jargon & missing early-preview warning:** Labels use `"Desktop Sandboxes"`, `"Portable (beside exe)"`, `"Admin Test (isolated)"`, and `"Folder: {entry.id}"` — intimidating for a parent setting up a kid's 4-H copy! **Also:** owner confirmed (2026-12-30) the **Windows Portable sandbox still has data-sharing bugs and is not ready yet**, yet neither `DesktopSandboxSection` nor `BackupInstallShortcutsSection.tsx:283` displays a calm early-preview / back-up-first notice. *(Verify Tauri bridge `desktopSandboxClient` on full repo `A3-5`!)*

---

## FIX-097 — `ProjectBookModal` / `ProjectsTab` / Youth Label Hygiene: Missing `autoCorrect="off"`, Hardcoded `'lbs'`/`'SAE'`, Static `"New Project Book"`, `truncate`+`title` & Duplicated `youthBooksLabel`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division I sweep (2026-12-30) — companion to **`FIX-087`**, **`FIX-088`**, **`FIX-093`** *(does NOT duplicate instant delete / misleading copy / `.htm` / raw `type="date"`!)* — cross-linked: **`IDEA-178`**, **`IDEA-179`**, **`IDEA-180`**, **`IDEA-188`**
- **Area:** `src/components/economics/economicsModals/ProjectBookModal.tsx:50–61, 67–69, 83–109, 164–166, 184–189`, `src/components/economics/EconomicsHeaderBar.tsx:236`, `src/components/economics/economicsModals/useEconomicsModals.ts:50–55`, `src/components/EconomicsLedgerScreen.tsx:585`, `src/components/speciesDashboard/SpeciesPulseStrip.tsx:100–104`, `src/components/speciesDashboard/SpeciesDashboardEmptyState.tsx:54–58`

### Exact Defects Observed
1. **Hardcoded single-org copy (`ProjectBookModal.tsx:87`, `EconomicsHeaderBar.tsx:236`, `useEconomicsModals.ts:50–55`):**
   - `ProjectBookModal.tsx:87`: placeholder hardcodes `"Market & Breeding SAE Project"` (`SAE` is FFA-only jargon, shown even when only **`4-H`** is enabled!).
   - `EconomicsHeaderBar.tsx:236`: button reads static **`"New Project Book"`** rather than adapting to `{youthBooksLabel}` (`#9`, `decision-reports-projects-tab-youth-wording`).
   - `useEconomicsModals.ts:50–55`: returns `'Club / Chapter'` when only `4-H` is enabled (should be `'4-H Club'`, matching `'FFA Chapter'`).
   - `ProjectBookModal.tsx:50–61`: still renders a 1-option `Youth Organization` `<select>` when only one org is enabled.
2. **Missing `autoCorrect="off"`, year input ergonomics & hover-only truncation (`ProjectBookModal.tsx:67–69, 83–109, 164–166`):** `projectYear` lacks `inputMode="numeric"` / 4-digit check; text inputs omit `autoCorrect="off"`; enrolled animal names use `truncate` + hover-only `title="..."` (invisible on phones!).
3. **Hardcoded `'lbs'` unit (`EconomicsLedgerScreen.tsx:585`):** `handleAddProjectFeedLog` falls back to `'lbs'` regardless of the species/workspace weight unit (`kg`/`g` metric keepers!).
4. **Duplicated `youthBooksLabel` ternary (`SpeciesPulseStrip.tsx:100–104`, `SpeciesDashboardEmptyState.tsx:54–58`):** Both duplicate `youth4hBooksEnabled ? youthFfaBooksEnabled ? '4-H / FFA' : '4-H' : 'FFA'` inline instead of importing the single-source **`formatYouthBooksLabel`** (`EconomicsHeaderBar.tsx:52–56`). *(Note: if neither is on, that ternary falls back to `'FFA'`, unlike `formatYouthBooksLabel` returning `''`!)*

---

## FIX-098 — `moduleCrosstalk.ts` Stale for Youth Books & Missing `documentation` Entry (+ `GlossaryTermButton` Only Mounted in 2 Lines)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division I sweep (2026-12-30) — cross-linked: **`FIX-064`**, **`FIX-076`**, **`FIX-091`**, **`IDEA-178`**, **`IDEA-183`**, **Division M**
- **Area:** `src/app/moduleCrosstalk.ts:125–126`, `src/components/common/GlossaryTermButton.tsx`, `src/components/pedigree/PedigreeControlsPanel.tsx:206, 213`, `src/app/moduleReferenceTable.ts:563, 574`

### Exact Defects Observed
1. **Stale `moduleCrosstalk.ts:125–126`:** `'youth-4h-books'` and `'youth-ffa-books'` list only `['economics', 'herd']` — omitting **`'breeding'`** (`enrolledBreedings` at `ProjectsTab.tsx:184`) and **`'reports'`** (`useReportsScreen.ts:85–86`). **`documentation`** has no entry in `MODULE_TALKS_TO` at all (verify `moduleCrosstalk.ts` schema on full repo `A3-5`).
2. **Hard `economics` coupling (`moduleReferenceTable.ts:563, 574`):** Both youth book modules are trapped inside hidden `economics` with no standalone entry — turning on `4-H` or `FFA` forces kids/parents through `Expenses, Receipts & P&L`, `Meat & Pelt Yields`, and `Mileage & Tax Log` (`IDEA-178`).
3. **Under-adopted gold-standard glossary helper (`GlossaryTermButton.tsx`):** Accessible `min-h-11` dialog + portal + focus return is built cleanly, yet mounted in **only 2 places across the entire repo** (`PedigreeControlsPanel.tsx:206, 213` — `IDEA-183`).

---

## FIX-099 — `TopMenu` Fragile `Tab` Trap, Hidden-Module `Documentation (coming soon)` Leak, Dead `Search (coming soon)` & Stale `Developer` Label

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division I Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-013`**, **`IDEA-019`**, **`IDEA-189`**, **Division P**
- **Area:** `src/components/TopMenu.tsx:61, 82, 87–90`, contrasted with `src/components/MobileBottomNavEnhanced.tsx:242–253`

### Exact Defects Observed
1. **Fragile `Tab` focus-trap index (`TopMenu.tsx:61`):** `const last = items[documentationEnabled ? items.length - 1 : items.length - 3] as HTMLElement;` assumes the last two rendered buttons are always disabled (`Search (coming soon)` and `Documentation (coming soon)`). Adding, reordering, or removing any item silently breaks keyboard `Tab` wrapping!
2. **Module-ownership violation (`TopMenu.tsx:88–90`):** Shows disabled **`Documentation (coming soon)`** *even when `documentation` is hidden via Module Hider!* Violates the standing 2026-12-30 rule (**a module always owns its own content — zero ghost/teaser rows when hidden**). When enabled (`:89`), label uses jargon `'Documentation'` rather than plain `'Help & Guides'`.
3. **Desktop vs. phone parity gap (`TopMenu.tsx:87` vs. `MobileBottomNavEnhanced.tsx:242–253`):** Desktop `TopMenu` renders disabled dashed **`Search (coming soon)`** even though the **phone `More` sheet already ships a working `Find (quick jump search)` button wired to `requestQuickJumpOpen()`!**
4. **Stale room name (`TopMenu.tsx:82`):** Still displays **`Developer`** instead of the owner-chosen **`Rescue Toolbox`** (`IDEA-013`).

---

## FIX-100 — `BackupInstallShortcutsSection` Duplicated Micro-Text Grid & Missing `ShortcutsHelpDialog` Door (+ Mobile `More` Sheet Help Gap & Label Drift)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division I Pass 2 sweep (2026-12-30) — companion to **`FIX-095`**, **`FIX-002`** — cross-linked: **`IDEA-187`**, **`IDEA-192`**, **`decision-shortcuts-phone-door`** (`humanAttentionRegister.data.json:175`)
- **Area:** `src/components/settings-sync/BackupInstallShortcutsSection.tsx:55–69, 285–311`, `src/components/MobileBottomNavEnhanced.tsx:59–79, 242–337`

### Exact Defects Observed
1. **Duplicated, stale shortcut list (`BackupInstallShortcutsSection.tsx:55–66`):** Hardcodes 10 static entries instead of sharing one source with `ShortcutsHelpDialog.tsx` — carrying stale labels **`'All Species Home'`** (`:56`), **`'Import/Export'`** (`:63`), and **`'Shortcuts Help'`** (`:65`).
2. **Read-only micro-text grid with zero door (`BackupInstallShortcutsSection.tsx:296–310`):** Uses **`text-[11px]`** labels (`:302`), **`text-[10px]`** `<kbd>` badges (`:305`), **`truncate`** (`:302`), and provides **zero button/link** to open `ShortcutsHelpDialog` or `HelpDocumentationModal`.
3. **Mobile `More` sheet Help gap & stale labels (`MobileBottomNavEnhanced.tsx:59–79, 242–337`):** The `More` sheet nicely uses `48px` (`min-h-12`) targets and wires `Find (quick jump search)` + `Customize bar`, **but offers no `Help & Guides` or `Shortcuts` button** — and still labels routes **`'All Species'`** (`:60`, canonical `'Home'`, `FIX-002`), **`'Bench'`** (`:70`, front-runner `'Clipboard'`, `IDEA-028`), **`'CRM'`** (`:75`, unexplained acronym), and **`'Import'`** (`:77`, compact for `'Import / Export'`).

---

## FIX-101 — `EconomicsLedgerScreen` Dead `feedLogBatchId`/`feedLogNotes` State, Unconditional Mid-Save Dialog Closes, `'4-H'` Default Draft & Missing Validation

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division I Pass 2 sweep (2026-12-30) — companion to **`FIX-086`**, **`FIX-087`**, **`FIX-097`**, **`FIX-098`** — cross-linked: **`IDEA-178`**, **`IDEA-180`**, **`IDEA-191`**
- **Area:** `src/components/EconomicsLedgerScreen.tsx:117, 160, 170–171, 190–193, 216–223, 518–603`, `src/app/moduleSharedCode.ts:84–93`

### Exact Defects Observed
1. **Dead `feedLogBatchId` & `feedLogNotes` state (`EconomicsLedgerScreen.tsx:117, 170–171, 587–588, 600–601`):** Both fields are attached to saved `YouthProjectFeedLogEntry` objects (`:587–588`) and reset on save (`:600–601`), **yet `setFeedLogBatchId` and `setFeedLogNotes` have zero UI callers** — even though `feedBatches` is already destructured in scope at `:117`!
2. **Unconditional dialog closes mid-save (`EconomicsLedgerScreen.tsx:190–193, 216–223`):** `ledgerDialogRef`, `procDialogRef`, and `projectDialogRef` all close unconditionally on `Escape`/backdrop even while `*SubmitLock.isSubmitting` is true (`FIX-086` sibling!).
3. **Hardcoded `'4-H'` initial draft (`EconomicsLedgerScreen.tsx:160`):** `projectDraft` initializes via `makeEmptyProjectDraft(settings.breederName || '')` (defaults `'4-H'` even when only `'FFA'` is enabled — companion to `FIX-097`).
4. **Missing project & feed-log validation (`EconomicsLedgerScreen.tsx:518–564, 566–586`):**
   - `handleSubmitProject` checks title and money, **but omits `endDateIso >= startDateIso` and 4-digit `projectYear` validation** (silently falls back to `todayDateIso().slice(0, 4)` at `:547`).
   - `handleAddProjectFeedLog` routes validation errors to the top-level `setActionNotice(...)` instead of inline beside the feed-log form, and silently clamps invalid/negative/zero `qty` to **`0`** (`:584`) without warning the keeper.
5. **Root-cause confirmation (`src/app/moduleSharedCode.ts:84–93`):** Explicitly documents that `'youth-4h-books'` and `'youth-ffa-books'` are *"a slice of the economics ledger, not a file"*, `keptBy: ['src/components/EconomicsLedgerScreen.tsx']` — confirming `IDEA-178` requires splitting youth books out of `EconomicsLedgerScreen.tsx` to decouple them.

---

## FIX-102 — `economicsModals/shared.ts` Sub-44px Shared Input Heights (`min-h-[38px]`) & Un-Sized `TEXTAREA`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division I Pass 2 sweep (2026-12-30) — systemic root cause behind **`FIX-088`** — cross-linked: **`IDEA-191`**, **Division P**
- **Area:** `src/components/economics/economicsModals/shared.ts:85–87`

### Exact Defects Observed
1. **Shared `38px` input heights (`shared.ts:85–86`):** `INPUT` and `INPUT_DATE` both enforce **`min-h-[38px]`**, leaving text fields, selects, and date inputs below the `44–48px` phone touch target across `ProjectBookModal`, `LedgerEntryModal`, and `ProcessingLogModal`.
2. **Un-sized `TEXTAREA` (`shared.ts:87`):** Omits a comfortable `min-h-[...]` floor for phone typing and multi-line youth project reflections/notes.

---

## FIX-103 — Duplicate Ink-Saver Controls, Unbacked `pedigree.print.ink.v1` Sidecar & Orphaned `Binder` `Tabs` Component

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J sweep (2026-12-30) — cross-linked: **`IDEA-195`**, **`IDEA-204`** *(next release wave: `Binder`!)*
- **Area:** `src/components/PrintPreviewModal.tsx:156, 158`, `src/components/print-preview/BinderOptionsPanel.tsx:61–89, 237, 311–396`

### Exact Defects Observed
1. **Two competing Ink-Saver toggles on Binder previews (`PrintPreviewModal.tsx:156, 158`, `BinderOptionsPanel.tsx:61–89, 331–388`):** `BinderOptionsPanel` offers **`Farm Colors (White Paper)`** / **`Ink Saver (B&W)`** wired to `binderPrintOptions.colorMode`, *and* `PrintPreviewModal.tsx:156` unconditionally renders `<Ink frame={z.iframeRef} />` right above `PedigreeStylePanel` — injecting `!important` grayscale CSS via a separate `localStorage` checkbox.
2. **Unbacked `localStorage` sidecar (`BinderOptionsPanel.tsx:311, 342, 376`):** `INK_KEY = 'pedigree.print.ink.v1'` stores print preference outside backups/settings (add to Division K/O sidecar audit, **`IDEA-204`**).
3. **Orphaned exported `Tabs` component (`BinderOptionsPanel.tsx:237`):** Printable divider-tab controls (`buildBinderDividerTabsFragment` / `insertBinderDividerTabs` from `@askkim/binder/binderDividerTabs`, verified *no callers* in `PrintPreviewModal.tsx`, `printPreview/`, or `print-preview/`!) are completely unmounted. *(Verify on full repo `A3-5` if mounted elsewhere or tested only in unit tests.)*

---

## FIX-104 — Sub-44px Print Controls, Hover-Only Tooltips, `"Unverified · Under Dev"` Leaks & `.HTML`/`.HTM` Drift

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J sweep (2026-12-30) — cross-linked: **`IDEA-195`**, **`IDEA-198`**, **`FIX-074`**
- **Area:** `src/components/print-preview/BinderOptionsPanel.tsx`, `BatchPrintPanel.tsx`, `PedigreeStylePanel.tsx`, `PreviewToolbar.tsx`, `src/components/PdfPrintWarningDialog.tsx`

### Exact Defects Observed
1. **`BinderOptionsPanel.tsx` sub-44px & micro-text:** `min-h-[30px]` Farm Colors / Ink Saver (`:67, 81`), `min-h-[32px]` Include Archived (`:92`), `min-h-[28px]` `3G`/`4G`/`5G`/`6G` (`:125`), `min-h-[30px]` breeder transfer note (`:227`), 5 checkboxes without `min-h-11` wrapper (`:138–213`), and `text-[11px]` (`:116, 125, 302`). *(Note: `Tabs` and `Ink` below use `min-h-11` cleanly.)*
2. **`BatchPrintPanel.tsx` sub-44px, hover-only `title` & dev leak:** `min-h-[30px]` layout buttons (`:86`), `min-h-[26px]` depth (`:130`) and `2-Up Letter Sheet` / `Direct 4×6 Paper` (`:157, 174`), `min-h-[30px]` contact input (`:297`), hover-only `title={spec.description}` (`:79`), `text-[11px]` (`:97, 118, 130, 157, 174`), and **`"Include Coat Genotypes (Unverified · Under Dev)"`** (`:264`).
3. **`PedigreeStylePanel.tsx` micro-text, hover-only `title`, dev leak & `.HTML` drift:** `text-[10.5px]` presets (`:333`), `text-[11px]` labels (`:26, 31, 140, 157, 428, 443`), hover-only `title` (`:324, 362`), `"Unverified · Under Dev"` (`:393`), and **`Shareable Card (.HTML)`** (`:201`) vs. **`.HTM`** in `PreviewToolbar.tsx:187`.
4. **`PreviewToolbar.tsx` `38px` widths & hover-only explanations:** `min-w-[38px]` (`6px` short of `44px`) on Close `×` and zoom buttons (`:15, 87, 305`); hover-only `title` explanations on photo override (`:97`), fit zoom (`:138`), share (`:159`), `.HTM` (`:187`), `.PDF` (`:207`), copy (`:270`), email (`:284`), and print (`:295`).
5. **`PdfPrintWarningDialog.tsx` sub-44px buttons:** `min-h-[38px]` on both action buttons (`:88, 96`) and `text-[11px]` note (`:79`). *(No direct `"Save Web Page / Print to PDF"` escape button offered inside the warning.)*

---

## FIX-105 — Wrong 3-Room Pointer (`"Diagnostics in Settings"`), Hover-Only `".CSV is NOT restorable"` & `Import / Export` Jargon Drift

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J sweep (2026-12-30) — companion to **`FIX-004`**, **`FIX-023`**, **`FIX-039`** — cross-linked: **`IDEA-052`**, **`IDEA-194`**, **Division P**
- **Area:** `src/components/hub/HubBackupPanel.tsx`, `HubHeader.tsx`, `HubImportsHeader.tsx`, `src/components/importExport/useImportExportHubScreenState.ts`

### Exact Defects Observed
1. **Wrong 3-room pointer (`HubBackupPanel.tsx:534`):** Error copy reads **`'Pre-upgrade backup verification failed — inspect Diagnostics in Settings.'`** — Diagnostics live in **`Rescue Toolbox`**, not `Settings`!
2. **Hover-only `".CSV is NOT restorable"` backups-first hazard (`HubBackupPanel.tsx:407, 444, 460, 480`):** Phone/touch users never see the hover `title` warning that `.CSV` cannot restore a herd (`:460`) or the `.JSON` photo caveat (`:444`).
3. **Sub-44px / micro-text / jargon (`HubBackupPanel.tsx`):** `text-[10px]` pill (`:292`), `text-[11px]` `"Section 01 · Redundant Disaster Protection"` (`:202–203`), SHA-256 hex string (`:527–530`), and `"WebAssembly SQLite isn't available"` (`:660`). *(Also verify `sticky bottom-20 md:static` at `:412` does not overlap content on small phones.)*
4. **`HubHeader.tsx` jargon & label spacing:** `"Offline-First Local Ownership · Engine: {engineName}"` (`:124`), `"Import/Export"` missing canonical spacing (`:130`), `"Live Telemetry Summary Strip"` (`:149`), and `"IndexedDB rolling mode"` (`:186`).
5. **`HubImportsHeader.tsx:65–67`:** `min-h-[40px]` button (`4px` short of `44px`) + `Open Recovery & Backups` *(already tracked in `FIX-004`)*.
6. **`useImportExportHubScreenState.ts:247`:** Rejection message leaks `"section 2B"`, `"15-column starter template"`, `"41-column Herd export"`, and **`"01 · System Backup"`**.

---

## FIX-106 — `HubNativeRestoreSection` Competitor Over-Promise & `HubImportsPanel` Incomplete `missingRecordLabels`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J sweep (2026-12-30) — companion to **`FIX-092`** — cross-linked: **`IDEA-194`**, **`IDEA-200`**
- **Area:** `src/components/hub/HubNativeRestoreSection.tsx:140, 347–350, 392, 425`, `src/components/hub/HubImportsPanel.tsx:172`

### Exact Defects Observed
1. **Misleading competitor list (`HubNativeRestoreSection.tsx:348`):** Names **`Kintracs, ZooEasy, Hutch, Everbreed, CattleMax`** even though only generic CSV (`universal-pedigree`), `herdboss`, and hidden `evans` ship as dedicated importers *(verify exact importer registry on full repo `A3-5`!)*.
2. **Dev/crypto jargon (`HubNativeRestoreSection.tsx:140, 347, 392, 425`):** Repeats **`01 · System Backup`** (`:140, 347`), exposes raw cipher string `({pendingRestorePassphrasePrompt.envelope.cipher})` (`:392`), and uses `"Decrypt & Inspect"` (`:425`). *(Also check Tier X `"browser RAM"` wording around `:148–155` on full edit.)*
3. **Incomplete `missingRecordLabels` (`HubImportsPanel.tsx:172`):** Checks only `['breeding', 'task', 'photo', 'show']` — **omitting memos, feed, facility/cages, health/watch, economics/ledger/processing, CRM/waitlist/reservations/source breeders, mileage, and youth books** when warning keepers what a Replace backup omits! *(Companion to `FIX-092`.)*

---

## FIX-107 — `HubRestoreInspectionPanel` Squished Tracking & `ExportersSection` Hover-Only `<option title>`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J sweep (2026-12-30) — cross-linked: **`IDEA-194`**, **`IDEA-200`**
- **Area:** `src/components/hub/HubRestoreInspectionPanel.tsx:98, 102, 223`, `src/components/importExport/ExportersSection.tsx:114, 257, 271, 299–305`

### Exact Defects Observed
1. **Squished number tracking (`HubRestoreInspectionPanel.tsx:223`):** Inline **`style={{ letterSpacing: '-0.05em' }}`** compresses digits inside `Record checks`, hurting weak-eyes readability — plus `text-[10px]` badges (`:98, 102`).
2. **Hover-only animal metadata (`ExportersSection.tsx:299–305`):** `<option title="{name} ({tattoo}) · {species} [{status}]">{a.name}</option>` hides tattoo, species, and `[archived]`/`[sold]` status from **phone/touch pickers** — risking exporting the wrong animal when names repeat! Also `text-[10px]` `"Schema: ..."` (`:271`) and `text-[11px]` badges (`:114, 257`).

---

## FIX-108 — `PedigreeOcrScannerPanel` Sub-44px Form Fields, Missing `autoCorrect="off"`, Raw `type="date"`, Hardcoded `ARBA Reg #` & Dev Jargon

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J sweep (2026-12-30) — cross-linked: **`IDEA-199`**, **Division L**
- **Area:** `src/components/pedigreeOcr/PedigreeOcrScannerPanelPart1.tsx`, `Part2.tsx`, `Part3.tsx`, `Part4.tsx` *(hidden module `ocr-parser`)*

### Exact Defects Observed
1. **Dev jargon (`Part1.tsx:41`, `Part2.tsx:91–111, 149`):** `"PDF vector extractor + native TextDetector / Tesseract.js worker"`, `"2D Pedigree Tree Detected"`, `"{confidence}% conf."`, `"Inspect Raw OCR Text"`, and `"(WebP)"`.
2. **Sub-44px controls (`Part2.tsx:44, 108, 131, 142, 178`):** `min-h-[38px]` PDF pages, `min-h-[36px]` Raw OCR toggle, `min-h-[40px]` species input & attach-photo checkbox, and `min-h-[34px]` `Expand All Generations`.
3. **All 11 slot inputs/selects sub-44px (`Part4.tsx:58, 84, 106, 128, 148, 165, 182, 199, 216, 239, 261, 278`):** **`min-h-[32px]`** `More Fields`, **`min-h-[38px]`** on every single edit field, `text-[11px]` labels, raw `type="date"` / `YYYY-MM-DD`, missing `autoCorrect="off"` on tattoo/reg/genotype/name, and **`truncate`** filename (`Part2.tsx:75`).
4. **Rabbit-only / ARBA hardcoding (`Part4.tsx:115`):** Hardcodes **`ARBA Reg #`** even when scanning goats or other non-ARBA species *(plus rabbit placeholders like `Broken Tort` / `Holland Lop` — verify per-species labels on full repo `A3-5`)*.

---

## FIX-109 — `HubSyncPanel` Silent `slice(0, 10)` Conflict Cap, Truncated Values, Raw IDs & Sub-44px Controls

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J sweep (2026-12-30) — cross-linked: **`IDEA-201`**, **Division K**
- **Area:** `src/components/hub/HubSyncPanel.tsx:217, 229–230, 246, 254, 343, 409, 434, 449, 457, 464, 470–476, 488, 500, 512` *(hidden `p2p-sync` / `cloud-sync`)*

### Exact Defects Observed
1. **Silent conflict cap (`HubSyncPanel.tsx:457`):** `syncConflictsProp.slice(0, 10)` silently hides conflict #11+ with zero `"Show all"` button or remaining count!
2. **Truncated comparison values & raw IDs (`HubSyncPanel.tsx:464, 471–475`):** Renders raw `c.field_name`, `c.winning_device_id`, and `c.losing_device_id` inside `truncate` boxes — cutting off the exact difference a keeper must compare!
3. **Sub-44px controls & micro-text:** `min-h-[28px]` encrypt label (`:217`), `sm:min-h-[40px]` passphrase input/toggle (`:246, 254`), `sm:min-h-[36px]` conflict buttons (`:434, 449, 488, 500, 512`), and `text-[11px]` (`:229, 466, 470`).
4. **Tech jargon (`HubSyncPanel.tsx:230, 343, 409`):** `"AES-256-GCM · Memory-only key"` and unexplained `"SyncThing"` mentions.

---

## FIX-110 — `ExternalImporterPanel`, `ArchiveStagingSection`, `ImportCommitSection` & `PlatformSpeciesSelector` Polish Gaps

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J sweep (2026-12-30) — cross-linked: **`IDEA-194`**, **`IDEA-202`**
- **Area:** `src/components/ExternalImporterPanel.tsx:132, 139, 146`, `src/components/external-importer/ArchiveStagingSection.tsx:133, 142, 259, 304`, `ImportCommitSection.tsx:106, 114, 157`, `PlatformSpeciesSelector.tsx:162, 269, 274`

### Exact Defects Observed
1. **`ExternalImporterPanel.tsx:132, 139, 146`:** Unsaved-import guard uses `sm:min-h-[32px]` (`Discard changes`), `min-h-[32px]` (`Keep editing`), and `text-[11px]`.
2. **`ArchiveStagingSection.tsx:133, 142, 259, 304`:** Raw `type="date"` inputs, `max-[24rem]:truncate` + hover `title` on filenames, and `"Unpacking and scanning archive in background worker..."` jargon.
3. **`ImportCommitSection.tsx:106, 114, 157`:** `text-[11px]` monospace diagnostics boxes and **`'Merging Into Local SQLite...'`** jargon.
4. **`PlatformSpeciesSelector.tsx:162, 269, 274`:** Hover-only `title` placeholder hint, `text-[10px]` `Custom` badge, `truncate` species subtitle, and missing `autoCorrect="off"` on species combobox.

---

## FIX-111 — `ImportMappingSection` & `ImportReviewSection` Micro-Text, Sub-44px Checkboxes/Conflict Buttons & Jargon

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J sweep (2026-12-30) — cross-linked: **`IDEA-202`**
- **Area:** `src/components/external-importer/ImportMappingSection.tsx:484, 514, 519, 622–633, 666`, `src/components/external-importer/ImportReviewSection.tsx:124–159, 419–435, 584, 592, 652, 659–667, 744–755`

### Exact Defects Observed
1. **`ImportMappingSection.tsx`:** `text-[10px]` status/placeholder badges (`:519, 666`), `truncate` on `table.entryPath` and `columnLabel` (`:484, 514`), and placeholder-ancestor checkbox wrapper lacking `min-h-11` (`:622–633`). *(Saved Mapping Recipes above nicely use `min-h-11` + `Escape` + inline confirm!)*
2. **`ImportReviewSection.tsx`:** `Review Active / Archived` checkbox rows lack `min-h-[44px]` + `truncate` names (`:124–159`); conflict choice buttons (`:584`) lack `min-h-[44px]` floor for short values (`Buck`/`Doe`) + `text-[10px]` labels (`:592`); photo/filename checkboxes lack `min-h-11` (`:659–667, 744–755`); and jargon (`"Preexisting Animal Contradictions Detected"` `:425`, `"WebP"` `:652`).

---

## FIX-112 — `TidyPanel` Hardcoded `'en-US'` & Neutral `role="alert"`, Importer Photo/HTML Polish & `evansWriter` Gaps

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J sweep (2026-12-30) — cross-linked: **`IDEA-196`**, **`IDEA-202`**
- **Area:** `src/components/hub/TidyPanel.tsx:44, 154`, `src/domain/importers/csvPedigreeImporter.ts:182, 395, 496`, `src/domain/importers/evans/evansWriter.ts:27–36, 53–57`, `src/domain/importers/herdBossImporter.ts:12–13`

### Exact Defects Observed
1. **`TidyPanel.tsx:44, 154`:** Hardcoded `'en-US'` locale formatting (`:44`) and `role="alert"` on a neutral confirmation heading (`:154`, triggers assertive screen-reader interruption instead of calm prompt).
2. **`csvPedigreeImporter.ts:182, 395, 496`:** ZIP photo matching splits only on `[_\s]+` (`:395`), skipping hyphenated filenames like `T12-side.jpg`; string-parent JSON warning uses `"nested sire/dam objects"` dev jargon (`:182`); `.HTM`/`.HTML` pedigree charts are skipped outright (`:496` — opportunity in **`IDEA-196`**).
3. **`evansWriter.ts:27–36, 53–57`:** Writes 8 empty XML sections (`Contacts`, `Winnings`, `Litters`, `CritterWeights`, `LitterWeights`, `Mileage`, `PictureMap`, `Wool`) even though this app tracks contacts, winnings, litters, weights, and mileage *(keep `Wool` empty/parked!)*, and hardcodes `'Buck'`/`'Doe'` (`:53–57`, *verify `evansReader.ts` expectation on full repo `A3-5`!*).
4. **Stale comment (`herdBossImporter.ts:12–13`):** Claims `"skips binary photos per Phase 1 guardrails"`, contradicting `:46` (`"multi-photo animal galleries with automatic storage optimization"`).

---

## FIX-113 — `.HTM`/`.HTML`/`"Save PDF"` Drift, `"embedded preview frame"` Jargon & Print Logo / Color-Mode Risks

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-205`**, **`IDEA-206`**
- **Area:** `src/components/print-preview/PreviewNotices.tsx:168, 198, 201`, `src/components/hub/backupSavedSentence.ts:38`, `src/components/printPreview/shared.ts:19, 28, 30`, `src/components/printPreview/usePrintPreviewPrintStage.ts:93, 158–173, 245, 256, 279, 290`, `src/components/printPreview/usePrintPreviewLogoSummary.ts:63–66`

### Exact Defects Observed
1. **Conflicting file/action labels in the same screen (`PreviewNotices.tsx:168 vs. 198`):** Says `"Share the .HTM web page"` at `:168` and `"Save HTML File"` at `:198` (`:201` also uses `text-[11px]`). `backupSavedSentence.ts:38` says `"Binder .HTM file"`, `shared.ts:19` defaults `'document.htm'` while `:28, 30` say `"Save HTML File"`, and `usePrintPreviewPrintStage.ts:93, 245, 256, 279, 290` alternate `"Save HTML File"` / `"Share HTML File"` / `"Save PDF"`.
2. **Internal jargon leak (`usePrintPreviewPrintStage.ts:290`):** Error copy exposes `"embedded preview frame"`.
3. **Low-resolution farm logo risk on printed certificates/binders (`usePrintPreviewLogoSummary.ts:63–66`):** Optimizes uploaded farm logos with `'compact'` and **prefers `optimized.thumbnailDataUrl || optimized.dataUrl`** (`:65`) — risking blurry logos on printed 8.5×11" pedigrees and `Binder` pages *(verify thumbnail pixel dimensions on full repo `A3-5`)*.
4. **`@media print` color-mode check (`usePrintPreviewPrintStage.ts:158–173`):** Forces `background: #fff !important; color: #000 !important;` unless `<meta name="workspace-preserve-accent-ink" content="true">` is present — verify `Binder` `'color'` mode sets that meta tag on full repo (`A3-5`).

---

## FIX-114 — `backupSentences.ts` & `externalImporterMessages.ts` Grammar Bugs, Tech Jargon, `2A`/`2B` Drift & Misleading `"damaged Backup Copy"` Blame

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-205`**, **`IDEA-208`**
- **Area:** `src/components/hub/backupSentences.ts:38–39, 68–75, 126, 171, 183, 188–191, 231`, `src/components/external-importer/externalImporterMessages.ts:66, 73, 79–80`

### Exact Defects Observed
1. **Grammar bugs (3 occurrences):** `"Nothing in your records were changed."` (should be **`was`**) at `backupSentences.ts:126` and `externalImporterMessages.ts:66, 73`.
2. **Internal filenames, byte counts, schema versions & section codes:**
   - `backupSentences.ts:38–39`: `(schema v${match[1]})` and `"in 2B"`.
   - `backupSentences.ts:68–75`: `"only ${match[1]} bytes"`, `"header names ${match[2]} bytes and the file holds ${match[3]}"`.
   - `backupSentences.ts:126`: `"Import/Export"` (missing canonical spaces).
   - `backupSentences.ts:171`: exposes `no pedigree-backup.json or photos/manifest.json`.
   - `backupSentences.ts:183`: repeats `"41-column Herd export"`, `"in 2A"`, `"15-column starter template"`, `"in section 2B below"`.
   - `backupSentences.ts:188–191`: confirms `.HTM/.HTML` reader is not built yet (reinforces `IDEA-196`).
   - `backupSentences.ts:231`: `"Restore a Backup Copy from Local Backups"` (capitalized `Backup Copy`; doesn't clarify *where* Local Backups lives if read from `WipedStorageRecoveryModal`).
   - `externalImporterMessages.ts:73`: exposes `(schema v...)`.
3. **Wrong-door blame (`externalImporterMessages.ts:79–80`):** Any file matching `BACKUP_COPY_NAME` that fails parsing in the external importer gets blamed as `"is a damaged Backup Copy"` — even when the keeper simply dropped a **valid** backup file into the wrong door (`2B` instead of `2A`).

---

## FIX-115 — `useHubDirectorySync.ts` Passphrase-Length Mismatch (`>= 4` vs. `>= 8`), Crypto/Delta Jargon & Tier 1 Photo-Strip Sync Overwrite Risk

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-207`**
- **Area:** `src/components/hub/useHubDirectorySync.ts:74–76, 81, 102, 107, 116, 122, 134, 140, 152, 167, 179–181, 195, 201, 225`, `src/components/hub/useHubImportUnits.ts:48, 59, 68–69, 75, 90, 102` *(hidden `p2p-sync` / `cloud-sync`)*

### Exact Defects Observed
1. **Passphrase-length mismatch (`useHubDirectorySync.ts:81 vs. 167`):** Resume path accepts `syncPassphrase.length >= 4` (`:81`), while `handleDirectorySync` enforces **`>= 8`** (`:167`). A 4–7 character passphrase cannot be set on first sync, and resume silently treats `< 4` as unencrypted.
2. **Tier 1 photo-strip sync overwrite risk (`useHubDirectorySync.ts:74–76, 179–181`):** `activeDeviceTier === 1` calls `stripPhotoDataUrlsFromSnapshot` before building `masterBackupJson`. **Verify on full repo (`A3-5`)** that a Tier 1 "drawer phone" syncing stripped data can **never** overwrite or wipe photos on a Tier 3 main laptop!
3. **Crypto & raw-filename jargon (`useHubDirectorySync.ts:116, 122, 195, 201`; `useHubImportUnits.ts:48, 59, 69, 75, 90, 102`):** Leaks `"(AES-GCM encrypted)"`, `"peer delta file(s)"`, `"wrote delta_${deviceId}.json"`, `"delta sync JSON file"`, `"Combined delta batch exceeds..."`, and `"Processed X operation(s)"`; `resumed.encryptedPeersSkipped` doesn't tell the keeper *which* skipped file failed to decrypt.
4. **Extension-only delta check (`useHubImportUnits.ts:68`):** Requires `safeName.toLowerCase().endsWith('.json') && hasJsonMagic(head)`, rejecting valid JSON renamed by a phone browser (e.g., `.json.txt`), unlike `hubBackupMessages.ts:59–66` which sniffs magic bytes directly.
5. **Diagnostics pointer check (`useHubDirectorySync.ts:102, 107, 122, 134, 140, 152, 225`):** Sticky error toasts expose `canOpenDiagnostics: true` — align wording with canonical **`Rescue Toolbox`** (`IDEA-013`).

---

## FIX-116 — Tier 1 Exporter Skips Photo Hydration, Swallowed Backup Errors, Naming Drift & Uninspected SQLite Fallback

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-207`**, **`IDEA-209`**
- **Area:** `src/components/hub/useHubImportUnits.ts:133–146`, `src/components/hub/hubBackupArchiveActions.ts:145–149, 190–194`, `src/components/hub/hubBackupJsonActions.ts:133, 147, 159, 163, 187–195`, `src/components/hub/hubBackupImportActions.ts:25, 297, 305, 320, 382–385`

### Exact Defects Observed
1. **Tier 1 photo hydration silently skipped (`useHubImportUnits.ts:133–146`):** `handleRunExporter` only hydrates photos when `activeDeviceTier >= 2 && onHydrateSnapshotForExport` — so on a Tier 1 phone, **`single-animal-transfer-file`** and **`breeder-showcase-html`** export silently without warning that photos may be missing!
2. **Swallowed catch error causes (`hubBackupArchiveActions.ts:145–149, 190–194`):** ZIP backup catch blocks discard `err` without logging or distinguishing storage-full vs. memory vs. browser-blocked downloads, and tell users to click `"Timestamped Full Backup (.JSON)"`.
3. **Backup label drift & tech jargon (`hubBackupJsonActions.ts:133, 147, 159, 163`; `hubBackupImportActions.ts:297, 305, 320`):** Mixes `"Timestamped Full Backup (.JSON)"` (`:147`) vs. `"Timestamped Backup (.JSON)"` (`:163`), `"SQLite database"` / `"JSON backup"` / `"archive"`, leaks `"full-res photos skipped to preserve tab memory"` (`:133`), and `"Saved raw SQLite database"` (`:159`). *(Note: `handleDownloadRecordsCsv` at `:170–209` smartly skips `recordBackupExport` and only passes `animals`, `speciesProfiles`, `settings`, `animalPhotos`, `shows`, `careLogs` — reinforcing why visible `".CSV is NOT a full backup"` copy matters!)*
4. **Uninspected SQLite import fallback (`hubBackupImportActions.ts:382–385`):** When `onInspectSqliteRestoreBytes` is omitted, it skips preview/confirmation and calls `onImportSqliteBytes(sqliteBytes)` directly! *(Also note `RESTORE_DRAFT_KEY = 'backup-restore:pending'` at `:25` — audit `writeFormDraft` storage backend in Division K.)*

---

## FIX-117 — `useExternalImporterBindings.tsx` Stale Zero-Byte Restored Placeholders, Skipped Likely-Match Linked Records & Unsafe Back Cast

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-210`**
- **Area:** `src/components/external-importer/useExternalImporterBindings.tsx:177, 199–202, 275–278, 319–327, 535–556, 610, 653–664`

### Exact Defects Observed
1. **Stale zero-byte restored placeholders (`:199–202, 275–278, 535–556`):** Reloading restores staged-file metadata with `bytes: new Uint8Array(0)`. Re-picking a *different* file keeps the old zero-byte placeholders in `stagedArchives` until manually removed or canceled, keeping `draftRestored` stuck `true`.
2. **Draft key scoping (`:177`):** `reviewDraftKey` uses `snapshot.settings.lastRestoreMeta?.restoredAtIso?.trim() || 'initial'` — not scoped to active workspace/platform *(verify `readFormDraft`/`writeFormDraft` persistence backend in Division K)*.
3. **Skipped likely-match animals leave linked records unfiltered (`:319–327`):** Filtering `preview.animals` and `preview.stagedPhotos` by `skipped` does **not** filter `breedings`, `careLogs`, `tasks`, or `conflicts` referencing skipped `animal.id`s *(verify safe drop in `useExternalImporterCommit.ts` / commit pipeline on full repo `A3-5`)*.
4. **Hardcoded route check & undocumented cast (`:610, 653–664`):** `popstate` guard hardcodes `state?.pedigreeRoute === 'importExport'`, and `confirmLeaveWarning` casts `platformBridge` to call optional `dispatchBackPress?.()`.

---

## FIX-118 — `externalImporterStaging.ts` Extension-Only `.ZIP` Check, `"Downloads folder"` Assumption & Preset Shorthand

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-205`**, **`IDEA-208`**, **`IDEA-210`**
- **Area:** `src/components/external-importer/externalImporterStaging.ts:72`, `src/components/external-importer/useExternalImporterDiagnostics.ts:30`, `src/components/external-importer/useExternalImporterSetup.ts:116, 127`, `src/components/external-importer/useExternalImporterCommit.ts:176–184`

### Exact Defects Observed
1. **Extension-only `.ZIP` detection (`externalImporterStaging.ts:72`):** Checks `f.name.toLowerCase().endsWith('.zip')` instead of sniffing ZIP magic bytes (unlike `hubBackupMessages.ts:59–66`), so a renamed archive can trip the wrong size limit (`MAX_CSV_TEXT_BYTES`).
2. **Platform-wrong save-location copy (`useExternalImporterDiagnostics.ts:30`):** Tells every user `"Your browser saved it in your Downloads folder."` — inaccurate on iOS Safari / Android WebView (Files app / Share sheet / Documents) — and hardcodes `"all 15 columns and 3 example animals"` (matches `FIX-104`).
3. **Abbreviated gestation shorthand (`useExternalImporterSetup.ts:116, 127`):** Renders `${sp.gestationDays}d` instead of plain English (`31 days`).
4. **Future-module empty check (`useExternalImporterCommit.ts:176–184`):** `hasImportableRecords` checks `animals`, `stagedPhotos`, `breedings`, `careLogs`, `cages`, `tasks` — omits `shows`, `feed`, `economics`, `crm`, `memos`, `youth` when future importers populate them.

---

## FIX-119 — `ImportPreviewSection.tsx` Fragile `split('/')` JSX, Filename-Only Template Detection & `.pedigree-frame`-Only Print Fit Box

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division J Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-206`**, **`IDEA-208`**, **`IDEA-210`**
- **Area:** `src/components/external-importer/ImportPreviewSection.tsx:101, 173–176`, `src/components/printPreview/usePrintPreviewZoom.ts:234`

### Exact Defects Observed
1. **Fragile slash split (`ImportPreviewSection.tsx:173–176`):** Renders `{detail.split('/')[0]}/<wbr />{detail.split('/')[1]}` for `'Breedings / Litters'` — silently truncates anything after a second `/` if the copy ever changes.
2. **Filename-regex template detection (`ImportPreviewSection.tsx:101`):** Uses `/^free-pedigree-.*template\.csv$/i` on `preview.archiveNames` — renaming the starter CSV silently suppresses the `STARTER_CSV_REAL_ANIMALS_SENTENCE` reminder!
3. **Hardcoded one-page print fit selector (`usePrintPreviewZoom.ts:234`):** Measures only `.pedigree-frame` when `workspace-print-fit` starts with `'one-page'` — verify every non-pedigree one-page sheet (like tasks, feed run list, or youth reports) uses `.pedigree-frame` or exposes a shared selector.

---

## FIX-120 — CRITICAL: Literal `'${CN1}'` / `'${CN3}'` Single-Quote CSS Bug Breaks Primary Recovery Button & Unstyled `RecoveryKeeperActionField`

- **Status:** Open (HIGH PRIORITY — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K sweep (2026-12-30) — cross-linked: **`IDEA-211`**, **`IDEA-221`**
- **Area:** `src/components/wipedStorageRecovery/sections.tsx:178–179`, `src/components/wipedStorageRecovery/shared.tsx:19–29`

### Exact Defects Observed
1. **Literal single-quoted interpolation (`sections.tsx:178–179`):**
   - `!latest && idx === 0 ? 'bg-[var(--workspace-sage)] ${CN1} hover:opacity-95' : 'border border-[var(--workspace-border)] ${CN3} hover:bg-[var(--workspace-subtle)]'`
   - Single quotes prevent JavaScript from interpolating `${CN1}` (`text-[var(--workspace-on-sage)]`) and `${CN3}` (`bg-[var(--workspace-canvas)]`) on the **primary rolling-backup recovery button** — dropping button contrast and surface color on disaster-recovery day!
2. **Raw unstyled HTML input (`shared.tsx:19–29`):** `RecoveryKeeperActionField()` renders bare `<label>` / `<textarea id="keeper-action" />` with zero Tailwind styling, no `min-h-11`, no `maxLength`, and no focus ring; `readRecoveryKeeperAction()` uses an unsafe `as HTMLTextAreaElement` DOM lookup instead of React state.

---

## FIX-121 — `WipedStorageRecoveryModal`: Scary Jargon, Extension-Only Branching, Uninspected SQLite Import & Sub-44px Controls

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K sweep (2026-12-30) — cross-linked: **`IDEA-211`**
- **Area:** `src/components/wipedStorageRecovery/sections.tsx:29, 37, 49, 66, 81, 88, 106, 125, 162–165, 241, 251, 264, 276, 284, 290`, `src/components/wipedStorageRecovery/useWipedStorageRecovery.ts:124–162, 175`

### Exact Defects Observed
1. **Alarming jargon (`sections.tsx:29, 37, 49`):** `"Local Database Corrupted"`, `"The primary local SQLite database failed integrity checks"`, and raw `context.corruptionError` shown directly without calm expected browser-wipe framing.
2. **Opaque earlier-build copy (`sections.tsx:162–165`):** `"A backup from an earlier build is not imported by design"` confuses worried keepers.
3. **Micro-text, sub-44px & room drift:** `text-[10px]`/`:162` and `text-[11px]` (`:66, 81, 88, 125, 241`); `min-h-[40px]`/`42px` buttons (`:106, 251, 264, 276, 284`); `DeveloperRescueLink` (`:290` → **`Rescue Toolbox`**).
4. **Extension-only file check & uninspected SQLite restore (`useWipedStorageRecovery.ts:124–162, 175`):** Branches purely on `.json`/`.zip`/`.sqlite` filename extensions (no magic-byte fallback), and calls `onImportSqlite(sqliteBytes)` **directly with zero preview or confirmation** (joins **`FIX-116`**).

---

## FIX-122 — `WelcomeBackPanel.tsx` Self-Contradiction, Unclickable Backup Rows & Copy Drift

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K sweep (2026-12-30) — cross-linked: **`IDEA-211`**
- **Area:** `src/components/WelcomeBackPanel.tsx:162–165, 186, 189–194, 203, 220, 238`

### Exact Defects Observed
1. **Direct contradiction:** `:162–165` says *"the only copy left is a backup you saved outside the browser"* while `:186` right below says *"This browser still holds these backups."*
2. **Dead unclickable rows (`:189–194`):** Backup list renders static `<li>` items with `text-[11px]` — tapping them does nothing!
3. **Formatting & jargon:** `"Import/Export"` missing spaces (`:203, 238`) and uppercase `.ZIP, .JSON or .SQLITE` jargon (`:220`).

---

## FIX-123 — `useUnifiedBackupVaultController.ts`: 2 `"records were changed"` Grammar Bugs, Extension-Only `.zip` Check & `schema v`/`2B` Leak

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K sweep (2026-12-30) — cross-linked: **`IDEA-212`**
- **Area:** `src/components/unifiedBackupVault/useUnifiedBackupVaultController.ts:87, 89, 116, 146`

### Exact Defects Observed
1. **Grammar bugs (`:89, 116`):** `"Nothing in your records were changed."` (should be **`was changed`**, joining **`FIX-114`** — note `:81` and `:254–255` already say `was`!).
2. **Extension-only `.zip` gate (`:87`):** `!safeName.toLowerCase().endsWith('.zip') || !hasZipMagic(head)` rejects renamed ZIP archives and offers no wrong-door handoff for `.json`/`.sqlite`.
3. **Internal jargon (`:146`):** Leaks `(schema v${v[1]})` and `"Import from a file in 2B"`.

---

## FIX-124 — `UnifiedBackupVaultCards.tsx` & `UnifiedBackupVaultList.tsx`: Backups-First Violation, Jargon & Incomplete Record Counts

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K sweep (2026-12-30) — cross-linked: **`IDEA-212`**
- **Area:** `src/components/unifiedBackupVault/UnifiedBackupVaultCards.tsx:51–52, 104, 109, 113–119, 122, 174–175`, `src/components/unifiedBackupVault/UnifiedBackupVaultList.tsx:59, 109, 117, 143, 183, 191`

### Exact Defects Observed
1. **Backups-first contradiction (`Cards:52`):** `"Backup Copies are real backups."` equates browser-held copies with off-device backup files — directly undermining the owner's #1 backups-first rule.
2. **Jargon, micro-text, `en-US` & `autoCorrect`:** `Cards:51, 104, 109, 113–119` leaks `IndexedDB`, `showDirectoryPicker`, `Permission: granted/prompt`, and `"Timestamped Backup (.JSON)"`; `Cards:175` uses `text-[11px]`; `Cards:174` omits `autoCorrect="off"`; `Cards:122` & `List:59, 143, 183, 191` hardcode `en-US`.
3. **Incomplete counts (`List:109`) & `v` leak (`List:117`):** `checkText` only counts `animals`, `photos`, `breedings`, `tasks`, `shows` — omitting memos, feed, cages, economics, CRM, sourceBreeders, mileageLogs, and youth (joins **`FIX-092`**, **`FIX-106`**); `:117` leaks `v{item.schemaVersion}`.

---

## FIX-125 — `BackupCompareModal.tsx`: `z-50`, Hardcoded `en-US`, `Schema v` Leak & Incomplete Counts

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K sweep (2026-12-30) — cross-linked: **`IDEA-212`**
- **Area:** `src/components/backup/BackupCompareModal.tsx:37, 131, 175, 206–209`

### Exact Defects Observed
1. **Layering (`:131`):** Uses `z-50` instead of `z-(--z-modal)`.
2. **Locale, jargon & counts:** Hardcoded `en-US` (`:37`), `"Throwaway sandbox preview"` (`:175`), and **`Schema v{drillSummary.schemaVersion}`** (`:206–209`) with counts limited to species/animals/photos/breedings/care logs.

---

## FIX-126 — `ReadOnlySafeModeBanner.tsx` Swallows Backup Errors & `ReadOnlySafeModePanel.tsx` Hardcodes Stark Black/White Wireframe

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K sweep (2026-12-30) — cross-linked: **`IDEA-218`**
- **Area:** `src/components/ReadOnlySafeModeBanner.tsx:79–84, 117`, `src/components/development/ReadOnlySafeModePanel.tsx:23, 74`

### Exact Defects Observed
1. **Swallowed save error (`Banner:79–84`):** `saveReadOnlySafeModeBackup` catch block does `catch (err) { void err; }` — hiding backup failure with zero visible alert!
2. **Room drift (`Banner:117`):** `"Open Developer Tools"` instead of **`"Open Rescue Toolbox"`**.
3. **Theme break (`Panel:23, 74`):** Hardcoded `border-2 border-black bg-white` breaks **Dark Mode / Night Vision** and **Barn Sunlight** theme tokens.

---

## FIX-127 — `StorageWarningBanner.tsx`: Sub-44px Desktop Controls, `text-[11px]` & `Open Recovery & Backups` Drift

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K sweep (2026-12-30) — cross-linked: **`FIX-004`**, **`IDEA-220`**
- **Area:** `src/components/StorageWarningBanner.tsx:54–57, 64`

### Exact Defects Observed
1. **Shrinking controls:** `sm:min-h-[30px]` action button (`:54–57`) and `sm:min-h-7 sm:min-w-7` (`28px`) close `×` (`:64`).
2. **Micro-text & room drift:** `text-[11px]` and `"Open Recovery & Backups"` (joins **`FIX-004`** drift cluster).

---

## FIX-128 — `CloudAppFolderSyncPanel.tsx` (Hidden `cloud-sync`): Heavy OAuth/PKCE Jargon, Sub-44px Controls & Micro-Text

- **Status:** Open (pre-release polish for hidden `cloud-sync` on full repo `AskKim/A3-5`)
- **Reported by:** Division K sweep (2026-12-30) — cross-linked: **`IDEA-215`**
- **Area:** `src/components/CloudAppFolderSyncPanel.tsx:199, 240, 250, 264, 297, 315, 358, 382, 389, 401, 422, 428, 433, 477, 484, 504, 512, 523, 545`

### Exact Defects Observed
1. **Engineering jargon:** Exposes `PKCE`, `OAuth Bearer access token`, `HTTP 403/507`, `Circuit Breaker`, `IndexedDB`, `JS memory only`, `401 expiry`, `48 KiB / 256 KiB chunks`, `delta op(s)`, and `Scope: ...`.
2. **Tap targets, typography & inputs:** `36–42px` buttons (`:199, 250, 264, 358, 382, 389, 401, 428, 433, 477, 504, 545`), no `min-h-[44px]` floor on provider buttons (`:297`), `text-[10px]` (`:315, 484, 512`), `text-[11px]` throughout, raw ISO timestamps (`:240, 523`), and missing `autoCorrect="off"` on `pkceClientId` (`:422`).

---

## FIX-129 — `RuntimeSyncWorkspace.tsx` & `HostTelemetryStrip.tsx`: `Manual Offline Mode` Naming, `24px` Accordion, `grid-cols-3` Crush & UTC Timestamps

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K sweep (2026-12-30) — cross-linked: **`FIX-004`**, **`IDEA-214`**, **`IDEA-216`**
- **Area:** `src/components/development/RuntimeSyncWorkspace.tsx:39, 114, 155, 166, 193–194, 201, 211–222, 301, 324, 437, 544, 678, 691, 816`, `src/components/development/HostTelemetryStrip.tsx:47, 137`, `src/App.tsx:872, 881, 1022`

### Exact Defects Observed
1. **Pseudo-airplane naming (`RuntimeSyncWorkspace:114, 155, 193–194, 211–222`; `App.tsx:872, 881, 1022`):** Calls it `Manual Offline Mode` / `"network held"` / `"manage in Development"` even though `src/sw.ts:234–245` leaves Web Share Target open and owner's rule is **`Pause App Updates`** without blocking user-driven sharing.
2. **Phone layout & tap targets:** `grid-cols-3` policy-card crush (`:301`), `min-h-[40px]` (`:201, 437`), **`min-h-[34px]`** (`:691`), and **`min-h-[24px]`** accordion header button (`HostTelemetryStrip:47`).
3. **Jargon, timestamps & drift:** `text-[10px]` (`:39, 324, 544, 678`), raw UTC `Probed ${iso.slice(11, 19)}Z` (`:166`), `"Open Import/Export Hub"` (`:816`), `CRDT/outbox`/`version.json & status.json`/`SW swaps`/`OPFS Handles`/`IDB Conns/Tx`/`Host Telemetry Summary`, and unlabelled `% of Tier N cap` rough estimate (`HostTelemetryStrip:137`).

---

## FIX-130 — `BackupSafetyCheckCard.tsx` Omits iPhone/iOS Steps & `ColdStoreModal.tsx` Minor Polish

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K sweep (2026-12-30) — cross-linked: **`IDEA-213`**, **`IDEA-219`**
- **Area:** `src/components/backup/BackupSafetyCheckCard.tsx:131, 198–210`, `src/components/ColdStoreModal.tsx:314–321, 341, 377, 429, 676, 706`

### Exact Defects Observed
1. **Missing iPhone / iOS 3-2-1 steps (`BackupSafetyCheckCard:198–210`):** Covers **Android** and **Computer** USB/SD copy steps but completely omits **iPhone / iOS Files / AirDrop / email-to-self** (owner's test fleet includes **iPhone 15**!), and uses `"Backup Copy (.zip)"` (`:198`).
2. **`ColdStoreModal` polish:** Un-sized checkbox (`:314–321`), hardcoded `en-US` (`:429`), raw `DOB: {animal.birthDateIso}` (`:706`), missing `autoCorrect="off"` on search inputs (`:341, 676`), and blunt `"Use a newer browser."` (`:377`).

---

## FIX-131 — Remainder Division K Polish (`DeviceCapabilityCard`, `PwaInstallBanner`, `HealthReferenceBackupReminder`, `StorageMemorySection`, `StorageForecastCard`, `ScopedCacheResetPanel`, `RescueBundlePanel`, `SyncConflictHarnessPanel`)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K sweep (2026-12-30) — cross-linked: **`IDEA-213`**, **`IDEA-216`**, **`IDEA-218`**, **`IDEA-219`**, **`IDEA-220`**, **`IDEA-221`**
- **Area:** `src/components/DeviceCapabilityCard.tsx:44–47, 278, 354, 365, 421–467, 583, 625, 736`, `src/components/PwaInstallBanner.tsx:106, 112–118, 134, 143`, `src/components/healthReference/HealthReferenceBackupReminder.tsx:49, 57, 82`, `src/components/settings-sync/StorageMemorySection.tsx:78, 82, 146, 173, 191–197`, `src/components/settings-sync/StorageForecastCard.tsx:181`, `src/components/diagnostics/ScopedCacheResetPanel.tsx:102, 308, 329`, `src/components/development/RescueBundlePanel.tsx:100, 104, 165, 223, 226`, `src/components/SyncConflictHarnessPanel.tsx:5`

### Exact Defects Observed
1. **`PwaInstallBanner.tsx:114`:** iOS `"Share → Add to Home Screen"` is a **non-clickable `<p>` with hover-only `title={hint}`** (plus `text-[11px]` at `:106, 112–118, 134, 143`).
2. **`DeviceCapabilityCard.tsx`:** Exposes blank **`"Measured ladder"`** table to keepers (`:427–457`), `"IndexedDB JSON Mode (No WASM)"` (`:625`), `"Database: ..."` (`:278`), `text-[10px]` micro-text (`:44–47, 365, 421, 434, 467, 583, 736`), and hover-only Close `title` (`:354`).
3. **`HealthReferenceBackupReminder.tsx:49, 57, 82`:** `min-h-[36px]` and **`min-h-[30px]`** snooze buttons, `"Snooze 7d"` / `"{days}d"` shorthand, and `"Pedigree .ZIP backups"`.
4. **`StorageMemorySection.tsx` & `StorageForecastCard.tsx`:** `text-[10px]` pills (`:78, 82`), `"Image Optimization Profile"` (`:146`), hover-only `<option title>` (`:173`), un-sized checkbox (`:191–197`), and `text-[11px]` (`StorageForecastCard:181`).
5. **`ScopedCacheResetPanel.tsx`, `RescueBundlePanel.tsx` & `SyncConflictHarnessPanel.tsx`:** `text-[10px]`/`text-[11px]`, `"sibling deployments"` / `"service worker"` jargon, `"for a helper"` wording (clarify solo self-solve / trusted friend / bug report), and duplicate `"PART 1 — FOR HUMANS:"` comment typo (`SyncConflictHarnessPanel:5`).

---

## FIX-132 — CRITICAL: `DiagnosticsCacheRecoveryCard.tsx` Wipes & Rebuilds Local DB Without Backup When Quota Is Tight AND Falsely Prints `"Retained ... backup"`

- **Status:** Open (high-urgency data-safety fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-222`**
- **Area:** `src/components/diagnostics/DiagnosticsCacheRecoveryCard.tsx:35, 37, 158–165, 213, 226–233, 244–261`

### Exact Defects Observed
1. **Silent no-backup DB wipe (`:244–253`):** `Purge & Rebuild Local DB (Auto-Backup First)` checks `quotaCheck.allowed` and passes **`downloadBackupFirst: quotaCheck.allowed`** into `onPurgeCorruptedCaches({ downloadBackupFirst: quotaCheck.allowed, rebuildLocalDb: true })` — so when storage quota is tight (`!quotaCheck.allowed`), it **proceeds to wipe and rebuild the local DB with NO backup downloaded!**
2. **Unconditional false-success message (`:257–261`):** Always prints `` `Retained ${res.backupFilename || 'timestamped backup'}, purged ${res.cachesCleared} cache(s), and rebuilt local IndexedDB cleanly.` `` **even if `res.backupFailed` is true or `downloadBackupFirst` was `false`!** *(Contrast `:158–165` on the cache-purge button, which properly checks `res.backupFailed` and `!shouldDownloadFirst`.)*
3. **Controls & copy:** Phrase input is `min-h-[36px]` with no `autoCorrect="off"`/`autoCapitalize="none"`/`spellCheck={false}` (`:226–233`); helper buttons are `min-h-[34px]`/`min-h-[32px]` (`:35, 37, 213`); `:260` writes `"Import/Export"` (missing spaces) and `"Restore (.JSON / .ZIP)"`; heavy jargon (`SQLite/IndexedDB handles`, `OPFS/IDB quota`, `service workers`, `PWA caches`).

---

## FIX-133 — `DiagnosticsDatabaseHealthCard.tsx`: `'Rabbit'` Fallback, `sm:min-h-[30px]` Button, Silent `slice(0, 10)` Cap & Over-Promised Copy

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-223`** *(rabbit-ism hand-off to Division L!)*
- **Area:** `src/components/diagnostics/DiagnosticsDatabaseHealthCard.tsx:58, 177, 179, 195, 208, 223, 226`

### Exact Defects Observed
1. **Rabbit-ism fallback (`:58`):** Falls back to hardcoded `'Rabbit'` instead of the active species label.
2. **Sub-44px & micro-text (`:177, 195, 208`):** `min-h-[34px]` (`:177`), **`sm:min-h-[30px]`** shrinking `Locate Conflicts in Herd` on tablets/desktop (`:208`), and `text-[10px]` example list (`:195`).
3. **Silent `.slice(0, 10)` cap (`:226`):** Truncates `healthRepairsList` at 10 with no total count or `"Show all"` toggle (joins `FIX-053`/`FIX-109` silent-cap cluster).
4. **Backups-first wording (`:179, 223`):** `"Save Snapshot & Auto-Repair (Zero Data Loss)"` / `"Backup Copy saved first"` — clarify it's an in-browser safety copy, not an off-device file.

---

## FIX-134 — `DiagnosticsPhotoPrunerCard.tsx`: Missing Preflight Quota / Backup-Failure Abort Before Compacting Full-Res Photos, Sub-44px Buttons & Stale Storage Summary

- **Status:** Open (high-urgency data-safety fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-224`**
- **Area:** `src/components/diagnostics/DiagnosticsPhotoPrunerCard.tsx:82–84, 103, 178, 186, 199–209, 214, 222, 234, 248, 259–269, 271, 278`

### Exact Defects Observed
1. **Missing safety gates before compaction (`:248, 259–269`):** `Confirm Compact to Thumbnails` promises `"A Backup Copy will be saved automatically first."` (`:248`) with **no preflight quota check** (unlike `Re-Optimize` at `:199–209`!) and **no warning/abort** if that backup fails before compacting full-res photos.
2. **Missing refresh (`:259–269`):** Skips `onRefreshStorageStatus()` after compaction (unlike `:178, 214`).
3. **Controls, token & jargon:** All 6 action/confirm buttons are `min-h-[34px]`/`min-h-[36px]` (`:103, 186, 222, 234, 271, 278`); hardcoded `text-white` on terracotta button (`:271`); jargon (`"per-species photo byte usage"`, `"full-res payloads"`, `"active preset"` at `:82–84`).

---

## FIX-135 — `DiagnosticsSupportExportCard`, `useDiagnosticsSupportBundle`, `DiagnosticsRetentionCard`, `DiagnosticsStorageCard` & `BootLogPanel`: Implied Support Desk, Dead Ternary, Raw ISO & Sub-44px Controls

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-225`**
- **Area:** `src/components/diagnostics/DiagnosticsSupportExportCard.tsx:26–36, 109–112, 150, 173, 184–206, 324–344, 368`, `src/components/diagnostics/useDiagnosticsSupportBundle.ts:182`, `src/components/diagnostics/DiagnosticsRetentionCard.tsx:33–39, 55`, `src/components/diagnostics/DiagnosticsStorageCard.tsx:91, 126`, `src/components/BootLogPanel.tsx:80, 112–114`

### Exact Defects Observed
1. **Implied support desk (`DiagnosticsSupportExportCard:109–112, 184–206, 324–339`):** Says `"Bug Report Options and Email"` without honoring **zero support desk** (reframe for self-use / trusted helper / bug attachment).
2. **Dead identical ternary (`useDiagnosticsSupportBundle.ts:182`):** `isQuotaExceededError(err) ? 'storage' : 'storage'` — both branches return the same string!
3. **Controls & tokens:** `DiagnosticsSupportExportCard` `min-h-[34px]`/`38px`/`42px`, un-sized `<textarea>` with no `maxLength` (`:150`), missing `autoCorrect="off"` on email (`:173`), hardcoded `text-white` (`:32`), un-sized `Hide box` link (`:368`). `DiagnosticsRetentionCard` un-sized checkbox (`:33–39`) + `min-h-[32px]` `3/7/14 Days` (`:55`). `DiagnosticsStorageCard` `sm:min-h-[38px]` (`:126`), raw ISO `lastVaultBackupAt` (`:91`), and `navigator.storage.persisted()`/`OPFS`/`IndexedDB`/`sessionStorage`/`ring-buffer` jargon. `BootLogPanel` `min-h-[40px]` (`:80`), `text-[10px]` raw ISO `atIso` (`:112`).

---

## FIX-136 — `HerdTidyWizardModal.tsx`: `z-50`, Raw `type="date"`, Fail-Open Mid-Save Close, Missing `DialogShell` & Missing `autoCorrect="off"`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-223`**
- **Area:** `src/components/diagnostics/HerdTidyWizardModal.tsx:113–118, 286, 324–328, 351–359, 432, 447–462`

### Exact Defects Observed
1. **Fail-open mid-save close (`:113–118, 326–328`):** `Escape` and backdrop click close **even while `savingId !== null`** (joins `FIX-057`/`FIX-086`/`FIX-089`/`FIX-101`).
2. **Layering & focus trap (`:324, 351–359`):** Uses `z-50` instead of `z-(--z-modal)` and does not use `DialogShell` (no focus trap / scroll lock).
3. **Form hygiene:** Raw `type="date"` (`:432`), ear tag `<input type="text">` missing `autoCorrect="off" autoCapitalize="none" spellCheck={false}` (`:447–462`), and hardcoded `'sire'`/`'dam'` (`:286`, note for Division L). *(Preserve `_concurrentBase`, `canSafelyRelinkParent`, `min-h-11`, and `"Show more"` wins!)*

---

## FIX-137 — `DestructiveResetLab.tsx`: Missing `autoCorrect="off"` on All 4 Phrase Inputs, `34px` Buttons, ALL-CAPS `DEVELOPER` Banner, Ungated `p2p-sync` Outbox & Incomplete Clear List

- **Status:** Open (high-urgency fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-226`**
- **Area:** `src/components/development/DestructiveResetLab.tsx:104, 204, 221–228, 236, 250, 267–274, 282, 298–300, 313–320, 328, 359–366, 374`

### Exact Defects Observed
1. **Phone-keyboard traps (`:221–228, 267–274, 313–320, 359–366`):** ALL 4 destructive confirmation phrase inputs are missing `autoCorrect="off" autoCapitalize="none" spellCheck={false} autoComplete="off"`, and apply CSS `uppercase` visually without stating case handling.
2. **Sub-44px execute buttons (`:236, 282, 328, 374`):** ALL 4 execute buttons are **`min-h-[34px]`**.
3. **Scary label, hidden-module leak & jargon (`:104, 204, 250`):** Banner shouts `"DESTRUCTIVE DEVELOPER & RESET LAB"` inside keeper `Rescue Toolbox`, leaks `"Purge OPFS /tmp Scratchpad"` & `"Reset Delta Sync Outbox & Conflict Queue"`, and exposes `clear_sync_outbox` even though `p2p-sync` is hidden!
4. **Incomplete clear list (`:298–300`):** `"Clear All Workspace Records"` lists animals, photos, breedings, tasks, logs, shows — omits memos, feed, cages, economics, CRM, mileage, and youth books.

---

## FIX-138 — `StorageWorkspace`, `LogsSupportWorkspace`, `CapabilityMatrix`, `DiagnosticsLogViewer` & `DiagnosticsMetricsCard`: Dev Tools Exposed to Keepers, `grid-cols-3` Crush, Dead Stub, Silent `slice(0, 80)` & `en-US`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-225`**, **`IDEA-226`**, **`IDEA-227`**
- **Area:** `src/components/development/StorageWorkspace.tsx:202, 248, 282, 352, 440, 463, 484, 520–549, 642, 647`, `src/components/development/LogsSupportWorkspace.tsx:26, 29, 104–239, 146, 163, 181–183, 211, 258`, `src/components/development/CapabilityMatrix.tsx:105, 146, 163, 175–180`, `src/components/diagnostics/DiagnosticsLogViewer.tsx:76, 88–102, 108, 123, 129, 157, 174, 190, 211–219`, `src/components/diagnostics/DiagnosticsMetricsCard.tsx:50, 86`

### Exact Defects Observed
1. **Dev/testing tools exposed in keeper `Rescue Toolbox` (`FIX-001` parity):** `LogsSupportWorkspace.tsx:104–239` (`Manual Diagnostic Event`), `:258` (`Testing Fixture Generator` / `Seed Sample Testing Data`), and `DiagnosticsLogViewer.tsx:88–102` (`Test Log`) render outside `isAppRouteEnabled('admin')`.
2. **`StorageWorkspace.tsx`:** `grid-cols-3` namespace buttons crush on narrow phones (`:352`); `min-h-[40px]` (`:202, 463`); un-sized `Dismiss Warning` (`:440`); live-looking `"Quarantined Copies · Unavailable"` stub drawer (`:520–549`); `text-[10px]` internal `row.key` (`:642`); hardcoded `'en-US'` (`:647`); heavy `OPFS Namespace & Canary Inspector`/`SHA-256`/`Prior-Use Eviction Sentinel`/`Rolling Mirrors`/`IDB fallback` jargon (`:248, 282, 484`).
3. **`LogsSupportWorkspace.tsx` & `CapabilityMatrix.tsx`:** `min-h-[38px]` selects/inputs/buttons & `sm:min-h-[34px]`, missing `autoCorrect="off"` (`LogsSupportWorkspace:181–183`), `'en-US'`, `text-[10px]` `· Current`, and cryptic `OPFS: {monthlyCap}m / {preUpgradeCap}u / {manualCap}man` / `Dehydrate` / `Rolling IDB` (`CapabilityMatrix:163, 175–180`).
4. **`DiagnosticsLogViewer.tsx` & `DiagnosticsMetricsCard.tsx`:** `min-h-[30px]`/`34px`/`36px` & `sm:min-h-0` (`:190`), silent **`.slice(0, 80)`** cap (`:174`), `text-[10px]` (`:211, 219` & `DiagnosticsMetricsCard:50, 86`), hardcoded `'en-US'` (`:212`), `JS Heap RAM`/`OS Managed` jargon.

---

## FIX-139 — `InstallTapNotice:39` Tiny `×`, `FactoryResetPanel` Minor Polish, `syncConflictHarness:5` Typo, `unifiedBackupVault/shared.ts` `'en-US'` & `src/sw.ts` Un-Precached `diagnostics-chunks`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division K Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-227`**, **`IDEA-228`**
- **Area:** `src/components/InstallTapNotice.tsx:39`, `src/components/FactoryResetPanel.tsx:75, 202–204, 237–247`, `src/components/dev/syncConflictHarness.ts:5, 41`, `src/components/unifiedBackupVault/shared.ts:47, 50, 59`, `src/sw.ts:521–545`

### Exact Defects Observed
1. **`InstallTapNotice.tsx:39`:** `sm:min-h-0 sm:min-w-0` shrinks the `×` dismiss button on tablets/laptops.
2. **`FactoryResetPanel.tsx:75, 202–204, 237–247`:** Missing `autoCorrect="off"`/`autoCapitalize="none"` on typed phrase input (`erase_everything`), `.JSON` extension drift (`:75`), and `IndexedDB fallback`/`rolling and internal Backup Copies`/`service worker's cached build` jargon (`:202–204`).
3. **`dev/syncConflictHarness.ts:5, 41`:** Duplicate `"PART 1 — FOR HUMANS: PART 1 — FOR HUMANS:"` comment typo (same as `SyncConflictHarnessPanel.tsx:5`) + `.slice(0, 2500)` cap in dev harness.
4. **`unifiedBackupVault/shared.ts:47, 50, 59`:** Hardcoded `'en-US'` formatting.
5. **`src/sw.ts:521–545`:** `improvement-registry-*.js` and `rationales-*.js` are deliberately un-precached (`diagnostics-chunks` runtime cache-first) — a device that never opened the diagnostics log online hits a chunk-load error on first offline open. *(Document in Admin Precache Checklist / add friendly offline fallback.)*

---

## FIX-140 — `ActiveSpeciesSwitcher.tsx`: Literal `ass` CSS Class Typo, `All Species` Label Drift & `{n}d gestation` Shorthand

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L sweep (2026-12-30) — cross-linked: **`FIX-002`**, **`IDEA-235`**
- **Area:** `src/components/ActiveSpeciesSwitcher.tsx:105, 132, 138`

### Exact Defects Observed
1. **CSS class typo (`:105`):** Renders literal stray class token **`ass`** at the end of `className="bg-(--workspace-surface) ... gap-3 ass"`.
2. **Label drift (`:132`):** Last `<select>` option reads **`All Species — choose another…`** instead of canonical **`Home`** (`Back to Home` / `Home — all species`, cross-ref **`FIX-002`**).
3. **Abbreviated gestation copy (`:138`):** Desktop inline hint shows `{profile.gestationDays}d gestation` instead of `{profile.gestationDays} days gestation` (matching `:142` `sr-only` text).

---

## FIX-141 — `SpeciesEditorModal` & `speciesEditor/*`: Contradicting Defaults (`114` vs. `31`), Silent Dropped Calendar Code, Hardcoded `Nestbox`, Silent 15-Milestone Cap, Rabbit-Only Lock & Sub-44px Controls

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L sweep (2026-12-30) — cross-linked: **`FIX-102`**, **`IDEA-231`**, **`IDEA-232`**
- **Area:** `src/components/SpeciesEditorModal.tsx:123, 155`, `src/components/speciesEditor/useSpeciesEditorForm.ts:57, 103–111, 284–286, 507–509, 539–549`, `src/components/speciesEditor/SpeciesEditorFormFields.tsx:81, 94, 116, 147, 173–181, 243`, `src/components/speciesEditor/SpeciesEditorRulesSection.tsx:78, 136, 155, 166, 182–230, 244, 274, 289, 322, 328, 413, 429, 446, 460, 474`, `src/components/speciesEditor/SpeciesEditorFooter.tsx:63, 75, 82, 97, 118, 126`, `src/components/speciesEditor/speciesEditorClasses.ts:22, 24`

### Exact Defects Observed
1. **Contradicting blank-species defaults (`useSpeciesEditorForm.ts:103–111, 284–286` vs. `:507–509`):** Blank form starts with **pig/hog defaults** (`114` gestation / `56` wean / `45` rebreed), yet if a user clears any input before saving, save falls back to **rabbit defaults** (`31` / `42` / `28`)!
2. **Silently dropped `calendarCode` (`useSpeciesEditorForm.ts:539–549`):** If a keeper enters a `2–3` character code already held by another species and clicks Save, the species saves and the modal **closes silently without saving the code** (only a small inline note appeared pre-save).
3. **Hardcoded rabbit-isms:** `DEFAULT_CUSTOM_MILESTONES` uses `category: 'Nestbox'` (`useSpeciesEditorForm.ts:57`) for ALL species; `SpeciesEditorFormFields.tsx:147` disables renaming **only `'Rabbit'`** (leaving `'Goat'` and others editable); `:177, 181` uses `"RAB"` / `"RAB - bred Buck x Dam"`; `:243` says `"Auto (rabbit 6, cavy 4)"`; and `SpeciesEditorRulesSection.tsx:244, 322` uses `"dwarf vs. giant lines"` / `"Netherland Dwarf, Flemish Giant"`.
4. **Silent `15`-milestone cap (`SpeciesEditorRulesSection.tsx:78`):** `if (milestones.length >= 15) return;` drops additions with zero message or disabled state.
5. **Sub-44px shared inputs, controls & form hygiene:** `speciesEditorClasses.ts:22, 24` enforces `min-h-[42px]` (`INPUT_BASE_CLASS`) & `min-h-[38px]` (`SMALL_INPUT_CODE_CLASS`); `SpeciesEditorModal.tsx:123` close `40px`, `:155` un-sized radio; `SpeciesEditorFormFields.tsx:81, 94` `38px` mode buttons, `:116` preset chips with no `min-h`, `:173–179` `calendarCode` missing `autoCorrect="off" autoCapitalize="characters" spellCheck={false}`; `SpeciesEditorRulesSection.tsx` `34–40px` controls throughout + `sm:min-h-[36px]` (`:474`) + hover-only `title` (`:429`); `SpeciesEditorFooter.tsx` `36px` confirm buttons (`:63, 75, 82`) & `42px` footer buttons (`:97, 118, 126`).

---

## FIX-142 — `SpeciesMigrationModal` & `speciesMigration/*`: Ungated `shows`/`feed` Module Counts, Naive `.replace()` Plurals & Sub-44px Controls

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L sweep (2026-12-30) — cross-linked: **`IDEA-233`**, `decision-species-migration-split-links`
- **Area:** `src/components/SpeciesMigrationModal.tsx:52, 60, 131`, `src/components/speciesMigration/MigrationPreview.tsx:61–69, 119–123`, `src/components/speciesMigration/FooterActions.tsx:64`, `src/components/speciesMigration/shared.ts:15–16`

### Exact Defects Observed
1. **Ungated hidden-module previews (`MigrationPreview.tsx:61–69, 119–123`):** Only `cages` checks `isAppRouteEnabled('cages')` (`:58, 116`). Hidden **`shows`** and **`feed`** counts print unconditionally in both `configure` and `confirm` steps! *(Remember standing rule: hidden modules keep data safe in backups/counts only where appropriate — confirm whether migration should clearly label hidden module data as `"saved in hidden modules"` or hide/group it cleanly per owner decision.)*
2. **Brittle string-hack pluralization (`MigrationPreview.tsx:65, 119, 122`):** Uses `.replace('feed batchs', 'feed batches')` and `.replace('show entrys', 'show entries')` instead of a proper irregular-plural helper (`formatCountNoun` upgrade).
3. **Controls & typography:** `shared.ts:15–16` `min-h-[40px]` primary/cancel buttons; `FooterActions.tsx:64` `min-h-[40px]` Back; `SpeciesMigrationModal.tsx:60` `min-h-[38px] min-w-[38px]` close `×`, `:52` `truncate` heading, `:131` un-sized checkbox; widespread `text-[11px]`. *(Note: verify `src/domain/speciesMigration.ts` split-link rules on full repo `A3-5`!)*

---

## FIX-143 — `SpeciesStandardsSection.tsx` & `HomeSummaryStrip.tsx`: Live `pinnedLandingSpecies` Override, `grid-cols-4` 2-Button Gap & `.HTM` Drift

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L sweep (2026-12-30) — cross-linked: **`FIX-002`**, **`IDEA-234`**, **`IDEA-236`**
- **Area:** `src/components/settings-sync/SpeciesStandardsSection.tsx:103–125, 196–197, 225`, `src/components/home/HomeSummaryStrip.tsx:43, 118, 149–155`

### Exact Defects Observed
1. **Standing-rule contradiction (`SpeciesStandardsSection.tsx:103–125` + `HomeSummaryStrip.tsx:43, 149–155`):** Both surfaces still expose **`pinnedLandingSpecies` (`Pinned Startup Landing Page` / `Startup`)**, contradicting the confirmed rule that **`Home`** is always the single landing page (`FIX-002`).
2. **Broken grid track count (`SpeciesStandardsSection.tsx:196–197`):** Uses **`grid-cols-4`** for only **2** buttons (`([5, 6] as const)` → `5 Gen`, `6 Gen`), leaving half the row empty on wider screens!
3. **Copy & hover tooltip drift:** `SpeciesStandardsSection.tsx:116` hover-only `<option title="All-Species Home Page (Summary Cards)">`, `:225` `.HTM / PDF` uppercase extension drift, and `HomeSummaryStrip.tsx:118` `"Gestations"` jargon *(plus `HomeSummaryStrip.tsx:208` `min-h-[32px]` picker buttons — cross-ref Division A)*.

---

## FIX-144 — `HomeSpeciesCardAlerts.tsx`, `HomeSpeciesCard.tsx` & `HomeWeekAheadAgenda.tsx`: Missing Withdrawal Clear-Date `HOLD` Guard, Hardcoded `"Next 14 Days"`, Raw ISO & Sub-44px Controls

- **Status:** Open (high-urgency safety parity fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L sweep (2026-12-30) — cross-linked: **`FIX-079`**, **`FIX-084`**, **`IDEA-234`**
- **Area:** `src/components/home/HomeSpeciesCardAlerts.tsx:82, 100, 111, 143, 156, 194, 239, 265, 318`, `src/components/home/HomeSpeciesCard.tsx:133`, `src/components/home/HomeWeekAheadAgenda.tsx:122, 143, 158, 172, 184, 196, 211, 245, 267, 291`

### Exact Defects Observed
1. **Missing `"Missing clear date — HOLD"` withdrawal guard (`HomeSpeciesCardAlerts.tsx:82`):** Calls `formatReadableDate(item.evaluation.clearDateIso)` unconditionally without the `WithdrawalPoster.tsx:71–73` missing-clear-date fallback (parity with **`FIX-079`** & **`FIX-084`**!).
2. **Sub-44px controls & hover-only `title` tooltips:**
   - `HomeSpeciesCardAlerts.tsx`: `min-h-[32px]` (`:100, 111, 156, 194, 239`), **`min-h-[28px]`** `Tasks →` (`:265`), and hover-only `title` (`:143, 318`).
   - `HomeSpeciesCard.tsx:133`: `min-h-[36px]` **`Memo`** button. *(**EXPLICIT OWNER EXEMPTION:** The tiny `24×24px` up/down/top reorder arrows at `HomeSpeciesCard.tsx:19, 144–172` are **intentionally allowed to stay small** — do NOT touch them!)*
   - `HomeWeekAheadAgenda.tsx`: `min-h-[32px]` (`:21, 143, 158`), `min-h-[30px]` (`:172, 184, 196, 211`), **`w-6 h-6` (`24px`)** task check button (`:245`), and **`min-h-[28px]`** `Open {species}` (`:291`).
3. **Copy & date bugs (`HomeWeekAheadAgenda.tsx`):** `:122` hardcodes `"Nothing in the next 7 days. Expand for Next 14 Days."` regardless of `agendaHorizonDays`, and `:267` prints raw `item.dueDateIso` (`YYYY-MM-DD`).

---

## FIX-145 — `BreedPicker.tsx` & `PlatformSpeciesSelector.tsx`: `32px` Chevron, Missing `autoCorrect="off"`, Inverted `text-base` Labels & `text-[10px]` Badge

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L sweep (2026-12-30) — cross-linked: **`FIX-067`**, **`FIX-085`**, **`IDEA-236`**
- **Area:** `src/components/BreedPicker.tsx:366–422, 459`, `src/components/external-importer/PlatformSpeciesSelector.tsx:54, 89, 94–163, 269, 296`

### Exact Defects Observed
1. **`BreedPicker.tsx`:** Dropdown toggle button at `:459` is **`min-h-[32px] min-w-[32px]`** (`44px` floor missed), and the combobox `<input>` (`:366–422`) omits `autoCorrect="off" autoCapitalize="none"` / careful typing guards (breed names/abbreviations get mangled by phone autocorrect — verify whether `spellCheck={false}` helps or hurts voice-to-text!).
2. **`PlatformSpeciesSelector.tsx`:** **Inverted `text-base` labels** (`:54, 89, 296` — `FIX-067` pattern!), `text-[10px]` `Custom` pill (`:269`), hover-only `title` (`:162`), and missing `autoCorrect="off"` on the custom species combobox `<input>` (`:94–163`).

---

## FIX-146 — Multi-Species Rabbit-Ism & Copy Sweep (`IdentitySection`, `SpeciesCagesHeader`, `JournalEditorAttachments`, `LitterOutcomeModal`, `SampleParentWarning`, `'Rabbit'` Fallbacks, `SpeciesAttentionAlerts`, `HomeSpeciesScreen`)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L sweep (2026-12-30) — cross-linked: **`FIX-049`**, **`FIX-133`**, **`FIX-136`**, **`IDEA-231`**
- **Area:** Multiple shared multi-species UI components listed below

### Exact Verified Sites
1. **Rabbit-isms in multi-species copy:**
   - `src/components/settings-sync/IdentitySection.tsx:225`: `aria-label="Upload farm or rabbitry logo"` → `"Upload farm or breeder logo"`.
   - `src/components/speciesDashboard/SpeciesCagesHeader.tsx:123`: `"Visual hutch-row board"` (+ stray `#1` badge `:118–120` & `min-h-[38px]` `Add Location` `:106`).
   - `src/components/journal/JournalEditorAttachments.tsx:43`: `placeholder="molt, Nationals, kindling"`.
   - `src/components/breeding/litterOutcome/LitterOutcomeModal.tsx:215`: hardcoded `isRabbitWorkspace = speciesProfile.name.trim().toLowerCase() === 'rabbit'` *(verify purpose on full repo `A3-5`!)*.
   - `src/components/SampleParentWarning.tsx:17–18`: `kits` variant remains in shared helper alongside `offspring` (prefer passing `speciesProfile.offspringLabel`).
   - Hardcoded **`'Rabbit'` fallbacks:** `GettingStartedScreen.tsx:91–92`, `HubBackupPanel.tsx:577`, `useExternalImporterDiagnostics.ts:27`, `useExternalImporterSetup.ts:40`, `useExternalImporterArchivePreview.ts:70`, `CalendarSectionPart3.tsx:224`, `usePedigreeOcrScanner.ts:38`, plus earlier **`DiagnosticsDatabaseHealthCard.tsx:58`** (`FIX-133`) & **`AnimalEditorSpeciesFields.tsx:78`** (`shouldWarnBrokenFromSolidParents` missing species guard — `FIX-049`, verify `src/domain/arbaBreeds.ts` on full repo `A3-5`!).
2. **`SpeciesAttentionAlerts.tsx:92, 102, 118, 176`:** `min-h-[36px]` / `min-h-[34px]` buttons *(plus `cages` housing wording check)*.
3. **`HomeSpeciesScreen.tsx:460, 500, 555`:** `"Add Species (Configure Livestock & Prefix in Settings)"` jargon/long button (`:460`), hover-only `title={backupStatus.detail}` (`:500`), and stale `"Developer in Settings"` footer copy (`:555` — should point to **`Rescue Toolbox`**!).

---

## FIX-147 — `AdminQuickAddPanel.tsx` Hardcoded `"quick-add rabbit"` & Stale `herdBossImporter.ts` Comment

- **Status:** Open (low-priority / admin & comment cleanup on full repo `AskKim/A3-5`)
- **Reported by:** Division L sweep (2026-12-30) — cross-linked: **`FIX-112`**, **`IDEA-230`**
- **Area:** `src/components/AdminQuickAddPanel.tsx:240, 248`, `src/domain/importers/herdBossImporter.ts:12–13`

### Exact Defects Observed
1. **`AdminQuickAddPanel.tsx:240, 248`** (Admin-only): Hardcodes `` `Add ${count} quick-add rabbit${count > 1 ? 's' : ''}` `` and `` `Clear quick-add rabbits (${clearableCount})` `` regardless of active species.
2. **`src/domain/importers/herdBossImporter.ts:12–13`:** Stale comment claims *"skips binary photos per Phase 1 guardrails"*, directly contradicting `:46–48` (*"multi-photo animal galleries with automatic storage optimization"* — cross-ref **`FIX-112`**).

---

## FIX-148 — `GettingStartedScreen.tsx`, `HomeSpeciesScreen.tsx` & `routes/home.tsx`: Ungated `shows`/`woolHarvests` Counts, `"Rabbitry"` Pre-Species Copy, Missing `memoEnabled` Dep & Incomplete `totalWorkspaceRecords`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-002`**, **`IDEA-241`**, **`IDEA-248`**
- **Area:** `src/components/GettingStartedScreen.tsx:80, 190–191, 591, 673, 687, 695, 818`, `src/components/HomeSpeciesScreen.tsx:150–157, 213–249, 336, 348, 353, 356, 363`, `src/components/routes/home.tsx:30, 34`

### Exact Defects Observed
1. **Ungated hidden-module sample counts (`GettingStartedScreen.tsx:190–191`):** Counts `bundle.shows.length` and `bundle.woolHarvests.length` unconditionally into onboarding `records` (compare `:193–195`, which properly gates `feedBatches`/`feedAllocations` with `isAppRouteEnabled('feed')`).
2. **Pre-species rabbitry assumption & `Home` label drift:** `GettingStartedScreen.tsx:591` & `HomeSpeciesScreen.tsx:353` show `placeholder="e.g. Willow Creek Rabbitry"` and `:348` labels `"Farm / Rabbitry Name"` *before* the keeper picks a species; `GettingStartedScreen.tsx:80`, `HomeSpeciesScreen.tsx:336`, and `routes/home.tsx:30, 34` still say `"All Species"` / `"All Species Home"` instead of **`Home`**.
3. **Stale `useMemo` & incomplete record total (`HomeSpeciesScreen.tsx`):** `memoEnabled` is read at `:213` inside `speciesAlertRows` **`useMemo` but missing from deps `:235–249`**; `totalWorkspaceRecords` (`:150–157`) counts only 7 arrays (omitting `journalEntries`, `ledgerEntries`, `processingLogs`, `feedBatches`, `feedAllocations`, `clientContacts`, `waitlistEntries`, `animalReservations`, `mileageLogs`, `youthProjectBooks` when passed to `DeviceCapabilityCard`).
4. **Controls, micro-text & jargon:** `GettingStartedScreen.tsx:695` **`min-h-[24px]`** `Keep only the smallest sample herd`, `:818` `min-h-[40px]` `Open Recovery & Backups`, `:673` `text-[10px]` `Recommended`, `:687` raw `"This device is Tier {tier}."`; `HomeSpeciesScreen.tsx:356, 363` `min-h-[42px]` farm-name input & button. *(Verify packed `src/domain/sampleData.ts` on full repo `A3-5` for which species ship sample herds!)*

---

## FIX-149 — `litterOutcome/*`: Hardcoded `"Kit"` Beside `{offspringLabel}`, All-`"kits"` Toggle, `"Update Kindling"` ARIA, `"nestbox"` & Sub-44px Controls

- **Status:** Open (**HIGH — user-visible wrong species word!** For fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-018`**, **`FIX-030`**, **`FIX-146`**, **`IDEA-242`**
- **Area:** `src/components/breeding/litterOutcome/LitterOutcomeOffspringPanel.tsx:134, 198, 307–329, 365–366, 380, 435–445`, `LitterOutcomeHerdToggle.tsx:47–48, 59, 61–63, 72, 78`, `LitterOutcomeModal.tsx:80, 169, 197, 215–216, 247, 291–292`, `LitterOutcomeFooter.tsx:51–52, 61, 76, 87, 102, 115, 123`, `LitterOutcomeDateFields.tsx:82, 100, 116, 125, 167, 175, 195, 214`

### Exact Defects Observed
1. **Literal `"Kit"` beside dynamic species label (`LitterOutcomeOffspringPanel.tsx:380`):** Prints ``Each {speciesProfile.offspringLabel.toLowerCase()} joins the Herd as <strong>Kit</strong>`` — so a **goat kid** literally reads *"Each **kid** joins the Herd as **Kit** on the birth date"*.
2. **All-`"kits"` herd toggle (`LitterOutcomeHerdToggle.tsx:47–48, 59, 61–63, 72, 78`):** Every visible sentence hardcodes `'kits'` / `'kit record'` and `<SampleParentWarning subject="kits" />`, even though `LitterOutcomeModal.tsx:64` already computes `young`.
3. **Hardcoded rabbit/litter terms across sibling dialogs:** `LitterOutcomeModal.tsx:291` `aria-label="Close Update Kindling dialog"` (vs. `:265, 284` using `birthEventLabel`); `:80, 197` hardcoded `'4'` growout default; `:169, 247` `'kit'` fallback; `:215–216` `isRabbitWorkspace` name sniff; `LitterOutcomeFooter.tsx:61` `aria-label="No kits at all?"` & `:51–52` `"Litter outcome notes ... nest quality"`; `LitterOutcomeDateFields.tsx:214` `"pending nestbox, ..."`; `LitterOutcomeOffspringPanel.tsx:198` `{letter}-Litter` & `:365–366` hardcoded `Cage`.
4. **Mobile sizing & form hygiene:** `LitterOutcomeOffspringPanel.tsx:316, 329` **`min-h-[34px]`**, `:444` `min-h-[36px]`, `:134` `min-h-[40px]`, missing `autoCorrect="off"` on ID & override inputs; `LitterOutcomeModal.tsx:292` `40×40px` close; `LitterOutcomeFooter.tsx:76, 87` `36px` & `:102, 115, 123` `40px`; `LitterOutcomeDateFields.tsx:82` `grid-cols-2` phone crush, `:100, 125, 175` `40px`, `:116, 167` raw `type="date"`, `:195` un-sized checkbox.

---

## FIX-150 — `BreedingLedgerSection.tsx` Hardcoded `"kits"`, Rabbit-Only `NestboxPlannerStrip.tsx` (+ Sidecar Check) & `KindlingCsvImportCard.tsx` `30px` Button

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-023`**, **`IDEA-217`**, **`IDEA-242`**, **`IDEA-243`**, **`IDEA-248`**
- **Area:** `src/components/breeding/BreedingLedgerSection.tsx:259, 282, 300, 309`, `src/components/breeding/NestboxPlannerStrip.tsx:16, 77, 83, 93, 104, 131, 144`, `src/components/breeding/KindlingCsvImportCard.tsx:149, 177, 239`

### Exact Defects Observed
1. **`BreedingLedgerSection.tsx:259, 282, 300, 309`:** Hardcodes `'kit'`, `'kit record'`, **`'Add weaned kits to the herd'`**, and `'weaned kit'` right beside `:275` which correctly uses `speciesProfile.offspringLabel`.
2. **`NestboxPlannerStrip.tsx:77, 83, 93, 104, 131, 144`:** 100% rabbit nestbox wording with zero species check or toggle (goats use kidding stalls/jugs, sheep lambing jugs, pigs farrowing stalls). Also `:16` calls `loadAvailableNestboxes`/`saveAvailableNestboxes` — **verify `src/domain/nestboxPlanner.ts` sidecar backup parity on full repo (`A3-5`)!**
3. **`KindlingCsvImportCard.tsx:149, 177, 239`:** `"Import Litter Records Spreadsheet (CSV)"` (`:149`), `aria-label="Kindling import preview"` (`:177`), and **`sm:min-h-[30px]`** `Open Recovery & Backups` button (`:239`).

---

## FIX-151 — `SpeciesShowFieldsGrid.tsx` Missing Withdrawal Clear-Date `HOLD` Guard, Global `SHOW_SANCTIONS`, `"Coop"` / `"ARBA"` / `"Sr. Buck"` Copy & `text-base` Errors

- **Status:** Open (**HIGH — withdrawal safety parity!** For fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-079`**, **`FIX-084`**, **`FIX-144`**, **`IDEA-244`**
- **Area:** `src/components/speciesDashboard/SpeciesShowFieldsGrid.tsx:128, 165, 196, 251–256`, `SpeciesShowsList.tsx:138`, `SpeciesShowResultsEditor.tsx:115`

### Exact Defects Observed
1. **Missing `"Missing clear date — HOLD"` guard (`SpeciesShowFieldsGrid.tsx:252–256`):** Renders `· Hold {formatReadableDate(wEval.clearDateIso)}` unconditionally when `wEval?.isActive` — same safety gap as **`FIX-079`**, **`FIX-084`**, and **`FIX-144`**! Fix all four with one shared `formatWithdrawalHoldLabel()` helper.
2. **Global rabbit/poultry show assumptions:** `SpeciesShowFieldsGrid.tsx:128` renders global `SHOW_SANCTIONS` (verify packed `src/domain/models` on full repo `A3-5` for goat `ADGA`/`AGS`/`NDGA` vs. `ARBA`), `:196` `placeholder="Coop numbers, travel logistics, or secretary contacts"`, `:251` hardcoded `a.tattoo`; **`SpeciesShowsList.tsx:138`** hover-only `title="Preview, print, or email ARBA Show Entry Form"`; **`SpeciesShowResultsEditor.tsx:115`** `placeholder="Class Placement (e.g. 1st Sr. Buck of 8)"`.
3. **Oversized inline error/badge text (`SpeciesShowFieldsGrid.tsx:165, 253`):** `text-base` (16px!) inline date error & hold badge.

---

## FIX-152 — `SpeciesPulseStrip.tsx` & `SpeciesBreedingsBlock.tsx`: Naive `+s` Pluralization (`"1 live kids"`, `"calfs"`, `"Hatchs"`), Missing `min-h-[44px]` & `"Cages / Shows"`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-003`**, **`FIX-142`**, **`IDEA-245`**, **`IDEA-248`**
- **Area:** `src/components/speciesDashboard/SpeciesBreedingsBlock.tsx:77, 127, 130, 154`, `src/components/speciesDashboard/SpeciesPulseStrip.tsx:39–40, 118, 136, 164, 188, 191, 210–215, 361`

### Exact Defects Observed
1. **Naive `+s` pluralization:** `SpeciesBreedingsBlock.tsx:127, 130` renders `` `${b.liveCount} live ${speciesProfile.offspringLabel.toLowerCase()}s` `` (`"1 live kids"`, `"calfs"`, `"puppys"`), and `:77` plus `SpeciesPulseStrip.tsx:136` render `{speciesProfile.birthEventLabel}s` (`"Hatchs"`). Use `pluralizeSpeciesLabel` / `formatCountNoun` instead!
2. **Missing `min-h-[44px]`:** `SpeciesPulseStrip.tsx:40, 118` (`SHARED_CLASS_2`) omits `min-h-[44px]` (unlike `SHARED_CLASS_1` right above it at `:39`), and `SpeciesBreedingsBlock.tsx:154` `Shift N Post-Birth Tasks` is `min-h-[32px]`.
3. **Multi-species & label drift (`SpeciesPulseStrip.tsx`):** `:164` hardcodes `'Cages / Shows'` (should respect species housing label), `:188` `'Bench Mode'` (`Clipboard`), `:191` unexplained `'BCS'`, `:210–215` double-bold `Memo Pad` (`FIX-003`), `:361` `.HTM` (`FIX-113`).

---

## FIX-153 — `GrowthSurvivalPanels.tsx` & `PairingLoggerSection.tsx`: Hardcoded `"tattoo"`, `max-[13rem]:text-[9px]`, `"Litters"` / `3w-6w-8w Avg` & `"litter"` Rest Copy

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-019`**, **`FIX-025`**, **`IDEA-245`**
- **Area:** `src/components/breeding/GrowthSurvivalPanels.tsx:171, 178, 225, 342, 346–349, 433, 441, 478`, `src/components/breeding/PairingLoggerSection.tsx:497, 503, 505, 524`

### Exact Defects Observed
1. **Hardcoded rabbit-centric ID & micro-text (`GrowthSurvivalPanels.tsx`):** `:171, 178` hardcodes `"tattoo"` in filter label/placeholder instead of `idLabels.shortLabel`; `:225` uses **`max-[13rem]:text-[9px]`** microscopic font rule.
2. **Rabbit-centric litter & milestone assumptions:** `GrowthSurvivalPanels.tsx:342, 349, 433, 441, 478` hardcodes `Litters`, `Litter ADG`, `Avg Live/Litter`, and `Log / Edit Litter Weights`; `:346–348` hardcodes **`3w Avg` / `6w Avg` / `8w Avg`** (rabbit weaning checkpoints — goats/cattle/poultry differ; verify with real testers!). `PairingLoggerSection.tsx:497, 503, 505, 524` hardcodes `"litter"` in dam rest-window copy.

---

## FIX-154 — `CoatExplorerSandbox.tsx`, `GeneticsGenotypePart.tsx` & `AnimalPhotoShowcase.tsx`: `"Rabbit"` Locus Copy, Mammalian `XY`/`XX` Labels, Sub-44px Controls & `"Left ear tattoo"`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division L Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-237`**, **`IDEA-246`**
- **Area:** `src/components/CoatExplorerSandbox.tsx:190, 202, 214, 233, 241–248, 271, 312, 320, 323, 459, 465, 474`, `src/components/animalEditor/genetics/GeneticsGenotypePart.tsx:219`, `src/components/animalPhotoGallery/AnimalPhotoShowcase.tsx:159`

### Exact Defects Observed
1. **Rabbit & mammalian-only genetics copy:** Both `CoatExplorerSandbox.tsx:233` (`"Rabbit Punnett rules"`) and `GeneticsGenotypePart.tsx:219` (`"Rabbit locus assumptions"`) hardcode `"Rabbit"` inside generic custom-species fallback copy; `CoatExplorerSandbox.tsx:459, 465` hardcodes **`Male (XY):` / `Female (XX):`** (wrong for future avian/poultry `ZZ`/`ZW` species!); `:323` hardcodes `"Swap Sire & Dam"` instead of `getSpeciesParentLabels(speciesProfile)` used at `:331, 345`.
2. **Controls & hygiene (`CoatExplorerSandbox.tsx`):** `min-h-[30–38px]` & `sm:min-h-[32px]` buttons (`:190, 202, 214, 271, 312, 320`), `min-h-[38px]` DNA scratchpad missing `autoCorrect="off"` (`:241–248`), and `truncate` + hover-only `title` (`:474`).
3. **`AnimalPhotoShowcase.tsx:159`:** `placeholder="Add photo caption (e.g. Side profile, Left ear tattoo)..."` assumes ear tattoos across all species.

---

## FIX-155 — `ReportsScreen.tsx` & `useReportsScreen.ts`: Ungated `Build Full Binder` & `cages` Data, Dead Empty-State Copy, Breeder-as-Emergency-Contact, Inverted `text-base`, Raw ISO Dates, Rabbit-isms & Unfiltered `Loss Trend`

- **Status:** Open (**HIGH — module ownership + active MVP polish!** For fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M sweep (2026-12-30) — cross-linked: **`FIX-093`**, **`IDEA-105`**, **`IDEA-251`**, **`IDEA-256`**, **`IDEA-257`**
- **Area:** `src/components/ReportsScreen.tsx:23–24, 72, 116, 120–127, 159–180, 190, 211, 232, 238, 248, 254, 280–281, 324–387`, `src/components/reportsScreen/useReportsScreen.ts:85–93, 129–131`, `ReportsDirectory.tsx:73, 76, 93`, `ReportsPreview.tsx:37, 45, 65, 122, 159, 169, 173, 179`, `ReportTable.tsx:30, 117, 145`, `EmptyStates.tsx:19`

### Exact Defects Observed
1. **Ungated hidden module UI & data:** `ReportsScreen.tsx:159–180` renders **`Build Full Binder`** unconditionally with zero `isModulePanelOn('binder')` / `isAppRouteEnabled('binder')` check (despite `binder` being hidden; `moduleSharedCode.ts:74–83` keeps the HTML generator shared while `BinderOptionsPanel` stays stubbed). `:116, 166` also pass `cages: props.snapshot.cages` unconditionally without checking `isAppRouteEnabled('cages')`.
2. **Stale `useReportsScreen.ts` module gating:** `:129, 131` reads `isAppRouteEnabled('shows')` inside `useMemo` **without** listing it in dependencies or subscribing to `subscribeSandboxModuleOverrides`. Reinforces **`FIX-093`** (`:85–93` only forwards `youth4hBooksEnabled`/`youthFfaBooksEnabled` — not `economics`/`crm`/`feed`/`genetics`/`shows`).
3. **Breeder contact reused as emergency contact:** `ReportsScreen.tsx:120–127` feeds `breederName`/`breederPhone`/`breederEmail`/`breederAddress` into `buildBarnSitterSheetHtml({ emergencyContacts })` because no separate Vet / Emergency contact exists in `snapshot.settings` (verify on full repo `A3-5`).
4. **Dead empty-state copy, unfiltered `Loss Trend`, & raw dates:** `:72` and `EmptyStates.tsx:19` say `"Add a species in Settings"` with no action button (species are also managed on `Home`). `:238, 254` use raw `type="date"` inputs; `:280–281` print raw ISO dates in the inverted-range alert. `:324–387` (`Cause of loss & morbidity trend`) ignores `dateFromIso`/`dateToIso`/`audienceFilter` and offers zero CSV/print export.
5. **Inverted `text-base` hierarchy, sub-44px `Open`, & multi-species leaks:** `ReportsScreen.tsx:190, 232, 248`, `ReportTable.tsx:145`, and `ReportsDirectory.tsx`/`ReportsPreview.tsx` put oversized `text-base` labels above `text-xs` inputs/cells. `ReportTable.tsx:117` renders an un-padded `text-[11px]` `Open` button (no `min-h-[44px]`). `ReportsScreen.tsx:373` hardcodes `"By cage zone"`; `ReportsPreview.tsx:169` hardcodes `"All Active Males × Females"` and `:173` hardcodes `a.tattoo` (ignoring `idLabels`).

---

## FIX-156 — `PrimaryNavEnhanced.tsx`: Only 9 of 27 Routes, Stale `'All Species'` / `'Bench'` Labels, Empty `useMemo` Deps, `z-50` & Stale Comment

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M sweep (2026-12-30) — cross-linked: **`FIX-002`**, **`FIX-003`**, **`IDEA-250`**, **`IDEA-252`**
- **Area:** `src/components/PrimaryNavEnhanced.tsx:21–31, 53–56, 145–146, 210`

### Exact Defects Observed
1. **Only 9 of 27 routes listed:** `PRIMARY_NAV_ITEMS` (`:21–31`) omits `tasks`, `shows`, `e-legs`, `calendar`, `feed`, `economics`, `crm`, `journal`, `judge`, and `genetics` on desktop/tablet primary navigation.
2. **Stale canonical labels:** `:22` labels `ROUTES.home` as **`'All Species'`** (drift from `Home`), and `:25` labels `ROUTES.bench` as **`'Bench'`** (drift from `Clipboard`).
3. **Ignores sandbox module overrides:** `:53–56` filters `PRIMARY_NAV_ITEMS` with `useMemo(..., [])` (empty deps, zero `subscribeSandboxModuleOverrides()` subscription), so live `Test Hide`/`Test Show` toggles never update the top bar.
4. **Layer token & stale comment:** `:210` uses `z-50` instead of `z-(--z-modal)` / menu layer token; `:145–146` comment still references `"the Manual Offline pill"`.

---

## FIX-157 — `useQuickJumpIndex.ts` & `QuickJumpDialog.tsx` / `Results.tsx`: Hardcoded `'Ear #'` & `'All Species Memo'`, Raw ISO Due Dates, `text-[10px]` Chrome & Unsubscribed Overrides

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M sweep (2026-12-30) — cross-linked: **`IDEA-019`**, **`IDEA-249`**, **`IDEA-250`**
- **Area:** `src/components/quickJump/useQuickJumpIndex.ts:38–239`, `src/components/QuickJumpHost.tsx:50`, `src/components/QuickJumpDialog.tsx:181, 222, 228, 234`, `src/components/quickJump/Results.tsx:86, 91, 102`

### Exact Defects Observed
1. **Multi-species & canonical label drift:** `useQuickJumpIndex.ts:95, 109` hardcodes **`Ear #${cleanTattoo}`** regardless of species (`idLabels.shortLabel` — e.g., leg band/tag/tattoo). `:192` hardcodes **`'All Species Memo'`** (drift from `Home` / `Shared Farm Memo`).
2. **Raw ISO due date:** `:154` formats task subtitles as raw `` Due ${task.dueDateIso} `` instead of a readable formatted date.
3. **No sandbox override subscription:** `QuickJumpHost.tsx:50` passes static `isAppRouteEnabled`, and `useQuickJumpIndex.ts:239` never subscribes to `subscribeSandboxModuleOverrides()`, so hidden/shown sandbox overrides stay stale until reopen/reload.
4. **Micro-text:** `QuickJumpDialog.tsx:181, 222, 228, 234` and `Results.tsx:86, 91, 102` render `text-[10px]` hints/badges.

---

## FIX-158 — `engineExtractionReport.ts:54–62` & `ModuleReferenceScreen.tsx:268–275`: `'development'` (`Rescue Toolbox`) Misclassified as `'reusable'` & `Module reference` Ignores Live Sandbox Overrides

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M sweep (2026-12-30) — cross-linked: **`IDEA-250`**, **`IDEA-253`**
- **Area:** `src/app/engineExtractionReport.ts:54–62, 78–82`, `src/components/ModuleReferenceScreen.tsx:268–275`

### Exact Defects Observed
1. **`'development'` omitted from `APP_SHELL_MODULE_IDS`:** `engineExtractionReport.ts:54–62` lists `['admin', 'prompts', 'suggestions', 'hider-helper', 'hide-module', 'workflows', 'importExport']`, omitting `'development'`. As a result, `moduleExtractionTier('development')` (`:78–82`) reports the keeper-facing **`Rescue Toolbox`** as **`'reusable'`** engine plumbing instead of **`'app-shell'`**.
2. **Stale `ModuleReferenceScreen` statuses:** Unlike `ModuleMaintenanceSection.tsx:172` and `EngineExtractionSection.tsx:71`, `ModuleReferenceScreen.tsx:268–275` never calls `useSandboxModuleOverrides()`, so toggling `Test Hide`/`Test Show` on `HideModuleHelperPage` leaves `Module reference` displaying stale build statuses beside the live switch table.

---

## FIX-159 — `ModuleMaintenanceSection.tsx`, `HideModuleHelperPage.tsx`, `UiItemSwitchesSection.tsx` & `ModuleOwnershipInventory.tsx`: Missing Cascade Warnings, Mount-Only Hidden Audit, Empty Registry & Sub-44px / `text-[9px]`–`[10px]` Controls

- **Status:** Open (Admin / maintainer tooling — for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M sweep (2026-12-30) — cross-linked: **`IDEA-250`**, **`IDEA-254`**, **`IDEA-255`**
- **Area:** `src/components/ModuleMaintenanceSection.tsx:52, 210–237, 258, 278, 296, 316, 330, 341, 347, 373, 383`, `src/components/ModuleOwnershipInventory.tsx:172–180, 198, 212, 249, 266, 270`, `src/components/HideModuleHelperPage.tsx:127`, `src/components/UiItemSwitchesSection.tsx:78, 95, 158`, `src/app/uiItemSwitches.ts:46`

### Exact Defects Observed
1. **Missing cascade warnings on `Test Hide`:** `ModuleMaintenanceSection.tsx:316` only locks `'hider-helper'` and `'hide-module'` — does not warn before hiding `'admin'` (cascades to 4 owned screens: `prompts`, `suggestions`, `hider-helper`, `workflows`) or `'breeding'` (cascades to `growth`, `moduleHiderIds.ts:400–406`). Also note `SHELL_ROUTE_IDS` (`moduleHiderIds.ts:397`) only locks `['home', 'settings']`, not `'importExport'` or `'development'`.
2. **Mount-only DOM audit inside a hidden disclosure:** `ModuleOwnershipInventory.tsx:172–180` scans `document.body` once on mount while living inside `HideModuleHelperPage` — so it only ever audits `Hide Module Helper` itself rather than target screens.
3. **100% empty `UI_ITEM_SWITCHES` registry:** `src/app/uiItemSwitches.ts:46` exports `Object.freeze({})` while `UiItemSwitchesSection.tsx` still ships a full table view around zero registered items.
4. **Sub-44px & micro-text controls:** `ModuleMaintenanceSection.tsx:210–237` (16px un-sized checkboxes), `:258` (`min-h-[32px]`), `:278, 347, 373` (`min-h-[36px]`), `:52, 296, 330, 341, 347, 383` (`text-[9px]`/`text-[10px]`); `ModuleOwnershipInventory.tsx:198` (`sm:min-h-[32px]`), `:212, 249, 266, 270` (`text-[10px]`); `HideModuleHelperPage.tsx:127` (`min-h-[40px]`); `UiItemSwitchesSection.tsx:78` (`min-h-[34px]`), `:158` (`min-h-[36px]`), `:95` (`text-[10px]`).

---

## FIX-160 — `SpeciesHubBlocks.tsx:145, 154` & `quickJump/shared.ts:16–32`: Wrong `isLast` Bound When `tasks` Is Hidden, Hardcoded `'Cages & Pens'`, & Missing `QuickJump` Route Keywords

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M sweep (2026-12-30) — cross-linked: **`IDEA-249`**, **`IDEA-231`**
- **Area:** `src/components/SpeciesHubBlocks.tsx:27–29, 144–145, 154`, `src/components/quickJump/shared.ts:16–32`

### Exact Defects Observed
1. **Stale `isLast` reorder bound when `tasks` is hidden:** `SpeciesHubBlocks.tsx:27–29` filters `tasks` out of `visibleBlockIds`, but `:145` computes `const isLast = index === orderedBlockIds.length - 1;` (using the unfiltered array length!). When `tasks` is hidden, the last visible block's **Move down** button stays enabled even though there is nothing below it.
2. **Hardcoded `'Cages & Pens'`:** `SpeciesHubBlocks.tsx:154` hardcodes `` `${speciesProfile.name} Cages & Pens` `` in `blockLabelMap` instead of a species housing label.
3. **Missing `ACTIVE_SCREEN_KEYWORDS` entries:** `src/components/quickJump/shared.ts:16–32` defines extra search keywords for only **15 routes** — omitting `shows`, `cages`, `feed`, `economics`, `crm`, `journal`, `judge`, `genetics`, `healthReference`, `documentation`, `admin`, etc. (plus `:20` omits `'clipboard'` synonym for `bench`, `:17` uses `'all species'`, and `:31` omits `'rescue toolbox'`!).

---

## FIX-161 — `SuggestionsBacklogScreen.tsx` (Admin-Only): Zero-Confirm Single Deletes, Missing `Escape`/Focus-on-Cancel on `Clear All`, Unwrapped Exports, `sm:min-h-[30–38px]` Shrink Traps, `en-US`, `.MD`/`.JSON` Drift & `autoCorrect` Gaps

- **Status:** Open (Low priority — Admin-only screen; for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M sweep (2026-12-30) — cross-linked: **`FIX-004`**, **`IDEA-260`**
- **Area:** `src/components/SuggestionsBacklogScreen.tsx:50, 68, 71, 202, 224–225, 239–241, 262, 270, 481–495, 522, 527–545, 654, 658, 785, 816, 825–856, 876, 887, 914`

### Exact Defects Observed
1. **Safety & offline export gaps:** `:481–495` deletes a single idea immediately with zero confirm or Undo; `:825–856` `Clear All` confirmation lacks `Escape` dismissal & initial focus on `Cancel`; `:527–545` `handleExportMarkdown`/`handleExportJson` have no `try/catch`.
2. **Drift & locale:** `:239–241` uses `"Open Recovery & Backups"` (covered in **`FIX-004`**) + `sm:min-h-[30px]`; `:522` uses uppercase `.MD`/`.JSON`; `:68, 71, 876` hardcode `en-US`.
3. **Sub-44px shrink traps & input hygiene:** `:50, 202, 262, 270, 658, 785, 816, 843, 850, 887` shrink to `sm:min-h-[34–38px]`; `:914` `<summary>` uses `min-h-[32px]`; `:224–225, 654` omit `autoCorrect="off"`.

---

## FIX-162 — `animalProfileSchema.ts` & `animalCsvConfig.ts`: Silent 25-Field Data-Loss Strip, 19-Column CSV Export (Missing `weightUnit` & Exit/Sale/Custom Fields), `'Rabbit'` Fallbacks & Missing Species Aliases

- **Status:** Open (**HIGH — No Data Entrapment / silent field strip!** For fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-263`**, **`FIX-146`**
- **Area:** `src/app/animalProfileSchema.ts:62–110, 114, 120, 144`, `src/app/animalCsvConfig.ts:25–45, 103, 129, 134, 188, 277–297`

### Exact Defects Observed
1. **Silent field stripping on `normalizeAnimalProfileRecord` (`animalProfileSchema.ts:62–110`):** Rebuilds an `Animal` object with **only 25 named fields** (plus optional `archived`, `ownershipType`, `_rev`), silently dropping any other `Animal` fields stored via `createAnimalProfileRepository` (`pedigreeAppWiring.ts:387–462` — e.g., sale/buyer/exit/death/cull/customFields/microchip/ear — verify full `Animal` interface in packed `src/domain/models.ts` on full repo `A3-5`!).
2. **Incomplete CSV round-trip (`animalCsvConfig.ts:25–45, 277–297`):** Exports **19 columns** — omits `weightUnit` (formats weight string only at `:286`, risking gram rounding on round-trip) and omits exit/sale/death/cull/custom/microchip fields.
3. **Hardcoded `'Rabbit'` & missing multi-species aliases:** `animalProfileSchema.ts:64, 114, 144` and `animalCsvConfig.ts:188` default to `'Rabbit'`; `animalProfileSchema.ts:120` says `'tattoo/ear ID'`; `animalCsvConfig.ts:103` (`birthDateIso`) lists `kindled`/`whelped` (missing `kidded`, `lambed`, `farrowed`, `foaled`, `calved`, `hatched`); `:129, 134` miss `stallion`/`mare`, `boar`/`sow`, `rooster`/`hen`, `billy`/`nanny`.

---

## FIX-163 — `MobileBottomNavEnhanced.tsx`: 5th Unsubscribed Sandbox-Override Surface, Missing 4 Routes (`e-legs`, `judge`, `development`, `admin`), `z-50` & Stale Labels

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-100`**, **`FIX-156`**, **`IDEA-250`**, **`IDEA-264`**
- **Area:** `src/components/MobileBottomNavEnhanced.tsx:59–79, 111–114, 216`

### Exact Defects Observed
1. **Ignores sandbox module overrides:** `:111–114` filters `MOBILE_NAV_CATALOG` inside `useMemo(..., [])` (empty deps, zero `subscribeSandboxModuleOverrides()` subscription) — **5th** missed surface beside `useReportsScreen`, `PrimaryNavEnhanced`, `QuickJumpHost`, and `ModuleReferenceScreen`.
2. **Missing 4 routes from catalog:** `MOBILE_NAV_CATALOG` (`:59–79`) omits **`e-legs`**, **`judge`**, **`development` (`Rescue Toolbox`)**, and **`admin`**.
3. **Layer token & stale labels:** `:216` uses `z-50` instead of `z-(--z-modal)`; `:60, 70, 75, 77` keep stale `'All Species'`, `'Bench'`, `'CRM'`, and `'Import'` labels (`FIX-100`).

---

## FIX-164 — `moduleCrosstalk.ts`: Exact One-Way & Missing-Edge Audit (`development: []`, `reports`, `dashboard`, `herd`, `pedigree`, `breeding`, `bench`, `shows`, `economics`, `calendar`, `ics-calendar`, `binder`)

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M Pass 2 sweep (2026-12-30) — consolidates with **`FIX-064`**, **`FIX-076`**, **`FIX-091`**, **`FIX-098`**; cross-linked: **`IDEA-253`**, **`IDEA-265`**
- **Area:** `src/app/moduleCrosstalk.ts:56, 86, 90–122, 148`

### Exact Defects Observed
- **`:86`:** `development: []` — omits `rescue-bundle`, `scoped-cache-reset`, and `read-only-safe-mode` (even though their reverse edges exist at `:87, 134, 150`).
- **`:116`:** `reports: ['herd', 'breeding']` — omits `binder`, `cages`, `shows`, `youth-4h-books`, `youth-ffa-books`.
- **One-way symmetry drift:** `dashboard` (`:90–102`) omits `shows`, `feed`, `cages`, `memo`, `reports`, `withdrawal-poster`; `herd` (`:103`) omits `vet-visit-packet`, `wool`, `ownership`, `crm`, `memo`, `tasks`; `pedigree` (`:112`) omits `linebreeding-map`, `descendants`, `ownership`, `wool`, `pedigree-cards`; `breeding` (`:105`) & `bench` (`:104`) omit `cages` (reverse edges at `:148`); `economics` (`:114`) omits `feed` (reverse at `:113`); `shows` (`:108`) omits `e-legs`/`wool`; `calendar` (`:111`) omits `ics-calendar`, while `ics-calendar` (`:56`) omits `shows`/`calendar`; `binder` (`:122`) omits `reports`/`importExport` (reverse at `:70`).

---

## FIX-165 — `pedigreeAppWiring.ts`: `'Rabbit'` Fallbacks, Stale `wrapPedigreeEncryptedZip` 3-Room Pointer & `.JSON`/`.ZIP`, Comment Contradiction & Safe-Mode Regex Audit

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M Pass 2 sweep (2026-12-30) — cross-linked: **`FIX-004`**, **`FIX-113`**, **`IDEA-267`**
- **Area:** `src/app/pedigreeAppWiring.ts:152, 218, 249, 341, 401, 423, 596, 656`

### Exact Defects Observed
1. **Hardcoded `'Rabbit'` fallbacks (`:401, 423`):** `createAnimalProfileRepository` uses `p.species || 'Rabbit'` / `item.species || 'Rabbit'`.
2. **Stale 3-room restore hint & uppercase extensions:** `:596` (`wrapPedigreeEncryptedZip` README) instructs users to go to **`Settings -> Backup, Install & Shortcuts -> Open Import/Export -> Restore / Replace (.JSON / .ZIP)`**; `:656` (`getPedigreeHeavyZipGate`) prints **`(.JSON)`**.
3. **Comment contradiction & wording:** `:152` says `isOnline` *"supplies the existing Manual Offline Mode switch"*, contradicting `:249` (`getBrowserOnlineStatus()` — intentionally open for user-driven Google Calendar sync!). `:218` still says `Manual Offline Mode`.
4. **Verify on full repo (`A3-5`):** `:341` `withReadOnlySafeModeGuard` intercepts `/^(save|delete|replace|importRaw|rebuild)/` — verify no `StorageAdapter` write methods (`put*`, `upsert*`, `clear*`, `write*`, `prune*`, `compact*`) bypass Read-Only Safe Mode!

---

## FIX-166 — `pedigreePdfActions.ts`, `pedigreeOcrSummary.ts` & `pedigreeTasksIcsFeed.ts`: Unchecked Blank PDF Unicode, Missing Pet Cert Logo, Rabbit-Only OCR Regex & Dead Duplicate `.ics` Builder

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-266`**
- **Area:** `src/app/pedigreePdfActions.ts:137–151, 154–180`, `src/app/pedigreeOcrSummary.ts:34–35`, `src/app/pedigreeTasksIcsFeed.ts:30, 50–51, 62`

### Exact Defects Observed
1. **`pedigreePdfActions.ts` inconsistency:** `buildAndDownloadBlankPedigreePdf` (`:154–180`) skips `requestPdfPrintConfirmation` (no Unicode script warning on farm/breeder headers), and `buildAndDownloadPetBirthCertificatePdf` (`:137–151`) omits `breederLogoJpeg` (unlike the other 3 PDF builders).
2. **`pedigreeOcrSummary.ts:34–35`:** Birth-date OCR regex matches `dob|born|kindled|birth date` (missing `kidded`, `lambed`, `farrowed`, `calved`, `hatched`, `whelped`, `foaled`); ID regex misses `band|leg band|microchip|rfid`.
3. **Uncalled duplicate `.ics` builder (`pedigreeTasksIcsFeed.ts:30, 50–51, 62`):** Comment confirms *"Tested, but no screen calls it yet"* (the shipped feed is `buildIcsCalendarForTasks` in `@domain/calendarExport`); hardcodes `'pedigree Tasks'` (lowercase) and `allDay: false, startHour: 8`.

---

## FIX-167 — `routeHeadMetadata.ts`, `adminModuleReference.ts`, `routes/development.tsx` & `EngineExtractionSection.tsx`: `'Developer tools.'` / `'All Species'` / `'Development'` Drift, 3-Room Leak & `text-[10px]`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division M Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-013`**, **`IDEA-268`**
- **Area:** `src/app/routeHeadMetadata.ts:49, 74–75`, `src/app/adminModuleReference.ts:92`, `src/components/routes/development.tsx:23, 28`, `src/components/EngineExtractionSection.tsx:37, 110`

### Exact Defects Observed
1. **Label & 3-room drift:** `routeHeadMetadata.ts:75` sets `development` meta description to **`'Developer tools.'`**; `:74` puts `'diagnostics'` under **`settings`** (3-room contract places diagnostics in **`Rescue Toolbox`**!); `:49` omits `'Clipboard'`; `adminModuleReference.ts:92` says `'All Species'`; `routes/development.tsx:23, 28` labels the route `'Development'`.
2. **Micro-text (Admin):** `EngineExtractionSection.tsx:37, 110` renders `text-[10px]` labels/headers.

---

## FIX-168 — `EmergencySummaryDialog.tsx`: Hardcoded `Tag:`/`Sire:`/`Dam:`, Raw ISO Dates, Naive Plural, 6-Col Phone Table & Single Buried Entry Door

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division N sweep (2026-12-30) — cross-linked: **`IDEA-269`**
- **Area:** `src/components/pedigree/EmergencySummaryDialog.tsx:53–59, 98–99, 128–156`, `src/components/pedigree/PedigreeControlsPanel.tsx:352`

### Exact Defects Observed
1. **Hardcoded labels & raw ISO dates (`:57, 132, 149, 151`):** Plain-text export and table hardcode **`Tag:`**, **`Sire:`**, **`Dam:`** (ignoring `speciesProfile` ID/parent labels!) and print raw ISO `r.birthDateIso` instead of `formatReadableDate`.
2. **Naive pluralization (`:99`):** `record{rows.length === 1 ? '' : 's'}` (plus `Emergency Herd Summary` uses `Herd` for all species).
3. **6-column table on phones (`:128–156`):** Sideways-scrolling table with no stacked mobile card fallback for emergency reading on a 360px phone.
4. **Only mounted in one buried door:** `EmergencySummaryDialog` is only reachable via `PedigreeControlsPanel.tsx:352` — unreachable from `Reports`, `Rescue Toolbox`, or `Home`.

---

## FIX-169 — `HerdOverlays.tsx:529` & `IdentitySection.tsx:348`: `'All Species'` Showcase Title Drift & `'myrabbitry.github.io'` Placeholder

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division N sweep (2026-12-30) — cross-linked: **`IDEA-270`**, **`FIX-146`**, **`FIX-167`**
- **Area:** `src/components/herd/HerdOverlays.tsx:529`, `src/components/settings-sync/IdentitySection.tsx:348`

### Exact Defects Observed
1. **`HerdOverlays.tsx:529`:** Renders `` `Breeder Showcase — ${showcaseSpeciesFilter || 'All Species'} For Sale` `` (`'All Species'` wording drift vs. neutral multi-species copy).
2. **`IdentitySection.tsx:348`:** Uses rabbit-specific placeholder **`"https://myrabbitry.github.io"`** on the global `Website / Public Link` field for all species.

---

## FIX-170 — `src/domain/deepLinkRoutes.ts`: Missing `'home'`, `'crm'`, `'feed'`, `'genetics'`, & `'judge'` Route Entries

- **Status:** Open (verify `MainActivity.kt` mirror on full repo `AskKim/A3-5`)
- **Reported by:** Division N sweep (2026-12-30) — cross-linked: **`IDEA-282`**, **`FIX-156`**, **`FIX-163`**
- **Area:** `src/domain/deepLinkRoutes.ts:16–34`

### Exact Defects Observed
- `DEEP_LINKABLE_ROUTE_NAMES` omits **`'home'`**, **`'crm'`**, **`'feed'`**, **`'genetics'`**, and **`'judge'`** (whereas hidden sibling screens like `'growth'`, `'shows'`, `'e-legs'`, `'calendar'`, `'economics'`, `'reports'`, and `'journal'` *are* already listed).
- Verify the Android shell mirror in `MainActivity.kt` (`deepLinkRoutes.ts:10–11`) on full repo (`AskKim/A3-5`) so app shortcuts and optional QR/NFC tags can deep-link cleanly into every enabled route.

---

## FIX-171 — `PedigreeGapFinderModal.tsx` & `CompareTwoAnimalsModal.tsx`: Non-Expandable `+ {remaining} more` Cap & Hardcoded `'No ID'` / `tattoo` Fallback

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division N Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-287`**, **`IDEA-292`**
- **Area:** `src/components/pedigree/PedigreeGapFinderModal.tsx:100, 118–122`, `src/components/herd/CompareTwoAnimalsModal.tsx:95`

### Exact Defects Observed
1. **Non-expandable truncation (`PedigreeGapFinderModal.tsx:118–122`):** Renders `<p>+ {remaining} more</p>` with **zero** `"Show all"` button, pagination, or export to see or act on remaining incomplete pedigrees.
2. **Hardcoded `tattoo` / `'No ID'` (`PedigreeGapFinderModal.tsx:100`, `CompareTwoAnimalsModal.tsx:95`):** Both render `.tattoo.trim() || 'No ID'` instead of species-profile ID label fallback (verify `PedigreeGapItem` fields in `src/domain/pedigreeGapFinder.ts` on full repo `A3-5`).

---

## FIX-172 — `src/app/ports/incomingFile.tsx`: Uppercase `.ZIP` Drift, Missing `.csv`/`.xml`/`.ged` Support & Generic Magic-Byte Refusal Copy

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division N Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-288`**, **`FIX-118`**, **`FIX-123`**, **`FIX-165`**
- **Area:** `src/app/ports/incomingFile.tsx:102, 106, 115–121, 136`

### Exact Defects Observed
1. **Uppercase `.ZIP` copy drift (`:118`):** Uses `'a backup .ZIP archive'` instead of lowercase `.zip`.
2. **Narrow accepted formats (`:102, 115–121`):** Accepts only `.json`, `.zip`/`.pedigree`, and `.sqlite3?`/`.db` — silently refusing `.csv`, `.xml`, and `.ged` files opened via Android `ACTION_VIEW`/`ACTION_SEND`, web `file_handlers`, or Windows Tauri Jump List / file associations (verify decoder intake & manifests on full repo `A3-5`).
3. **Opaque refusal reason (`:106, 136`):** Magic-byte mismatch calls `refuseIncoming(safeName)` with the generic `"Incoming file \"...\" was refused"` instead of a calm plain-language reason explaining nothing in the herd was changed.

---

## FIX-173 — `src/components/common/VarietyIdentifierModal.tsx`: Rabbit-Specific `Kit*` Types & Coat Options in Shared `common/` Component

- **Status:** Open (verify `varietyIdentifier.ts` & lines `121–363` on full repo `AskKim/A3-5`)
- **Reported by:** Division N Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-297`**, **`FIX-149`**, **`FIX-154`**
- **Area:** `src/components/common/VarietyIdentifierModal.tsx:16–57`

### Exact Defects Observed
- A shared `common/` modal imports rabbit-specific types **`KitBaseShade`**, **`KitPattern`**, and **`KitDetail`** (`:16–18`) and hardcodes rabbit-oriented options (`"Agouti / Ringed"`, `"Tan / Otter / Marten"`, `"Ruby or blue eyes"`, `"Light belly / eye circles"`, `:46–55`) with no species-scoped option registry in view.
- Verify `src/domain/varietyIdentifier.ts` species scoping and `VarietyIdentifierModal.tsx:121–363` tap-target heights on full repo (`AskKim/A3-5`) before Goat Wave 2. *(Note: `moduleReferenceTable.ts:115` stale `"three doors"` is already tracked in **`FIX-094`** — not duplicated.)*

---

## FIX-174 — CSS `:has()` Violates `BUILD_CSS_TARGETS` & Breaks `@media print` (`PrintPreviewModal` & `Binder`) on Older Browsers

- **Status:** Open (Wave 1 — high-impact old-browser print & tap-target failure on full repo `AskKim/A3-5`)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-301`**, **`IDEA-313`**
- **Area:** `scripts/buildTargets.ts:19`, `src/index.css:406, 471, 500–501, 2014, 2023, 2131, 2141, 2265, 2284, 2289`

### Exact Defects Observed
- `scripts/buildTargets.ts:19` declares `BUILD_CSS_TARGETS = ['chrome68', 'safari12', 'firefox63', 'edge79']`, **yet CSS `:has()` requires Chrome 105+, Safari 15.4+, Firefox 121+ (Dec 2023)**.
- **High-impact print breakage (`src/index.css:2265, 2284, 2289`):** `body.print-preview-open #root *:not(.print-preview-dialog):not(.print-preview-dialog *):not(:has(.print-preview-dialog))` and `body.print-preview-open #root *:has(.print-preview-dialog)` silently fail on older Android WebViews/tablets and Firefox < 121 — breaking **`PrintPreviewModal` and `Binder` printing**.
- **Secondary breakage:** drops `label:has(> input[type='checkbox'])` 44px touch sizing (`:406, 471`), `body:has([data-g]) nav` / `[aria-label='Settings']` Getting Started chrome hiding (`:500–501`), and install-offer banner styling (`:2014, 2023, 2131, 2141`).

---

## FIX-175 — CSS `color-mix()` in Hidden `LinebreedingMap.tsx` Exceeds `BUILD_CSS_TARGETS`

- **Status:** Open (for fix on full repo `AskKim/A3-5` before `linebreeding-map` flips on)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-301`**, **`IDEA-313`**
- **Area:** `src/components/LinebreedingMap.tsx:38–39`, `scripts/buildTargets.ts:19`

### Exact Defects Observed
- `LinebreedingMap.tsx:38–39` uses `'color-mix(in srgb, var(--workspace-sage-tint) 25%, transparent)'` and `'color-mix(in srgb, var(--workspace-surface) 68%, transparent)'`.
- `color-mix()` requires Chrome 111+ / Firefox 113+ / Safari 16.2+ (2023), exceeding `BUILD_CSS_TARGETS` (`chrome68`, `safari12`, `firefox63`, `edge79`). Older browsers silently drop the highlight and dim backgrounds completely.

---

## FIX-176 — Bare `AbortSignal.timeout?.(...)` Drops Fetch Timeouts Completely on Older Browsers & WebViews

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-303`**, **`IDEA-313`**
- **Area:** `src/sw.ts:228, 438, 503`, `src/components/DevBuildBanner.tsx:40`, `src/components/PromptsDirectoryScreen.tsx:127`, `src/components/TeamworkViewerPage.tsx:66`, `src/components/LostAndFoundPage.tsx:154`

### Exact Defects Observed
- All 7 sites pass `signal: AbortSignal.timeout?.(ms)`. `AbortSignal.timeout` is missing on Chrome < 103, Safari < 16, and older Android WebViews.
- When unavailable, `fetch()` receives `signal: undefined` and can **hang indefinitely** on captive Wi-Fi or rural barn signal instead of falling back cleanly to offline cache. Replace with one tiny shared `AbortController` + `setTimeout` helper.

---

## FIX-177 — `200%` / `400%` Zoom Shrink Hacks Force Settings Controls Down to `2.25px`–`2.9px !important`

- **Status:** Open (Wave 1 — defeats accessibility for weak-eyes users; noted as Division B pattern, now logged formally)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-302`**
- **Area:** `src/index.css:1775, 1780, 1807, 1811, 1815, 1829, 1833, 1908`

### Exact Defects Observed
- Under high-zoom narrow CSS media queries (`max-width: 8rem` / `15rem`), `src/index.css` forces Settings/form controls down to **`font-size: 2.25px !important`** (`:1811`), **`2.5px !important`** (`:1815`), **`2.9px !important`** (`:1807`), **`4.5px !important`** (`:1780, 1908`), and **`5px !important`** (`:1775, 1829, 1833`).
- At 400% zoom on a 390px phone, that collapses text to ~9–11 physical px — directly working against weak-eyes keepers trying to read the screen! Replace with calm wrapping/reflow instead of shrinking fonts.

---

## FIX-178 — `CrashErrorBoundary.tsx`: `28px` Control, `text-[10px]`, Stale `Developer` Copy, `.ZIP`/`.TXT`, Flaky `navigator.onLine` Reset Guard & Implied Email Support Desk

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-308`**
- **Area:** `src/components/CrashErrorBoundary.tsx:50, 58, 60, 317, 379, 389, 450, 463, 470, 484–498, 537–560`

### Exact Defects Observed
1. **Sub-44px controls & micro-text:** `CB0` (`min-h-10`, `:58`), `BTN42` (`min-h-[42px]`, `:60`), `min-h-[42px]` (`:450`), **`sm:min-h-7` = 28px** (`:379`), `min-h-[38px]` (`:498`), `min-h-10` (`:537`), and `text-[10px]` (`:389`).
2. **Stale labels & uppercase extensions:** `"Open the Developer page"` (`:463`), `<DeveloperRescueLink />` (`:470`), and uppercase `.ZIP` / `.TXT` (`:317, 540, 550, 560`).
3. **Flaky offline guard & implied support desk:** `navigator.onLine === false` (`:50`) falsely blocks cache resets in captive Wi-Fi; `crash-recipient-email` (`:484–498`) implies emailing a bug-report support desk (**zero support desk rule!**) and lacks `autoCorrect="off" autoCapitalize="none"`. *(Keep reusable win: 8s snapshot timeout with late-init close!)*

---

## FIX-179 — `DevelopmentErrorBoundaryImpl.tsx`: `sm:min-h-[38px]`, Stale `Developer`/`All Species Home`, `.TXT` & Alarming `role="alert" aria-live="assertive"`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-308`**
- **Area:** `src/components/DevelopmentErrorBoundaryImpl.tsx:29, 141, 145–146, 153, 156, 175, 191, 194, 212, 222`

### Exact Defects Observed
- **Tap target & copy drift:** `sm:min-h-[38px]` shrink trap (`:29, 191`); stale `"Development"`, `"Developer & Troubleshooting"`, `"Open the Developer page"`, `"Retry Developer Panel"`, and `"All Species Home"` (`:141, 153, 156, 175, 194, 212` vs. **`Rescue Toolbox`** and **`Home`**); uppercase **`.TXT`** (`:222`).
- **Alarming tone:** uses `role="alert" aria-live="assertive"` (`:145–146`) even though the fault is calmly isolated inside one panel. *(Keep reusable win: cleanly re-throws `RouteChunkError` to outer `RouteErrorBoundary`!)*

---

## FIX-180 — `AsyncErrorToastHost.tsx`: Silent `pausedJobs.slice(0, 1)` Cap, `sm:min-h-8`/`[34px]`, Wrong `Open Diagnostics` Room Gate & Jargon Copy

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-308`**, **`FIX-004`** *(note: `:172` `"Open Recovery & Backups"` already tracked in `FIX-004` — not duplicated)*
- **Area:** `src/components/AsyncErrorToastHost.tsx:70, 73–74, 88, 105, 153, 170, 182–184, 190`

### Exact Defects Observed
1. **Silent queue truncation (`:70`):** `pausedJobs.slice(0, 1)` hides paused background jobs #2+ with zero count indicator or `"Next paused job"` action.
2. **Tap targets & 3-room leak:** `sm:min-h-[34px]` (`:105`) and `sm:min-h-8` (`:153, 170, 182, 190`) shrink traps; `Open Diagnostics` (`:182–184`) implies Diagnostics live on Settings rather than **`Rescue Toolbox`**.
3. **Jargon copy (`:88`):** `"Background suspension interrupted this task and requires confirmation to continue safely."`

---

## FIX-181 — Unguarded `new TextEncoder()` / `new TextDecoder()` Calls & `rescueBundle.ts` Bucket A Sidecar Gap

- **Status:** Open (Wave 1 — old-browser compatibility + No Data Entrapment check on full repo `AskKim/A3-5`)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-303`**, **`IDEA-306`**, **`IDEA-217`**
- **Area:** `src/app/ports/rescueBundle.ts:55`, `src/components/hub/hubBackupMessages.ts:60`, `src/native/pedigreeBridge.ts:141` *(plus check `hubBackupImportActions.ts:208, 243` & `promptsCatalog.ts:178` — verify on full repo `A3-5`)*

### Exact Defects Observed
1. **Unguarded encoding APIs:** `rescueBundle.ts:55` (`new TextEncoder().encode(text)`), `hubBackupMessages.ts:60` (`new TextDecoder('utf-8')`), and `pedigreeBridge.ts:141` (`new TextEncoder().encode(rawData)`) omit fallback guards (unlike `webFileActions.ts:127`). If an older WebView lacks `TextEncoder`/`TextDecoder`, backup sniffing or rescue-bundle creation throws outright!
2. **Bucket A sidecar parity check (`rescueBundle.ts`):** `collectRescueBundle` gathers DB image, JSON mirror, rolling copies, diagnostics, error log, and lane summary, but does **not** directly collect Bucket A `localStorage` sidecars (`recurringChore`, `savedViews`, `treatmentPresets`, `thermalLabelPreset`, `breedWeightRange`, `csvMappingRecipes`, `healthWatchPins`, `memoTemplates`, `pedigree.vetDocsMeta.v1`, `nestboxPlanner`). Verify `exportWorkspaceBackupJson` on full repo (`A3-5`) to confirm whether sidecars are merged there!

---

## FIX-182 — `webPdfActions.ts`: No Image-Decode Timeout & Unwrapped `buildBytes(params)` Against OOM on Older Phones

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-311`**
- **Area:** `src/utils/webPdfActions.ts:41–113, 120`

### Exact Defects Observed
- `rasterDataUrlToPdfJpeg` (`:41–113`) waits on `img.onload` / `img.onerror` with **zero timeout guard**: a corrupt or hung raster `dataUrl` can stall PDF export forever without resolving `undefined`.
- `const pdfBytes = buildBytes(params);` (`:120`) is unwrapped — no calm out-of-memory / oversized-PDF error message (or photo-free PDF fallback) when older phones hit memory ceilings.

---

## FIX-183 — `src/utils/lazyRoute.tsx`: Sub-44px `CN4 = 'min-h-[40px]'` Across `RouteErrorBoundary` & Uppercase `.TXT` Drift

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-308`**
- **Area:** `src/utils/lazyRoute.tsx:37, 42–43, 707`

### Exact Defects Observed
- `CN4 = 'min-h-[40px]'` (`:37`) makes every `CB1`/`CB2` recovery button inside `RouteErrorBoundary` 40px instead of 44px (`min-h-11`).
- Line `707` prints **`Download Error Logs (.TXT)`** (uppercase extension drift). *(Keep reusable win: calm `role="status"` stale-shell reload UX on `RouteChunkError`!)*

---

## FIX-184 — `src/native/pedigreeBridge/bridge.ts`: Unguarded Base64 Memory Spike on iOS / Old Android, Un-Acknowledged Vault Writes & `10s` Blob Revoke

- **Status:** Open (verify native Android/iOS shells on full repo `AskKim/A3-5`)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-309`**, **`IDEA-310`**
- **Area:** `src/native/pedigreeBridge/bridge.ts:220, 247, 426–509, 466, 496, 938–941`

### Exact Defects Observed
1. **Unguarded `bytesToBase64Pure(bytes)`:** iOS exports/snapshots (`:247, 496`) and Android < 116 fallbacks (`:220, 466`) encode full byte arrays into base64 strings with **zero pre-flight size check** (unlike incoming `isIncomingBase64WithinLimit` at `:772`!). Large photo backups can blow JS heap memory inside `WKWebView` / legacy WebView.
2. **Un-acknowledged vault write (`:426–509`):** `syncBackupSnapshotToNative` resolves `true` immediately after `postMessage`, never awaiting confirmation that the native shell actually wrote the snapshot to disk.
3. **Short `10s` blob revoke (`:938–941`):** `triggerBrowserDownload` revokes the object URL after `10000` ms — compared with `BLOB_DOWNLOAD_CLEANUP_DELAY_MS = 35000` in `webFileActions.ts:101`. Slow/older phones saving big backups risk truncated/failed downloads.

---

## FIX-185 — `runtimeBrowserMatrix.ts`: Omits High-Failure Real-World Probes & Uses Raw Developer API Jargon

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-304`**
- **Area:** `src/components/development/runtimeBrowserMatrix.ts:34–136`

### Exact Defects Observed
- Omits the exact capabilities that fail on keepers' real devices: **`BarcodeDetector`** (`FIX-063` iPhone 15 QR), **inline `blob:` PDF `<iframe>`** (`FIX-074`), **`MediaRecorder`** (`IDEA-293`), **`Notification` / Home Screen push** (`IDEA-290`), **`crypto.subtle`**, **`FileReader`**, and an **actual `IndexedDB` R/W probe**.
- Exposes raw developer jargon across all 14 rows (`OPFS Private FS`, `showDirectoryPicker()`, `BroadcastChannel`, `Web Locks API`, `localStorage R/W`, `createImageBitmap`) instead of plain barn-English impact lines.

---

## FIX-186 — `databaseLane.ts` Jargon, `webFileActions.ts` iOS Home Screen Escape Hatch & `StorageForecastCard.tsx` Synthetic-Quota Caveat

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O sweep (2026-12-30) — cross-linked: **`IDEA-304`**, **`IDEA-310`**, **`IDEA-312`**, **`FIX-131`** *(note: `StorageForecastCard.tsx:181` `text-[11px]` already logged in `FIX-131` — not duplicated)*
- **Area:** `src/app/ports/databaseLane.ts:22–23`, `src/utils/webFileActions.ts:566–575`, `src/components/settings-sync/StorageForecastCard.tsx:130–131, 146–150, 175–177`

### Exact Defects Observed
1. **`databaseLane.ts:22–23`:** Function documented as *"in plain words"* still prints **`"(/db)"`** and **`"(IndexedDB)"`**.
2. **`webFileActions.ts:566–575`:** When installed iOS Home Screen PWA share rejects a large archive, copy only says *"Open this page in Safari and try again"* — omits offering a **text-only / no-photos backup** as an immediate calm workaround.
3. **`StorageForecastCard.tsx:130–131, 146–150, 175–177`:** Displays `quotaBytes` free/used percent without clarifying that **Safari/iOS and older browsers report rough/synthetic quota estimates** (not exact disk space). *(Good existing disclaimers at `:202` and `:236` to extend!)*

---

## FIX-187 — Missing `@supports not (height: 1dvh)` Fallbacks for `.max-h-\[92dvh\]`, `.h-\[45dvh\]` & `.kb-sheet-85vh`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-316`**, **`IDEA-313`**
- **Area:** `src/index.css:706–712, 852–878`, `src/components/herd/animalProfile/AnimalExitDialog.tsx:109`, `src/components/herd/HerdSaleSheetModal.tsx:101, 198`

### Exact Defects Observed
- `src/index.css:853–878` supplies legacy `vh` fallbacks for `.h-\[56dvh\]`, `.max-h-\[76dvh\]`, `.max-h-\[70dvh\]`, `.kb-sheet-88`, `.kb-sheet-90vh`, `.kb-sheet-92`/`.kb-sheet-92vh`, and `.kb-h-92` — **but misses three live rules** on Chrome 68–107, Safari 12–15.3, and Firefox 63–100 (all inside `BUILD_CSS_TARGETS`):
  1. `.max-h-\[92dvh\]` (`AnimalExitDialog.tsx:109`, `HerdSaleSheetModal.tsx:101`) — modal height cap silently dropped.
  2. `.h-\[45dvh\]` (`HerdSaleSheetModal.tsx:198`) — sale sheet preview iframe collapses to default `150px` height.
  3. `.kb-sheet-85vh` (`src/index.css:710–712`) — inherits base `[class*='kb-sheet-']` rule (`:706–708`) using `45dvh`, dropping its `max-height` entirely without a `vh` override.

---

## FIX-188 — `freshReloadNowMs()` Returns `NaN` on Safari 12–14 / Older iOS `WKWebView` & `staleShell.ts` Fetch Has No Timeout

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-315`**, **`IDEA-303`**
- **Area:** `src/utils/freshShellReload.ts:56, 59–63`, `src/utils/staleShell.ts:210`

### Exact Defects Observed
1. **`freshShellReload.ts:56`:** `export const freshReloadNowMs = () => performance.timeOrigin + performance.now();` evaluates to **`NaN`** on Safari 12–14 / older iOS `WKWebView` (where `performance.timeOrigin` did not ship until Safari 15.0). `withFreshReloadMarker` appends `?fresh=NaN`, and `isFreshReloadMarkerRecent('NaN', NaN)` returns `false` — **silently disabling the stale-shell reload loop brake** and risking an infinite reload loop on a failed route chunk!
2. **`staleShell.ts:210`:** `fetchFn(shellManifestUrl(options.baseUrl), { method: 'GET', cache: 'no-store' })` has **no timeout**, hanging indefinitely on flaky rural barn cellular connections.

---

## FIX-189 — `es2018Shims.ts` Latin-1 UTF-8 Mojibake Fallback & `public/boot/guard.js` `TextEncoder` Hard-Block, Unguarded `URLSearchParams`, Missing Reset Timeout & Scary Jargon

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-315`**, **`IDEA-303`**, **`FIX-181`** *(extends `FIX-181` — distinct files & lines, not duplicated)*
- **Area:** `src/utils/es2018Shims.ts:134–138`, `public/boot/guard.js:254, 291, 311, 352, 396–404, 660`

### Exact Defects Observed
1. **`src/utils/es2018Shims.ts:134–138`:** When `TextDecoder` is absent, `readBlobAsText` falls back to byte-by-byte `String.fromCharCode(bytes[i])` (**Latin-1**), silently corrupting multi-byte UTF-8 animal names, diacritics, notes, and emojis inside `.json`/`.csv` backups.
2. **`public/boot/guard.js:396–404`:** `typeof TextEncoder !== 'function'` **hard-blocks the entire app from booting**, contradicting `IDEA-303`'s graceful pure-JS UTF-8 codec fallback.
3. **`public/boot/guard.js:660`:** Tail redirect snippet runs `new URLSearchParams(location.search)` with **no `try/catch`** before any feature detection (unlike `:506`, which wraps it safely).
4. **`public/boot/guard.js:311`:** `?emergency_reset=true` `"Launch Fresh App"` `fetch(target, { cache: 'no-store' })` has **no timeout** and no busy/disabled button state, leaving slow-signal keepers staring at a dead tap; `:304` also relies on fragile `btn.previousSibling.textContent`.
5. **`public/boot/guard.js:254, 291, 352, 403`:** Scary pre-boot technical jargon (`"IndexedDB / SQLite"`, `"Service Worker scripts"`, `"ES2018 standard JavaScript collections & text encoding"`, `"Startup crash-loop circuit breaker"`).

---

## FIX-190 — `PhotoCompareDialog.tsx:43` Calls Un-Guarded `dialog.showModal()` *(Crashes Safari 12–15.3 & Firefox 63–97)*

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-316`**, **`IDEA-122`**
- **Area:** `src/components/PhotoCompareDialog.tsx:43, 48, 71, 169, 198–211, 255–266`

### Exact Defects Observed
- **`:43`:** Calls `dialog.showModal()` with **no feature guard** — native `<dialog>` only shipped in Safari **15.4** and Firefox **98**, while `BUILD_SYNTAX_TARGETS` / `BUILD_CSS_TARGETS` targets **Safari 12+ & Firefox 63+**. Calling `showModal()` throws a runtime `TypeError` and breaks before/after photo comparison. (`:48` also calls `dialogRef.current?.close()` unguarded.)
- **`:169`:** Checkbox is `h-4 w-4`; **`:71, 198, 202, 206, 211, 255, 258, 263, 266`:** 9 `text-[11px]` micro-text sites.
- **`:199`:** Says `"Restore a backup to view it."` even when a photo was simply pruned/offloaded on this device rather than lost in a wipe.

---

## FIX-191 — `webFileActions.ts`: Native Share Cancel Triggers Fallback Save, Redundant `canShare` Gate Blocks iOS 12–14, `copyTextWithFallback` Misses iOS `setSelectionRange` & 3 Callers Bypass Shared Helper

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-318`**
- **Area:** `src/utils/webFileActions.ts:214, 504–523, 530, 659–662, 686`, `src/components/pedigree/EmergencySummaryDialog.tsx:63`, `src/components/feed-ledger/FeedRecallExposureModal.tsx:80`, `src/components/ModuleMaintenanceSection.tsx:141`

### Exact Defects Observed
1. **`webFileActions.ts:504–523`:** Inside `sharePayloadOrDownload()`, when `isNativeWrapper()` is true and the user **cancels** the Android/iOS share sheet (`res.ok === false`), cancellation is not distinguished from failure — so it immediately fires a **second `mode: 'save'` dialog/error** (unlike web `:236`, which cleanly returns `'cancelled'`).
2. **`webFileActions.ts:214, 530, 686`:** Requires `typeof navigator.canShare === 'function'` even though `tryShareFileViaWebShare` **never calls `navigator.canShare()`** (per `SHARE-ANDROID-1` comment `:227–229`). Unnecessarily disables Web Share on **iOS 12–14 Safari** (where `navigator.share` exists without `canShare`).
3. **`webFileActions.ts:659–662`:** `copyTextWithFallback()` omits `textarea.setSelectionRange(0, text.length)` (legacy iOS Safari) and lacks `try/finally` around `document.body.removeChild(textarea)`.
4. **`EmergencySummaryDialog.tsx:63`, `FeedRecallExposureModal.tsx:80`, `ModuleMaintenanceSection.tsx:141`:** Call raw `navigator.clipboard.writeText()` instead of the shared `copyTextWithFallback()`.

---

## FIX-192 — `UnifiedBackupVaultCards.tsx:193, 217`: Never Passes `downloadedLastIso` to 3-2-1 Safety Check & Disables `Open Backup Copy` When `!opfsSupported`

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-319`**, **`FIX-124`** *(distinct lines & defects from `FIX-124` — not duplicated)*
- **Area:** `src/components/unifiedBackupVault/UnifiedBackupVaultCards.tsx:193, 217`

### Exact Defects Observed
1. **`:217`:** Renders `<BackupSafetyCheckCard vaultLastIso={latestVaultVerifiedIso} />` **without passing `downloadedLastIso`** — leaving the middle row of the 3-2-1 Backup Safety Check permanently stuck unverified even right after a keeper downloads a real backup file.
2. **`:193`:** Sets `disabled={!opfsSupported || openingBackupFile}` on **`Open Backup Copy from Device`**, blocking keepers on Safari < 15.2, older Firefox, or private browsing from inspecting/verifying a downloaded `.zip` Backup Copy via that door.

---

## FIX-193 — `afterPaint()` Hangs in Background Tabs, `incomingFile.tsx` Bypasses `readBlobAsArrayBuffer` & `usePrintPreviewPrintStage.ts` Premature `450ms` Cleanup + Unhandled Native Print Reject

- **Status:** Open (for fix on full repo `AskKim/A3-5`)
- **Reported by:** Division O Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-317`**
- **Area:** `src/utils/browserUiHelpers.ts:13`, `src/components/wipedStorageRecovery/useWipedStorageRecovery.ts:65, 83, 101, 118, 195, 220`, `src/components/DevelopmentScreen.tsx:550, 577`, `src/app/ports/incomingFile.tsx:147, 152`, `src/components/printPreview/usePrintPreviewPrintStage.ts:252–259, 284–293`

### Exact Defects Observed
1. **`browserUiHelpers.ts:13`:** `afterPaint()` awaits bare `requestAnimationFrame(() => resolve())` with **no `setTimeout` fallback**. If a phone backgrounds the tab right as a recovery/rebuild starts (`useWipedStorageRecovery.ts:65, 83, 101, 118, 195` + inline duplicate `:220`; `DevelopmentScreen.tsx:550, 577`), the operation stalls until the tab returns to foreground.
2. **`incomingFile.tsx:147, 152`:** Calls raw `file.arrayBuffer()` / `file.slice(0, 64).arrayBuffer()`, bypassing `readBlobAsArrayBuffer()` (`es2018Shims.ts:43` Safari Lockdown Mode & old-browser fallback).
3. **`usePrintPreviewPrintStage.ts:284–293`:** `450ms` timer can tear down `#workspace-print-stage` before slower older-phone / WebView print spoolers emit `beforeprint` (printing blank/app chrome with a false "blocked" banner!). Also **`:252–259`** non-Tauri native `printDocument` promise lacks a rejection handler (unlike Tauri `:249`).

---

## FIX-194 — `DevelopmentScreen.tsx`: TypeScript Schema-Registry Leak, Incomplete 7-Array Record Count & Clear Message, Stale `"Development"` Logs & Duplicate Privacy Policy Card

- **Status:** Open (Wave 1 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P sweep (2026-12-30) — cross-linked: **`IDEA-320`**, **`IDEA-321`**, **`IDEA-327`**, **`FIX-148`**
- **Area:** `src/components/DevelopmentScreen.tsx:216–223, 347–357, 370–371, 385–386, 399–400, 414, 449, 499, 525, 555, 808–825, 827–839`, `src/components/SettingsAndSyncScreen.tsx:600–614`

### Exact Defects Observed
1. **Internal architecture leaked to every keeper (`DevelopmentScreen.tsx:808–825`):** Unconditionally renders `"Extensible External Schema Registry"` quoting **`"Pure TypeScript descriptors in src/domain/exporters/registry.ts allow future external platform templates to drop in with zero UI rewrites."`**
2. **Incomplete count & clear message (`:216–223, 555`):** `totalWorkspaceRecords` counts only 7 arrays (`animals`, `animalPhotos`, `breedings`, `cages`, `tasks`, `careLogs`, `shows` — parity with `FIX-148`!) and `:555` claims `"All animal, breeding, cage, task, care log, and show records cleared."`, omitting memos, feed, economics, CRM, mileage, and youth books.
3. **Duplicate Privacy Policy card (`DevelopmentScreen.tsx:827–839` vs. `SettingsAndSyncScreen.tsx:600–614`):** Verbatim duplicate across both rooms.
4. **Developer jargon in user actions & logs (`:347–357, 370–371, 385–386, 399–400, 414, 449, 499, 525`):** `"via Development"`, `"Developer manually cleared..."`, `"OPFS /tmp round-trip canary"`, `"worker heap"`, `"[level/category] event into diagnostic log"`, `"pre-reset JSON backup"`.

---

## FIX-195 — `SettingsAndSyncScreen.tsx` & `useSettingsViewDerived.tsx`: `SettingsOverviewTopPanel` Rendered Below All 6 Sections, `HTTP 403/507` Quota Alert, Rabbit `ARBA` Search & Incomplete 7-Array Record Count

- **Status:** Open (Wave 1 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P sweep (2026-12-30) — cross-linked: **`IDEA-322`**, **`IDEA-325`**, **`IDEA-330`**, **`FIX-148`**
- **Area:** `src/components/SettingsAndSyncScreen.tsx:444, 483–506, 588–590, 596–598`, `src/components/settings-sync/useSettingsViewDerived.tsx:61–68`

### Exact Defects Observed
1. **Inverted overview placement (`SettingsAndSyncScreen.tsx:588–590`):** Renders **`SettingsOverviewTopPanel`** *below* the 6 sections despite its name and top-panel role.
2. **Tripped Cloud Sync Quota Alert jargon (`:483–506`):** Shouts **`"Optional Cloud Sync Paused (HTTP 403/507 Quota)"`**, `"Local IndexedDB saves remain unaffected."`, stale `"Review Sync in Hub"`, and `"Reset Breaker & Retry"`.
3. **Rabbit-only search placeholder (`:444`):** `"Try: backup, color, photo, ARBA, unit"`.
4. **Third incomplete 7-array `totalWorkspaceRecords` site (`useSettingsViewDerived.tsx:61–68`):** Same omission pattern as `HomeSpeciesScreen.tsx:150–157` (`FIX-148`) and `DevelopmentScreen.tsx:216–223` (`FIX-194`).

---

## FIX-196 — `SettingsOverviewPanel.tsx`: Stranded `enableJudgeNotebook` Checkbox Under Troubleshooting, `"For someone helping you"` + `Developer`, Raw `SQLite`/`IndexedDB` Ribbon & Sub-44px Jump Buttons

- **Status:** Open (Wave 1 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P sweep (2026-12-30) — cross-linked: **`IDEA-321`**, **`IDEA-322`**, **`IDEA-326`**, **`IDEA-329`**
- **Area:** `src/components/settings-sync/SettingsOverviewPanel.tsx:88, 97, 109–111, 126–130, 154–158, 189, 278, 308, 311, 351–388, 391–402, 407, 419, 424–427`

### Exact Defects Observed
1. **Stranded ungated checkbox (`:391–402`):** Raw un-sized `<input type="checkbox" />` for **`enableJudgeNotebook`** sits randomly *below* `"Tools for troubleshooting"` inside `SettingsOverviewTopPanel` (rendered at the bottom of the page!).
2. **Support-desk contradiction & stale label (`:351–388`):** `"Tools for troubleshooting"` warns **`"For someone helping you. These can reset the app and erase records in this browser. Do not use them for your usual settings."`** and labels the door **`Developer`** (`title="Open Development Developer & Diagnostic Console"` `:371`).
3. **Raw DB jargon on status ribbon (`:424–427`):** `"Storage Model"` / `"SQLite + local files"` / `"SQLite + IndexedDB"`.
4. **Canonical naming, filler & tap-target polish:** `<BackControl place="All Species" />` (`:88`) & `'All Species'` fallback (`:419`), `text-[10px]` `"100% Offline-First"` pill (`:97`), filler subtitle `"Settings overview."` (`:109–111`), hover-only `title` hints (`:126–130, 154–158`), **`min-h-[38px]`** jump buttons (`:189`), `"Import/Export"` drift (`:278, 308, 311`), and `"Farm / Rabbitry Name"` (`:407`).

---

## FIX-197 — `AppearanceSection.tsx` & `settingsSyncTypes.tsx`: `colours`/`colour`, `"Show show-breeder"`, Missing `Privacy Blur` Explainer, Raw Checkbox, `text-[10px]` Hints & `WebView`/`PWA`/`APK` Copy

- **Status:** Open (Wave 2 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P sweep (2026-12-30) — cross-linked: **`IDEA-320`**, **`IDEA-322`**, **`IDEA-324`**, **`IDEA-331`**, **`IDEA-332`**
- **Area:** `src/components/settings-sync/AppearanceSection.tsx:400–411, 414–435, 467, 475–476`, `src/components/settings-sync/settingsSyncTypes.tsx:63, 164, 175, 177`

### Exact Defects Observed
1. **`AppearanceSection.tsx:400–411`:** Raw un-sized `<input type="checkbox" />`, double-word **`"Show show-breeder terms (ARBA)"`** (rabbit-only `ARBA`), and cryptic `"Off hides inbreeding percentage, band and blocker banner."`
2. **`AppearanceSection.tsx:414–435`:** **Privacy Blur** has zero 1-line helper explaining what it blurs, plus cramped `p-1 text-[11px]` status chip (`:431`).
3. **`AppearanceSection.tsx:467, 475–476`:** `text-[10px]` color-picker hints with `truncate` (clips on phones), plus British spelling **`colours`** / **`colour`** (inconsistent with American `color` elsewhere).
4. **`settingsSyncTypes.tsx:164, 175, 177`:** Technical jargon in smart-install hints (`"Android WebView"`, `"PWA"`, `"Android APK"`). *(Note: `:63` `appearance: true` default-open is tracked as an owner question in **`IDEA-322`**, not a bug!)*

---

## FIX-198 — `IdentitySection.tsx`: Missing `autoCorrect="off"` on Email/Website/ZIP, Dog-Ism `"kennel name"`, `"Rabbitry"` Labels & `"raster image"` Jargon

- **Status:** Open (Backlog — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P sweep (2026-12-30) — cross-linked: **`IDEA-320`**, **`IDEA-322`**, **`FIX-146`** *(`:225`)*, **`FIX-169`** *(`:348`)*
- **Area:** `src/components/settings-sync/IdentitySection.tsx:100–108, 116, 170, 174, 188, 212`

### Exact Defects Observed
1. **Phone-keyboard traps (`:100–108`):** `breederEmail`, `breederWebsite`, and `breederZip` omit `autoCorrect="off"` / `autoCapitalize="none"`.
2. **Stray dog-ism & rabbit-isms (`:116, 170, 174, 188`):** `"e.g. Willow Creek Rabbitry"`, `"Farm / Rabbitry Name"`, `"e.g. Copper Creek Rabbitry"`, and **dog-ism `"kennel name"` (`:188`)** right below `"Rabbitry Name"`.
3. **Jargon (`:212`):** `"Optional raster image (PNG/JPG/WebP)..."` (`"raster image"`). *(Lines `:225` & `:348` already tracked in `FIX-146` & `FIX-169` — not duplicated.)*

---

## FIX-199 — `CalendarSection` & `calendarSection/CalendarSectionPart1..4.tsx`: Exposed OAuth/Token Jargon, Raw Radios/Checkboxes, Unused `Download`, Raw ISO Slice & Rabbit-Only Examples

- **Status:** Open (Backlog — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P sweep (2026-12-30) — cross-linked: **`IDEA-330`**, **`IDEA-332`**, **`FIX-146`** *(`Part3:224`)*
- **Area:** `src/components/settings-sync/CalendarSection.tsx:149`, `src/components/settings-sync/calendarSection/CalendarSectionPart1.tsx:11, 56–61`, `CalendarSectionPart2.tsx:58, 67–68, 94–108, 267`, `CalendarSectionPart3.tsx:42, 87, 189, 205, 224–236`, `CalendarSectionPart4.tsx:33, 50, 61, 104, 131`

### Exact Defects Observed
1. **`CalendarSection.tsx:149`:** `text-[10px]` `"Two-way"` badge.
2. **`CalendarSectionPart1.tsx:11, 56–61`:** Unused `Download` icon import + raw un-sized radio inputs.
3. **`CalendarSectionPart2.tsx:58, 67–68, 94–108, 267`:** Exposes `"Google OAuth Client ID (Web application)"`, `"The token stays in this tab."`, `"For wrapped builds whose redirect fails."`, `"Advanced: paste a short-lived access token"` (`"ya29.…"`), and raw ISO slice (`:267`).
4. **`CalendarSectionPart3.tsx` & `Part4.tsx`:** Raw un-sized checkboxes (`Part3:87, 189, 205`; `Part4:33, 50, 61, 104, 131`) plus rabbit-only examples (`Part3:42, 224–236`: `RAB - bred Buck x Dam`, `'Copper Creek'`, `'NZR-102'`, `'Palpation Check'`, `'Briar'`, `'Marshal'`; `'Rabbit'` fallback at `:224` already in `FIX-146`).

---

## FIX-200 — `StorageMemorySection.tsx`, `SpeciesStandardsSection.tsx` & `BackupInstallShortcutsSection.tsx`: Scary `"out of this browser"` Offload Copy, `.ZIP`, Raw Checkbox, Stale `"Hub"` / `"All-Species"` & `"No APK"`

- **Status:** Open (Wave 1 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P sweep (2026-12-30) — cross-linked: **`IDEA-320`**, **`IDEA-324`**, **`IDEA-328`**, **`IDEA-331`**, **`FIX-100`**, **`FIX-131`**, **`FIX-143`**
- **Area:** `src/components/settings-sync/StorageMemorySection.tsx:122, 192–205`, `src/components/settings-sync/SpeciesStandardsSection.tsx:116, 121, 219–225`, `src/components/settings-sync/BackupInstallShortcutsSection.tsx:56, 63, 149, 167, 253, 305`

### Exact Defects Observed
1. **`StorageMemorySection.tsx:192–205`:** Scary/misleading copy: **`"Auto-offload Sold & Deceased animals in this browser — Moves their photos and care logs out of this browser to save memory."`** (sounds like data vanishes off the device instead of moving to local archive!). Also uppercase `.ZIP` drift (`:122`). *(Badges `:78, 82`, `"Image Optimization Profile"` `:146`, `<option title>` `:173` already logged in `FIX-131`.)*
2. **`SpeciesStandardsSection.tsx:116, 121, 219–225`:** `"All-Species Home Page"` + hover-only `title` (`:116`), stale `"Open Directly Inside {sp.name} Hub"` (`:121`), and raw un-sized pedigree photo checkbox (`:219–223`). *(`grid-cols-4` `:196` & `.HTM` `:225` already in `FIX-143`.)*
3. **`BackupInstallShortcutsSection.tsx:56, 63, 149, 167, 253, 305`:** `"All Species Home"`, `"Import/Export"`, `text-[10px]` `"Experimental"` & `<kbd>` badges, and `"No APK ships with this build"` (`APK` jargon; shortcut-list dedupe cross-ref `FIX-100`).

---

## FIX-201 — `developmentClasses.ts`, `DevelopmentHeader.tsx` & `ConsoleWorkspaceTabs.tsx`: Shared `sm:min-h-[34px]` Root Cause, `Developer & Troubleshooting Console` Jargon & `text-[10px]` Tabs

- **Status:** Open (Wave 2 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P sweep (2026-12-30) — cross-linked: **`IDEA-323`**, **`IDEA-332`**
- **Area:** `src/components/development/developmentClasses.ts:18, 22, 32, 36, 51`, `src/components/development/DevelopmentHeader.tsx:36, 39–40, 45, 51, 71–72, 81, 92, 103, 106`, `src/components/development/ConsoleWorkspaceTabs.tsx:39, 44, 67, 76, 82`

### Exact Defects Observed
1. **Shared sub-44px root cause (`developmentClasses.ts:18, 22, 32, 36, 51`):** `f: 'min-h-[40px] sm:min-h-[34px]...'`, `j: 'sm:min-h-[34px]...'`, `t: 'sm:min-h-[34px]...'`, `x: '...min-h-[34px]...'`, and `M: 'min-h-[34px]...'` shrink controls across **all** `Rescue Toolbox` workspaces!
2. **`DevelopmentHeader.tsx`:** `"Developer & Troubleshooting Console"` (`:36`) / `"Development"` (`:45`), raw `Schema v... · {engineName} · Tab {tabId}` (`:39–40`), `"Diagnostics, OPFS quota telemetry, connectivity/clock governors, browser capability, sync outbox and phrase-gated resets."` (`:71–72`), `min-h-[34px]` (`:51`), `sm:min-h-[38px]` (`:81, 92, 103`), and `"Import/Export"` drift (`:106`).
3. **`ConsoleWorkspaceTabs.tsx`:** `aria-label="Developer tool sections"` (`:39, 44`), `sm:min-h-[40px]` (`:67`), and `text-[10px]` conflict count & tab subtitles (`:76, 82`).

---

## FIX-202 — `LogsSupportWorkspace.tsx:289–291` `rAF` Background-Tab Hang (`FIX-193` Parity) & `StorageWorkspace.tsx` Jargon / Sideways Footprint Table

- **Status:** Open (Wave 1 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P sweep (2026-12-30) — cross-linked: **`IDEA-323`**, **`IDEA-328`**, **`FIX-138`**, **`FIX-193`** *(distinct defects from `FIX-138`!)*
- **Area:** `src/components/development/LogsSupportWorkspace.tsx:289–291`, `src/components/development/StorageWorkspace.tsx:101, 109–110, 144–148, 280, 324–336, 419, 466, 475, 484, 571, 626–668`

### Exact Defects Observed
1. **Background-tab `rAF` hang (`LogsSupportWorkspace.tsx:289–291`):** Inline `requestAnimationFrame(() => resolve())` duplicates bare `afterPaint()` with no `setTimeout` fallback — stalls if a phone backgrounds the tab mid-action (same pattern as **`FIX-193`**!).
2. **`StorageWorkspace.tsx` jargon & layout:** `"Storage Protection & Quota Pre-Flight"` (`:101, 109–110`), `"OPFS Vault Copies"` / `"IDB vault fallback"` (`:144–148`), hardcoded `'Manual Development Vault snapshot'` (`:280`), `"OPFS Namespace & Canary Inspector"` / `"eviction sentinels"` / `"Prior-Use Eviction Sentinel:"` (`:324–336, 419`), `"Run Export Canary Probe"` / `"Sweep Orphan /tmp"` / `"Flush Vault to Sync Folder"` (`:466, 475, 484`), `"Database Collection Footprint & Rolling Mirrors"` (`:571`), and sideways-scrolling footprint table (`:626–668`). *(Note: `grid-cols-3` `:352`, `Quarantined Copies` stub `:520–549`, `row.key` `text-[10px]`, and `en-US` already in `FIX-138`.)*

---

## FIX-203 — `ReadOnlySafeModePanel.tsx` Raw Black/White Styling & Missing Explainer + `DesktopSandboxSection.tsx` Raw Red Tokens, `"sandbox"` Jargon & Sub-44px Controls

- **Status:** Open (Wave 2 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P sweep (2026-12-30) — cross-linked: **`IDEA-324`**, **`IDEA-331`**, **`IDEA-332`**, **`FIX-096`**
- **Area:** `src/components/development/ReadOnlySafeModePanel.tsx:47, 74, 76`, `src/components/settings-sync/DesktopSandboxSection.tsx:166, 183, 195, 210–227, 288–290, 303–328, 359–368, 375–421`

### Exact Defects Observed
1. **`ReadOnlySafeModePanel.tsx:47, 74, 76`:** Hardcoded `border-2 border-black bg-white` (`:74`) ignores dark/high-contrast workspace tokens; `:76` gives zero 1-line explainer of what Read-Only Safe Mode protects; `:47` stores `'developer-page'` reason string.
2. **`DesktopSandboxSection.tsx`:** Raw `bg-red-50` / `border-red-200` / `bg-red-700` tokens (`:183, 195, 219, 328`), hover-only `title="Warning"` (`:218, 322`), `"sandbox"` / `"Portable (beside exe)"` jargon (`:166`), `min-h-[32px]`/`34px` buttons (`:210, 219, 227, 303, 315, 328, 359, 368, 421`), raw un-sized checkboxes (`:375, 385, 395, 405`), and `text-[10px]` labels (`:288, 290`). *(Early-preview data-sharing warning & `DialogShell`/`Escape` cross-ref `FIX-096`.)*

---

## FIX-204 — `RescueBundlePanel.tsx` & `AboutModal.tsx:230`: `"for a helper"` Support-Desk Copy & Jargon Summary

- **Status:** Open (Wave 2 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P sweep (2026-12-30) — cross-linked: **`IDEA-320`**, **`IDEA-329`**, **`FIX-131`**, **`FIX-135`**
- **Area:** `src/components/development/RescueBundlePanel.tsx:52, 144–146, 219`, `src/components/AboutModal.tsx:230`

### Exact Defects Observed
1. **`RescueBundlePanel.tsx:219`:** Button explicitly says **`"Download Rescue Bundle for a helper"`**, `:52` links to `"Logs & Support"`, and `:144–146` uses `"database image (if readable), a JSON copy of the workspace... and the storage lane summary"` jargon. *(Note: `text-[10px]` `archivePath` `:100` and `text-[11px]` `:104, 165, 223, 226` already in `FIX-131`.)*
2. **`AboutModal.tsx:230`:** Subtitle reads **`"Error logs and repair tools for a helper"`** (contradicts zero-support-desk self-rescue rule).

---

## FIX-205 — `CapabilityMatrix.tsx` & `RuntimeSyncWorkspace.tsx`: Non-Closeable Matrix Banner, Raw Engineering Footer & Heavy Sync/Worker/Manifest Jargon

- **Status:** Open (Wave 2 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P sweep (2026-12-30) — cross-linked: **`IDEA-323`**, **`FIX-129`**, **`FIX-138`** *(distinct lines from `FIX-129`/`FIX-138`!)*
- **Area:** `src/components/development/CapabilityMatrix.tsx:50, 57, 123–126, 199–211`, `src/components/development/RuntimeSyncWorkspace.tsx:110, 125–127, 229, 276, 283–285, 336–393, 487, 517, 538–540, 586, 611–613, 722, 731`

### Exact Defects Observed
1. **`CapabilityMatrix.tsx`:** `"PERMANENT REFERENCE · NON-CLOSEABLE MATRIX"` (`:50`), `"Device Tier & Memory Hierarchy Guidelines (Tiers 1–5)"` (`:57`), `"Hardware & JS Heap Reality"` / `"Vault / IDB Policy"` (`:123–126`), and pure internal engineering footer (`:199–211`: `SQLite WASM`, `OPFS /backups & /cold`, `3–4× heap reduction`).
2. **`RuntimeSyncWorkspace.tsx`:** Heavy engineering labels (`:110` `"Connectivity Governor & Clock Causality"`, `:125–127` `"CRDT/outbox"`, `:229` `"Logical Clock Skew Telemetry"`, `:276, 283–285` `"Release Gate Inspector"` / `"version.json & status.json"`, `:336–393` manifest comparison table, `:487, 517` `"Worker Pool Control"` / `"Terminate Idle Archive Worker"`, `:538–540` `truncate` on phone cards, `:586` `"Live Resource Handles & Freeze Queue"`, `:611–613` `grid-cols-3 sm:grid-cols-5`, `:722, 731` `"Sync Outbox, Cloud Gate & Native Events"` / `"cloud circuit breaker"`). *(Cross-ref `FIX-129` for `Manual Offline Mode`, `grid-cols-3` `:301`, `min-h-[34px]` `:691`, & `Hub` `:816`.)*

---

## FIX-206 — Cross-App Leftover Banned Copy: `"cage-side"`, `"Bench Mode"`, `"Manual Offline Mode"`, `"All Species Home"`, `"Developer"` & `moduleReferenceTable.ts:202`

- **Status:** Open (Wave 2 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-320`**, **`IDEA-334`**, **`IDEA-336`**
- **Area:** `src/components/speciesHubBlocks/tasksBlock.tsx:243`, `src/components/speciesDashboard/SpeciesPulseStrip.tsx:188`, `src/app/pedigreeCalendarClient.ts:61`, `src/components/SimulateErrorsPage.tsx:133`, `src/components/GettingStartedScreen.tsx:80`, `src/components/HomeSpeciesScreen.tsx:336, 555`, `src/components/ShortcutsHelpDialog.tsx:56`, `src/app/routeHeadMetadata.ts:75`, `src/app/moduleReferenceTable.ts:202`

### Exact Defects Observed
1. **Forbidden `"cage-side"` wording (`tasksBlock.tsx:243`):** `'Tap any checkbox cage-side to mark completed'`.
2. **Legacy route/mode names:** `"Bench Mode"` (`SpeciesPulseStrip.tsx:188`), `'Turn off Manual Offline Mode to sync Calendar.'` (`pedigreeCalendarClient.ts:61`), `'All Species Home'` (`GettingStartedScreen.tsx:80`, `HomeSpeciesScreen.tsx:336`, `ShortcutsHelpDialog.tsx:56`), `'Developer'` / `'Developer tools.'` (`HomeSpeciesScreen.tsx:555`, `routeHeadMetadata.ts:75`), and `SimulateErrorsPage.tsx:133` (`'The Developer recovery panel appears with Retry Developer Panel, Back to Settings, All Species Home and Download Crash Logs.'`).
3. **Internal jargon in reference table (`moduleReferenceTable.ts:202`):** Quotes `"telemetry tile"`, `"hub chunk"`, and `"JSON/ZIP/SQLite"` in user-facing module reference copy.

---

## FIX-207 — Boot-Locked `src/App.tsx:872–885, 1022–1034`: `"Manual Offline — manage in Development"`, `"origin"`, `"captive Wi-Fi"` & `"Offline held"`

- **Status:** Open (Wave 2 — **Owner-approved 2026-12-30** for copy-only edit to boot-locked `src/App.tsx` + `BOOT_ENTRY_LOCK_CHECKSUMS` refresh when ready to build on full repo `AskKim/A3-5`!)
- **Reported by:** Division P Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-334`**, **`FIX-129`**
- **Area:** `src/App.tsx:872, 874–875, 881, 1022, 1024, 1034` *(protected by `src/domain/bootEntryLocks.ts`)*

### Exact Defects Observed
1. **Top-bar offline pill (`:872, 874–875, 881`):** `"Manual Offline — manage in Development"`, `"Network probe could not reach origin — click to probe in Development"`, `"Operating in offline workspace mode — click to inspect connectivity"`, and `"Manual Offline — work saved here"`.
2. **Offline banner (`:1022, 1024, 1034`):** `"Manual Offline — network held, work saved here."`, `"Unreachable or captive Wi-Fi — saving locally."`, and button label `'Offline held'`.

---

## FIX-208 — `diagnostics/*` & `CloudAppFolderSyncPanel`: Live `support_email` `mailto:` Wiring, `WebView <109`, Missing `autoCorrect="off"` on `rebuildConfirmPhrase` & `"Backup Copy"` Blur

- **Status:** Open (Wave 1 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-333`**, **`FIX-128`**, **`FIX-132`**, **`FIX-135`** *(distinct lines from `FIX-128`/`FIX-132`/`FIX-135`!)*
- **Area:** `src/components/diagnostics/useDiagnosticsSupportLogActions.ts:41`, `src/components/diagnostics/useDiagnosticsBindings.ts:198`, `src/components/diagnostics/DiagnosticsStorageCard.tsx:75–76`, `src/components/diagnostics/DiagnosticsCacheRecoveryCard.tsx:86, 165, 204, 221–222, 226–233, 260`, `src/components/CloudAppFolderSyncPanel.tsx:110, 118, 136, 148–152, 157, 170, 184, 192, 225–230, 343, 350, 459, 506–510`

### Exact Defects Observed
1. **Live email support-desk wiring (`useDiagnosticsSupportLogActions.ts:41`, `useDiagnosticsBindings.ts:198`):** Prefills `supportEmail` from `getDiagnosticsPort().getDiagnosticConfig().supportEmail` and calls `platformBridge.openExternalUrl?.(href, 'support_email')` — **Owner decision (2026-12-30): DROP `mailto:` completely** in favor of Save / Share / Copy only (zero support desk!). Verify default config cleanup on full repo `A3-5`.
2. **`DiagnosticsStorageCard.tsx:75–76`:** Displays `"WebView <109 detected: OPFS is unavailable in this WebView; using IndexedDB/SQLite fallback safely."`
3. **`DiagnosticsCacheRecoveryCard.tsx:86, 165, 204, 221–222, 226–233, 260`:** `"wedged SQLite/IndexedDB handles or stale PWA caches"`, `"Only if IndexedDB itself is corrupted:"`, `"OPFS/IDB quota"`, `"local IndexedDB"`, `"Import/Export"`, uppercase `ZIP`/`.ZIP`/`.JSON`, AND **missing `autoCorrect="off"` / `autoCapitalize="none"` on `rebuildConfirmPhrase` (`:226–233`)**.
4. **`CloudAppFolderSyncPanel.tsx` (unlogged lines vs. `FIX-128`):** `"Cloud quota circuit breaker tripped"`, `"Quota circuit breaker reset"`, `"delta op(s)"`, `"tight-storage incremental chunk(s)"`, `"Scope: {providerInfo.scope}"`, `"JS memory only; cleared on tab close or 401 expiry"`, `"Push unuploaded deltas"`, and **`:506–510` misusing `"Backup Copy"` for rolling cloud copies**.

---

## FIX-209 — `settingsClasses.ts`, `SettingsSectionFrame.tsx` & `FactoryResetPanel.tsx`: 5 Shared `text-[11px]` Tokens, Missing `min-h-[44px]` Accordion Floor & Small Erase-Warning Copy

- **Status:** Open (Wave 2 — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-335`**, **`FIX-139`** *(distinct from `FIX-139`!)*
- **Area:** `src/components/settings-sync/settingsClasses.ts:14, 27, 35, 39, 54`, `src/components/settings-sync/SettingsSectionFrame.tsx:45–50, 63`, `src/components/SettingsAndSyncScreen.tsx:485`, `src/components/FactoryResetPanel.tsx:201, 220, 229`

### Exact Defects Observed
1. **`settingsClasses.ts:14, 27, 35, 39, 54`:** Five shared tokens (`b`, `o`, `w`, `A`, `P`) bake `text-[11px]` across `Settings` descriptions, hints, checkbox labels, and hover rows *(note: `:44, 47, 50` properly keep `min-h-[44px]`)*.
2. **`SettingsSectionFrame.tsx:45–50, 63`:** Accordion toggle button omits `min-h-[44px]` floor, and `meta` renders as `font-mono text-[11px]`.
3. **`FactoryResetPanel.tsx:201, 220, 229` & `SettingsAndSyncScreen.tsx:485`:** Renders `text-[11px]` right inside the permanent-erase confirmation box and the Cloud Sync paused alert.

---

## FIX-210 — `SettingsAndSyncScreen.tsx:60–84, 243–279`, `useSettingsViewDerived.tsx:96–125` & `AboutModal.tsx:180–183`: Hardcoded 6-Section Search/Jump Lists & Non-Cross-Platform Backup Steps

- **Status:** Open (Backlog — fix on full repo `AskKim/A3-5`)
- **Reported by:** Division P Pass 2 sweep (2026-12-30) — cross-linked: **`IDEA-325`**, **`IDEA-326`**, **`IDEA-336`**, **`FIX-118`**
- **Area:** `src/components/SettingsAndSyncScreen.tsx:60–84, 243–279`, `src/components/settings-sync/useSettingsViewDerived.tsx:96–125`, `src/components/AboutModal.tsx:180–183` *(note: `src/domain/settingsSearchIndex.ts` packed/absent — verify on full repo `A3-5`)*

### Exact Defects Observed
1. **Hardcoded 6-section search & jump wiring (`SettingsAndSyncScreen.tsx:60–84, 243–279`, `useSettingsViewDerived.tsx:96–125`):** Only gates `calendarModuleEnabled`; won't automatically include or hide optional/hidden modules (`cloud-sync`, `judge`, `peer-sync`, etc. across all 35 hidden modules), and `:269` routes troubleshooting matches to `top_overview` (currently rendered at the bottom!).
2. **`AboutModal.tsx:180–183`:** Stale `"Import/Export"`, uppercase `(.ZIP)` / `(.JSON)`, and `"goes to your browser's Downloads folder; on a phone, open Files → Downloads."` (doesn't accurately guide both iPhone & Android keepers — cross-ref `FIX-118`).
