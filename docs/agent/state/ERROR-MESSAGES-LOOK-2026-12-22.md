# ERROR-MESSAGES-LOOK-2026-12-22

Read-only look for ERROR-MESSAGES-LOOK-1. Read `AskKim/A3-5` origin/main at commit `cd7a56b852d27569f9803c3e864e48d8de952646`, 2026-12-22. No code, test, gate, work order or engine submodule changed.

Keeper build: `DEV_PAGES_REPO` unset, `npm run build` exit 0, served locally with `npx vite preview`. As a supplementary fit check only (clearly marked **AUDIT** below), I also built the all-modules audit bundle with `npm run build:audit -- --outDir dist-audit`; no source file changed. Both build outputs are untracked and removed after the look.

## How the look was done

- Headless Chromium (the bundled Playwright browser), two profiles:
  - **390 x 844 touch**: viewport 390 x 844, `hasTouch: true`, `isMobile: true`, device scale factor 2.
  - **1280 x 900 at 200% zoom**: CSS viewport 640 x 450, device scale factor 2. A 1280 x 900 window at 200% browser zoom has this CSS layout viewport, so the 640 px (`sm:`) styles apply as they would on the zoomed screen.
- **Read** means: the sentence was located in the rendered DOM on the named screen, scrolled into view, every word's client rect was checked against the viewport and every clipping ancestor, and the element and page were checked for horizontal overflow (`scrollWidth` vs `clientWidth`). **fits** means zero cut or hidden words and no horizontal overflow. This is a rendered-DOM geometry check, not a screenshot eyeball review.
- State needed to reach a screen is named at that row (Tier 2 memory override, test files, mocked provider responses in the audit build). Nothing was fixed.

## Reachability in the keeper build (read this first)

In the keeper build `MODULE_STATUS` in `src/app/moduleHiderIds.ts` has `cloud-sync`, `p2p-sync` and `healthReference` **hidden**, and `admin` hidden because `DEV_PAGES_REPO` is unset. The build plugin stubs or omits `HubSyncPanel` (when both sync modules are hidden), `HealthReferenceModal` and the Admin screen.

Seen in the keeper build:

- Import/Export tabs are only All Sections, 01 · System Backup, 02 · Imports, 03 · Exporters. There is no Sync / Multi-Device tab.
- No Health Wikis & Vet PDFs button on `/dashboard/` or `/herd/`.
- `/admin/` shows no Admin content and no Installer builds.

So rows 3, 12, 21, 22, 11 and 15 are **not reachable by a keeper at all**. To still give Dana a fit answer for the changed copy where those panels exist (dev preview / audit), the audit build was driven with the browser-local sandbox override `pedigree.dev.moduleStatusOverrides.v1` turning `cloud-sync`, `p2p-sync`, `healthReference` and `admin` on. Those readings are marked **AUDIT** and a keeper never sees them.

## Reached in the keeper build

### FIRST-RUN-KEEPER-2: welcome, step 1 and step 3 setup card

| Sentence read | Screen | 390 x 844 touch | 1280 x 900 at 200% |
|---|---|---|---|
| `Welcome to The Free Pedigree Project` | First-run welcome, step 1 heading | **fits** (366 x 64, wraps) | **fits** (592 x 36, wraps) |
| `Everything stays on this device. Nothing is uploaded, and no account is needed. Three short steps and the app is ready.` | First-run welcome, step 1 clear notice | **fits** (366 x 32) | **fits** (592 x 32) |
| `e.g. Willow Creek Rabbitry` | First-run step 1 Name field placeholder | **fits** (203 px text in 274 px content) | **fits** (88 px text in 484 px content) |
| `Desktop or laptop · plenty of room for large herds` | Collapsed setup card, step 1 and step 3 | **fits** (197 x 30, wrapped to 2 lines, no cut words) | **fits** (451 x 15, one line) |

- The setup card is collapsed at both steps and both widths: its row shows the line above and a `Details` button with `aria-expanded="false"`; no expanded card body is rendered. Step 3 shows `GETTING STARTED · STEP 3 OF 3` with the same collapsed row.
- The card says "Desktop or laptop" because both Playwright contexts use the default desktop Chromium UA; the collapsed row is the target and its wrapping is unaffected by that label choice.
- Shortened placeholder fits with clear room to spare at both widths; no clipping.

### Row 10: HubImportsPanel big-file warning

Sentence: `“big-backup.json” is large for this device. Close other browser tabs first, or continue anyway.`

Screen: Import/Export → 02 · Imports → Large Restore Warning card, after choosing a 19,000,000-byte (18.12 MB) `big-backup.json` on a Tier 2 device.

| Width | Result |
|---|---|
| 390 x 844 touch | **fits** — 294 x 29.3, wraps to 2 lines inside the card, page 390/390, no cut words |
| 1280 x 900 at 200% | **fits** — 512 x 14.7, one line, page 640/640, no cut words |

- Heading `Large Restore Warning (18.12 MB)` also **fits** at both widths (294 x 16 at 390; 512 x 16 at 640).
- Tier 2 was staged because headless Chromium reports 32 GB: `navigator.deviceMemory` was forced to 2 before load, entering the same `activeDeviceTier <= 2` branch as a 2 GB phone. The persistent `Tier 2 Low-Memory Restore Caution (Recommended ≤ 18.00 MB)` card was visible above the warning; that card is unchanged copy.
- Keeper build, no module override.

### Row 8: AnimalPhotoGallery photo size limit

Sentence: `This photo is too large to add. Choose a smaller photo, or resize it and try again.`

Screen: Herd → Copper Creek Crimson Clover profile → Animal Photos → `+ Add Photos`, after choosing a 20,001 x 1 PNG (exceeds the 20,000 px dimension guard).

| Width | Result |
|---|---|
| 390 x 844 touch | **fits** — 332 x 54, wraps to 2 lines, page 390/390, no cut words |
| 1280 x 900 at 200% | **fits** — 542 x 38, wraps to 2 lines, page 640/640, no cut words |

- Keeper build, no module override.

## AUDIT build only (not reachable in the keeper build): cloud sync rows 3, 12, 21, 22 and row 11

These readings need the all-modules audit bundle plus browser-local module override. Provider HTTP responses were mocked in Playwright to reach each error state (403 with `storageQuotaExceeded`, 507 `Insufficient Storage`, 500 failure); that is a mocked cloud response, not a fake update. Every sentence below **fits** at both widths with zero cut words.

| Row | Sentence read | Screen and state | 390 x 844 touch | 1280 x 900 at 200% |
|---|---|---|---|---|
| 3 | `Cloud storage is full, so automatic sync is paused. Free up space, then sync again.` | Cloud App-Folder Sync panel, circuit-breaker alert after 403 quota response | **fits** (276 x 32, 2 lines) | **fits** (464 x 16, 1 line) |
| 21 | `Cloud app folder returned HTTP 507 Insufficient Storage. Automated cloud sync paused and older cloud backups scheduled for pruning.` | Cloud App-Folder Sync panel, circuit-breaker alert after 507 response | **fits** (276 x 48, 3 lines) | **fits** (504 x 32, 2 lines) |
| 12 | `Cloud sync did not run. Check your sign-in and connection, then try sync again.` | Cloud App-Folder Sync panel, inline error after manual sync failed (500) | **fits** (panel inline error 290 px wide, wraps, 0 cut word rects) | **fits** (panel inline error wraps, 0 cut word rects) |
| 11 | `Cloud sync did not run. Check your sign-in and connection, then try sync again.` | App error banner (`useSyncActions`), same failed manual sync | **fits** (276 x 32, 2 lines) | **fits** (449 x 16, 1 line) |
| 22 | `Retry did not finish. Check your sign-in and connection, then try again.` | Cloud App-Folder Sync panel, inline error after Reset Circuit Breaker & Retry Sync failed (breaker tripped by 507, retry returned 500) | **fits** (290 x 58, 0 cut word rects) | **fits** (508 x 42, 0 cut word rects) |

- Rows 12 and 11 were produced in the same failed-sync run: the panel's inline error and the app-level error banner each show the same sentence. Both were measured separately (the panel error on the panel card and the banner at the top); both fit.
- The panel's sync button was enabled by pasting a 20-character fake OAuth token into the panel's memory-only token field; no real cloud account or token was used.

## Not reached on any screen

### Row 15: vet folder link

Sentence: `This browser cannot keep a folder link for vet PDFs. Save a folder path note, or pick PDF files directly instead.`

**Not displayed anywhere I could reach.** It is thrown by `connectVetDocsFolder` when `showDirectoryPicker` is missing, but the Health Reference panel disables `Connect Vet PDF Folder` when the picker is unsupported and never calls the throw. In the audit build (with `healthReference` overridden on) the modal's visible note when the picker is missing is the separate, unchanged note:

`Disabled: Persistent folder pointers (showDirectoryPicker) are unavailable in this browser (e.g., iOS Safari or Firefox). Save a folder path note or pick PDF files directly below for offline viewing.`

That visible note **fits** at both widths (332 x 66 wrapped at 390; 558 x 33 at 640). With the picker present the enabled button only opens the browser folder picker, so the throw path does not run either. Because row 15's own sentence is never rendered, there is no fit or cut result for it. The old note still shows `showDirectoryPicker` wording; that note is outside the 22 rows and FIX-4 did not touch it.

### Rows 16 and 17: the three backup-file lines

These three sentences are **not displayed on any screen I could reach**:

- Row 16a: `This browser cannot check this database backup before restore. Restore a JSON or ZIP backup instead.`
- Row 16b: `This browser cannot load this database backup. Restore a JSON or ZIP backup instead.`
- Row 17: `This browser cannot keep sync data here. Try another browser, or keep exporting backups.`

Why they cannot be reached:

- Row 16a/b are internal throws in `src/hooks/workspaceStore/useBackupFileTransfers.ts` when the storage adapter lacks `inspectRawSqliteBytes` or `importRawSqliteBytes`. In this Chromium keeper build the engine is `Local SQLite (WASM + IndexedDB)` (shown on the Hub), so the adapter has both methods. When SQLite/WASM is unavailable the Hub disables the `Replace Workspace (.SQLITE)` button and shows a different note, and the Hub restore door turns errors into other keeper sentences (`describeUnreadableBackup` / `describeFailedRestore`), so the raw throw is not rendered.
- Row 17 is thrown by `openSyncIdb` in `src/storage/localSyncFolderHandles.ts` only when `indexedDB` is unavailable. The sync layer is hidden in the keeper build and its UI is stubbed out; storage falls back without rendering this throw on a keeper screen.

No sentence is displayed, so there is no width fit or cut-word result.

### Row 6 installer builds and row 14 update-gate banner (left, as instructed)

- **Row 6**: Admin is hidden in the keeper build (`/admin/` renders no Admin content or Installer builds), so a keeper cannot reach it. FIX-3 also cut the `HTTP <status>` detail to `null`; there is no sentence to read there now, only the plain failure message and the Check again button. Left.
- **Row 14**: The update-gate banner is not shown. Shipped `public/version.json` has `minDirectUpgradeSchema: 4` while the local schema is 6, so the boot update gate resolves allowed; reaching the Safe-Harbor headline needs a remote version manifest with a higher minimum schema, i.e. a fake update. Left per instruction. (The request grouped row 14 with HubImportsPanel; the row 14 Safe-Harbor headline is in the boot update gate at `src/domain/upgradeGate.ts:207`. The changed HubImportsPanel sentence is row 10, read above.)

## Result

- **Read on screen at both widths in the keeper build:** row 10 (HubImportsPanel big-file warning), row 8 (AnimalPhotoGallery photo size limit), and FIRST-RUN-KEEPER-2's welcome heading, clear notice, placeholder and collapsed step 1 / step 3 card. All **fit**; no word cut or hidden.
- **Read only in the audit build at both widths (not keeper reachable):** rows 3, 12, 21, 22 and row 11. All **fit**; no word cut or hidden.
- **Not displayed anywhere reachable:** row 15 (disabled button / old unchanged note is shown instead) and rows 16 and 17 (internal throws, UI shows other copy or is disabled). Row 6 and row 14 left per instruction.
- **Real clips found:** **none.** No sentence that was displayed at 390 x 844 touch or 1280 x 900 at 200% zoom had a cut or hidden word. No fixing done.
