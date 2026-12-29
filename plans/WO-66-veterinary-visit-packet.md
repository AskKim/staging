# WO-66: Optional "Veterinary Visit Packet" (One Animal or Whole Herd)

- **Status:** Open | **Source:** Brainstorm `#112`
- **Bucket:** `Now` (owner-approved — build directly, no extra approval pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Generate a crisp 1-page printable **Vet Visit Packet** from `AnimalProfileView` (and optional multi-animal / whole-herd entry in `ReportsScreen` when enabled) combining signalment, age, weight trend, BCS, recent treatments/dosages, active withdrawal dates, and the last 14 days of care notes.

## Read first
1. `src/components/herd/AnimalProfileView.tsx` (grep print / care / withdrawal / export)
2. `src/components/PrintPreviewModal.tsx`
3. `src/components/ReportsScreen.tsx` (grep packet / print)

## Do NOT
- Do NOT flip `reports` visibility in `contentPluginManifest.ts`.
- Do NOT invent missing weights, doses, or dates — print `Not recorded` honestly.
- Do NOT truncate active withdrawal holds inside the packet even if older than 14 days.

## Spec
- **Pure builder `src/domain/vetVisitPacket.ts`:**
  - `buildVetVisitPacket(animal, weights, careEntries, todayIso)` returning structured sections (signalment, recent weights up to 6, active withdrawals regardless of age, last 14 days of care/notes via UTC date math).
  - Plain-text / safe print HTML renderer escaping all user text.
- **UI:** **Vet Visit Packet** button inside `AnimalProfileView` opening `PrintPreviewModal` (1-page print layout, grayscale safe, includes owner notes box for vet hand-writing).

## Slices
- **Slice A:** Add `vetVisitPacket.ts` + Vitest tests (active holds older than 14 days still included, 14-day UTC note cutoff, missing fields say `Not recorded`, HTML escaping).
- **Slice B:** Wire **Vet Visit Packet** button in `AnimalProfileView.tsx` → `PrintPreviewModal`.

## A11y (delta from WO-COMMON)
- `min-h-11` trigger button; clean heading hierarchy (`h1`/`h2`), semantic tables with `<th scope>`, readable grayscale contrast.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): open Vet Visit Packet on an animal → 1-page summary fits cleanly, active withdrawals shown, zero blank crashes for sparse animals.
- [ ] Active holds always included  [ ] Sparse animals safe  [ ] Works with `reports` hidden  [ ] HTML-escaped notes.

## Stop if
Care entries are not yet passed to `AnimalProfileView` — read from the existing care hook/prop already available in Herd without adding DB queries.
