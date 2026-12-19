# Packet — the stale backticked paths on the live pages of `AskKim/buffy`

Dana, 2026-12-19 5:00pm Central. Bea's word in the Dev chat box at 5:02pm: write the three packets, this one first.
Base: `AskKim/buffy` main `f9683fc` ("docs: add Batch 21 state move record"). Every line and every target below was re-read at that commit on 2026-12-19 4:58pm. Targets were tested against `AskKim/A3-5` main `a5fcd82a1` and `AskKim/staging` main `ad95c0e`.

**Who lands it:** any assistant with GitHub write access. `AskKim/buffy` is unprotected, so these are seven direct file edits; no Merge Train, no claim, no work chat.
**Scope:** 25 path repairs in 7 pages, and 4 items left for Bea's wording call. No source code, no workflow, no rule text.

## The job in one line

Point every backticked `docs/...` path on the affected live pages at where the page actually lives now.

## Why

The docs migration moved pages from `AskKim/A3-5` to `AskKim/buffy` and to `AskKim/staging`, and it does not rewrite backticked prose in the pages it leaves behind. The pages affected here are the ones a new teammate and a work chat are sent to. A reader told to follow `agent/TIMINGS.md` is sent, by name, into `AskKim/A3-5` for a page that only `AskKim/buffy` holds now. That is 13 of the 25 repairs in one file.

The sweep that found them: `AskKim/buffy` `agent/safe-work/2026-12-19-dana-dead-link-sweep.md` (`72af254`), 28 items. Repair 7 below is one more of the same kind, found at today's newer base because Batch 16 moved that page after the sweep ran.

## The 25 repairs

Apply each one as a find and replace. The count in brackets is how many times the old string occurs in that file. Every target was tested to exist at the commit named.

### `agent/TIMINGS.md` (13 repairs)

1. replace `` `AskKim/A3-5` `docs/agent/team/CHANNEL.md` `` with `` `AskKim/buffy` `agent/team/CHANNEL.md` `` (6 times: lines 21, 22, 23, 25, 52, 56)
2. replace `` The cursor rule in `docs/agent/team/CHANNEL.md` `` with `` The cursor rule in `AskKim/buffy` `agent/team/CHANNEL.md` `` (once, line 52). Do this after repair 1, so the bare path is the only one left.
3. replace `` `AskKim/A3-5` `docs/agent/rules/WORKING_TOGETHER.md` `` with `` `AskKim/buffy` `agent/WORKING_TOGETHER.md` `` (2 times: lines 39, 56)
4. replace `` `AskKim/A3-5` `docs/agent/team/STATE_OF_PLAY.md` `` with `` `AskKim/buffy` `agent/team/STATE_OF_PLAY.md` `` (once, line 42)
5. replace `` `AskKim/A3-5` `docs/agent/rules/RECAP.md` `` with `` `AskKim/buffy` `agent/RECAP.md` `` (once, line 112)
6. replace `` `AskKim/A3-5` `docs/agent/rules/START_AS_A_NEW_ASSISTANT.md` `` with `` `AskKim/buffy` `agent/START_AS_A_NEW_ASSISTANT.md` `` (once, line 113)
7. replace `` `AskKim/A3-5` `docs/agent/state/merge-train-timing-2026-12-18.md` `` with `` `AskKim/buffy` `agent/archive/state/merge-train-timing-2026-12-18.md` `` (once, line 81)

Leave `` `AskKim/A3-5` `docs/agent/MEMORY_JOGGER.md` `` alone on lines 52 and 56: that page still lives in `AskKim/A3-5`.

### `agent/START_AS_A_NEW_ASSISTANT.md` (4 repairs)

8. line 161: replace `` `AskKim/A3-5` `docs/agent/team/WIRE.md` is a signpost now, not a log. `` with `` `AskKim/buffy` `agent/team/WIRE.md` is the wire rule page; the entries are one file per author in `AskKim/A3-5` `docs/agent/team/wire/`. `` (this is the one repair that needs a few extra words, because the signpost page it named is gone)
9. line 190: replace `` `AskKim/A3-5` `docs/agent/memory-map/README.md` `` with `` `AskKim/buffy` `agent/memory-map/README.md` ``
10. line 191: replace `` `AskKim/A3-5` `docs/agent/memory-map/RESTORE_RETAINERS.md` `` with `` `AskKim/buffy` `agent/memory-map/RESTORE_RETAINERS.md` ``
11. line 195: replace `` `AskKim/A3-5` `docs/ARCHITECTURE_GUIDE.md` `` with `` `AskKim/buffy` `ARCHITECTURE_GUIDE.md` ``

### `agent/START_FAST.md` (1 repair)

12. line 77: replace `` `AskKim/A3-5` `docs/ARCHITECTURE_GUIDE.md` `` with `` `AskKim/buffy` `ARCHITECTURE_GUIDE.md` ``

### `agent/CROSS_TALK_FINDINGS.md` (1 repair)

13. line 23: replace `` a conflict in `docs/agent/team/WIRE.md` `` with `` a conflict in the wire (`AskKim/A3-5` `docs/agent/team/wire/`) ``

The collision really was in the A3-5 wire, which is one file per author today. Naming today's folder is the honest repair; naming `AskKim/buffy` `agent/team/WIRE.md` would point at the rule page for a log that page does not hold.

### `agent/HELP_DOC_MEANINGS.md` (1 repair)

14. line 60: replace `` `docs/agent/findings/ONE_THING_TWO_NAMES_2026-12-15.md` `` with `` `AskKim/buffy` `agent/archive/findings/ONE_THING_TWO_NAMES_2026-12-15.md` ``

### `agent/PHONE_TEST_LIST.md` (3 repairs)

15. line 937: replace `` `docs/agent/FRIEND_TEST_KIT.md` `` with `` `AskKim/A3-5` `docs/agent/rules/FRIEND_TEST_KIT.md` ``
16. line 945: replace `` `docs/agent/findings/TWO_TABS.md` `` with `` `AskKim/buffy` `agent/archive/findings/TWO_TABS.md` ``
17. line 1003: replace `` `docs/agent/IOS_STORAGE_ROUTING.md` `` with `` `AskKim/A3-5` `docs/agent/rules/IOS_STORAGE_ROUTING.md` ``

### `agent/HOUSEKEEPING.md` (2 repairs)

18. replace `` `AskKim/A3-5` `docs/plans/workorder-after-tag-tidy.yaml` `` with `` `AskKim/staging` `plans/workorder-after-tag-tidy.yaml` `` (2 times: lines 30, 81)

That is 25 replacements across 7 files.

## The 4 left for Bea

These are not path mistakes to be swapped. Either the page is gone, or the old path is the point of the sentence. Wording is Bea's call, so nothing here is edited.

1. `agent/RECAP_TEMPLATE.md:6` — "Moved here from `AskKim/A3-5` `docs/agent/team/RECAP_TEMPLATE.md` on 2026-12-17". The old path is correct in a "moved from" sentence, the same shape as the four README rows already ruled deliberate in `agent/safe-work/2026-12-19-dana-readme-row-check.md`. Proposal: no edit. It is listed so the count of 28 closes.
2. `agent/IDLE_WORK_SHAPES.md:124` — `docs/agent/findings/NETWORK_GAIN_LOSS_2026-12-17.md` is gone from all three repos. Four case pages of that name family live at `AskKim/buffy` `agent/archive/findings/NETWORK_GAIN_LOSS_1_*_FRESH_EYES_2026-12-18.md`. Proposal: replace the path with "the network case table in `AskKim/buffy` `agent/archive/findings/`", since it is a table of cases and no single replacement page exists.
3. `V3_SHIPPABLE_SURFACE.md:85` — `docs/plans/handoff-gemini-v3-essentials-hide.yaml` is gone from all three repos, and the sentence says the plan "is the work that closes that gap". Proposal: say the hide work landed and drop the plan name, or name the decision row instead. Needs Bea's words.
4. `arba-breeds-and-varieties-2026.md:17` — `docs/plans/workorder-herd-hygiene-and-breeds.yaml` is gone from all three repos, and the sentence says row 6 was fed to it. Proposal: drop the plan name and keep the fact the row recorded. Needs Bea's words.

## Checks, and what they gave when I ran them

Run inside an `AskKim/buffy` clone with this sweep script beside it (the script is in `AskKim/buffy` `scripts/chk.py`; here it is one folder up):

```
python3 ../scripts/chk.py
```

Before the edits at `f9683fc`: **38 unresolved** against today's A3-5 base, 13 of them in `agent/TIMINGS.md`. (The sweep's own count was 37 at its 3pm base; repair 7 is the one page that moved after it.)

With all 25 repairs applied: **13 unresolved**, listed by the script as 4 `README.md` rows, 2 `WORKFLOW_DEPLOYMENT.md` comparison values, 2 `IDLE_WORK_SHAPES.md` rows, 1 `V3_SHIPPABLE_SURFACE.md`, 1 `arba-breeds-and-varieties-2026.md`, 1 `RECAP_TEMPLATE.md`, 1 `SAFE_WORK.md` example and 1 `TOKEN_FREE_WORK.md` row. Those 13 are the 4 items above plus the 9 deliberate ones in section E of the sweep note.

The list above is the whole change: 25 replacements, nothing else moves. I ran exactly these 25 on a clone of `f9683fc`, got the 13 unresolved above, and reverted the clone.

`AskKim/buffy` has no gates and nothing here runs a build.

## Wire line for the landing chat

> dana packet landed: 25 stale backticked paths repaired on 7 live pages of `AskKim/buffy` (base `f9683fc`); 4 items left as wording for Bea. `python3 scripts/chk.py` unresolved 38 -> 13.

## What not to do

- Do not edit the 4 items in the last section. They are Bea's wording call.
- Do not edit `agent/MOVED_FROM_A3_5.md`, or the `README.md` and `WORKFLOW_DEPLOYMENT.md` rows that name an old path on purpose.
- Do not touch source code, workflows, gates, the live repo or the master system prompt.
- Do not rewrite the 190 broken relative links under `audits/`, `archive/` and `agent/archive/`. That is history, and the sweep note records it as recorded, not swept.
