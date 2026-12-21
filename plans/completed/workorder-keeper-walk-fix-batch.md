# Closed 2026-12-21

Already complete on `AskKim/A3-5` `main`. The state tables at the top of the three keeper-walk findings pages mark every finding fixed or closed by decision, and the fix commits they name are on `origin/main`. No code change was needed, and the plan was never claimed.

# Work order: keeper-walk findings fix batch

For: Neon (Gemini). From Kim via Bea, 2026-12-20 09:36 CST.
Repo: AskKim/A3-5 only. Do not touch AskKim/Pedigree, release.yml, the live deploy, gates, ceilings, budgets or the master prompt. Land through the Merge Train.

## When and why

The triage landed on main (`1018a4434`). Three pages hold 26 findings that are still real today. They are small app defects a keeper hits while walking the app. Fix them one landing at a time, smallest and clearest first.

Read on fresh `origin/main`:

- `docs/agent/findings/HERD_KEEPER_WALK_2026-12-19.md` — still real: items 2 to 16.
- `docs/agent/findings/PEDIGREE_KEEPER_WALK_2026-12-19.md` — still real: items 2 and 4 to 10.
- `docs/agent/findings/TASKS_CARE_BREEDING_KEEPER_WALK_2026-12-19.md` — still real: items 1, 7, 8 and 10.

Each page has a dated table at the top with the bucket and the file:line for every finding.

## How to work one finding

1. Pick one finding. Name it by its page and number, for example `HERD-KEEP-9` or `PEDIGREE-KEEP-4`. That is the defect id for the landing.
2. Read the file:line the table names, and confirm the finding still matches the code on fresh main.
3. If the finding is already fixed, or its code moved, write one line saying so in the report and skip it. Do not re-open the triage page for one row.
4. If behaviour changes, add or adjust the smallest test that fails before the fix and passes after. If the fix is wording only, no new test.
5. Keep the change to the files the finding names. No drive-by cleanup.
6. Land that finding through the Merge Train before starting the next.

Order that is easy first: wording fixes (HERD 2, 8, 10, 11, 16), sort and filter fixes (HERD 9, 12, 13, 15), empty and state fixes (HERD 3, 4, 5, 6, 7, 14), then the pedigree page, then the tasks page.

## When to stop and ask

If a finding needs a product or wording decision that the finding does not already answer, stop on that item, write the question in your report, and go on to the next finding. Do not guess at wording Kim has not ruled on.

## Report

One short list at the end: each finding id, fixed and landed with its tip, already fixed, or stopped with the question. Include the time to main for the batch if you measured it.

## Housekeeping

Remove temp files, worktrees and local branches you created. Leave other chats' worktrees and files alone. Leave `git status` clean. Never touch files another chat is editing.
