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

## Refusals counted from real `failed-*` status texts (2026-12-21)

**Window:** `failed-*` branches visible on `origin` at 2026-12-21T01:46Z whose branch-name
timestamp falls from 2026-12-20T01:45:00Z to 2026-12-21T01:45:00Z (24 hours). Read with
`git ls-remote --heads origin 'failed-*'` and the GitHub commit-status API for each tip. There were
**58 branches** (55 distinct SHAs; three branches share one SHA and two share another). Branches
auto-cleaned from `origin` before this read are not counted, so this is a lower bound.

**Per gate / stage, counted by branch:**

| Refusal | Branches | Cause read from the status text |
| --- | ---: | --- |
| `verify:bundle-budget` | 22 | **Something else: budget number.** 12 dev-preview precache overruns (4955–4958 KiB against the budget) and 10 keeper boot-closure overruns (1214–1238 KiB against 1213 KiB). Whether the branch added the weight or other chats' bytes did, the text does not say. |
| merge conflict | 21 | **Something else: merge / overlap.** 18 posted by `merge-train` (`conflict in <file>`), plus 3 branches with only a `queue-preflight` failure `preflight: merge conflict with origin/main`. Most name `docs/README.md`, `docs/agent/README.md`, `LIVE_DOCS.txt` or a shared rule/state page. |
| `verify:gates` → `verify:wire` | 6 | **Reads like a real defect in branch content.** The text names the inner gate but cuts the detail at 140 chars, so the exact rule is unknown. |
| `verify:gates` → `verify:merge-integrity` | 3 | **Unknown.** A merge-history check failed; the text does not say whether a merge dropped a file or hit a process edge. |
| `preflight:lint` | 1 | **Reads like a real defect in branch content** (`PREFLIGHT_LINT_FAILED (1 issues)`), detail cut. |
| push to main rejected | 1 | **Something else: flaky run** (GitHub `Internal Server Error`, request ID). |
| no `merge-train` status | 4 | **Unknown.** 2 branches have no status at all; 2 have a passing `queue-preflight` and no `merge-train` status. (The other 3 of the 7 status-less branches are the 3 preflight conflicts counted above.) |

Read plainly: **7 of 58** refusals name a branch-content rule and read like real defects
(`verify:wire` 6, `preflight:lint` 1); their detail is cut at 140 chars, so the exact rule is not in
the text. **3 of 58** (`verify:merge-integrity`) are unknown. **48 of 58** read as something else or
unknown: budget 22, conflict 21, flaky 1, no status 4.

**Every branch in the window, grouped:**

- `verify:bundle-budget` dev preview precache (12): `failed-1797733304232-41206474e`, `failed-1797739849375-0fb26a67d`, `failed-1797749211894-e9ed7426f`, `failed-1797749863135-5a330f759`, `failed-1797775449304-d634b8ab0`, `failed-1797777307245-ca155d2c5`, `failed-1797777701639-daaa4945e`, `failed-1797785144264-f22ca9b`, `failed-1797785538359-b5b9118`, `failed-1797799736118-fc3b65880`, `failed-1797805397707-6537ff7a0`, `failed-1797805764759-06e2e6392`.
- `verify:bundle-budget` keeper boot closure (10): `failed-1797740254916-fc0e845`, `failed-1797741986319-fc0e845-2`, `failed-1797742398173-fc0e845-3`, `failed-1797757116998-33208b2`, `failed-1797757574426-bad3bf144`, `failed-1797759285854-0cf0cd34a`, `failed-1797761946498-2f054209b`, `failed-1797782306865-705df77`, `failed-1797784464948-4a181fe`, `failed-1797812460657-5963952`.
- merge conflict, `merge-train` (18): `failed-1797739265077-2f5ca505c`, `failed-1797740308758-a66301060`, `failed-1797752255649-e83e845`, `failed-1797752783498-628c574`, `failed-1797753038858-9458dbc`, `failed-1797753752073-fe6cba2`, `failed-1797755971699-a04fa304c`, `failed-1797756519502-53f94caad`, `failed-1797759174863-db3b44c`, `failed-1797759261701-3c30c97`, `failed-1797760514332-d67bd56`, `failed-1797760858175-ef24de3c9`, `failed-1797761333890-55d303560`, `failed-1797772469759-8fbbfb5`, `failed-1797786362235-82cdb0bd8`, `failed-1797790415183-220edde7f`, `failed-1797809950343-97589a925`, `failed-1797816023022-ce6e580ff`.
- merge conflict, `queue-preflight` only (3): `failed-1797785816663-2a5de44`, `failed-1797805048302-42319d679`, `failed-1797812400000-d5a4dd078`.
- `verify:wire` (6): `failed-1797737865971-bbeca6ce9`, `failed-1797739624365-562508384`, `failed-1797761669077-edef170`, `failed-1797813049087-9c9699c`, `failed-1797813533294-9c9699c`, `failed-1797814764519-ccaf079`.
- `verify:merge-integrity` (3): `failed-1797739950000-923acac`, `failed-1797752055971-cee02a0`, `failed-1797774722349-4e59cdb`.
- `preflight:lint` (1): `failed-1797786730913-e55f80c`.
- push to main rejected (1): `failed-1797803839720-82b7034`.
- no `merge-train` status, cause unknown (4): `failed-1797736156137-f27b84a57`, `failed-1797755136191-98f0d71a3`, `failed-1797805549841-777c9676e`, `failed-1797813551440-235e0ea`.

## Are the expensive gates also the noisy ones? No

- The three most expensive gates in the timing table — `verify:extraction` (8.53 s), `lint`
  (4.23 s), `verify:audit-budget -- --build` (4.19 s) — had **0 refusals** in the 24-hour window.
- The noisiest items are **not in the 57-entry gate list** or are among its cheapest:
  `verify:bundle-budget` (22 refusals) is a separate Merge Train build step (`runBuildChecks`, about
  6 s warm per the 2026-12-20 audit; not in `scripts/gates.json`); merge conflict (21) is not a gate;
  `verify:wire` (6) costs 0.49 s inside `verify:gates`; `verify:merge-integrity` (3) is no longer in
  `scripts/gates.json` (it is the deep package-only audit); `preflight:lint` (1) is about 0.17 s.
- **What this changes for shape 15:** cutting seconds from small text gates does not cut the
  refusals. The cost of a red gate is mainly the branch rework and quarantine time, and that lands on
  budget numbers, merge overlap and one cheap wire check. A shape 15 proposal should weigh refusal
  count beside wall time, and the first target is the budget/conflict path, not the 57 small gates.

## Next job this revealed

The 22 `verify:bundle-budget` refusals are the largest single group, and `LANDING.md` says the train
measures the merged tree, which carries other chats' bytes. Take the recent refused branches and run
`verify:bundle-budget` on each branch alone on fresh `origin/main`: if a branch passes alone, its red
is train-tree context, not the branch, and the budget message should say so or the check should
measure the branch delta.

## Shared-tree test on five `verify:bundle-budget` refusals (2026-12-21)

The wall time and the noise live in different places: the three slowest gates had zero refusals,
and the half-second `verify:wire` caught six. This section stays separate from that finding and
tests the shared-tree theory on the budget refusals.

**Five of the 22 budget refusals, by branch timestamp:** the two oldest, the middle (11th of 22),
and the two newest:

| Branch | Time (UTC) | What the train status said | Branch tree alone | Branch merged on fresh `origin/main` |
| --- | --- | --- | --- | --- |
| `failed-1797733304232-41206474e` | 02:21 | dev preview precache 4960 KiB > 4955 KiB | **FAIL** — dev precache 4960 KiB > 4955 KiB (exit 1) | Merge conflict (deleted plan-run files). |
| `failed-1797739849375-0fb26a67d` | 04:10 | dev preview precache 4957 KiB > 4955 KiB | **PASS** — dev precache 4952 KiB ≤ 4955 KiB; keeper boot 1213 KiB ≤ 1213 KiB (exit 0) | Merge conflict (`NewTaskForm.tsx`). |
| `failed-1797761946498-2f054209b` | 10:19 | keeper boot closure 1216 KiB > 1213 KiB | **FAIL** — dev preview chunk count 116 > 115 (exit 1); dev preview fails before keeper is measured | Merge conflict (`tasksScreenPrint.ts`). |
| `failed-1797805764759-06e2e6392` | 22:29 | dev preview precache 4958 KiB > 4957 KiB | **FAIL** — dev precache 4958 KiB > 4957 KiB (exit 1) | Merge clean; **PASS** — dev precache 4957 KiB ≤ 4957 KiB; keeper boot 1212 KiB ≤ 1213 KiB. |
| `failed-1797812460657-5963952` | 00:21 | keeper boot closure 1215 KiB > 1213 KiB | **FAIL** — dev preview chunk count 117 > 115 (exit 1); dev preview fails before keeper is measured | Merge conflict (`speciesRecordBreakdown.ts`). |

**Method:** each failed branch tip was checked out in a temp git worktree with the repo's
`node_modules` linked, and `npm run verify:bundle-budget` was run unchanged (the same command the
Merge Train runs), then the worktree was removed. A second run merged each branch commit into fresh
`origin/main` `2aafddd7f` and ran the same command; four of the five merges conflict (listed above),
so the tip-alone run is the branch's own tree for those four. Branch tips are based on older `main`,
which is why two standalone runs fail a dev-preview chunk-count ceiling that newer `main` had
already handled.

**What the pattern means:** **2 of 5 pass alone** (branches 2 and 4) — for those the refusal came
from other branches' bytes on the merged train tree (branch 2 measured 5 KiB lower alone; branch 4
measured 1 KiB lower and passes on fresh `main`). **3 of 5 fail alone** (branches 1, 3 and 5): their
own trees are genuinely over a ceiling, though for branches 3 and 5 the first failing ceiling is the
dev-preview chunk count, not the keeper boot line the train refused. So the shared-tree theory holds
for part of the group, not all of it: most of the five still fail alone, and the check is right that
those trees are over. The honest fix is **not** a tighter ceiling.

**What I would change in the check's message:** name the context beside the number. The refusal line
already says direction, ceiling, measured value, overage and the biggest file; make it also say
"measured on the merged train tree with other queued branches" and that a branch alone can measure
lower. That stops a chat reading a 1–5 KiB overage as its own growth when branch 2 or branch 4
shows the tree contribution. Keep the ceilings and keep the check.
