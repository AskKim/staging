# MANIFEST — reading-cycle-pointers-2026-12-20

**For a work chat to land into `AskKim/A3-5`, from a fresh `origin/main`.**

## What this is

Kim's ruling of 2026-12-20: warm reading becomes pointer passes, not full reads. The harness may hold less in memory, so full text read warm does not stick; more days does not fix it, more pointers does.

## What lands

1. Replace `docs/agent/rules/READING_CYCLE.md` in `AskKim/A3-5` with the copy in this folder (`READING_CYCLE.md`), with one substitution in its PART 1 paragraph: where it names `AskKim/staging` `staging/reading-cycle-pointers-2026-12-20/WARM_POINTERS.md`, write `AskKim/buffy` `agent/team/WARM_POINTERS.md` instead. The pointer sheet is already on `AskKim/buffy` main (`8441023`); do not copy it into A3-5.
2. Keep the `docs/README.md` row for `docs/agent/rules/READING_CYCLE.md` valid (title unchanged in substance: reading cycle). If the row's words say "eight warm-read groups", update them to the pointer pass.
3. Check that any other page that quotes the old sentence ("Every warm page is read top to bottom once per cycle") is updated or points at the new page. Grep `docs/` for it.

Do not touch `prompts/master_system_prompt.md`, the scorecard, the deploy files or size ceilings. No branch deletion.

Report: the landed merge sha and the files changed.
