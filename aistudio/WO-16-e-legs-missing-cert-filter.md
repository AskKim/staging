# WO-16: E-Legs "Missing Certificate Photo" & "Missing Cert #" Quick Filter

- **Brainstorm ID:** `#61` (Tier 1 Quick Win — #6 easiest in `brainstorm-challenge.md`)
- **Bucket:** `Later` (`e-legs` module is currently **hidden** in `src/app/contentPluginManifest.ts`)
- **Target Model:** Small/fast coding model (all design decisions pre-made below)
- **Slices:** 1 small slice

## Goal
Add two tiny filter chips on `ELegsScreen` — **`Missing Photo`** and **`Missing Cert #`** (plus **`All`**) — so exhibitors can catch incomplete championship proof before a submission deadline without opening every leg row individually.

## Read First (ONLY these — do not scan the repo)
1. `src/components/ELegsScreen.tsx` (lines 1–60 and search where `eLegAttachments` / leg rows are rendered)

## Do NOT Touch
- `src/main.tsx`, `src/App.tsx`, `index.html`
- `src/app/contentPluginManifest.ts` / `src/app/moduleHiderIds.ts` (**DO NOT flip `e-legs` to `active`!** Test in `npm run dev` or `build:audit` only.)
- `node_modules/@askkim/offline-pwa-engine/`
- `AGENTS.md`, `GEMINI.md`, `.ai-studio-slim-meta.json`
- Do NOT rewrite `src/domain/showResults.ts` or change how `effectiveLegs` is calculated!
- Do NOT use `as any`, `@ts-ignore`, `@ts-expect-error`.

## Pre-Decided Design (Copy This Exactly)

### Pure Filter Logic (`eLegFilterMode` inside `ELegsScreen.tsx` or tiny helper `src/domain/eLegFilters.ts`)
```ts
export type ELegVaultFilter = 'all' | 'missing-photo' | 'missing-cert';
export interface ELegCheckable {
  certificateNumber?: string | null;
  hasPhoto: boolean;
}
export function matchesELegVaultFilter(item: ELegCheckable, mode: ELegVaultFilter): boolean {
  if (mode === 'missing-photo') return !item.hasPhoto;
  if (mode === 'missing-cert') return !(item.certificateNumber ?? '').trim();
  return true;
}
```
- Render 3 filter chips above the existing E-Legs list/vault with live counts:
  - `All (N)`
  - `Missing Photo (M)`
  - `Missing Cert # (K)`
- If a filter returns `0` matches, show a calm empty state:
  - For `missing-photo`: *"All logged legs have a certificate photo attached."*
  - For `missing-cert`: *"All logged legs have a certificate number."*
  - Include a 1-tap **`Show all`** button.

## Accessibility Checklist (Mandatory)
- Filter group uses `role="group"` with `aria-label="Filter legs by missing details"`.
- Each chip: `min-h-11` (`>= 44px`), `aria-pressed={active}` + visible border/checkmark (never color alone).
- Live count announcement on filter change via `role="status"` `aria-live="polite"`.
- Zero horizontal overflow at `360px` phone width (`flex-wrap`).

## Guardrails & Verification
```bash
npm run verify:fast && npm run verify:a11y-targets && npm run verify:hidden-omission && npm run verify:layers && npm run build
```
Visual check (with `e-legs` visible in dev/audit build only — confirm `e-legs` remains **hidden** in keeper build!): at **360px** and **1280px**, verify all 3 chips filter accurately and show the right counts and empty state.

## Report Back Format
Reply in 3–5 short lines: files changed, confirmation `e-legs` stays `hidden`, browser check result, `Verified: PASS/FAIL`, `Need from you:`.

## Robustness Addendum (Muse, 2026-12-25)

Before starting: confirm every Read-First path still exists (grep, don't assume); if a pointer moved, follow the symbol, note the new path in your report. Principles that override convenience: never cause data loss, hand the keeper their choices, sample animals are always sample, `9.5` is decimal / `9#5` is lb-oz. Decision-shaped unknowns go to the human queue (`src/domain/humanAttentionRegister.ts`) — don't guess-fix. Engine is a pinned npm package (alpha.5 in A3-5; alpha.6 unpublished by policy): never edit it or bump the pin. Land via merge train (`queue-*` branch) only; never Pedigree, never direct main.
- **Changed since creation:** e-legs still hidden (verify manifest first — if unhidden since, update bucket note, still don't flip it yourself). Cert-photo presence must use post-fix attachment integrity (mime/magic checks landed) — a refused/corrupt attachment counts as missing, labelled why.
- **Edge cases:** leg with cert # but photo on another leg of same animal (per-leg, not per-animal); whitespace-only cert # counts missing; filter counts update after editing a leg without reload.
- **Acceptance:** [ ] counts match list [ ] empty states calm [ ] manifest untouched [ ] aria-pressed + live count.
- **Stop if:** attachment model changed — map 'has photo' from current type, don't add a parallel flag.
