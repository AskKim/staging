# WO-69: "Co-Owned / Leased Animal" Tag & Pedigree Attribution

- **Status:** Open | **Source:** Brainstorm `#82`
- **Bucket:** `Now` (owner-approved — build directly, no extra approval pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let keepers mark an animal as **Co-Owned**, **Stud Service**, or **On Lease** inside `AnimalEditorModal.tsx` with an optional partner farm/person name, lease return date, and custom attribution line printed on pedigrees (`Owned by Farm A / Leased to Farm B`). Link optional CRM contact selector only when `crm` is enabled.

## Read first
1. `src/components/AnimalEditorModal.tsx` (grep `ownerName` / `breederName`)
2. `src/domain/shareablePedigreeCard.ts` (grep owner)
3. `src/components/ClientCrmScreen.tsx` (check if route enabled)

## Do NOT
- Do NOT flip `crm` or `calendar` visibility in `contentPluginManifest.ts`.
- Do NOT invent new required fields (everything optional, blank by default).
- Do NOT break existing `ownerName` display on animals with no arrangement.

## Spec
- **Pure helper `src/domain/ownershipAttribution.ts`:**
  - Types: `OwnershipArrangement = 'sole' | 'co-owned' | 'leased' | 'stud-service'`.
  - `formatOwnershipAttribution({ arrangement, primaryOwner, partnerName, customLine }): string`.
- **UI:**
  - Optional collapsible **Co-Ownership / Lease** fields inside `AnimalEditorModal.tsx`: arrangement selector, partner name text input (or CRM picker if `isRouteEnabled('crm')`), optional return date (`YYYY-MM-DD`), and optional custom pedigree line.
  - Display formatted attribution subtly in pedigree card export & `AnimalProfileView`.

## Slices
- **Slice A:** Add `ownershipAttribution.ts` + Vitest tests (all 4 arrangements, custom line override, blank partner fallback).
- **Slice B:** Wire optional fields in `AnimalEditorModal.tsx` + attribution line in `shareablePedigreeCard.ts` (and `AnimalProfileView` if minimal).

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on every input/select; `min-h-11` controls; date input validates real `YYYY-MM-DD` without rollover.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): set animal to `On Lease` with partner farm → saves cleanly, attribution line renders on pedigree card; works with `crm` hidden.
- [ ] All fields optional  [ ] Works with `crm`/`calendar` hidden  [ ] Clean pedigree attribution  [ ] Valid date handling.

## Stop if
Adding fields to `Animal` triggers `check:schema-change-bump` — record a `humanAttentionRegister.ts` row rather than bumping schema version unilaterally.
