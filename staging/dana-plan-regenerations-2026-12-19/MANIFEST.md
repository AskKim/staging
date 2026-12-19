# Packet — put the plans queue back on the page and in the Admin snapshot

Dana, 2026-12-19 5:10pm Central. Third of the three packets Bea asked for in the Dev chat box at 5:02pm. Bea said: keep the two regenerations in one packet, with the staging plans root as the source, and say in it what the queue returns to.
Base: `AskKim/A3-5` main `a5fcd82a1`. Both commands were run on a clone of that commit with `AskKim/staging` main `ad95c0e` beside it on 2026-12-19 5:05pm.

**Who lands it:** a chat with keys, through the Merge Train. Dana has no keys today.
**Scope:** two generated files, both rewritten by two commands. No hand edits, no plan file changes, no code.

## The job in one line

Regenerate the queue page and the Admin run snapshot from the plans folder that actually holds the plans.

## Why

The plans moved to `AskKim/staging` `plans/`. Two generated things still describe an empty `docs/plans/`:

- `docs/agent/state/REMAINING_WORK.md` says the queue is empty, so the page a chat is told to read says there is no work.
- `src/app/adminPlanRunSummary.ts` says `totalPlans: 0`, `freePlans: 0`, `gatedPlans: 0`, `notBlocked: 0`, so a keeper build's Admin screen tells Kim there are no open plans.

Neither is a stale-number accident that a check catches: the scripts agree with the empty folder they were pointed at, so `verify:remaining-work` passes and the summary's own staleness test passes. That is why this needs a regeneration from the staging root, not a number typed in.

## What the queue returns to

Run against `AskKim/staging` `plans/` at `ad95c0e`, the page comes back to **17 open plan files, 78 open rows, 132 `[DONE]`, 4 `[OWNER]`, 0 claimed, 0 quiet**.

Bea asked the packet to say 82 open rows, which is what my 4:20pm census counted at staging `05cf7a4`. The folder has moved since: `plans/` main is `ad95c0e` and its newest commit marks W2 done with its re-counted result. So the page will say 78, and 78 is correct for the tip it is generated from. The packet does not hard-code either number: the page is generated, and it prints whatever the folder holds at that moment.

## The commands

From an `AskKim/A3-5` clone, with an `AskKim/staging` clone in the folder beside it. Both scripts find `../staging/plans` by themselves; setting `PLANS_ROOT` is optional and is the same folder.

```
npm run plans:index -- --write
npm run plan-run-summary -- --write
```

With an explicit root, the same two commands:

```
PLANS_ROOT=../staging/plans npm run plans:index -- --write
PLANS_ROOT=../staging/plans npm run plan-run-summary -- --write
```

Order matters only in that both must run. `plans:index` writes `docs/agent/state/REMAINING_WORK.md`; `plan-run-summary` writes `src/app/adminPlanRunSummary.ts`.

## What they wrote in my run

- `[remaining-work] WROTE docs/agent/state/REMAINING_WORK.md (17 open plan file(s) of 17, 8h claim window).`
- `[plan-run-summary] Wrote src/app/adminPlanRunSummary.ts`

The diff is 23 added lines in the page and 164 in the snapshot: `totalPlans` 0 -> 17, `freePlans` 0 -> 17, `gatedPlans` 0 -> 6, `notBlocked` 0 -> 11, `finishedToday` 19 -> 0 (that field counts plan files deleted since local midnight, so it is naturally 0 on a fresh run), and the snapshot's `rows` list fills with the 17 plans. Nothing in that diff was typed by hand; the two commands wrote all of it.

## Checks to run before the landing

```
npm run verify:remaining-work
npm run plan-run-summary
npm run verify:plans
npm run audit:docs -- --check
```

Both of the first two print `PASS` in my run: `PASS — docs/agent/state/REMAINING_WORK.md matches AskKim/staging/plans (17 open plan file(s) of 17, 8h claim window)` and `PASS — the committed summary matches AskKim/staging/plans`. There is no `verify:plan-run-summary` script; the plain `npm run plan-run-summary` is the check.

One thing for the landing chat to watch: the two regenerations belong in the landing that also runs the page's own freshness check, since `verify:gates` reads the page. If the plans folder moves again between the run and the merge, re-run both commands and land the newer output rather than the older one.

## Wire line for the landing chat

> dana packet landed: `plans:index -- --write` and `plan-run-summary -- --write` run against `AskKim/staging` `plans/` (17 plan files). `REMAINING_WORK.md` is back to 17 plans and 78 open rows, and `adminPlanRunSummary.ts` is back to 17 total, 17 free, 6 gated, 11 not blocked.

## What not to do

- Do not hand-edit `REMAINING_WORK.md` or `adminPlanRunSummary.ts`. Both are generated and a check owns them.
- Do not edit, claim or delete any plan file, and do not create a `docs/plans/` copy in `AskKim/A3-5`.
- Do not land only one of the two regenerations. Half of it leaves the page and the Admin screen disagreeing.
- Do not change a gate, a ceiling, a workflow or the live repo.
