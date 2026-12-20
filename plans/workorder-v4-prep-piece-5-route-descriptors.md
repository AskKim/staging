# Work order: V4 engine prep piece 5 of 5, route descriptors

For: Neon (Gemini). From Kim via Bea, 2026-12-20 09:36 CST.
Repo: AskKim/A3-5 only. Do not touch AskKim/Pedigree, release.yml, the live deploy, gates, ceilings, budgets or the master prompt. Land through the Merge Train.

## When

Start only after Kim has tagged V3. Pieces 3 and 4 are already on main (`cb7fcbb2b`, `f00f7a1aa3`). This one edits an engine file the app already uses, so it waits for the tag.

## What to change

1. Extend `src/engine/primitives/appConfig.ts`, keeping every existing export untouched:
   - Add optional `readonly ownerId?: string` to `AppModuleRegistration`, and update `isModuleEnabled` to walk `ownerId` with a visited-set cycle guard.
   - Export `AppRouteDescriptor`: `readonly id: string`, `readonly moduleId?: string`, `readonly title: string`, `readonly deepLinkable: boolean`, `readonly requiresSelection?: boolean`. When `moduleId` is present, a hidden module disables the route. When omitted, the route is a shell route and is always enabled.
   - Extend `IAppConfiguration` with `readonly routes?: readonly AppRouteDescriptor[]`.
   - Export `isRouteEnabled(config, routeId)` (false if unknown, true if no `moduleId`, else `isModuleEnabled` on the module), `listVisibleDeepLinkRoutes(config)` (enabled routes with `deepLinkable === true`), and `formatAppDocumentTitle(config, routeId?)` (returns route title plus config app name when an enabled route is found, else the app name).
   - Add the V4 pre-split comment.
2. Tests in `src/engine/__tests__/appConfigRoutes.test.ts`: `isModuleEnabled` with active owner, hidden owner and a cycle; `isRouteEnabled` with active module, hidden module and shell route; `listVisibleDeepLinkRoutes` filtering; `formatAppDocumentTitle` for a valid route, a hidden or unknown route and an omitted route.
3. Add one settled decision row to `docs/decisions/decisions.json` with today's real date:
   - id `<YYYY-MM-DD>-v4-engine-public-surfaces`, decidedOn `<YYYY-MM-DD>`, level `gated`, status `active`, where `src/engine/index.ts`, gate `verify:engine`.
   - decision: "The V4 extractable engine exposes five standard host-to-engine surfaces before repo extraction: IDiagnosticSink, IEngineEventBus, ISchemaMigrator, IContentImporter/IContentExporter, and AppRouteDescriptor in @engine/*, with zero content-domain terms."
   - why: "Defining and testing all host/engine contracts inside one repo before the V4 split prevents cross-repo version-bump churn and ships @engine v0.1.0 with a stable public API."
   - invariants: `src/engine/primitives/index.ts` contains `diagnosticSink`, `engineEventBus`, `appConfig`; `src/engine/storage/index.ts` contains `schemaMigrator.interface`; `src/engine/codecs/index.ts` contains `contentCodec.interface`.
4. Regenerate: `npx tsx scripts/list-modules.ts --write`, `npx tsx scripts/verify-inventory.ts --write`, `npm run knowledge:write`.
5. Skip the old cleanup step that deleted five `v4-engine-prep` plan files from `docs/plans/`. Those plans live in this staging repo now and are not in A3-5.

## Checks

- `npx vitest run src/engine/__tests__/appConfigRoutes.test.ts src/domain/__tests__/verifyDecisions.test.ts`
- `npx tsc --noEmit`
- `npm run verify:gates` (must pass `verify:engine`, `verify:extraction`, `verify:layers`, `verify:decisions`, `verify:knowledge-base`)
- `npm run build`, `npm run verify:chunks`, `npm run verify:hidden-omission`
- `npm run verify:coverage` once before landing.

## Landing and report

Commit, enqueue through the Merge Train, confirm the commit is an ancestor of `origin/main`. Report: what changed, the checks, the landed tip, the time to main, and anything left open.

## Housekeeping

Remove temp files, worktrees and local branches you created. Leave other chats' worktrees and files alone. Leave `git status` clean.
