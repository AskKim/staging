# Decision — work orders for very small models

**Owner call:** Kim, 2026-12-22 about 13:24 Central, in the Buffy thread.
**Her words:** "build work orders with a focus on a very small model, meaning that we do most of the pre-thinking for them"; "if anything takes more than three steps, it needs a work order, and that includes portions within a work order. Some work orders need child work orders that get spawned as they are read"; "token optimized, best practices and guardrails, not spending a lot of characters they don't need".

## The rule

- Three steps is the line. More than three steps needs a work order first. The old five-step line is retired.
- The line holds inside a work order. A part over three steps is a child work order, spawned when the chat reads that part: the chat puts `plans/workorder-<parent>-<letter>.yaml` on the wire, claims it beside the parent claim, finishes it, then returns.
- The writer does the pre-thinking: exact file and symbol, exact words when wording is ours, exact command and its pass line. The chat chooses nothing.
- Token lean: point at repo rules, repeat no fact, quote no text the chat sees itself, one-line report shape, 60 lines or fewer per order. More than that is two orders or a parent with children.
- Guardrails always: out of scope, no gate/cap/ceiling/boot-lock/deploy change, stop and report the number, claim and release on the wire, land through the Merge Train.

## Where it is written

- `AskKim/buffy` `agent/work-chat-guidance.md`, section "Work orders for very small models" (`7d05e91b45`).
- `AskKim/A3-5` `docs/user-terms/WORK_ORDER_PROTOCOL.md`: update by `plans/workorder-workorder-protocol-small-models.yaml`.

Saved by Nora (Buffy E).
