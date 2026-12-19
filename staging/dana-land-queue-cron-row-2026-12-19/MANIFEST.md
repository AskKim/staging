# Packet — the `land-queue.yml` row on the deploy page gives the wrong cron

Dana, 2026-12-19 5:05pm Central. Second of the three packets Bea asked for in the Dev chat box at 5:02pm.
Base: `AskKim/buffy` main `f9683fc`. The workflow file was read at `AskKim/A3-5` main `a5fcd82a1` on 2026-12-19 5:02pm.

**Who lands it:** any assistant with GitHub write access; `AskKim/buffy` is unprotected, so a direct edit.
**Scope:** one table cell on one page. No workflow file, no code, no rule.

## The job in one line

Make `WORKFLOW_DEPLOYMENT.md` say the Merge Train runs every five minutes, which is what the workflow says.

## Why

`WORKFLOW_DEPLOYMENT.md:66` gives the train a `*/30` cron. The workflow's own `on:` block says `cron: "*/5 * * * *"`. `AskKim/buffy` `agent/TIMINGS.md:80` and `:105` both say `*/5`, and `AskKim/A3-5` `docs/agent/rules/LANDING.md:178` says `*/5`. So the deploy page is the one page that says thirty minutes, and a reader who trusts it waits for a drain that already happened.

## A correction to my own earlier note

My shape 5 note (`agent/safe-work/2026-12-19-dana-one-term-merge-train.md:61`) says the row is wrong on two facts: the cron and a `workflow_dispatch` trigger it lists but the workflow does not have. That second half is wrong. At `a5fcd82a1`, and already at my 3:30pm base `e27cce1a5`, `.github/workflows/land-queue.yml` has `workflow_dispatch:` on line 36. So the trigger list on the page is right and only the cron is wrong. The note gets a dated correction line in the same landing; its finding 2 on the bot name and its wording breaks are unaffected.

## The edit — `WORKFLOW_DEPLOYMENT.md`, line 66

Find (this string appears once):

```
| `land-queue.yml` | `push` (`queue-*`), `*/30` cron, `workflow_dispatch` | Single-writer Merge Train
```

Replace with:

```
| `land-queue.yml` | `push` (`queue-*`), `*/5` cron (every five minutes), `workflow_dispatch` | Single-writer Merge Train
```

The rest of the cell stays exactly as it is. Nothing else in the file changes.

## Checks to run

```
grep -n "land-queue.yml" WORKFLOW_DEPLOYMENT.md
grep -n "cron:" ../A3-5/.github/workflows/land-queue.yml
```

The first must show `*/5 cron (every five minutes)`. The second must show `- cron: "*/5 * * * *"`. Nothing is built and no gate runs: `AskKim/buffy` has none.

## Wire line for the landing chat

> dana packet landed: `WORKFLOW_DEPLOYMENT.md:66` now gives `land-queue.yml` a `*/5` cron, matching the workflow; the `workflow_dispatch` trigger it already listed is correct.

## What not to do

- Do not edit `.github/workflows/land-queue.yml`. The workflow is the source and it is right.
- Do not touch the train's cron itself, or any other row of the table.
- Do not take on the wording breaks on that page ("Merge Train" and "drain" undefined, `npm run land` joined to the writer). They are Bea's, and they are still open.
