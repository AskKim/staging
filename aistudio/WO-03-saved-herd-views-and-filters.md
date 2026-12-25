# WO-03: Saved Herd Views & Remembered Filters

- **Brainstorm ID:** `#8` (Rank #3 in `brainstorm-biggestwins.md`)
- **Bucket:** `Now` (visible in keeper build)
- **Target Model:** Small/fast coding model (all design decisions pre-made below)
- **Slices:** 2 small slices

## Goal
Remember the last active Herd filter/sort per species and let keepers save 1-tap named filter views (e.g., `"For Sale"`, `"Active Withdrawal"`, `"Needs Fix"`) using a **reusable persisted view-spec pattern** that other list screens can adopt later.

## Read First (ONLY these — do not scan the repo)
1. `src/components/herd/useHerdFilterState.ts` (full file, 152 lines)
2. `src/components/HerdScreen.tsx` (search `useHerdFilterState` — read ±40 lines around usage)
3. `src/components/herd/herdSelectors.ts` (top 40 lines to confirm filter field types)

## Do NOT Touch
- `src/main.tsx`, `src/App.tsx`, `index.html`
- `node_modules/@askkim/offline-pwa-engine/`
- `AGENTS.md`, `GEMINI.md`, `.ai-studio-slim-meta.json`
- Do NOT touch hidden modules (`shows`, `e-legs`, `crm`, `feed`).
- Do NOT persist `checkedIds` (bulk selection checkboxes must always start empty on visit!).
- Do NOT use `as any`, `@ts-ignore`, `@ts-expect-error`, or `window.prompt`.

## Pre-Decided Design (Copy This Exactly)

### 1. Reusable Generic Helper (`src/domain/savedViews.ts` — zero livestock/DOM deps except optional storage adapter)
```ts
export interface SavedViewRecord<TFilter> {
  id: string;
  name: string;         // Trimmed, max 40 chars
  filter: TFilter;
  createdAt: string;    // ISO timestamp
}
export interface ScopedSavedViewsStore<TFilter> {
  version: 1;
  lastByScope: Record<string, TFilter>;
  presetsByScope: Record<string, SavedViewRecord<TFilter>[]>;
}
```
- Pure functions:
  - `loadSavedViews<T>(key: string, sanitize: (raw: unknown) => T | null): ScopedSavedViewsStore<T>`
  - `saveLastView<T>(store, scope, filter): ScopedSavedViewsStore<T>`
  - `upsertPresetView<T>(store, scope, name, filter, id?): ScopedSavedViewsStore<T>` (cap 12 presets per scope; reject blank name)
  - `deletePresetView<T>(store, scope, id): ScopedSavedViewsStore<T>`
- Storage key for Herd: `'pedigree.herd.savedViews.v1'` (scope = `activeSpeciesId` or normalized species name).
- Every `localStorage` call wrapped in `try/catch` with safe fallback (quota / private mode never crashes).
- **Important:** When `sanitize` runs on load, validate every enum field against known allowed values (fall back to `INITIAL` if a future version drops a tab).

### 2. Wire Into `useHerdFilterState.ts`
- Accept optional `speciesScope?: string` parameter (default `'default'`, backward-compatible so existing callers/tests still compile!).
- On species switch, restore `lastByScope[speciesScope]` (clearing `checkedIds` and keeping `searchQuery` empty unless user explicitly saved it inside a preset — wait: make **searchQuery optional** inside preset save with checkbox `"Include search text"`, default OFF so presets stay evergreen).
- Expose: `savedPresets`, `activePresetId`, `saveCurrentAsPreset(name, includeSearch)`, `applyPreset(id)`, `deletePreset(id)`.

### 3. Compact UI Strip (`src/components/herd/HerdSavedViewsBar.tsx`)
- Single horizontally scrollable chip row above the Herd filter tabs (clean on `360px` phone).
- Chips: each saved preset (tap to apply, shows active border + checkmark) + **`+ Save View`** button.
- Clicking **`+ Save View`** opens a tiny inline form (NO `window.prompt`!) with name input, `"Include search text"` checkbox, **Save**, and **Cancel**.
- Deleting a preset uses a small inline **Delete** icon button with a clear `aria-label` (and 1-tap confirm OR calls Undo if WO-02 exists).
- When active filters match a preset, visually mark that chip active (`aria-pressed="true"`).

## Slices

### Slice A — Pure `savedViews.ts` + Hook + Unit Tests
1. Create `src/domain/savedViews.ts` + unit tests (sanitize invalid JSON, species isolation, cap 12, delete, update).
2. Extend `src/components/herd/useHerdFilterState.ts` with `speciesScope` + preset actions.

### Slice B — `HerdSavedViewsBar.tsx` + Wire in `HerdScreen.tsx`
1. Create `src/components/herd/HerdSavedViewsBar.tsx`.
2. Pass `activeSpecies` into `useHerdFilterState` in `HerdScreen.tsx` and render `<HerdSavedViewsBar />`.

## Accessibility Checklist (Mandatory)
- Every chip and button: `min-h-11` (`>= 44px` tall).
- Name input has an explicit `<label htmlFor>` (placeholder alone is NOT enough).
- Active preset chip: `aria-pressed="true"` + visible border/checkmark (not color alone).
- Delete button: `aria-label="Delete saved view <name>"`.
- Horizontal chip row uses smooth keyboard focus scrolling and zero trapped overflow at `360px`.
- Announce `"Applied view: <name>"` / `"Saved view: <name>"` via `role="status"` `aria-live="polite"`.

## Guardrails & Verification
```bash
npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build
```
Visual check: at **360px** and **1280px**, save `"For Sale"`, switch species (confirm preset list is isolated to its species!), reload page, confirm last filter & preset persist.

## Report Back Format
Reply in 3–5 short lines: files changed, species-isolation check result, browser check result, `Verified: PASS/FAIL`, `Need from you:`.

## Robustness Addendum (Muse, 2026-12-25)

Before starting: confirm every Read-First path still exists (grep, don't assume); if a pointer moved, follow the symbol, note the new path in your report. Principles that override convenience: never cause data loss, hand the keeper their choices, sample animals are always sample, `9.5` is decimal / `9#5` is lb-oz. Decision-shaped unknowns go to the human queue (`src/domain/humanAttentionRegister.ts`) — don't guess-fix. Engine is a pinned npm package (alpha.5 in A3-5; alpha.6 unpublished by policy): never edit it or bump the pin. Land via merge train (`queue-*` branch) only; never Pedigree, never direct main.
- **Changed since creation:** performance batch landed (COI cache, one-pass facets, search fields). Saved views must not reintroduce per-keystroke full scans; applying a preset is one filter-state write.
- **Edge cases:** preset referencing deleted species/breed values sanitizes to INITIAL per-field, not whole-preset loss; duplicate preset names (allow, disambiguate by id); storage quota full → keep in-memory, warn once; sample-herd views don't leak into real herd scope.
- **Acceptance:** [ ] species isolation proven [ ] checkedIds never persisted [ ] corrupt store → defaults, no crash [ ] 12-cap enforced with message.
- **Stop if:** filter state shape changed since writing — update sanitize mapping first, don't cast.
