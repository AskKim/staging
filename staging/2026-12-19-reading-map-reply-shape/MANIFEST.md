# Reading map reply shape: fix the swap

Base: `AskKim/A3-5` `origin/main` at `704ea492ef`.

One file: `docs/agent/rules/AGENT_READING_MAP.md`, the block under
`## Reply shape — read the brief's first line`. Docs only. No code, no workflow, no check.

## Why

Dana found it on 2026-12-19: the reading map and `docs/agent/rules/ASSISTANT_ROUND.md` tell chats to
answer the same brief two different ways. The reading map has `AR:` and `WO:` swapped against the full
rule page and against `AskKim/buffy` `agent/START_FAST.md`.

Bea ruled 2026-12-19 3:45pm CST: `ASSISTANT_ROUND.md` stands. An `AR:` brief is the work-order round,
its reply starts `ALIGNED`, carries the order name and ends `complete`, because `ALIGNED` is Kim's
drift check. A `WO:` brief is a docs or small job and ends with the content report it asks for. The
ruling is recorded in `AskKim/buffy` `agent/team/RULINGS_2026-12-19.md`.

## The edit

Replace these four lines:

```
- `AR:` brief → `DONE` / `OPEN` / `NEED` only; no owner block.
- `WO:` brief → `ALIGNED` on line 1, the work order name, `complete`.
- any other brief → the full owner block (`ALIGNED`, `PLANS:`, `EXISTING INCOMPLETE:`, `STATUS:`, `NOW:`, `Need from you:`).
- **Self-check:** if the reply would start with `ALIGNED` on an `AR:` brief, or with a closing block, it is wrong.
```

with these four:

```
- `AR:` brief → `ALIGNED` on line 1, the work order name, `complete`; the rest of the owner block is dropped.
- `WO:` brief → the content report the brief asks for; the owner block is dropped.
- any other brief → the full owner block (`ALIGNED`, `PLANS:`, `EXISTING INCOMPLETE:`, `STATUS:`, `NOW:`, `Need from you:`).
- **Self-check:** if the reply would drop `ALIGNED` from an `AR:` brief, or start with a closing block on a brief without a trigger, it is wrong.
```

Above the list, add one line so the two pages cannot drift again:

```
The full rule is [`ASSISTANT_ROUND.md`](./ASSISTANT_ROUND.md); if the two pages ever disagree, that one wins.
```

## Checks

- `npm run verify:sweep-parity` and `npm run audit:docs` pass.
- No other page changes. `ASSISTANT_ROUND.md` and `START_FAST.md` already say this.

## Wire line for the landing chat

- Did: corrected the reply-shape block in `docs/agent/rules/AGENT_READING_MAP.md` so `AR:` keeps
  `ALIGNED` and `WO:` takes the content report, matching `ASSISTANT_ROUND.md`; added the line that the
  full rule page wins. Docs only.
