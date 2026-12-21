# Standing check costs — shape 15 look note — 2026-12-21

**Job:** shape 15 of `AskKim/buffy` `agent/IDLE_WORK_SHAPES.md`: "The most expensive standing
checks: what each protects, and which protects nothing. Done when a removal is proposed with its
evidence."
**Base:** `AskKim/A3-5` `origin/main` `161336db5` (2026-12-21 01:14 UTC), warm `node_modules`, 4-worker gate run.
**Scope:** look only. No gate, script, workflow, test or app source changed.
**Where this file sits:** the shapes page names no path for look notes, and `AskKim/staging`
`staging/README.md` names `staging/<job>/` for staging packets. This is one look note, not a packet,
so it sits at `agent-notes/` as the chat asked.

## Ranking the 57 entries in `scripts/gates.json`

Labels are from the C2 inventory in `AskKim/A3-5` `docs/agent/rules/MEASURING.md` § "Which gates
decide from the build, and which read text".

**Top three by time (standalone, then inside a 4-worker `verify:gates` run):**

| Gate | Standalone | Inside `verify:gates` | Label | What it protects if removed |
| --- | ---: | ---: | --- | --- |
| `verify:extraction` | 8.53 s | 17.62 s | build-derived | Copies engine, features and utils to a temp tree, compiles and runs their tests alone. If removed, an engine test or import that secretly needs the app can land; the app tree hides it. Real fact; keep. |
| `lint` | 4.23 s | 11.92 s | config-loaded | `tsc --noEmit` over the app. Vite's real build strips types without typechecking, so a type error can ship and break a screen. Real keeper risk; keep. |
| `verify:audit-budget -- --build` | 4.19 s | 5.58 s | build-derived | Builds the release and all-modules trees and checks total JS ceilings. If removed, all-modules weight creeps without a red. Real budget fact; keep. |

Whole `verify:gates` run measured **21.57 s** (a second 4-worker run measured 24.95 s). The wall
time follows `verify:extraction`; removing any small gate saves only a fraction of its own time.

**Suspects below the top three — text-with-a-reason or docs-only gates:**

| Gate | Standalone / contended | Label | Non-defect failure record |
| --- | ---: | --- | --- |
| `verify:naming` | 4.02 s contended (3 scripts) | text-with-a-reason | No false-red record found. It checks shipped source words and file names; keep. |
| `verify:memory` | 3.67 s contended | config + build + text | Real memory budget fact plus a real test run; keep. |
| `verify:import-plain-sentences` | 3.29 s contended | build-derived | Real test of keeper-facing sentences; keep. |
| `verify:knowledge-base` | 1.16 s / 3.19 s | not a shipped fact | Went red twice on `main` on 2026-12-03 for a merge/render cause, not a defect (`docs/agent/rules/SWEEP_RULED_OUT_AND_PHASES.md`). Fails after code edits until `npm run knowledge:write`; that string appears in 13 wire entries, and the ledger work hit it. **Removal candidate.** |
| `verify:live-docs` | 1.02 s / 1.69 s | not a shipped fact | Path/name only. Guards the docs policy, no keeper impact; under 2 s, so not worth a removal this turn. |
| `verify:dual-audience` | 0.67 s contended | text-with-a-reason | Checks the PART 1 / PART 2 header convention; nothing a keeper hits, but under 1 s; keep. |
| `verify:agent-config` | 0.44 s contended | not a shipped fact | 21 wire mentions; fails when the rules receipt is stale (4 mentions of `rules:load`). Under 1 s and already runs in CI and the daily monitor; keep. |
| `verify:decisions` | 0.51 s contended | text-with-a-reason | Checks `requiredSubstrings`/`forbiddenSubstrings` on named files; a literal-text suspect from the C2 inventory. No false-red record found; 0.5 s; keep and watch. |

## Removal proposed (one)

**Remove `verify:knowledge-base` from the landing gate list (`scripts/gates.json`).**

- **What it reads:** imports the real module and route registries; reads `docs/decisions/decisions.json`,
  knowledge chapters and route source; compares the render `KNOWLEDGE_BASE.md` (150,484 B).
- **What would slip past:** `KNOWLEDGE_BASE.md` can go stale after a module or route change until
  someone runs `npm run knowledge:write`. Nothing a keeper can hit: the file is an agent lookup map
  (not imported by `src/`, `index.html` or `vite.config.ts`, not bundled).
- **Measured cost:** 1.16 s standalone, 3.19 s inside the 4-worker run (8th longest of 57). Wall
  saving is small (about a second at most) because `verify:extraction` sets the tail; the gain is
  taking a docs-only regeneration failure off every landing and release gate run.
- **Cheapest check that still catches it:** one already exists. `scripts/check-generated-files.ts`
  lists `verify:knowledge-base` in `GENERATED_CHECKS`, run daily by
  `.github/workflows/generated-files-check.yml` (report-only rolling issue); `.github/workflows/ci.yml`
  also runs it on non-docs pushes and PRs. `scripts/post-git-merge.sh` still renders `KNOWLEDGE_BASE.md`
  on merge.
- **Landing note for whoever takes it:** `verify:sweep-parity` fails if CI runs a gate the `verify`
  chain does not, so the same change must also drop the `Verify the knowledge base matches the code`
  step in `.github/workflows/ci.yml` (or add a declared CI-only exception to
  `scripts/verify-sweep-parity.ts`), then re-run `npm run verify:sweep-parity` and `npm run verify:gates`.

No other gate is proposed for removal. Every remaining gate has a stated fact it protects, and the
ones that protect no keeper fact cost under 2 s each.

## Commands run

- `node /tmp/time-gates.mjs` — ran all 57 entries with 4 workers (`npm run --silent`), exit 0 each,
  total 24,949 ms. Numbers in the tables come from that run and the standalone reruns.
- Standalone: `npm run --silent verify:extraction` 8,532 ms; `lint` 4,234 ms;
  `verify:audit-budget -- --build` 4,190 ms; `verify:knowledge-base` 1,157 ms;
  `verify:live-docs` 1,022 ms; all exit 0.
- `npm run --silent verify:gates` — 21,567 ms, exit 0, PASS (coverage floor not run).
- Record search: `grep` over `docs/agent/team/wire/*.md`, `docs/agent/findings/` and
  `docs/agent/state/` for gate names with failure words; counts in the table (`knowledge:write` 13,
  `verify:knowledge-base` 17, `verify:agent-config` 21, `verify:live-docs` 10, `verify:dual-audience` 5).

## Next job this revealed

The repo keeps no tally of why a gate went red on past landings, so "fails often for a non-defect
reason" is counted from prose mentions in wire entries and findings, not measured. Add a per-gate
failure-cause tally to the Merge Train landing log (or a small append-only file the next shape 15
run can read), so the next ranking uses counts instead of grep.
