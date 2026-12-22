# Decision — silent merge only when nothing conflicts

**Owner call:** Kim, 2026-12-22 about 13:00 Central, in the Buffy thread.
**Her words:** "silent merge only if no conflicting info. So same name, same tattoo, but different breed fails, etc"

## What the call says

Two records for one animal may fold into one without asking the keeper only when every field they
both carry agrees. If they share a name and a tattoo but disagree on any shared field (breed, sex,
birth date, colour or variety, weight, registration number, status), the merge fails and the keeper
decides.

## Where it applies in AskKim/A3-5 today

- **A row against the herd (own-CSV, spreadsheet doors).** `buildAnimalContradictions` in
  `src/domain/importers/conflictResolver.ts` already compares name, tattoo, sex, status, archived,
  birth date, breed, variety, weight, registration number and so on. A tag/tattoo or ID match with a
  contradiction already lands in `conflicts` and shows in the review with choices, so it already
  obeys the rule. A match with no contradiction still merges silently, which the rule allows.
- **Two rows inside one file, or two files of one drop.** Not covered by the rule today. In
  `src/domain/importers/pedigreeImportEngine.ts` around line 600 a duplicate row is folded into the
  earlier row: blanks are filled, differing values in the second row are dropped, and the only sign
  is the warning `1 duplicate row was dropped for ear tag X`. `mergeSameAnimal` (around line 1073)
  does the same across two files of one drop, keeping the first value when both set one. A second row
  with the same name and tattoo and a different breed disappears into the first without the keeper
  seeing the difference.

## Follow-up

`plans/workorder-duplicate-row-conflict.yaml` (`DUPLICATE-ROW-CONFLICT-1`). Backups already match by
record id and flag conflicts, so no change there. Saved by Nora (Buffy E).
