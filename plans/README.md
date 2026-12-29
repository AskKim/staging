# Plans

`plans/` is the permanent home for A3-5 work orders and handoffs.
Work chats treat it as read-only.
A plan edit goes on the wire for an assistant to apply.

Claims live in `claims/` on this repo. Read `claims/README.md`: write a claim file before the first edit, update its heartbeat while you work, and delete it when the plan lands. The old `npm run plans:claim` and `npm run plans:sync` commands stay retired; a claim is a small file, not a command.

**Every work order ends with the same two steps, and its last section says so:** when the plan lands, delete its claim file in `claims/`, then delete the plan file from `plans/`. A finished plan is never kept and is never moved to `plans/completed/`.

A plan or work order inside an AI Studio folder on `main` belongs to AI Studio only and is not in this pool, so it cannot be claimed.

The open AI Studio work orders (WO-55 to WO-121) moved from `aistudio/` to `plans/` on 2026-12-29, with `WO-COMMON.md`. They are in this pool and any chat may claim them.

`plans/ai-studio-secrets-setup-guide.md` is the resume file for the AI Studio secrets and reusable dev repo setup. It moved here from `AskKim/buffy` on 2026-12-19, and this is its only home.
