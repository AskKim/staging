<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T2-08 — Unified `TopMenu`, `PrimaryNav`, `MobileBottomNav` & `QuickJump`

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-013`, `IDEA-019`, `IDEA-189`, `IDEA-249`, `IDEA-250`, `IDEA-252`, `IDEA-261`, `IDEA-262`, `IDEA-264`  
**Goal:** One canonical navigation metadata source, live universal search, proper module-hiding across every menu, and calm desktop/mobile overflow. *(Keep slice IDs `T2-08a` & `T2-08b` intact — referenced by `third/T3-08a`, `fourth/T5-07a`, and `fifth/T3-06a`.)*

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/TopMenu.tsx` (123 lines; `:73` `isAppRouteEnabled('admin')`) — self-solve dropdown, search trigger.
  - `src/components/ShellModals.tsx` (**ON DISK** — hosts `onQuickJump` wiring).
  - `src/components/PrimaryNavEnhanced.tsx` (262 lines; `FIX-156` stale sandbox subscription).
  - `src/components/MobileBottomNavEnhanced.tsx` (346 lines) — mobile bar + `More ▾` sheet.
  - `src/components/QuickJumpHost.tsx` (97 lines) & `src/components/quickJump/useQuickJumpIndex.ts` (248 lines) — universal search index.
  - `src/components/reportsScreen/useReportsScreen.ts` (289 lines) & `src/components/ModuleReferenceScreen.tsx` (**ON DISK**) & `src/components/ModuleBadgeInspectorHost.tsx` (existing `useSandboxModuleOverrides`).
  - `src/app/activeNavParent.ts` (25 lines), `src/app/moduleHiderIds.ts` (635 lines), `src/components/settings-sync/SettingsOverviewPanel.tsx` (440 lines).

---

## Slice T2-08a — One Shared Sandbox-Override Subscription (`IDEA-250`)
**Edit (5–6 files):** Shared hook (promote/reuse `useSandboxModuleOverrides` from `src/components/ModuleBadgeInspectorHost.tsx`), `src/components/PrimaryNavEnhanced.tsx`, `src/components/MobileBottomNavEnhanced.tsx`, `src/components/QuickJumpHost.tsx`, `src/components/reportsScreen/useReportsScreen.ts`, `src/components/ModuleReferenceScreen.tsx` *(verify/skip sites already wired in `first/T1-08` `FIX-156`)*

1. Audit all 5 surfaces skipping `subscribeSandboxModuleOverrides` (`PrimaryNavEnhanced.tsx`, `MobileBottomNavEnhanced.tsx`, `QuickJumpHost.tsx`, `useReportsScreen.ts`, `ModuleReferenceScreen.tsx`).
2. Wire all of them to one shared React hook wrapping `subscribeSandboxModuleOverrides` so toggling a module updates **every** nav bar, jump menu, badge inspector, reports screen, and settings link on the same render cycle — with calm cascade warnings when hiding a parent module.
3. **Checkpoint:** Toggle any module override in test and confirm all 5 surfaces update immediately with zero stale items. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-08b — One Unified Nav Metadata Catalog (`IDEA-252`, `IDEA-261`, `IDEA-264`)
**Edit (3–4 files):** New/consolidated `src/app/activeNavParent.ts` (or companion nav catalog module), `src/components/PrimaryNavEnhanced.tsx`, `src/components/MobileBottomNavEnhanced.tsx` + parity test

1. Consolidate screen labels, icons, parent tabs (`src/app/activeNavParent.ts`), route IDs, and module gates for `PrimaryNavEnhanced.tsx` and `MobileBottomNavEnhanced.tsx` into **one single metadata source** (also ready for standalone `4-H / FFA Project Books` entry in `fourth/T5-07a`).
2. Keep `Home` locked in mobile slot #1 (paired with `T2-07b`).
3. Give desktop `PrimaryNav` calm `More ▾` overflow for all 18 full-release screens using canonical labels (`Home`, `Clipboard`, `Import / Export`, `Rescue Toolbox`).
4. **Checkpoint:** Automated parity test asserting every enabled route maps cleanly to a single `activeNavParent` and appears in `PrimaryNav` or `More ▾` (never orphaned, never duplicated, never showing hidden modules). Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-08c — Clean `TopMenu` Self-Solve Dropdown & Safe Focus (`IDEA-013`, `IDEA-189`)
**Edit (2 files):** `src/components/TopMenu.tsx`, `src/components/ShellModals.tsx` *(verify/skip `FIX-099` focus fixes already done in `first/T1-07` / `T1-09`)*

1. Remove dead `"Coming Soon"` rows and hidden-module teasers from `src/components/TopMenu.tsx` (strict `ModuleHider` enforcement).
2. Wire live **`Find`** action (`onQuickJump` in `src/components/ShellModals.tsx`) and rename recovery entry to `Rescue Toolbox`.
3. Fix keyboard `Tab` trap + `Escape` return-focus inside `TopMenu.tsx` (`FIX-099`), keeping every item `min-h-[44px]`.
4. **Checkpoint:** Keyboard-only walkthrough (`Tab`, `Shift+Tab`, `Enter`, `Escape`) through `TopMenu`; run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests && npm run verify:a11y-keyboard`.

## Slice T2-08d — Two-Stage Universal `QuickJump` & Settings Gates (`IDEA-019`, `IDEA-249`, `IDEA-262`)
**Edit (3 files):** `src/components/quickJump/useQuickJumpIndex.ts`, `src/components/QuickJumpHost.tsx`, `src/components/settings-sync/SettingsOverviewPanel.tsx` + test

1. Expand `src/components/quickJump/useQuickJumpIndex.ts` across all enabled full-release screens, settings sections, and multi-species terms (dynamic labels — zero hardcoded rabbit-only wording; keep `"bench"` as hidden synonym for `Clipboard`).
2. Implement calm two-stage `"Find Anything"` flow (instant top matches → expand full group / record search).
3. Audit secondary Settings gates (`src/components/settings-sync/SettingsOverviewPanel.tsx`) so hidden modules never leave dead links inside `QuickJump` or Settings search (`IDEA-262`).
4. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:module-hidability && npm run verify:a11y-targets && npm run verify:a11y-keyboard
   ```
   Visually inspect `TopMenu`, `PrimaryNav` (`More ▾`), `MobileBottomNav`, and `QuickJump` at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Inventing new standalone routes beyond the existing full-release catalog.
- Editing boot-locked `src/App.tsx`, `src/main.tsx`, or `index.html`.
- Adding external search backends (search stays 100% local/offline).

## Done When

- All 5 nav/report surfaces share one live sandbox-override hook; `PrimaryNav` and `MobileBottomNav` consume one unified nav metadata catalog with automated parity coverage.
- `TopMenu` has zero dead teasers, live `Find` (`ShellModals.tsx`), `Rescue Toolbox` label, and clean keyboard focus (`verify:a11y-keyboard` passes).
- Two-stage `QuickJump` searches enabled screens, settings, and multi-species terms with zero hidden-module leaks (`verify:module-hidability` passes); End-of-WO gates pass; landed via `npm run land`.
