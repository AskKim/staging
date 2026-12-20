# Warm pointers — one line per warm page

**Last-Edited Timestamp:** 2026-12-20

**Why this page exists (Kim, 2026-12-20):** the harness may be holding less in memory, so full warm reads do not stick. Warm reading is now a pointer pass: one line per page, what it governs, and when to open it. The full page is opened only when a job touches it or the line is not enough. The eight groups are the reading cycle's groups (`AskKim/A3-5` `docs/agent/rules/READING_CYCLE.md`).

## Day 1 morning — the core

| Page | What it governs |
| --- | --- |
| `docs/agent/MEMORY_JOGGER.md` | A3-5 memory jogger: the shared memory index |
| `AskKim/buffy` `agent/START_FAST.md` | First five minutes: the load-bearing rules and the pointers |
| `AskKim/buffy` `agent/START_AS_A_NEW_ASSISTANT.md` | Start here if you are a new assistant |
| `AskKim/buffy` `agent/WORKING_TOGETHER.md` | Working together: the shared rules every assistant reads |

## Day 1 afternoon — how a brief and a reply work

| Page | What it governs |
| --- | --- |
| `docs/agent/rules/AGENT_READING_MAP.md` | Agent reading map: the cheaper route and the skip list |
| `docs/agent/rules/ASSISTANT_ROUND.md` | Assistant-to-assistant rounds: brief shapes and reply shapes |
| `docs/agent/rules/WORK_ORDER_PROTOCOL.md` | Work-order, plan-claim and startup-check protocol |
| `docs/agent/rules/PLAN_LIFECYCLE.md` | Plan claims, claim lifetimes and reconcile |
| `AskKim/buffy` `agent/IDLE_WORK_SHAPES.md` | Idle work: reusable job shapes |

## Day 2 morning — changes and landing

| Page | What it governs |
| --- | --- |
| `docs/agent/rules/LANDING.md` | Landing on main: the queue, the train and the integrity guard |
| `AskKim/buffy` `agent/HOUSEKEEPING.md` | Housekeeping during the work and after it |
| `docs/agent/team/HANDS_OFF.md` | Hands off: the files a chat holds |
| `AskKim/buffy` `agent/RECAP.md` | The Recap rule |

## Day 2 afternoon — who decides and where we stand

| Page | What it governs |
| --- | --- |
| `docs/agent/team/DECISIONS.md` | A3-5 decisions |
| `AskKim/buffy` `agent/team/RULINGS_2026-12-13.md` | Rulings and rules of 2026-12-13 (see also the newer RULINGS pages beside it) |
| `AskKim/buffy` `agent/team/OWNERSHIP.md` | Ownership: who decides what |
| `AskKim/buffy` `agent/team/STATE_OF_PLAY.md` | State of play |

## Day 3 morning — proof and measuring

| Page | What it governs |
| --- | --- |
| `docs/agent/rules/MEASURING.md` | Measuring: one command per number |
| `docs/agent/rules/DOC_CLAIMS.md` | Doc claims: a page that names something the tree does not have |
| `docs/agent/rules/DOC_INDEX_ROWS.md` | Doc index rows: the daily check that listed pages are indexed |
| `AskKim/buffy` `agent/MEMORY_AND_JUDGEMENT.md` | What to keep, what to drop, and how to decide |

## Day 3 afternoon — the team channels and bridges

| Page | What it governs |
| --- | --- |
| `docs/agent/team/README.md` | Team folder |
| `AskKim/buffy` `agent/team/CHANNEL.md` | How assistants reach each other |
| `AskKim/buffy` `agent/team/MISC_BRIDGE.md` | The staging bridge: AskKim/staging |
| `docs/agent/team/ASK.md` | The ask line |
| `AskKim/buffy` `agent/team/WIRE_HOWTO.md` | The wire, in plain words |
| `AskKim/buffy` `agent/work-chat-guidance.md` | Work chat guidance |
| `AskKim/buffy` `agent/chat-with-buffy-guidance.md` | Talking with Kim in the Buffy chat |

## Day 4 morning — the job rules

| Page | What it governs |
| --- | --- |
| `docs/agent/rules/SHAPES_AND_WORDS.md` | Shapes and words |
| `docs/agent/rules/RULE_DETAILS.md` | Rule details moved out of AGENTS.md |
| `docs/agent/rules/WORKER_UPDATE.md` | Worker update: what a keeper's copy does when a new build ships |
| `docs/agent/rules/NIGHTLY_UPKEEP.md` | Nightly upkeep: the scheduled job, its issue, and what to do with it |
| `docs/agent/rules/WEEKLY_DOC_SWEEP.md` | Weekly doc sweep: the full doc-claims and dead-link check on a schedule |
| `docs/agent/rules/ORPHAN_DOCS_AND_RETIRED_WAKE_CARDS.md` | Orphan docs and retired wake cards: the weekly reachability report |
| `docs/agent/rules/OWNER_REGISTER_DIGEST.md` | Owner register digest: the daily report of rows waiting on Kim |

## Day 4 afternoon — the role and the lessons

| Page | What it governs |
| --- | --- |
| `docs/archive/agent/LESSONS_BUFFY_B_2026-12-13.md` | Lessons of 2026-12-13 |
| `AskKim/buffy` `agent/WHAT_AN_ASSISTANT_CAN_DO.md` | What an assistant can do without spending agent hours |
| `docs/agent/rules/START_HERE.md` | Start here: a person at a terminal |
| `docs/agent/rules/PLATFORM_SHELLS.md` | Platform shells and bridge contracts |
| `docs/agent/rules/HIDE_MODULE.md` | Hide Module and Hider Helper |
| `docs/agent/rules/MODULE_FIELD_HOMES.md` | A field or a button belongs to the module that displays it |
| `docs/agent/rules/MODULES_AND_OVERLAPS.md` | Modules and where they overlap |
