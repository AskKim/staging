# Row closed: MAIN-RED-AFTER-HUB-1

Closed 2026-12-21. Landed on `AskKim/A3-5` `main` as merge `a7849c2d02c4556dc35f4f4793ca669e6cba2365` of queue `queue-1797837385247-5deda493` (commit `5deda493482a5a32ec6e224f87835b5d0b572919`), from fresh base `63f8bbbb64f52bc75130e5e160ad2090dbbcff68`.

Five post-Hub red-test fixes:
- `sampleDataNudges.render.test.tsx`: the scroll assertion now waits for the effect with `waitFor`; app behavior unchanged.
- `schemaMigrations.test.ts`: expects SQLite schema v19 and adds the v18 legacy fixture missing `deleted_at_iso`; app v19 migration is right.
- `componentsBindingBacklogResiduals.test.tsx`: uses the current plain `Kindling date` label; the old `Actual Kindling Date` copy was changed on purpose in `NEW-KEEPER-WALK-12-17-1`.
- Keeper restore hints in `src/app/pedigreeAppWiring.ts`, `src/domain/backupArchive.ts` and `src/domain/encryptedExport.ts`: six references now say `Settings -> Backup, Install & Shortcuts`, the section Settings shows while Sync is hidden.
- `themeContrastPins.test.ts`: expects the current plain `Not needed for most keepers` backup badge while keeping the same terracotta class pin.

State page: `docs/agent/state/MAIN-RED-AFTER-HUB-2026-12-21.md` on A3-5. Five focused files / 136 tests, `npx tsc --noEmit`, `knowledge:write`, `verify:gates` and `verify:landing-tree` pass. No browser walk (Chromium missing in this cloud workspace). No ceiling, budget, prompt or live deploy change. No open item remains.

Note: no open `MAIN-RED-AFTER-HUB-1` row was present in staging before this close; this commit adds the completed row to `plans/workorder-after-tag-tidy.yaml` and this record.
