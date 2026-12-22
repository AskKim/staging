# v4-engine-prep — the set is closed (2026-12-21 6:15pm)

The five order docs in this folder are done and their work is on `AskKim/A3-5` `main`. Do not send them to a chat again. The order docs stay where they are so old links keep working; this page is the status.

Checked 2026-12-21 by Bo with `git ls-tree -r --name-only origin/main` and `git log origin/main`.

| Part | What it added | Evidence on main |
| --- | --- | --- |
| 1 of 5 | Boundary hooks moved: `useKeyboardInset` to `src/utils/`, `useSpeciesReset` to `src/hooks/` | both files in place, with the re-export shim for the boot-locked `App.tsx` |
| 2 of 5 | `IDiagnosticSink` and `IEngineEventBus` | `src/engine/primitives/diagnosticSink.ts`, `src/engine/primitives/engineEventBus.ts`, tests; commit `92ffe4921` |
| 3 of 5 | `ISchemaMigrator` and `runSafeSchemaMigration` | `src/engine/storage/schemaMigrator.interface.ts`, `src/engine/__tests__/schemaMigrator.test.ts` |
| 4 of 5 | `IContentImporter`, `IContentExporter` and the codec registry | `src/engine/codecs/contentCodec.interface.ts`; commit `f00f7a1aa` |
| 5 of 5 | `AppRouteDescriptor` surface and the ownerId cycle guard | `src/engine/primitives/appConfig.ts` extension, `src/engine/__tests__/appConfigRoutes.test.ts`; commit `8d54ca19cd` |

## Why this page exists

On 2026-12-21 a chat was sent Part 2 and Part 4 and found both already done. The set was finished but nothing said so, so the orders read as open work. A plan that is done and not marked done is worse than an empty backlog: it hides the real next job.

## What is left of this set

Nothing. The V4 engine repo split itself is a different order: `handoff-v4-engine-extraction.yaml`.
