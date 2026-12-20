# MANIFEST — PLANS-RUN-DROP-1, drop the plan queue from A3-5

Defect: `PLANS-RUN-DROP-1`. Ruled by Kim on 2026-12-19, written down by Bea in the chat box at 6:50pm and 7:15pm.
Owner: Dana (Buffy D). Lands in `AskKim/A3-5` only, through the Merge Train.
Base: A3-5 `main` at `bd2cc681b`. Staging `main` at `43d3786`.

## What this does

A3-5 holds no work-order plans any more. The plans live in `AskKim/staging` `plans/` as plain history docs
under Bo. This packet removes the plan tools, the queue render, the Admin Run plan counts and the
plans-check workflow, so no landing can write a plan page back to zero.

## The patch

The whole change is one commit in Dana's clone (`3eebe33a5`) and one patch file, sent with the brief.
It applies on `bd2cc681b` with `git apply`. It deletes 23 files and edits 18. No file content is
retyped here, so nothing in the packet can drift from the change.

Deleted (23):

- `.github/workflows/plans-check.yml`
- `docs/plans/README.md`, `docs/plans/claims/README.md`
- `scripts/plan-run-summary.ts`, `scripts/remaining-work.ts`, `scripts/verify-plans.ts`,
  `scripts/verify-plan-freshness.ts`, `scripts/plans-list.ts`, `scripts/plans-sync.ts`,
  `scripts/plan-claim.ts`, `scripts/plan-activity.ts`, `scripts/plan-freshness-report.ts`,
  `scripts/lib/plans-root.ts`, `scripts/legacy-plan-files.json`
- `src/app/adminPlanRunSummary.ts`, `src/app/__tests__/adminPlanRunSummary.test.ts`
- `src/domain/planClaims.ts`, `src/domain/planSummary.ts`
- `src/domain/__tests__/planClaimScript.test.ts`, `planClaims.test.ts`, `planOwnerRows.test.ts`,
  `verifyPlansStaging.test.ts`, `verifyPlanFreshnessReport.test.ts`, `verifyPlanFreshnessStaging.test.ts`

Edited (18): `package.json`, `scripts/post-git-merge.sh`, `scripts/check-generated-files.ts`,
`.github/workflows/ci.yml`, `.github/workflows/generated-files-check.yml`, `scripts/gates.json`,
`scripts/start-here.ts`, `scripts/lib/start-here.ts`, `scripts/verify-human-register.ts`,
`src/components/RunPage.tsx`, `src/components/AdminScreen.tsx`, `src/app/__tests__/startHere.test.ts`,
`src/components/__tests__/adminScreen.render.test.tsx`, `src/domain/__tests__/generatedFilesCheck.test.ts`,
`scripts/README.md`, `src/app/README.md`, `src/domain/README.md`, `docs/decisions/decisions.json`,
`docs/agent/LIVE_DOCS.txt`.

After the patch, the three renders are rebuilt and committed with it:

```
npm ci
npx tsx scripts/verify-inventory.ts --write   # drops the adminPlanRunSummary.ts bullet
npm run workflows:write                        # plans-check.yml is gone
npm run knowledge:write                        # 113 decisions, smaller src/app
npx tsx scripts/list-modules.ts --write
npm run regen:agent-config
npm run rules:load
```

## What the patch does, in words

1. Hook: no plan render, no plan-claim reconcile and no plans-folder lookup. One comment says why:
the plans live in staging and this repo holds only the ideas backlog.
2. `check-generated-files.ts`: the `verify:remaining-work` and `adminPlanRunSummary.test.ts` checks go.
3. `package.json`: `plans:claim`, `plans:index`, `plans:list`, `plans:sync`, `plan-run-summary`,
`verify:plans`, `verify:plan-freshness` and `verify:remaining-work` go with their scripts.
4. `ci.yml` and `gates.json`: the `verify:remaining-work` line goes from both.
5. Run page: a short note only. No plan import, no count card, no plan table. Admin's Project state
card loses its four plan tiles and its count paragraph and keeps the rules card, the owner rows and
the permissions page.
6. `start-here.ts` and its library: no plans section in the report; no claim arithmetic.
7. `verify-human-register.ts`: no plans-root resolver. The register cites no plan file, so nothing else
changed there.
8. `decisions.json`: one new record, `2026-12-19-plans-leave-a3-5`, and three old plan records marked
superseded by it (their invariant text stays as history).
9. READMEs: the rows for the deleted scripts go, so `audit:docs -- --check` is clean.

## Checks, run in the clone on this exact tree

| Check | Result |
| --- | --- |
| `npx tsc --noEmit -p tsconfig.json` | clean |
| `npm run lint` | clean |
| `npx vitest run src/app` | 445 passed |
| `npx vitest run src/components` | 2923 passed, 250 files |
| `npx vitest run src/domain` | 2515 passed |
| `npm run verify:decisions` | PASS — 113 decisions |
| `npm run verify:knowledge-base` | PASS |
| `npm run verify:human-register` | PASS — 66 rows, 104 anchors |
| `npm run audit:docs -- --check` | 0 findings |
| `npm run verify:live-docs` | PASS — 142 pages |
| `npm run verify:inventory` | PASS — 363 files |
| `npm run build` | OK, 125 precache entries |

Run the same list again after the patch lands. The train's own hook must print no plan step.

## What stays, and why

- `docs/plans/suggestions-backlog.md`: Kim's idea list. The app bundles it and shows it on the
Suggestions Backlog screen. Its header forbids moving it. The staging copy at
`plans/suggestions-backlog.md` is a spare and is left alone.
- `docs/agent/state/REMAINING_WORK.md`: kept, now frozen at 0 open plan files, which is true for this
repo. `verify-poll-list.ts` names it in the poll rule text, so deleting it would fail that check.
- `scripts/orphan-docs-retired-cards.ts`: still reads `docs/plans/claims/*.json`. Bo's call, as Bea said.
- `.gitattributes` (`merge=ours` for the two removed renders) and the `merge-integrity.json` ignore
lines: inert now. Left as they are; removing them is a separate call.

## For Bea: pages that still teach the plan tools

These pages name commands this packet removes. They are rule or mission pages, so the packet does not
touch them:

- `docs/agent/rules/PLAN_LIFECYCLE.md` and `docs/agent/rules/WORK_ORDER_PROTOCOL.md` (the two rule
pages the retired decisions point at)
- `docs/agent/rules/LANDING.md`, `docs/agent/rules/AI_STUDIO_FAST_BOOT.md`,
  `docs/agent/rules/ENGINE_DIGEST.md`, `docs/agent/rules/SWEEP_RULED_OUT_AND_PHASES.md`
- `docs/AGENT_RULES_GENERATED_FILES.md`, `docs/README.md`, `docs/MISSION_GOALS.md`

Tell me which way you want the wording and I will write one follow-up packet for all of them.

## Wire line

`dana: dropped the A3-5 plan queue (PLANS-RUN-DROP-1) — plan tools, queue render, Admin Run plan
counts and plans-check workflow removed; plans stay in AskKim/staging and the ideas backlog stays put;
no plan render can run here again. Docs: the plan tools left, so rule pages are next, by Bea.`
