# WO-11: Task Snooze & One-Tap "Push Overdue" Batch

- **Brainstorm ID:** `#13` (Tier 1 Quick Win — #1 easiest in `brainstorm-challenge.md`)
- **Bucket:** `Now` (visible in keeper build — `tasks` is `active`)
- **Target Model:** Small/fast coding model (all design decisions pre-made below)
- **Slices:** 1 small slice

## Goal
Add quick **`Tomorrow`**, **`+3d`**, and **`+1 wk`** snooze buttons on overdue/today task rows in `TasksScreen`, plus a single **`Reschedule all overdue → Tomorrow`** batch action so returning from a busy week takes one tap instead of editing each chore one by one.

## Read First (ONLY these — do not scan the repo)
1. `src/components/TasksScreen.tsx` (lines 40–115 for `onSaveTask` / `dueDateIso` / `todayIso` helpers, and search where task row action buttons render)

## Do NOT Touch
- `src/main.tsx`, `src/App.tsx`, `index.html`
- `node_modules/@askkim/offline-pwa-engine/`
- `AGENTS.md`, `GEMINI.md`, `.ai-studio-slim-meta.json`
- Do NOT break the existing `Undo` flow for ticked tasks in `TasksScreen.tsx`!
- Do NOT use `as any`, `@ts-ignore`, `@ts-expect-error`, or `window.confirm`.

## Pre-Decided Design (Copy This Exactly)

### Pure Date Helper (in `src/domain/taskSnooze.ts` — zero DOM/React imports)
```ts
/** Adds whole calendar days to a YYYY-MM-DD local date string without UTC drift! */
export function addLocalIsoDays(baseIso: string, days: number): string;

/** Returns overdue incomplete tasks strictly matching `dueDateIso < todayIso`. */
export function listOverdueTasks<T extends { dueDateIso?: string; completed?: boolean }>(
  tasks: readonly T[],
  todayIso: string
): T[];
```
- **UTC guardrail:** Parse `YYYY-MM-DD` with `Number(y), Number(m) - 1, Number(d)` using local `new Date(y, m - 1, d)` and format back `YYYY-MM-DD` — NEVER use `new Date(iso).toISOString()` (shifts dates in US timezones!).
- Snooze base date rule: always push forward from **`todayIso`** (NOT from an old overdue date from 2 weeks ago!).
  - `Tomorrow` = `addLocalIsoDays(todayIso, 1)`
  - `+3d` = `addLocalIsoDays(todayIso, 3)`
  - `+1 wk` = `addLocalIsoDays(todayIso, 7)`

### Minimal UI in `TasksScreen.tsx`
1. On **incomplete** tasks where `dueDateIso && dueDateIso <= todayIso`:
   - Render a compact row of 3 pill buttons: `Tomorrow`, `+3d`, `+1 wk`.
   - Each updates the task's `dueDateIso` using the existing `onSaveTask` path (keep all other task fields intact!).
2. Above the overdue group (only visible when `overdueTasks.length >= 2`):
   - Add **`Push all overdue to Tomorrow (N)`** button.
   - Clicking opens a tiny inline confirm bar (NO `window.confirm`!) showing `"Move N overdue tasks to <readable Tomorrow>?"` with **`Move N tasks`** and **`Cancel`**.
   - Announce result with existing live status region (or `role="status"`): `"Moved N tasks to <date>."`

## Accessibility Checklist (Mandatory)
- Every snooze/batch button: `min-h-11` (`>= 44px` tall) for thumb tapping.
- Button `aria-label` includes task title so screen readers stay clear: e.g. `aria-label="Snooze <title> to tomorrow"`.
- Inline batch confirm uses `role="region"` with `Escape` canceling and focus moving safely to `Cancel`.
- No color-only signaling — overdue text already uses `"Overdue:"` prefix (`TasksScreen.tsx` line 95).
- Zero horizontal overflow at `360px` phone width (wrap snooze chips cleanly with `flex-wrap`).

## Guardrails & Verification
```bash
npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build
```
Visual check: at **360px** and **1280px**, create 2 overdue tasks, tap `+3d` on one, verify date moves from `todayIso` + 3 days, then tap `Push all overdue to Tomorrow` on remaining items. Confirm zero console errors.

## Report Back Format
Reply in 3–5 short lines: files changed, date-math test result, browser check result, `Verified: PASS/FAIL`, `Need from you:`.
