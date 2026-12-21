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

## Where a gate refusal is recorded today (read on `161336db5`)

`scripts/merge-train.ts` records a refusal in three places, all keyed on the incoming branch:

- **GitHub commit status** on the incoming SHA, written by `quarantineBranch` (lines 730–760):
  `{ sha: incomingSha, state: 'failure', context: 'merge-train', description: \`${failedBranch}: ${reason}\`.slice(0, 140) }`.
  GitHub stores `context`, `state`, `description`, `target_url` (null here), `created_at`. The `reason`
  comes from `runCheckSteps`: `"<step.label>: <first line matching FAIL|error|Error:|✕>"`, cut to 140 chars.
- **Quarantine branch** `failed-<id>` at the incoming SHA. The `DrainItemResult` fields are
  `branch`, `incomingSha`, `outcome` (`quarantined`), `failedBranch`, `reason`; `DrainSummary` holds
  `processed`, `landed`, `quarantined`, `lost`.
- **Run log and step summary**: the log prints `[merge-train] QUARANTINED <branch> -> <failedBranch> (<reason>)`
  and `[merge-train] NOT GREEN: quarantined <branch> as <failedBranch>: <reason>`; `GITHUB_STEP_SUMMARY`
  gets a markdown table `| Branch | Outcome | Target | Reason |` with the same reason text.
  `queue-preflight` can also fail on the same SHA with `preflight: [verify:gates] FAIL <gate>`.

Downstream, `scripts/report-failed-branches.ts` reads the `merge-train` failure description with
`extractFailedGate` and puts one `failedGate` cell per still-open `failed-*` branch on the
`failed-branch-cleanup` issue. Its regex matches only the first `verify:*` word, so a failure of an
inner gate is reported as `verify:gates`; the inner entry (`verify:wire`) sits only in free text.
There is no `cause` field and no file that tallies refusals.

**Real example (status API, 2026-12-21):** branch `queue-1797814764519-ccaf079`, SHA
`ccaf079d61eead76f5fde5f29b89f8b17afa0744`.
- `merge-train` status: `state: failure`, `created_at: 2026-12-21T01:00:41Z`,
  `description: "failed-1797814764519-ccaf079: verify:gates: [verify:gates] FAIL verify:wire"`.
- `queue-preflight` status on the same SHA at `2026-12-21T01:00:06Z`: `state: failure`,
  `description: "preflight: [verify:gates] FAIL verify:wire"`.
- Branch `failed-1797814764519-ccaf079` still points at that SHA.
- Another recent one: `failed-1797816023022-ce6e580ff` at `2026-12-21T01:21:37Z`,
  `description: "conflict in docs/V3_SHIPPABLE_SURFACE.md, docs/agent/V3_TAG.md"`.
In the three hours before 01:30Z there were 6 distinct failed branches: 2 budget overruns, 2
`verify:wire`, 2 conflicts.

## Smallest field set proposal

One record per refusal, with four fields:

| Field | Values | Filled by |
| --- | --- | --- |
| `gate` | inner gate or stage: `verify:wire`, `verify:bundle-budget`, `gen-preflight`, `merge-conflict`, `queue-preflight:verify:wire` | `scripts/merge-train.ts`, from the failing `step.label` or the inner `[verify:gates] FAIL <entry>` text |
| `cause` | `real-defect`, `stale-generated`, `merge-render`, `flaky`, `unknown` | the chat or person that rescues or deletes the `failed-*` branch; default `unknown` |
| `branch` + `sha` | the `queue-*` name and incoming SHA | already in `DrainItemResult` and the commit status; no new field needed |
| `refused_at` | UTC timestamp | GitHub status `created_at`; no new field needed |

Only two items are new: the **inner `gate`** (auto) and the **`cause`** label (manual). No machine can
fill `cause` when the red happens; only the person who sees the log or fixes the branch can tell a
stale generated file or a merge render from a real defect.

**Where the fields would sit, cheapest first:** the manual `cause` fits a fixed-shape line in the
rescuing chat's wire entry, next to the fix it already reports:
`RED: verify:wire | cause=stale-generated | branch=failed-1797814764519-ccaf079`. The automatic
`gate` fits the existing status description as a prefix after the branch name, so
`extractFailedGate` can read it without nested parsing.

## Is it worth the change?

**No new tally pipeline or file is worth building now.** The refusal count is small (6 in the recent
three hours), the existing commit status and daily failed-branch report already carry the gate name
in text, and changing `merge-train.ts` touches the critical landing path and its 140-character status
budget for data that a single `RED:` line per rescued branch can supply. The simpler habit is that
one `RED:` line in the wire entry; a reader can then count per gate and per cause with `grep`.

Two small code improvements are worth doing only when someone next touches those files:
1. `extractFailedGate` should return the inner gate (`verify:wire`) from
   `verify:gates: [verify:gates] FAIL verify:wire`, not `verify:gates`; add a unit test from the real
   status text above.
2. If `RED:` counts later show a gate red mostly from stale generated files, then put `gate=` at the
   front of the `merge-train` status description as the automatic half.

## Next job this revealed

`extractFailedGate` in `scripts/report-failed-branches.ts` reports `verify:gates` for every
`verify:gates` failure, so the one existing per-branch gate column cannot name the inner gate. A small
fix job should add a test with the real `ccaf079` description and make the cell name `verify:wire`,
using the `failed-*` branches already on GitHub as the fixture texts.
