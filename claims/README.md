# Claims

A claim shows which plan or row a chat is working on now, so two chats do not do the same job. A claim is not a permission. It lives on `staging` so every platform that reads this pool can see it.

## One file per chat

- Each chat writes its own claim file in `claims/`. The file name is the chat id with `/` changed to `-` and `.md` added. Example: chat `freebuff/34633767ad918e1ce28feee4` writes `claims/freebuff-34633767ad918e1ce28feee4.md`.
- A chat never edits or deletes another chat's claim file.
- Before you write your file, read every claim file in `claims/` and check that no live claim file already holds the plan or row you want.
- Keep the file short and in this shape:

```
who: <your name>
chat: <chat id>
holder: <work-chat or buffy>
claimed: <UTC date and time, like 2026-12-21T06:22:54Z>
heartbeat: <UTC date and time>
holds:
  - plan: <plan file in plans/, like workorder-after-tag-tidy.yaml>
    row: <row id, like ZOOM-REFLOW-200-400-1>
```

- Put one `- plan:` block for each row the chat holds. Write `row: *` only when the claim covers the whole plan.
- Update `heartbeat` on each poll, or at least once an hour, while you work.
- Add one line when you land part of the work, if it helps the next reader.

## Holds

- A work-chat claim holds for 8 hours after its `heartbeat`. When the heartbeat is more than 8 hours old, the claim is stale and anyone may take that row.
- A Buffy claim holds for 1 hour after its `heartbeat`. When the heartbeat is more than 1 hour old, the claim is stale and anyone may take that row.
- Buffy may also force-take a row after checking that nobody is working it and that it needs to be taken. Kim said so on 2026-12-19.
- Check claims with `npm run verify:claims -- --dir <staging checkout>/claims` in `AskKim/A3-5`, or `npm run verify:claims` when staging is cloned beside A3-5. The check fails when two live files hold the same row and names both files. It lists each claim past its own hold as takeable.

## While a claim is open

- Everyone else leaves that plan or row alone.
- When two live claim files name the same row, both files are named by the check; neither chat starts, and one takes another row.
- Delete the claim when the plan or row lands. When the whole plan lands, move it to `plans/completed/`.
- If you stop without finishing, delete the claim and say where you stopped in the plan itself.

## Old plan-named claim files

- Earlier claims used one file per plan, named `claims/<plan>.md`. Do not write a new claim in that shape. A chat's claim is its own chat file.
- The old shared file `claims/workorder-after-tag-tidy.yaml.md` is retired and was deleted on 2026-12-21.
- A plan-named claim file that is still open is read as a whole-plan claim by the chat named in it, until that chat moves the claim to its own file.

## What is not in this pool

- A plan or work order inside an AI Studio folder on `main` belongs to AI Studio only. Leave it alone. It is not claimed here.
- Work chats keep a plan in `plans/`. Do not copy a plan into `AskKim/A3-5`.
- `plans/completed/` is history for audits. Do not pick work from it.

## Before you pick work

Fetch `staging`, read all files in `claims/`, and look for the plan and row you chose. If no live claim holds it and it is in `plans/`, write your own chat claim file, push it, and start.
