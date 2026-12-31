<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Tier 1 Work Orders — Master Index & Shared Rules (`FIX-001`–`FIX-210` + `T3-01`)

**Generated:** 2026-12-30 · **Optimized:** 2026-12-31 · **Source:** `aistudio-io/fix.md` + `aistudio-io/roadmap.md`  
**Coverage:** **210 / 210 bugs** (`49` W1 · `62` W2 · `99` BL · `0` parked · `0` missing · `0` dupes) across **17 Tier-1 WO files (`T1-01`–`T1-17`)** + **1 companion floor WO (`T3-01-browser-floor-bridges.md`)** = **18 WO files**.  
**Where to run:** Full repo **`AskKim/A3-5`** only (NOT lean AI Studio snapshot — 18+ `src/domain/*` files are packed there).  
**Owner rows:** **0** inside these WOs. Unresolved owner/research/hardware items stay in `HUMAN_QUEUE.md` (referenced only by `hq-*` IDs).

---

## 1. Shared Hard Rules (Read Once — Apply to Every Slice)

1. **Stack locked:** React 19 + Vite + strict TypeScript PWA, transpiled to ES2018 (`chrome68`, `safari12`, `firefox63`, `edge79`). Never convert away from React.
2. **Three-layer boundary:** `@engine/*` (zero livestock words) · `@features/*` (no sibling cross-imports) · `@domain/*` + `@app/*`.
3. **No type escapes:** Never add `as any`, `@ts-ignore`, or `@ts-expect-error`. Fix root types.
4. **Dates & IDs:** Pure calendar dates = `"YYYY-MM-DD"` strings; date offsets use `Date.UTC(y, m, d + offset)` (no raw ms math). Never force-lowercase file paths/filenames (ear numbers are case-sensitive). Display extension copy uses lowercase (`.html`, `.json`, `.zip`, `.txt`, `.csv`, `.md`).
5. **Scope lock:** Touch ONLY lines/files named in the active slice. Zero unrequested refactors, reformatting, or renames. Never touch `AGENTS.md`, `GEMINI.md`, `prompts/master_system_prompt.md`, `/import/`, `release`, `deploy-pages.yml`, or `release.yml`.
6. **Boot-entry lock:** `src/main.tsx`, `src/App.tsx`, `index.html` are protected by `src/domain/bootEntryLocks.ts`. **Sole approved edit:** `src/App.tsx` in **`T1-06a`** (`FIX-002`, `FIX-004`, `FIX-207`) followed immediately by `npm run relock:boot` + `npm run check:boot-entry-lock`. Do NOT edit `src/App.tsx` in any other WO.
7. **Module ownership & tab order:** Hiding a module hides ALL its UI (reports, headings, links, dropdowns, sample/migration counts, teasers, reset controls, settings rows). Keep saved data intact in backups & restore counts. Core MVP items come first.
8. **Zero invented domain rules:** Never invent ARBA, breed, genetics, withdrawal, weaning, wool, chore-offset, or IRS rules. Flag `// UNVERIFIED: [reason]` if unsure.
9. **Locked canonical labels (owner 2026-12-30):**
   - `Home` (NOT `All Species` / `All Species Home`) — permanently pinned on mobile bottom bar, single landing page.
   - `Clipboard` (NOT `Bench` / `Bench Mode` / `cage-side`) — keep `"bench"` as search synonym.
   - `Rescue Toolbox` (NOT `Developer` / `Development` / `Developer tools.`).
   - `Import / Export` (NOT `Import/Export` / `Hub → System Backup` / `Open Recovery & Backups` / `Diagnostics in Settings` / `01 · System Backup`).
   - `Pause App Updates` (NOT `Manual Offline Mode` / `Offline held`).
   - **Zero support desk:** Save / Share / Copy ONLY — drop all `mailto:` / `support_email` / `crash-recipient-email` / `"for a helper"`.
10. **Tap targets, text floor & input attrs:** Interactive controls `min-h-[44px]` (`min-h-11`, `min-w-[44px]` on icon buttons), text `>= 12px` (`text-xs`+), avoid `z-50` (use `z-(--z-modal)`), add `autoCorrect="off" autoCapitalize="none" spellCheck={false}` on IDs/codes/emails/URLs/confirm phrases. **OWNER EXEMPTION:** `src/components/home/HomeSpeciesCard.tsx` tiny `24×24px` up/down/top reorder arrows stay small — do NOT enlarge them.
11. **Backups-first:** Never say `"Backup Copies are real backups"` or over-promise automatic snapshots. Snapshots are a quiet safety net; user-owned off-device backup files come first.
12. **Step 1 placeholder kept:** Keep `"Willow Creek Rabbitry"` as replaceable example placeholder in `GettingStartedScreen.tsx` Step 1 (`IDEA-241`).
13. **Watch `[PACKED]` & stub files:** Any path tagged `[PACKED]` is packed in the lean snapshot — read it on `AskKim/A3-5` before editing. Never edit 11-line re-export stubs (`src/components/breeding/LitterOutcomeModal.tsx`, `src/components/PairingComparisonMatrix.tsx`, `src/components/TasksScreen.tsx`) — edit the real nested paths named in each slice!

---

## 2. Small-Model & Token-Sparing Protocol (Follow Literally)

### 5-Step Slice Loop
1. **One slice per session.** Read this `README.md` once, then read ONLY your active slice (`## Slice T1-XXy`). Every slice lists its exact `Edit (N files):` paths so you never waste tool calls searching.
2. **Window-read only:** Read ±25 lines around target line numbers (never dump whole large files). If lines drifted, run `grep -rn '<symbol or short text>' <exact-file>` once.
3. **Skip-if-done rule:** Earlier WOs may already have fixed overlapping lines (marked `*(verify/skip if done in T1-XX)*`). Verify in 1 read; if already fixed, do NOT revert or re-edit.
4. **Batch edits per file** in one tool call, then run the slice checkpoint:
   ```bash
   npx tsc --noEmit && npx vitest run --changed --passWithNoTests
   ```
5. **Circuit breaker & close:** If the exact same error fails **twice**, stop, paste the short trace, and await instruction. Self-solve all other compile/type/test failures. At end of a WO file, run its **End-of-WO Check** (`npm run verify:fast && npm run build` + listed targeted gate + `390px` & desktop visual check for UI changes) and land via `npm run land` (never direct push to `main`). Report one verdict line: `Verified: PASS` or `Verified: FAIL — <one check>`.

### Shared Helpers Cheat Sheet (Verified Paths — Reuse, Don't Duplicate!)
- **Dates & species plurals/labels:** `formatReadableDate`, `pluralizeSpeciesLabel`, `formatCountNoun`, `getSpeciesParentLabels` → `src/domain/models` (`@domain/models`)
- **Module visibility & sandbox overrides:** `isAppRouteEnabled` → `src/app/ModuleHider.ts` · `isModulePanelOn`, `subscribeSandboxModuleOverrides` → `src/app/moduleHiderIds.ts` · `useSandboxModuleOverrides` → `src/components/ModuleBadgeInspectorHost.tsx` · `<ModuleOwned>` → `src/components/ModuleOwned.tsx`
- **Youth & QuickJump:** `formatYouthBooksLabel` → `src/components/economics/EconomicsHeaderBar.tsx:52` · `requestQuickJumpOpen` → `src/utils/quickJumpTrigger.ts`
- **Browser/file/dialog primitives:** `afterPaint` → `src/utils/browserUiHelpers.ts` · `readBlobAsArrayBuffer` → `src/utils/es2018Shims.ts` · `copyTextWithFallback` → `src/utils/webFileActions.ts` · `useAccessibleDialog` → `src/utils/useAccessibleDialog.ts` (`@utils/useAccessibleDialog`)
- **Shared UI shells:** `DialogShell` → `src/components/DialogShell.tsx` · `ConfirmDeletePrompt` → `src/components/ConfirmDeletePrompt.tsx` · `UndoToastBanner` → `src/components/common/UndoToastBanner.tsx` · `ActionNotice` → `src/components/ActionNotice.tsx` · `SaveFailureNotice` → `src/components/SaveFailureNotice.tsx`
- **New helpers created in early WOs:** `formatWithdrawalHoldLabel` (`T1-02a`), pure-JS UTF-8 codec (`T1-03c`), `countWorkspaceRecords` (`T1-05b`), `AbortController` fetch timeout (`T1-10b`).

---

## 3. Recommended Execution Order & Master Table

Run **Wave 1 safety/crash/data-loss first**, shared helpers/tokens **before** callers, and **v4 I/O blockers (`CSV`, `Evans`, `Herd Boss`, `.ics`) above `Binder`**.

| Order | WO File | Focus | Bugs | W1 / W2 / BL | Slices | Key Gate / Deps | `hq-*` Refs (NOT in WO) |
| ---: | --- | --- | ---: | --- | ---: | --- | --- |
| 1 | [`T1-02.md`](T1-02.md) | 4-site withdrawal clear-date `HOLD` safety | 4 | 4 / 0 / 0 | 2 | **Highest safety** — shared helper first | — |
| 2 | [`T1-03.md`](T1-03.md) | Pre-boot, CSS floor (`:has`/`color-mix`), `dvh`, zoom reflow, `<dialog>` | 11 | 8 / 3 / 0 | 4 | `verify:browser-floor` + `verify:syntax-floor` | — |
| 3 | [`T1-04.md`](T1-04.md) | Safe rebuild, lossless profile schema/CSV, `ReadOnlySafeMode`, `incomingFile` | 12 | 8 / 4 / 0 | 6 | **v4 I/O gate** (`FIX-162`, `FIX-172`) | `hq-k-vetdocsmeta-backup-scope` |
| 4 | [`T1-01.md`](T1-01.md) | Active MVP `Clipboard`/`Bench`, `role="st"`, Quick Tour shell | 9 | 9 / 0 / 0 | 4 | Active MVP safety & UX | `hq-batch1-quickstart-a11y-tts` |
| 5 | [`T1-05.md`](T1-05.md) | Admin-gate dev/testing tools & junk-drawer leaks | 8 | 5 / 3 / 0 | 4 | `FIX-001` plugin ownership, `verify:module-hidability` | — |
| 6 | [`T1-06.md`](T1-06.md) | Canonical labels, `App.tsx` (`FIX-002`/`004`/`207`), drop `mailto:` (`FIX-208`) | 18 | 10 / 7 / 1 | 7 | **Sole `App.tsx` edit** + `relock:boot` + `verify:silent-catches` | — |
| 7 | [`T1-08.md`](T1-08.md) | `moduleCrosstalk`, 5 sandbox-override subs & ungated modules | 15 | 0 / 9 / 6 | 5 | `verify:layers` + `verify:module-hidability` | — |
| 8 | [`T1-09.md`](T1-09.md) | Shared `44px` tap targets & `12px+` typography tokens | 10 | 0 / 7 / 3 | 4 | Fix shared tokens before screens (`verify:a11y-targets`) | — |
| 9 | [`T1-10.md`](T1-10.md) | iOS Safari, old-browser bridge, share, PDF & `rAF` hangs | 14 | 2 / 8 / 4 | 6 | Includes `FIX-130`, `FIX-202` (`W1`), `verify:browser-floor` | `hq-o-bridge-base64-limit` |
| 10 | [`T1-07.md`](T1-07.md) | Remaining copy, grammar, jargon & Help/Shortcuts fixes | 15 | 0 / 7 / 8 | 6 | After `T1-06` canonical copy (no `App.tsx` edits) | — |
| 11 | [`T1-12.md`](T1-12.md) | Backup, restore-preview, caps, sidecars & **v4 importers** | 16 | 2 / 2 / 12 | 6 | **v4 I/O gate** (`FIX-092`, `FIX-106`, `evans`/`herdBoss`/`csv`) | `hq-j-evans-xml-tags`, `hq-g-offline-precache-feedrun` |
| 12 | [`T1-11.md`](T1-11.md) | Multi-species rabbit-isms & hardcoded `'Rabbit'` fallbacks | 25 | 1* / 8 / 16 | 9 | `FIX-149` **HIGH** first (`W1`), `verify:a11y-targets` | `hq-l-nestbox-planner-design`, `hq-m-retire-tasks-ics` |
| 13 | [`T1-13.md`](T1-13.md) | `isSubmitting` modal close guards & confirm-delete safety | 4 | 0 / 0 / 4 | 2 | Small focused safety pass | — |
| 14 | [`T1-14.md`](T1-14.md) | `youth-4h-books` / `youth-ffa-books` & `economics` coupling | 4 | 0 / 0 / 4 | 2 | After `T1-09` (`FIX-102`), `verify:module-hidability` | — |
| 15 | [`T1-15.md`](T1-15.md) | Breeding, Genetics, Growth & Litter Modal backlog | 17 | 0 / 0 / 17 | 5 | Feature backlog | `hq-l-nestbox-planner-design` |
| 16 | [`T1-16.md`](T1-16.md) | Herd, Profile, Calendar, Journal & Tasks backlog | 27 | 0 / 4 / 23 | 9 | Feature backlog (`W2` CRM first) | `hq-g-offline-precache-feedrun` |
| 17 | [`T1-17.md`](T1-17.md) | `WoolHarvestPanel` baseline hygiene (`FIX-075`, unparked) | 1 | 0 / 0 / 1 | 1 | Hygiene only, zero invented wool rules | — |
| 18 | [`T3-01-browser-floor-bridges.md`](T3-01-browser-floor-bridges.md) | Companion: old-browser floor, safe bridges & warn-first drift gate (`IDEA-301`–`303`, `309`, `313`–`318`) | — | — | 3 | Warn-first (`IDEA-313`), provisional bridge limit | `hq-o-bridge-base64-limit` |

*\*`T1-11` W1 = `FIX-149`. Exact global wave sum across `T1-01`–`T1-17`: `49` W1 + `62` W2 + `99` BL = **`210`** bugs across **82** small-model slices (+ 3 slices in `T3-01` = **85** total).*  
*(Delete a finished `T1-XX.md` on the full repo once landed on `main` per plan lifecycle, unless the owner asks to keep it.)*
