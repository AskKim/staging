# WO-13: Auto-Sequential Tattoo / Ear-Tag Numbering Helper

- **Brainstorm ID:** `#30` (Tier 1 Quick Win — #3 easiest in `brainstorm-challenge.md`)
- **Bucket:** `Now` (visible in keeper build — `AnimalEditorModal` & `BenchQuickAddModal` are `active`)
- **Target Model:** Small/fast coding model (all design decisions pre-made below)
- **Slices:** 2 tiny slices

## Goal
Store a simple optional ID pattern per species (e.g., `WC26-01`, prefix + 2-digit year + counter) and show a 1-tap **`Use next: WC26-04`** chip right beside the tattoo/ear-tag input in `AnimalEditorModal` and `BenchQuickAddModal` — automatically skipping IDs already used in that species!

## Read First (ONLY these — do not scan the repo)
1. `src/components/bench/BenchQuickAddModal.tsx` (lines 100–145 and search `setTattoo`)
2. `src/components/AnimalEditorModal.tsx` (search `findAllSpeciesDuplicateTattooPeers` or `tattoo` input — read ±30 lines only)

## Do NOT Touch
- `src/main.tsx`, `src/App.tsx`, `index.html`
- `node_modules/@askkim/offline-pwa-engine/`
- `AGENTS.md`, `GEMINI.md`, `.ai-studio-slim-meta.json`
- Do NOT auto-fill/overwrite a tattoo field if the keeper already typed something or is editing an existing animal!
- Do NOT share patterns or collision checks across species (strict species isolation!).
- Do NOT use `as any`, `@ts-ignore`, `@ts-expect-error`.

## Pre-Decided Design (Copy This Exactly)

### Pure Helper (`src/domain/sequentialTattooId.ts` — zero DOM/React imports)
```ts
export interface TattooPatternConfig {
  prefix: string;       // e.g. "WC" (max 10 chars, alphanumeric + hyphen)
  includeYear: boolean; // Appends 2-digit year, e.g. "26"
  separator: '-' | '';  // Default '-'
  minDigits: 2 | 3;     // Zero-pad counter, e.g. 01 or 001
}
export const DEFAULT_TATTOO_PATTERN_PREFIX = 'pedigree.tattooPattern.v1.'; // + speciesKey

export function formatTattooCandidate(config: TattooPatternConfig, yearFull: number, seq: number): string;
export function suggestNextAvailableTattoo(
  config: TattooPatternConfig,
  existingSpeciesTattoos: readonly string[],
  yearFull: number
): string;
```
Rules:
- Comparison against `existingSpeciesTattoos` is **case-insensitive** and trimmed (plus include archived animals of the same species so ear numbers aren't accidentally reused!).
- Start at `seq = 1`, scan forward safely up to `existing.length + 500` (cannot infinite-loop!).
- Example: prefix `WC`, `includeYear: true`, `separator: '-'`, `minDigits: 2`, existing `['WC26-01', 'WC26-02']` → returns `'WC26-03'`.
- Pure `localStorage` load/save helpers wrapped in `try/catch` returning `null` if user hasn't set a pattern yet (no forced default clutter!).

### Minimal UI in Both Add Modals
- Only when **creating a new animal** (not editing!) and `tattoo.trim() === ''`:
  - If a pattern exists for this species: show a quiet chip **`Use next: WC26-03`** + small **`Edit pattern`** link.
  - If no pattern exists yet: show a tiny **`Set ID pattern`** text button opening a compact 3-field inline row (`Prefix`, `Include 2-digit year`, `Digits 2/3`) + **`Save pattern`**.
- Tapping **`Use next`** fills the tattoo input — keeper still taps **Save**!

## Slices

### Slice A — Pure `sequentialTattooId.ts` + Unit Tests
1. Create `src/domain/sequentialTattooId.ts` + Vitest tests (skips used IDs including gaps & archived peers, case-insensitive, year formatting, empty prefix guard, loop safety).

### Slice B — Chip in `BenchQuickAddModal.tsx` & `AnimalEditorModal.tsx`
1. Create tiny shared component `src/components/common/NextTattooChip.tsx` (reused by both modals — zero duplication!).
2. Mount directly below the tattoo/ear-tag input in `BenchQuickAddModal.tsx` and `AnimalEditorModal.tsx` (new-animal mode only).

## Accessibility Checklist (Mandatory)
- **`Use next`** chip and inline controls: `min-h-11` (`>= 44px`).
- Inline pattern inputs have explicit `<label htmlFor>` elements.
- Announce *"Filled tattoo WC26-03"* via `role="status"` `aria-live="polite"`.
- Keep inline pattern editor collapsible and clean at `360px` phone width.

## Guardrails & Verification
```bash
npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build
```
Visual check: at **360px** and **1280px**, set pattern `AB` + year, tap `Use next`, save animal `AB26-01`, open Quick Add again, confirm chip suggests `AB26-02`.

## Report Back Format
Reply in 3–5 short lines: files changed, collision-test result, browser check result, `Verified: PASS/FAIL`, `Need from you:`.

## Robustness Addendum (Muse, 2026-12-25)

Before starting: confirm every Read-First path still exists (grep, don't assume); if a pointer moved, follow the symbol, note the new path in your report. Principles that override convenience: never cause data loss, hand the keeper their choices, sample animals are always sample, `9.5` is decimal / `9#5` is lb-oz. Decision-shaped unknowns go to the human queue (`src/domain/humanAttentionRegister.ts`) — don't guess-fix. Engine is a pinned npm package (alpha.5 in A3-5; alpha.6 unpublished by policy): never edit it or bump the pin. Land via merge train (`queue-*` branch) only; never Pedigree, never direct main.
- **Changed since creation:** sample animals are always sample — suggested tattoo must skip sample animals' tags too (collision on sample removal/reload), and duplicate-check peers include sample set. Same-name/identity namespacing: tattoo uniqueness is within species + tattoo namespace only.
- **Edge cases:** pattern prefix with regex/special chars (literal); year rollover Dec→Jan; gaps filled or skipped — pre-decided: next after max or first gap? State chosen rule in UI copy and test it; keeper edits suggested value (no re-suggest fight).
- **Acceptance:** [ ] archived + sample tags skipped [ ] case-insensitive [ ] never overwrites typed input [ ] loop cap proven.
- **Stop if:** duplicate-peer helper semantics differ — reuse it, don't write a second collision check.
