# WO-81: Saved Medication & Treatment Presets

- **Status:** Open | **Source:** Brainstorm `#32`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let keepers save reusable **Treatment Presets** (medication name, optional dose-per-weight note, route, and withdrawal days) inside `HerdCareJournal.tsx` and `BenchScreen.tsx` so routine preventative care auto-fills every field in one tap.

## Read first
1. `src/components/herd/HerdCareJournal.tsx` (lines 1–120 + grep withdrawal / medication)
2. `src/components/BenchScreen.tsx` (grep care / treatment / medication)

## Do NOT
- Do NOT auto-submit or silently apply a treatment without keeper review (preset only fills inputs).
- Do NOT invent default dosages or medical advice — keepers enter and own every preset value.
- Do NOT throw if `localStorage` is unavailable or full.

## Spec
- **Pure helper `src/domain/treatmentPresets.ts`:**
  - `TreatmentPreset` shape (`id`, `label`, `medication`, `doseGuide`, `route`, `withdrawalDays`).
  - Safe `try/catch` `localStorage` load/save/delete helpers (species-scoped, capped at 25 presets, rejects negative withdrawal days).
- **UI:** compact **Apply Preset** chip/select strip + **Save current as preset** button inside `HerdCareJournal.tsx` (and quick preset chips inside `BenchScreen.tsx` care entry).

## Slices
- **Slice A:** Add `treatmentPresets.ts` + Vitest tests (species scoping, 25-cap, corrupt storage fallback, negative withdrawal rejected) + wire preset strip in `HerdCareJournal.tsx` and `BenchScreen.tsx`.

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on preset inputs/select; `min-h-11` controls; inline delete confirm focuses `Cancel` + `Escape`; `role="status"` `aria-live="polite"` announcement when preset fills fields.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): save a preset, clear form, tap preset → all fields fill accurately without auto-saving; persists across reload.
- [ ] Zero fabricated drug doses  [ ] Never auto-submits  [ ] Species scoped  [ ] Corrupt storage safe.

## Stop if
`BenchScreen` care inputs use different field names — map the preset fields cleanly onto existing state setters without changing Bench layout.
