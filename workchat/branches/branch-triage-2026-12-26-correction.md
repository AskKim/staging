# Branch triage correction - 2026-12-26

Corrects `workchat/branches/branch-triage-2026-12-26.md`.

Two lines listed under `parked, keep` carried the old mark `named always-keep`. Kim asked about them at 11:43 CST. Both already have their work on main, and both are deleted from AskKim/A3-5 now.

- `failed-1797174786868-2df7169` (feat(gates): add the hands-off list): the hands-off list landed on main 2026-12-16 in `7eb517ed3c` from the rescue, and the gate `verify:hands-off` was later retired on main in `5a9deee10c`. `docs/agent/team/HANDS_OFF.md` is still on main. Obsolete copy.
- `failed-1797425408934-022acf1` (docs: log lesson 8 recovery-keys decision row): the row `2026-12-16-recovery-keys-are-core-identity` is in `docs/decisions/decisions.json` on main. Obsolete copy.

Corrected counts: safe to delete 274 (272 plus these 2, both now deleted), parked, keep 59, needs a look 40.
