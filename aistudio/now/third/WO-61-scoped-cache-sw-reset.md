# WO-61: Scoped Cache & Service-Worker Reset

- **Status:** Open | **Source:** Brainstorm `#121`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Upgrade `DiagnosticsCacheRecoveryCard.tsx` on the Developer page so clearing caches and unregistering the service worker is **strictly scoped to this deployment's base path/prefix** — never touching a sibling deployment on the same origin — with a plain-English preview of exactly what will be cleared.

## Read first
1. `src/components/diagnostics/DiagnosticsCacheRecoveryCard.tsx`
2. `src/components/DevelopmentScreen.tsx` (grep cache / service worker)

## Do NOT
- Do NOT call `caches.keys().forEach(delete)` globally without scope matching.
- Do NOT unregister service workers whose `scope` does not match this app's exact deployment base path.
- Do NOT clear IndexedDB, OPFS, or `localStorage` herd data in this action.

## Spec
- **Pure helper `src/domain/scopedCacheFilter.ts`:**
  - `partitionCachesForDeployment(cacheNames, appScopePrefix): { matching: string[]; skipped: string[] }`
  - `isServiceWorkerInScope(swScopeUrl, appScopeUrl): boolean` (exact origin + pathname prefix boundary check so `/app/` never matches `/app-2/`).
- **UI:** preview list showing **"Will clear (N)"** and **"Will leave alone (M)"** before the user clicks **Clear App Shell Cache** with inline confirmation (focus `Cancel`, `Escape` cancels).

## Slices
- **Slice A:** Add `scopedCacheFilter.ts` + Vitest tests (boundary test `/Pedigree/` vs `/Pedigree-dev/` and `/A3-5/` vs `/A3-50/`) + wire preview and scoped reset in `DiagnosticsCacheRecoveryCard.tsx`.

## A11y (delta from WO-COMMON)
- Inline confirm focuses `Cancel` + `Escape`; `role="status"` `aria-live="polite"` confirmation listing exact count cleared vs. left untouched.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): preview clearly separates matching vs. sibling caches; herd records remain untouched after reset.
- [ ] Path-boundary safe  [ ] Sibling deployments untouched  [ ] Herd data untouched  [ ] Preview before clearing.

## Stop if
Cache naming scheme lacks a deterministic deployment prefix — never fall back to wiping all caches; leave unidentifiable caches in `skipped` and explain honestly.
