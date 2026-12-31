<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T2-06 — `Pocket Resume` & Power-Cut Draft Guard

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-299`  
**Goal:** Stop losing half-typed barn notes, litter outcomes, or chore entries when a phone switches to Camera, takes a call, sleeps, kills the tab, or loses power.

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/app/ports/backgroundFreezeCoordinator.ts` (15 lines) — thin app-layer port re-exporting `[PACKED]` `src/storage/backgroundFreezeCoordinator.ts` so UI never imports storage singletons directly.
  - `src/app/ports/offThreadWorkerClient.ts` (15 lines — **ON DISK**) & `src/app/ports/imageOptimizer.ts` (106 lines — **ON DISK**).
  - `src/components/herd/herdScreenView/HerdPendingDraftBanner.tsx` (37 lines) — existing pending-draft banner pattern on Herd screen.
  - `src/components/economics/ledgerDrafts.ts` (242 lines), `src/components/facility/FacilityPenEditDraft.tsx` (283 lines), `src/components/hub/useHubDirectorySync.ts` (244 lines — paused-marker pattern).
- **`[PACKED]` (read on `A3-5`):** `src/storage/backgroundFreezeCoordinator.ts`, `src/storage/offThreadWorkerClient.ts`, `src/storage/webImageOptimizer.ts`, `src/domain/models/helpers/formDrafts.ts` (`readFormDraft` / `writeFormDraft`).

---

## Slice T2-06a — Audit Freeze Listeners & Draft Persistence (`IDEA-299`)
**Edit (1–2 files):** Audit notes + unit test verifying current `pagehide` / `formDrafts.ts` persistence *(read `[PACKED]` `src/storage/backgroundFreezeCoordinator.ts` & `src/domain/models/helpers/formDrafts.ts` first)*

1. Read `[PACKED]` `src/storage/backgroundFreezeCoordinator.ts` on `A3-5` and list every current subscriber (`pause`/`resume` jobs, timers, worker tasks).
2. Inspect `[PACKED]` `src/domain/models/helpers/formDrafts.ts`, `src/components/economics/ledgerDrafts.ts`, and `src/components/herd/herdScreenView/HerdPendingDraftBanner.tsx` — confirm whether drafts survive a full tab kill on iOS Safari and Android WebView (must handle `pagehide` + `visibilitychange`, **never** rely on `beforeunload` alone).
3. Identify high-value forms that still lose unsaved typing on sudden tab kill (animal note/editor, litter/breeding outcome, chore/task edit, journal entry).
4. **Checkpoint:** Record exact draft storage keys, quotas, and `pagehide` behavior in test/audit notes; run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-06b — Pause Heavy Background Work Gracefully (`IDEA-299`)
**Edit (2–3 files):** `src/storage/backgroundFreezeCoordinator.ts` `[PACKED]`, `src/storage/offThreadWorkerClient.ts` `[PACKED]`, `src/storage/webImageOptimizer.ts` `[PACKED]` + unit test *(keep `src/app/ports/backgroundFreezeCoordinator.ts` public contract stable)*

1. Wire `backgroundFreezeCoordinator` (`pagehide` + `visibilitychange === 'hidden'`) to cleanly pause non-critical background queues (batch photo shrinking, stats/stress workers) so low-memory phones don't kill the tab mid-save.
2. Resume paused queues cleanly on `pageshow` / `visibilitychange === 'visible'` — never silently restart destructive or duplicate work.
3. Keep `useAsyncSubmitLock` / in-flight writes safe (finish active atomic transaction or record a clean paused marker like `src/components/hub/useHubDirectorySync.ts` does).
4. **Checkpoint:** Unit tests simulating `hidden` → `visible` and `pagehide` → `pageshow` cycles with an active background job. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-06c — Flush Active Drafts + Last Position (Zero Permanent Overwrite) (`IDEA-299`)
**Edit (2–4 files):** `src/domain/models/helpers/formDrafts.ts` `[PACKED]` + draft flush hooks on high-value forms + unit test

1. On `pagehide` / `visibilitychange === 'hidden'` (plus debounced while typing), save:
   - Active in-progress form draft (**strictly marked as draft** — **never** autosaved into permanent herd records until the keeper taps `Save`).
   - Last viewed route, active animal ID, and scroll position.
2. Auto-expire stale untouched **session-position** pointers after 24 hours — **keep unfinished text drafts** until the keeper explicitly saves or discards them.
3. Wrap draft storage writes in `try/catch` so quota-full phones fail calmly without crashing the form.
4. **Checkpoint:** Unit test proving permanent `Animal` / `BreedingRecord` / `WorkspaceTask` rows remain **unchanged** while draft survives simulated reload, and position pointer expires after 24h while text draft remains. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-06d — Calm `"Welcome Back"` Resume Ribbon (`IDEA-299`)
**Edit (2–3 files):** New resume ribbon component (matching `src/components/herd/herdScreenView/HerdPendingDraftBanner.tsx` styling), mounted cleanly in app shell (do NOT edit boot-locked `src/App.tsx`!) + test

1. When a tab reloads with a saved draft, show one calm, non-scary 1-line ribbon (`min-h-[44px]` buttons, `12px+` text):
   - *"Welcome back — we saved your unfinished note on [Name]."*
   - **`Pick Up Where I Left Off`** (reopens route + record + restores draft into the form)
   - **`Dismiss`** (clears only the dismissed draft with clear feedback — never touches saved records)
2. Reuse `HerdPendingDraftBanner.tsx` visual language and never stack multiple draft banners simultaneously.
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:a11y-targets
   ```
   Visually inspect the simulated camera-switch / reload resume ribbon at `390px` phone and desktop widths (console open; note any real iPhone/Android test result if available).

---

## Out of Scope

- Silently autosaving incomplete edits into permanent herd/breeding records.
- Relying on `beforeunload` dialogs (broken/ignored on mobile Safari & Android Chrome).
- Editing boot-locked `src/App.tsx`, `src/main.tsx`, or `index.html`.
- Breaking `src/app/ports/backgroundFreezeCoordinator.ts`'s public port contract.

## Done When

- `pagehide` / `visibilitychange` cleanly pauses heavy worker/image queues and resumes safely on `pageshow` / `visible`.
- Unfinished drafts and 24h-expiring position pointers survive simulated tab kills inside `try/catch` with zero permanent-record overwrites.
- Single calm `"Welcome Back"` ribbon (`min-h-[44px]`) restores or dismisses drafts cleanly without stacking.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
