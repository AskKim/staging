# WO-COMMON (read once; part of every WO-01..20)
Design is pre-decided in the WO; don't redesign. Missing decision = stop/report.
Tokens: read ONLY Read-first files/sections; grep symbols, never read whole files/scan repo/re-read audits/brainstorm. Verify paths by grep; if moved follow symbol, note in report. Reuse named patterns; no new deps/abstractions/refactors. Batch edits per file; targeted tests first, WO verify command once; don't rerun passes. Compact status, no dumps/restating WO. WO stop conditions are hard stops.
Principles: never data loss; hand keeper choices, flag ambiguity, never silently guess; sample animals always sample; `9.5` decimal, `9#5`=9lb5oz. Unknowns→human queue `src/domain/humanAttentionRegister.ts`.
Never touch: `src/main.tsx`,`src/App.tsx`,`index.html`; engine package `node_modules/@askkim/offline-pwa-engine/` (pinned alpha.5; alpha.6 unpublished—never edit/bump); `AGENTS.md`,`GEMINI.md`,`.ai-studio-slim-meta.json`. No `as any`/`@ts-ignore`/`@ts-expect-error`/`window.alert|confirm`. Land `queue-*` merge train only; never Pedigree/direct main.
A11y: ≥44px targets, visible focus, labels, `role=status` announcements, no color-only state, no 360px overflow; phone+desktop, zero console errors.
Report 3–5 lines: files; WO-specific check; browser result if UI; `Verified: PASS|FAIL — <check>`; `Need from you:`.
