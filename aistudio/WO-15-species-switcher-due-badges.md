# WO-15: Quick "Switch Species" Pill With Live Due-Today Badges

- **Brainstorm ID:** `#47` (Tier 1 Quick Win — #5 easiest in `brainstorm-challenge.md`)
- **Bucket:** `Now` (visible in keeper build — shell `ActiveSpeciesSwitcher` is `active`)
- **Target Model:** Small/fast coding model (all design decisions pre-made below)
- **Slices:** 1 small slice

## Goal
Show plain, accurate **due-today / overdue task counts** per species inside `ActiveSpeciesSwitcher` (e.g., `Rabbit — 3 due` or `Goat — 1 overdue`) plus a tiny summary indicator beside the dropdown so multi-species homesteaders immediately see which barn area needs attention first.

## Read First (ONLY these — do not scan the repo)
1. `src/components/ActiveSpeciesSwitcher.tsx` (full file, 109 lines — **NOTE:** it uses a native `<select>` dropdown, NOT buttons/pills!)
2. Grep `<ActiveSpeciesSwitcher` in `src/` to read ±25 lines of its caller (to pass optional task counts cleanly).

## Do NOT Touch
- `src/main.tsx`, `src/App.tsx`, `index.html`
- `node_modules/@askkim/offline-pwa-engine/`
- `AGENTS.md`, `GEMINI.md`, `.ai-studio-slim-meta.json`
- Do NOT replace the accessible native `<select>` with custom JS dropdown divs — enhance `<option>` labels + add a quiet inline count badge beside it!
- Do NOT include completed tasks in due/overdue counts!
- Do NOT use `as any`, `@ts-ignore`, `@ts-expect-error`.

## Pre-Decided Design (Copy This Exactly)

### Pure Counter Helper (`src/domain/speciesDueCounts.ts` — zero DOM/React imports)
```ts
export interface SpeciesDueSummary {
  dueToday: number;
  overdue: number;
  totalAttention: number; // dueToday + overdue
}
export function computeDueCountsBySpecies(
  tasks: ReadonlyArray<{ species?: string; dueDateIso?: string; completed?: boolean }>,
  todayIso: string
): Record<string, SpeciesDueSummary>;

export function formatSpeciesOptionLabel(speciesName: string, summary?: SpeciesDueSummary): string;
```
Label formatting rules (short, readable on `360px` phones!):
- `0` attention items → `"Rabbit"` (clean, zero noise!)
- Only due today → `"Rabbit (2 due)"`
- Only overdue → `"Goat (1 overdue)"`
- Both → `"Rabbit (1 overdue, 2 due)"`
- Match species case-insensitively and trimmed.

### Minimal Update to `ActiveSpeciesSwitcher.tsx`
- Add **optional** prop `dueCountsBySpecies?: Readonly<Record<string, SpeciesDueSummary>>` (backward-compatible so tests and other callers keep compiling untouched!).
- Render each `<option>` text via `formatSpeciesOptionLabel(sp.name, dueCountsBySpecies?.[sp.name])`.
- If **any OTHER species** has `totalAttention > 0`, show a compact quiet text note beside the switcher on desktop / below on narrow phone (e.g., `"Other species: 2 overdue"`).
- Compute `dueCountsBySpecies` in the caller with `useMemo` keyed on `[tasks, todayIso]`.

## Accessibility Checklist (Mandatory)
- Keep native `<select>` with its existing `<label>` — native keyboard & Android screen-reader support stays 100% intact.
- Tap target `min-h-11` (`>= 44px`).
- Never signal overdue with red color alone — always include the words `"overdue"` or `"due"`.
- `"Other species:"` summary uses readable `text-xs`/`text-sm` contrast (`>= 4.5:1`).
- Zero horizontal overflow at `360px` width (let long `<option>` labels wrap/truncate cleanly inside flex container).

## Guardrails & Verification
```bash
npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build
```
Visual check: at **360px** and **1280px**, create 1 overdue task in a second species and 1 due-today task in the active species; verify exact counts show inside the switcher and completed tasks drop off immediately.

## Report Back Format
Reply in 3–5 short lines: files changed, unit-test result, browser check result, `Verified: PASS/FAIL`, `Need from you:`.

## Robustness Addendum (Muse, 2026-12-25)

Before starting: confirm every Read-First path still exists (grep, don't assume); if a pointer moved, follow the symbol, note the new path in your report. Principles that override convenience: never cause data loss, hand the keeper their choices, sample animals are always sample, `9.5` is decimal / `9#5` is lb-oz. Decision-shaped unknowns go to the human queue (`src/domain/humanAttentionRegister.ts`) — don't guess-fix. Engine is a pinned npm package (alpha.5 in A3-5; alpha.6 unpublished by policy): never edit it or bump the pin. Land via merge train (`queue-*` branch) only; never Pedigree, never direct main.
- **Changed since creation:** performance batch landed — due counts computed in one pass over tasks, memoized; switcher must not add per-render herd scans. Species label matching: use species id where available, name match only as fallback (rename safety).
- **Edge cases:** species renamed (counts follow id); tasks with no species; overdue count at local-midnight boundary; long species names + counts at 360px (truncate name, never counts).
- **Acceptance:** [ ] completed excluded [ ] rename-safe [ ] native select retained [ ] zero-count = clean label.
- **Stop if:** caller doesn't own tasks — pass counts from nearest owner; don't fetch inside switcher.
