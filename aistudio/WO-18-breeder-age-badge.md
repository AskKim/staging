# WO-18: Nestbox & Weaning "Age-Badge" Quick Glance on Every Card

- **Brainstorm ID:** `#65` (Tier 1 Quick Win — #8 easiest in `brainstorm-challenge.md`)
- **Bucket:** `Now` (visible in keeper build — `herd` & `bench` are `active`)
- **Target Model:** Small/fast coding model (all design decisions pre-made below)
- **Slices:** 1 small slice

## Goal
Format animal ages automatically in the exact unit breeders think in — **days** under 4 weeks (`18d`), **weeks** up to 6 months (`11w`), and **years/months** after (`1y 4m`) — on `HerdListCard` and `BenchScreen` so keepers stop doing mental calendar math!

## Read First (ONLY these — do not scan the repo)
1. `src/components/herd/HerdListCard.tsx` (lines 195–230 — where `rowSubtitle` is built!)
2. `src/components/BenchScreen.tsx` (search `dob` / `birthDate` / `age` — read ±25 lines only)

## Do NOT Touch
- `src/main.tsx`, `src/App.tsx`, `index.html`
- `node_modules/@askkim/offline-pwa-engine/`
- `AGENTS.md`, `GEMINI.md`, `.ai-studio-slim-meta.json`
- Do NOT break existing sorting/filtering logic or change stored DOB formats!
- Do NOT use `new Date(iso)` UTC parsing (shifts DOB by 1 day in US timezones!).
- Do NOT use `as any`, `@ts-ignore`, `@ts-expect-error`.

## Pre-Decided Design (Copy This Exactly)

### Pure Formatter (`src/domain/ageBadge.ts` — zero DOM/React imports)
```ts
export interface BreederAgeBadge {
  shortLabel: string;      // e.g. "18d", "11w", "1y 4m"
  spokenLabel: string;     // Screen-reader friendly! e.g. "18 days old", "11 weeks old", "1 year 4 months old"
  stageHint: 'nestbox' | 'junior' | 'adult' | 'senior';
}
export function formatBreederAgeBadge(
  dobIso: string | undefined | null,
  todayIso: string
): BreederAgeBadge | null;
```
Exact rules (using local `Y, M, D` calendar math!):
- Missing, malformed, or future DOB (`dobIso > todayIso`) → return `null` (never show `-3d`!).
- `0–27 days` → `shortLabel: "${days}d"`, `spokenLabel: "${days} day(s) old"`, `stageHint: 'nestbox'`.
- `28–182 days` (4 weeks to ~6 months) → `weeks = Math.floor(days / 7)`, `shortLabel: "${weeks}w"`, `spokenLabel: "${weeks} weeks old"`, `stageHint: 'junior'`.
- `183+ days`:
  - Compute calendar years + remaining months (clamped `>= 0`).
  - If `months === 0`: `"${years}y"` / `"${years} year(s) old"`.
  - Else: `"${years}y ${months}m"` / `"${years} year(s) ${months} month(s) old"`.
  - `stageHint: years >= 3 ? 'senior' : 'adult'`.

### Minimal UI Updates
1. `HerdListCard.tsx`: append compact badge pill (`shortLabel`) inside row metadata when `dobIso` yields a non-null badge (if deceased/archived, omit live aging or keep subtle with existing status text — check existing convention first!).
2. `BenchScreen.tsx`: display the same badge pill beside the active animal's header info.
3. Both render `aria-label={badge.spokenLabel}` and `title={badge.spokenLabel}` so screen readers say `"11 weeks old"` instead of `"11 double-u"`.

## Accessibility Checklist (Mandatory)
- Every short age pill MUST include `aria-label={badge.spokenLabel}` (never force screen readers to spell `"18d"` or `"1y 4m"`!).
- Minimum font size `text-xs` (`>= 12px`) with `>= 4.5:1` contrast (no `10px` micro-text!).
- Zero horizontal overflow at `360px` width on Herd cards and Bench header.

## Guardrails & Verification
```bash
npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build
```
Visual check: at **360px** and **1280px**, verify a 2-week kit shows `14d`, a 10-week junior shows `10w`, a 16-month adult shows `1y 4m`, and a blank DOB shows nothing cleanly.

## Report Back Format
Reply in 3–5 short lines: files changed, date-edge test result, browser check result, `Verified: PASS/FAIL`, `Need from you:`.

## Robustness Addendum (Muse, 2026-12-25)

Before starting: confirm every Read-First path still exists (grep, don't assume); if a pointer moved, follow the symbol, note the new path in your report. Principles that override convenience: never cause data loss, hand the keeper their choices, sample animals are always sample, `9.5` is decimal / `9#5` is lb-oz. Decision-shaped unknowns go to the human queue (`src/domain/humanAttentionRegister.ts`) — don't guess-fix. Engine is a pinned npm package (alpha.5 in A3-5; alpha.6 unpublished by policy): never edit it or bump the pin. Land via merge train (`queue-*` branch) only; never Pedigree, never direct main.
- **Changed since creation:** date fixes landed — age math on calendar days (UTC-normalized), impossible DOB returns null; species stage thresholds: nestbox/weaning ages differ per species (rabbit 28/42 etc.) — stageHint must use species parameters if available, else label hint as generic, never rabbit defaults for goats.
- **Edge cases:** DOB today (0d), birthday boundary, leap-day DOB, deceased animal age frozen at death if death date known (else omit badge); estimated DOB flagged as estimate if the record carries that flag.
- **Acceptance:** [ ] timezone/DST tests [ ] future/malformed → null [ ] spoken label always [ ] no layout shift at 360px.
- **Stop if:** species parameters not reachable from card — ship age label without stageHint, report.
