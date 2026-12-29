# staging
- `staging/` working files for chats to copy into A3-5. See [`staging/README.md`](staging/README.md) for what belongs in staging and what does not.
- `logs/` recovery logs, one folder per assistant; recovery-only, never read on a poll. Sanitize before append: this repo is public. See `logs/README.md`.
- `todo/` scratch to-do list, one file per assistant (`bo.md`, `bea.md`, `casey.md`); each assistant writes only its own file. Sanitize before append: this repo is public. See `todo/README.md`.
- `claims/` one small file per claimed plan. Read [`claims/README.md`](claims/README.md) before you pick work from `plans/`.

Living docs and ideas live in `AskKim/buffy` (renamed from `AskKim/Docs` on 2026-12-16). Staging stays here. The recap template and the two audit reports that were in `staging/` moved to `AskKim/buffy` on 2026-12-16.
- `plans/` is the permanent home for A3-5 work orders and handoffs. Work chats treat it as read-only; a plan edit goes on the wire for an assistant to apply. A finished plan is deleted in the run that finishes it. `plans/completed/` is retired.
