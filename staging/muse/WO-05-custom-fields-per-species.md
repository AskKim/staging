# WO-05: Custom Fields / Breeder Traits Per Species

- **Brainstorm ID:** `#52` (Rank #5 in `brainstorm-biggestwins.md`)
- **Bucket:** `Now` (visible in keeper build — `SpeciesEditorModal`, `AnimalEditorModal`, `Herd`, and CSV export are `active`)
- **Target Model:** Small/fast coding model (all design decisions pre-made below)
- **Slices:** 3 tiny slices (do NOT combine all 3 in one giant pass!)

## Goal
Let each species define **up to 5 optional custom fields** (e.g., *Horn Status*, *Fleece Micron*, *Temperament*, *Leg Band Color*) that appear automatically in `AnimalEditorModal`, Herd search, and CSV export — keeping default forms clean for users who add zero custom fields.

## Read First (ONLY these — do not scan the repo)
1. `src/components/SpeciesEditorModal.tsx` (lines 70–130 + grep `export` / `save` handler)
2. `src/components/AnimalEditorModal.tsx` (grep `AnimalEditorSpeciesFields` / `AnimalSaveDraft`)
3. `src/components/herd/herdSelectors.ts` (search matching logic — read ±30 lines)
4. `src/domain/importers/csvPedigreeImporter.ts` (search header/column export mapping only if editing CSV)

## Do NOT Touch
- `src/main.tsx`, `src/App.tsx`, `index.html`
- `node_modules/@askkim/offline-pwa-engine/`
- `AGENTS.md`, `GEMINI.md`, `.ai-studio-slim-meta.json`
- Do NOT alter existing built-in rabbit/goat/species fields or break records with no custom fields!
- Do NOT add `customFields` UI into hidden modules (`shows`, `crm`, `genetics`, `wool`).
- Do NOT use `as any`, `@ts-ignore`, `@ts-expect-error`.

## Pre-Decided Design (Copy This Exactly)

### Pure Schema & Validation (`src/domain/customSpeciesFields.ts`)
Zero React/DOM imports — pure TypeScript schema reusable by editors, search, CSV, and future print cards!
```ts
export type CustomFieldType = 'text' | 'number' | 'choice' | 'yesno';

export interface CustomFieldDefinition {
  id: string;          // Stable slug/key, e.g. `cf_horn_status` (never change once created!)
  label: string;       // Max 32 chars, trimmed
  type: CustomFieldType;
  choices?: string[];  // Only when type === 'choice' (max 12 choices, trimmed)
}

export type CustomFieldValue = string | number | boolean;
export type AnimalCustomFieldsMap = Record<string, CustomFieldValue>;

export const MAX_CUSTOM_FIELDS_PER_SPECIES = 5;
```
- Attach **optional** fields (backward-compatible, NO destructive migration!):
  - Species config: `customFields?: CustomFieldDefinition[]`
  - Animal record: `customFields?: AnimalCustomFieldsMap`
- Pure helpers:
  - `createCustomFieldId(label: string, existingIds: string[]): string`
  - `validateCustomFieldDef(def: CustomFieldDefinition): string | null` (plain-English error or `null`)
  - `sanitizeAnimalCustomFields(defs, raw): AnimalCustomFieldsMap`
  - `formatCustomFieldValue(def, value): string` (always returns plain English: `Yes`/`No` for boolean)
  - `animalMatchesCustomFieldQuery(defs, values, query): boolean` (case-insensitive substring match)

## Slices

### Slice A — Pure `customSpeciesFields.ts` + Optional Types + Tests
1. Create `src/domain/customSpeciesFields.ts` + Vitest tests (slug uniqueness, max 5 cap, invalid choice fallback, search matching, formatting).
2. Add optional `customFields?` to the species definition type and animal record type (check `check:schema-change-bump` — purely optional).

### Slice B — Define Fields in `SpeciesEditorModal.tsx`
1. Add a collapsible **"Optional Custom Fields (0 / 5)"** section inside `SpeciesEditorModal.tsx` (collapsed by default so novices never see clutter!).
2. Each row: Label input, Type dropdown (`Text`, `Number`, `Dropdown list`, `Yes / No`), optional comma-separated choices input when `Dropdown list` is chosen, and **Remove** button (with calm inline note: *"Removing hides this field on forms; saved animal values stay safe until exported."*).
3. Disable **+ Add Custom Field** at 5 fields with plain text *"Maximum 5 custom fields per species."*

### Slice C — Render in `AnimalEditorModal.tsx`, Search & CSV Export
1. Create small component `src/components/animalEditor/AnimalEditorCustomFieldsSection.tsx` — returns `null` when the species defines **0** custom fields!
2. Mount it inside `AnimalEditorModal.tsx` so keepers fill values cleanly (using `<input>` / `<select>` / Yes-No segmented buttons).
3. Include `animalMatchesCustomFieldQuery` in `herdSelectors.ts` search matching.
4. Append species custom-field columns cleanly in the active CSV exporter (`custom:<id>` or field label) — omit when species has 0 custom fields.

## Accessibility Checklist (Mandatory)
- Every input/select/checkbox has an explicit `<label htmlFor>` (never placeholder-only).
- Choice buttons / Yes-No controls: `min-h-11`, `aria-pressed` or native `<select>`.
- Remove-field button: `aria-label="Remove custom field <label>"`.
- Validation errors rendered directly below the field with `role="alert"` and linked via `aria-describedby`.
- Zero horizontal overflow at `360px` phone width.

## Guardrails & Verification
```bash
npm run verify:fast && npm run check:schema-change-bump && npm run verify:a11y-targets && npm run verify:layers && npm run verify:naming && npm run build
```
Visual check: at **360px** and **1280px**, add 1 `Dropdown` + 1 `Yes/No` field to a species, save an animal with values, search by that custom value in Herd, and verify a species with 0 custom fields looks 100% unchanged!

## Report Back Format
Reply in 3–5 short lines: slice(s) completed, files changed, browser check result, `Verified: PASS/FAIL`, `Need from you:`.
