# Engine security fixes: where they stand (Nora, 2026-12-23 12:05 CT)

F1 (HIGH, PDF Flate bomb) and F7 (LOW, ZIP forged entry size) are fixed on `AskKim/offline-pwa-engine` main.

- `f63c100` fix(engine): bound PDF Flate inflation and check ZIP entry sizes (F1, F7).
- `07e80f0` docs(changelog): note the two fixes under `[Unreleased]`.
- Version stays `0.1.0-alpha.3`. No tag and no npm publish.

Checked on a clean clone of `a4d11ac` with both patches: `npx vitest run` 74 files / 857 tests passed, `npm run typecheck` clean, `npm run verify:gates` all four passed.

Kim's call (2026-12-23 12:02): leave the engine work as plain repo changes. Other parts of the scorecard will touch the engine too. Bump the version and publish once, at the end of the scorecard pass, so A3-5 takes one version bump instead of many.

Still open:
- Bump `@askkim/offline-pwa-engine` and publish it once at the end, then land the A3-5 part two for F1 and F7 (dependency and lockfile bump, focused tests, `npx tsc --noEmit`, `npm run verify:gates`).
- The audit page `docs/agent/state/SECURITY-AUDIT-2026-12-23.md` rows for F1 and F7 still say BLOCKED on the publish. They are right that the fix is not in A3-5 yet. Update the rows at the bump.
- Do not run the old parked patches again: they are already in engine main. `plans/SEC-FIX-PDF-FLATE-1.patch.md` and `plans/SEC-FIX-ZIP-HEADER-1.patch.md` stay as the record.

## Landed via alpha.5 pin (2026-12-25)

F1 and F7 are now in A3-5 through `@askkim/offline-pwa-engine` 0.1.0-alpha.5, landed as A3-5 merge `96b449df69799f5dcde2bb4b3d0a3273806440c0`. The `docs/agent/state/SECURITY-AUDIT-2026-12-23.md` rows for F1 and F7 are updated to fixed. The two parked work orders (`workorder-sec-fix-pdf-flate.yaml`, `workorder-sec-fix-zip-header.yaml`) are marked fixed. The patch files stay as the record.
