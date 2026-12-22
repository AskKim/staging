# V4 M2 cleanup line: closed

**Last-Edited Timestamp:** 2026-12-21

`handoff-v4-barrel-and-import-cleanup` is finished and deleted. This page is the record of it.

| Row | Landed on A3-5 `main` | What it did |
| --- | --- | --- |
| B1 | `faf01422b` | `@utils` alias |
| B2 | `5061ce57c` | 374 `../utils/` imports and mock strings, 224 files; `scripts/verify-boot-shims.ts` alias fix |
| B3 | `7b4dcd125` | 41 cross-boundary imports, 32 files. Worker keeps `@engine/storage/opfsStream` on purpose |
| B4 | `120b06c6c` | Barrels closed. `src/engine/render` not in the architecture-scan lists yet |
| B5 | `6b21b7f29` | PDF writer in `src/engine/render/pdfWriter.ts` |
| B6 | `94e05e9c4` | Google Calendar split by protocol and meaning |
| B7 | `c73b3f3af` | Isolated typecheck, moved suites, chunk and CI paths, five coverage drifts |
| AR-9 | `6c4628500` | Calendar binding out of boot; keeper boot ceiling back to 1213 KiB, measured 1200 KiB |

Also in this line: the boot relock after the HALF-WRITE trim (`ab399e16c`), and a red test on main fixed before any row started.

## Rulings that came out of it

- **A row does not raise a ceiling.** B6 raised keeper boot from 1213 to 1218 KiB to fit its own wiring and was sent back. The wiring got a loader instead. Keeper boot now measures 1200 KiB.
- **Worker imports stay direct.** A barrel that pulls a whole bundle into a worker is a budget bug.
- **Split by protocol, not by read/write.** App binding, keys and session state stay in Pedigree; the stateless client goes to the feature layer.

## Open follow-ups, none of them started

1. The `workspace-*` meta names in `src/engine/render/htmlDocument.ts` need their own protocol split before `src/engine/render` can join `EXTRACTABLE_CORE_FILES` and `PURE_ZERO_DOM_CORE_FILES`.
2. Two test files keep relative imports for a tidy row: `src/app/__tests__/utilsFeaturesAppResiduals.test.tsx` and `src/hooks/__tests__/workspaceStoreFacadeResiduals.test.tsx`.
3. The `GENERATION_TITLES` typo the plan carried is `GEN_COLUMN_TITLES` in `src/domain/pdf/pdfPrimitives.ts`. Gone with the plan.
