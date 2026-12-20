# Claims

A claim shows which plan someone is working on now, so two people do not do the same job. A claim is not a permission. It lives on `staging` so every platform that reads this pool can see it.

## Claim a plan before the first edit

- One file per claimed plan. The file name is the plan's name plus `.md`. Example: a claim on `plans/workorder-foo.yaml` is `claims/workorder-foo.yaml.md`.
- Keep it short and in this shape:

```
who: <your name>
chat: <chat title or id>
claimed: <UTC date and time>
heartbeat: <UTC date and time>
```

- Update `heartbeat` on each poll, or at least once an hour, while you work on the plan.
- Add one line when you land part of the work, if it helps the next reader.

## While a claim is open

- Everyone else leaves that plan alone.
- Delete the claim when the plan lands, and move the plan to `plans/completed/`.
- If you stop without finishing, delete the claim and say where you stopped in the plan itself.

## When a claim is stale

- A claim whose `heartbeat` is more than 8 hours old is stale. Anyone may take that plan over.
- Write your own claim first, then recheck the plan on current `main` before you continue. Work may have landed since.

## What is not in this pool

- A plan or work order inside an AI Studio folder on `main` belongs to AI Studio only. Leave it alone. It is not claimed here.
- Work chats keep a plan in `plans/`. Do not copy a plan into `AskKim/A3-5`.
- `plans/completed/` is history for audits. Do not pick work from it.

## Before you pick work

Fetch `staging` and look in `claims/` for the plan you chose. If there is no claim and the plan is in `plans/`, write the claim, push it, and start.
