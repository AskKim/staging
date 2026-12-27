# Full sweep 2026-12-27 — unresolved findings report

Written 2026-12-27 00:30 by Buffy from the freebuff full sweep (minus coverage) of `AskKim/A3-5`
at `aa5ae6d1e` (`origin/main`, 0.1.0-alpha.4), branch
`freebuff/7d050cba209dce268691e522`, Node 22.22.0.

Work order: `plans/workorder-full-sweep-findings-2026-12-27.yaml` (id `SWEEP-2026-12-27`).

## Run result

- 26 sweep steps completed (Phase A 15/15, Phase B 11/11); 5 release-track steps not run.
- Wart totals: CRIT 0, HIGH 12, MED 16, LOW 22, INFO 15.
- Gates: `npm ci`, lint, `lint:code`, `preflight:lint`, `gen-preflight --check`,
  `verify:versions`, `verify:module-hidability`, 30/31 `verify:gates`, `npm run build`,
  `verify:chunks`, `verify:hidden-boot`, `verify:hidden-omission`, `verify:bundle-budget`,
  `verify:indexability`, `verify:syntax-floor`, `verify:reflow-browser`, subpath build,
  `verify:site-identity --base=/A3-5/` all PASS. The one red gate is `verify:extraction` on
  Node 22 (`verify:gates` 30/31); it passes on Node 24.22.1.
- Reports: `prompts/preflight/uni/reports/` (26 step reports, `_triage.md`, `final-report.md`).
- Full narrative, ELI5 lines and state left behind: the Full Sweep Report artifact and
  Scorecard Report artifact of chat `7d050cba209dce268691e522`.

## Findings carried to the work order

### Fixed or closed by decision — NOT on the order

Disabled-control contrast rows (rulings), small homepage arrows
(`2026-12-26-home-up-down-arrows-stay-small`), action tag pins
(`2026-12-09-no-action-sha-pinning`), warm-palette contrast suspension
(`2026-12-24-restore-alpha-1-warm-palette-and-picker`), RESCUE-OFFLINE-73 rows 2 and 3
(`19aa7288e`/`8fd765a32`, `3abbda152`/`4dbc65905`), OFFLINE-FAVICON-1, HOME-UPDATE-READY-TWICE-1,
RESIZE-200-1 (`2dc63a709`/`78eaa2a80`), Import/Export walk row 7, Settings walk rows 12/13 by
ruling and 17-20 fixed in `4bdd9be80`, and the preflight lint run-state items cleared during
logging.

### Open — mapped to rows

| Row in work order | Sev | Finding | Source |
| --- | --- | --- | --- |
| R1 | HIGH | `verify:extraction` red on Node 22: engine `archiveAndCsvUtils.ts:136` CP1252 decoder depends on runtime; bump engine pin after fix. LOW: `EXTRACTION_INVENTORY.md` says 61 engine files, lists 62 | modularity-audit |
| R2 | HIGH/MED | `verify:sweep-parity` absent (6 docs cite it); `verify:contract` and `verify:agent-config` cited but absent; `verify:coverage` has `continue-on-error: true` in CI | ci-setup |
| R3 | HIGH×3 | Rule-file enforcement gate gone (`78c9839bf`); 8 cited npm commands absent; digest primers lack wire-claim protocol. WARN: AGENTS.md 21,393 B (89.1%), GEMINI read set >60 KB, stale stamps/reading map/structure.txt, Aider auto-lint decision | agent-optimization-audit |
| R4 | HIGH | THREAT_MODEL §4 omits 16 reference-link hosts; §5 line ref drifted to `desktop-print.js:426`; dormant jsDelivr fallback in `public/ocr/worker.min.js` | hardening-setup, hardening-audit |
| R5 | HIGH | iOS WKWebView without native storage bridge falls back to `WebSqliteAdapter` at `pedigreeAppWiring.ts:264-281`; pinned test `pedigreeAppWiringRefusals.test.ts:407-443`. LOW: upgrade row unverified; vault/TalkBack owner rows | platform-audit |
| R6 | HIGH/MED | `sf-d` survives factory wipe on unprefixed deployment (`storageProtection.ts:58,81-84,97-106`, `factoryWipe.ts:75-81`). Rulesets lack required PR review/status checks (human-only). Vault plaintext owner row; secret-scanning/Dependabot/actions/env reads 401; APK cert fingerprint blocked | data-lifecycle, security-baseline |
| R7 | HIGH | Search Console/Bing verification and sitemap submission not done (owner `account-verification-strings`) | crawl-audit |
| R8 | MED | Notices list `lucide-react 1.89.0` vs lockfile 1.96.0; missing SPDX on `src/main.tsx`, `DeveloperRescueLink.tsx`, `deploy-pages.yml`, `release.yml` | attribution-audit |
| R9 | HIGH×3 | `useWorkspaceStore.ts:172-1486` 1,315-line function; `HerdScreen.tsx` 1,918 lines/17 effects; boot-locked `App.tsx` 1,716 lines/15 effects | spaghetti-audit |
| R10 | MED×8 LOW×5 | 49 files >1,000 lines; 133 `.tsx` >300 lines; 23 functions >300 lines; 3 copies of 19-field outcome patch; CRM picker copy; diagnostics copies; ImportExportHub 10-module coupling; dead `HomeSummaryStrip.tsx`; LOW copied blocks/unused interfaces/dead export; `formatKeeperBreedingStatus` 5 copies | spaghetti-audit, reusability-audit |
| R11 | WARN | Stale boot allowlist and loose chunk ceilings; 7 hidden content modules still ship code, 2 unused stubs; 8 `?route=` screens unmeasured, 16 hidden routes not in a11y baseline | Phase 1 verify:chunks, verify:hidden-omission, reflow-browser |
| R12 | MED | Merge Train red twice on this SHA (`52062901227`, `52063186198`, logs 403); no blocking external-URL/gzip gate; perf baseline/info only; memory code-path only | ci-guide, memory-audit |
| R13 | HIGH×4 | O1 offline static pages (tracked: `workorder-offline-static-pages-2026-12-26.yaml`, blocked on precache ceiling); O2 RESCUE-OFFLINE-73-1 Admin blank (tracked: `workorder-rescue-offline-73-fixes.yaml`, waits on Kim); O3 `NET-ROW-72-1` sync outbox shows 0; O4 `NET-ROW-77-1/2/3`; O5 `NET-ROW-77` rows 9/13 and `OFFLINE-SW-BROWSER-UPDATE-1` | docs/agent/findings/*, update-chain-71 |
| R14 | MED | Import/Export walk rows 1,2,3,5,6,8; Settings/Developer rows 14,15,16,21 + 71 under-44 px controls; Setup rows 4,20 + under-44 px list; 200% zoom walk owed (row 4 Import/Export waits on Kim) | staging workchat walks |

## What could not run

Coverage (skipped by request); release-track steps `release-check-p1`, `ver-update`,
`release-check-p2`, `release-recovery`, `release-plan` (outside a release cut); Android APK /
release certificate (no JDK 17/Android SDK); real-device rows (`device-real-device-smoke`);
16 hidden routes in a11y baseline and 8 `?route=` screens in reflow; 200% zoom walk; GitHub
security settings reads (401); Merge Train failure logs (403 without token).
