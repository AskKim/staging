# V4 M2 B rows: where they stand

**Last-Edited Timestamp:** 2026-12-21

Companion to [`handoff-v4-barrel-and-import-cleanup.yaml`](./handoff-v4-barrel-and-import-cleanup.yaml). That file still shows `[TODO]` on rows that are done. This page is the truth until the plan is trued on its next edit. Then fold this in and delete the page.

| Row | State | Landed on A3-5 `main` | Note |
| --- | --- | --- | --- |
| B1 | DONE | `faf01422b` | `@utils` alias |
| B2 | DONE | `5061ce57c` | 374 `../utils/` imports and mock strings, 224 files; `scripts/verify-boot-shims.ts` alias-join fix |
| B3 | DONE | `7b4dcd125` | 41 cross-boundary imports, 32 files. Worker keeps `@engine/storage/opfsStream` on purpose (barrel breaks the chunk and precache budgets). Two out-of-folder test files wait for a tidy row |
| B4 | DONE | `120b06c6c` | Barrels closed. `src/engine/render` NOT added to the architecture-scan lists: `htmlDocument.ts` still holds the `workspace-*` meta names, and those need their own protocol split |
| B5 | DONE | `6b21b7f29` | PDF writer in `src/engine/render/pdfWriter.ts`. The plan's `GENERATION_TITLES` is wrong; the real symbol is `GEN_COLUMN_TITLES` |
| B6 | DONE, CEILING SENT BACK | `94e05e9c4` | Google Calendar split. It also raised the keeper boot ceiling from 1213 to 1218 KiB. That is not how a row pays for itself: the ceiling goes back to 1213 |
| B7 | TODO | | Isolated typecheck, the two stranded test moves, chunk and CI paths |

## Rulings from this run

- **No row raises a budget ceiling.** The keeper boot ceiling and the size budget are Kim's and Bea's. A row that cannot fit leaves that part undone and says so.
- **Worker imports stay direct.** A barrel that pulls a whole bundle into a worker is a budget bug with a tidy name.
- **Split by protocol, not by read/write.** The app binding, keys and session state stay in Pedigree; the stateless client goes to the feature layer.

## Next after B7

1. Return the keeper boot ceiling to 1213 KiB by taking the calendar app binding out of boot.
2. A row for the `workspace-*` meta names in `htmlDocument.ts`, so `src/engine/render` can join the architecture scan.
3. A tidy row for `src/app/__tests__/utilsFeaturesAppResiduals.test.tsx` and `src/hooks/__tests__/workspaceStoreFacadeResiduals.test.tsx`.
