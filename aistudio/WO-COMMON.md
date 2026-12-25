# WO-COMMON — read once, part of every WO-01..20

Small-model work orders: all design decisions are pre-made in the WO. Don't redesign; if a decision is missing, stop (below).

## Token-sparing builder rules
- Read ONLY the WO's Read-first files/sections. Grep for symbols; don't read whole files, scan the repo, or re-read audits/reports/brainstorm files.
- Confirm Read-first paths exist (grep). If moved, follow the symbol; note new path in report.
- Reuse existing patterns/components/helpers named in the WO; no new abstractions, dependencies, or unrelated refactors.
- Batch edits per file; run targeted tests for touched areas first, then the WO's verify command once. Don't rerun passing suites.
- Compact status only: no file dumps, no restating the WO. Report format below.
- Stop conditions in the WO are hard stops: report and wait, don't improvise around them.

## Principles (override convenience)
Never cause data loss. Hand the keeper their choices (flag ambiguity, never silently guess/reinterpret). Sample animals are always sample. Weight: `9.5` decimal, `9#5` = 9 lb 5 oz. Decision-shaped unknowns → human queue (`src/domain/humanAttentionRegister.ts`), don't guess-fix.

## Never touch / never do
`src/main.tsx`, `src/App.tsx`, `index.html` (boot-entry lock); `node_modules/@askkim/offline-pwa-engine/` (pinned npm package, alpha.5 in A3-5, alpha.6 unpublished by policy — never edit, never bump pin); `AGENTS.md`, `GEMINI.md`, `.ai-studio-slim-meta.json`. No `as any`/`@ts-ignore`/`@ts-expect-error`, no `window.alert`/`window.confirm` (use app patterns). Land via merge train (`queue-*` branch) only; never Pedigree, never direct A3-5 main.

## A11y baseline (WO adds specifics)
Targets ≥44×44px; visible focus; labelled controls; status via `role="status"`/`aria-live="polite"`; no color-only state; no horizontal overflow at 360px; check phone + desktop widths, zero console errors.

## Report back (3–5 short lines)
Files changed; WO-specific check named in the WO; browser result (phone + desktop) if UI; `Verified: PASS` or `FAIL — <check>`; `Need from you:`.
