# Work order drift report — 2026-12-20

Open rows checked: 5 (across 3 files)

Base commit: `AskKim/A3-5` `origin/main` `d0986b1540e99e39b683f4fc37f661e4a9d56a10` (2026-12-20 15:25 UTC). Plans read from `AskKim/staging` `main` `1a522c2fe66931a89e1bcb248d8ca8e67f237083`.

Stale rows: 2 of 5 (T2 and V1). Open rows are those marked `[TODO]` or `[OWNER]`; `[DONE]` rows were skipped.

No open row names a commit hash. The only command named in an open row is `git status` (D1), and it exists.

## `plans/workorder-test-signals-and-fixtures.yaml` — 1 open row

| Open row (first words) | What it names | What I found |
| --- | --- | --- |
| `[TODO] test-data sets` | No file paths, file names, commands or commit hashes; acceptance names the command `git status`. | Holds: no named path, command or hash is missing; `git status` exists. |

## `plans/workorder-mvp-transfer-importers-and-photos.yaml` — 3 open rows

| Open row (first words) | What it names | What I found |
| --- | --- | --- |
| `[TODO] src/components/routes/importExport.tsx, src/utils/webFileActions.ts` (T1) | Paths `src/components/routes/importExport.tsx` and `src/utils/webFileActions.ts`; owner row name `device-share-sheet`. No command or commit hash. | Holds: both files exist on `main`. |
| `[TODO] src/domain/importers/, src/features/csv-importer/` (T2) | Paths `src/domain/importers/`, `src/features/csv-importer/`, `docs/fixtures/import-samples/` and `docs/agent/team/STATE_OF_PLAY.md`; says "four importers, in two halves". No command or commit hash. | Path gone: the three code/fixture paths exist, but `docs/agent/team/STATE_OF_PLAY.md` is not on `main`. Commit `a1dc8c987` (2026-12-19) deleted it when fourteen Buffy team pages moved to `AskKim/buffy`. |
| `[TODO] src/engine/primitives/deviceCapabilityProfile.ts, src/storage/webImageOptimizer.ts, src/components/settings-sync/` (T3) | Paths `src/engine/primitives/deviceCapabilityProfile.ts`, `src/storage/webImageOptimizer.ts`, `src/components/settings-sync/`; owner row name `device-real-device-smoke`. No command or commit hash. | Holds: the file and both folders exist on `main`. |

## `plans/workorder-unreachable-screens.yaml` — 1 open row

| Open row (first words) | What it names | What I found |
| --- | --- | --- |
| `[TODO] docs/agent/team/` (V1) | Folder `docs/agent/team/` and five files in it: `README.md`, `STATE_OF_PLAY.md`, `OWNERSHIP.md`, `DECISIONS.md`, `LANDED.md`. No command or commit hash. | Path gone: the folder, `README.md` and `DECISIONS.md` exist on `main`; `STATE_OF_PLAY.md`, `OWNERSHIP.md` and `LANDED.md` are not on `main`. Commit `a1dc8c987` (2026-12-19) deleted all three when fourteen Buffy team pages moved to `AskKim/buffy`. |
