<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T3-07d — Species fallback and stored default, out of tonight's audit

**Status:** Proposal for Kim — decision needed; no app code changed by this page.  
**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** Follow-up to the 2027-01-01 `npm run audit:rabbit-isms` run on `origin/main` `cd074d1f6`: **26 hits in 936 scanned files**, split below into Parts A, B and C. File:line and exact text are from that commit.  
**Goal:** Remove hardcoded `Rabbit` fallbacks without changing existing saved records or breaking Rabbit-only keepers.

---

## Recommendation

Do **Part A** now as a small copy-only slice; it has no data effect and no Rabbit-only keeper impact beyond two example labels. Do **Part B** only behind a species-neutral default species choice: add the setting and first-run onboarding choice first, then have importer, OCR, Tidy and saved-record fallbacks read that choice (or the active species) instead of `Rabbit`; a blank value must ask the keeper, not invent a species. Leave **Part C**'s existing saved values and records alone: do not migrate records or stored defaults that already say `Rabbit`, because they cannot be told apart from real Rabbit records; keep Rabbit for Rabbit-only keepers and apply the new default only to new workspaces or an explicit keeper change.

---

## Part A — Plain text only (5 hits)

Do this now. These change words a keeper sees or downloads; none changes a saved record or species selection.

| File:line | Exact current text | Where a keeper sees it |
|---|---|---|
| `src/components/calendar/MonthGrid.tsx:59` | `[/nestbox/i, 'Nestbox'],` | `shortEventLabel` fallback helper; no current screen uses it (the grid now shows full titles), tests only. |
| `src/components/external-importer/useExternalImporterDiagnostics.ts:27` | `fallbackSpecies.trim() || activeSpeciesName || snapshot.settings.defaultSpecies || 'Rabbit';` | Downloaded starter CSV: filename and example species rows when no species exists. |
| `src/components/settings-sync/calendarSection/CalendarSectionPart3.tsx:224` | `const spLabel = activeSp?.name || activeSpeciesName || 'Rabbit';` | Settings → Calendar live preview: `[Rabbit]` suffix. |
| `src/components/speciesEditor/SpeciesEditorFormFields.tsx:174` | `placeholder="RAB"` | Species Editor → Calendar code field placeholder. |
| `src/components/speciesEditor/SpeciesEditorFormFields.tsx:240` | `placeholder="Auto (rabbit 6, cavy 4)"` | Species Editor → Junior Age field placeholder. |

**What a keeper sees today:** `RAB` in the empty calendar code box, `Auto (rabbit 6, cavy 4)` in the Junior Age box, `[Rabbit]` in the calendar preview when no species profile matches, and a Rabbit example in the starter CSV download when no species is active or stored. The only other hit is the legacy `Nestbox` short-label helper, which tests cover but no current screen calls.

**Proposed neutral behaviour:** Use `placeholder="ABC"` and change the adjacent help example from `RAB - bred Buck x Dam` to `ABC - bred Sire x Dam` (terms already in the app). Use `placeholder="Auto (species default)"`. Use `[Species]` in the calendar preview when no profile matches. Use `Species` for the starter CSV fallback (filename and example rows). Change the legacy short label to `Care` (already a Task category), or remove the dead helper if no caller is planned. Leave the Rabbit preset itself unchanged.

**What could change for a Rabbit-only keeper:** Nothing in data, defaults, the Rabbit preset or saved records changes. Empty-field placeholders look neutral; once Rabbit is active the calendar preview and starter CSV still show Rabbit. No Rabbit label the keeper relies on is removed.

**Tests that prove it:**
- `src/components/__tests__/monthGridLayout.render.test.tsx`: `shortEventLabel` for a Nestbox title returns the neutral word (`Care`) or the unused helper test is removed.
- `src/components/__tests__/speciesEditorModal.deep.render.test.tsx`: placeholders read `ABC` and `Auto (species default)`; help copy uses `ABC - bred Sire x Dam`.
- `src/components/__tests__/CalendarSection.paths.test.tsx` (`renders the preview fallbacks for missing species...`): preview renders `[Species]`, not `[Rabbit]`.
- `src/components/__tests__/hubImportsPanel.render.test.tsx` and `externalImporterPanel.render.test.tsx`: starter template download with no active/default species has neutral filename and `Species` example rows.
- `npm run audit:rabbit-isms` exits 0 and no longer lists these five file:line hits.

---

## Part B — Keeper-facing prefills, import/scan/tidy defaults and saved-record species fallbacks (15 hits)

Do this behind the species-neutral default setting and onboarding choice, not as a standalone word swap.

| File:line | Exact current text | Role |
|---|---|---|
| `src/components/diagnostics/DiagnosticsDatabaseHealthCard.tsx:58` | `const activeSpecies = snapshot.settings.defaultSpecies || snapshot.speciesProfiles[0]?.name || 'Rabbit';` | Tidy Herd modal title `Tidy Herd · Rabbit`, tidy text and group filter. |
| `src/components/external-importer/useExternalImporterSetup.ts:40` | `activeSpeciesName || snapshot.settings.defaultSpecies || 'Rabbit'` | External Importer screen: Default Species prefill and import fallback. |
| `src/components/external-importer/useExternalImporterArchivePreview.ts:71` | `fallbackSpeciesName: fallbackSpecies.trim() || 'Rabbit',` | Archive preview parser fallback for rows with no species. |
| `src/components/hub/HubBackupPanel.tsx:577` | `activeSpeciesName || snapshot.settings.defaultSpecies || snapshot.speciesProfiles[0]?.name || 'Rabbit'` | Tidy task created from Backup panel stores species `Rabbit`. |
| `src/components/pedigreeOcr/usePedigreeOcrScanner.ts:43` | `activeSpeciesName || snapshot.settings.defaultSpecies || 'Rabbit';` | Pedigree OCR screen: Target Livestock Species prefill and staged scan species. |
| `src/app/animalCsvConfig.ts:188` | `const fallbackSpecies = (options.fallbackSpecies || '').trim() || 'Rabbit';` | Animal CSV import: rows with no species saved as `Rabbit`. |
| `src/app/animalProfileSchema.ts:145` | `profiles: profiles.map((p) => normalizeAnimalProfileRecord(p, p.species || 'Rabbit')),` | Saved/exported animal profiles fill `Rabbit`. |
| `src/app/pedigreeAppWiring.ts:401` | `const normalized = profiles.map((p) => normalizeAnimalProfileRecord(p, p.species || 'Rabbit'));` | `saveProfiles`: saved animals get `Rabbit`. |
| `src/app/pedigreeAppWiring.ts:423` | `const clean = normalizeAnimalProfileRecord(item, item.species || 'Rabbit');` | `upsertProfiles`: merged/imported animals saved as `Rabbit`. |
| `src/hooks/workspaceStore/collectionJudgeNotebookActions.ts:58` | `species: club.species || activeSpeciesNameRef.current || 'Rabbit',` | Saved judge club record species. |
| `src/hooks/workspaceStore/collectionJudgeNotebookActions.ts:100` | `species: assignment.species || activeSpeciesNameRef.current || 'Rabbit',` | Saved judge assignment species. |
| `src/hooks/workspaceStore/collectionJudgeNotebookActions.ts:142` | `species: expense.species || activeSpeciesNameRef.current || 'Rabbit',` | Saved judge expense species. |
| `src/hooks/workspaceStore/collectionLogActions.ts:65` | `harvest.species || activeSpeciesNameRef.current || 'Rabbit'` | Saved wool harvest species. |
| `src/hooks/workspaceStore/collectionLogActions.ts:110` | `species: trip.species || activeSpeciesNameRef.current || 'Rabbit',` | Saved mileage trip species. |
| `src/hooks/workspaceStore/collectionLogActions.ts:152` | `species: entry.species || activeSpeciesNameRef.current || 'Rabbit',` | Saved journal entry species. |

**What a keeper sees today:** With no active/default species, the External Importer Default Species box and the OCR Target Livestock Species box prefill `Rabbit`, and the Tidy Herd modal says `Tidy Herd · Rabbit` / `No remaining rabbit quick fixes`. Missing species on CSV or archive import, profile save/export, OCR scan staging, collection log records, judge notebook records and the Tidy task are silently saved as `Rabbit`. The keeper can later see `Rabbit` in Herd records, import previews, task rows or backup exports, or find a non-rabbit record filed under Rabbit.

**Proposed neutral behaviour:** Resolve in this order: active species → saved default species → first configured species → blank, and ask the keeper to choose if still blank. Never substitute the literal `Rabbit`. Prefills show the chosen species, or an empty field with `Choose species` / the existing `Default Species` label; when profiles exist, use the active or first profile. Import and scan parsers use the keeper's chosen fallback, or refuse/ask rather than silently writing `Rabbit`. Tidy uses the active or first profile, and skips the wizard/task when no profile exists. Collection log, judge notebook and Tidy record species fields use the active/chosen species; if none exists, require a choice or leave the record untagged instead of `Rabbit`.

**What could change for a Rabbit-only keeper:** A keeper with Rabbit active or configured still gets Rabbit in every prefill, import, scan and Tidy action. In an empty workspace they choose Rabbit once; when Rabbit is the only configured profile, it is the first profile and is selected automatically. Existing saved Rabbit records stay unchanged, and the Rabbit preset remains available. The only new step is an explicit choice where the app used to assume Rabbit.

**Tests that prove it:**
- `src/app/__tests__/animalCsvConfigArms.test.ts` and `animalProfileSchema.test.ts`: a missing species uses an explicit fallback/active species or refuses; an empty fallback never becomes Rabbit.
- `src/components/__tests__/externalImporterPanel.render.test.tsx`, `hubImportsPanel.render.test.tsx`, `externalImporterHookResiduals.test.tsx` and `useExternalImporterBindings.paths.test.tsx`: prefill is the active/first species, blank when none; archive rows with no species use the chosen fallback.
- `src/components/__tests__/pedigreeOcrScannerPanel.render.test.tsx` and `src/domain/__tests__/pedigreeOcrArms.test.ts`: Target Livestock Species prefill follows active/first species; staged records follow the typed target species.
- `src/components/diagnostics/__tests__/HerdTidyWizardModal.render.test.tsx`, `src/components/__tests__/diagnosticsAndSupportPanel.deep.render.test.tsx`, `tidyPanel.render.test.tsx` and `src/domain/__tests__/workspaceTidy.test.ts`: empty workspace has no `Rabbit` title/task; active/first species is used.
- `src/hooks/__tests__/collectionActions.test.tsx`, `collectionLogActions.paths.test.tsx`, `collectionJudgeNotebookActions.paths.test.tsx` and `pedigreeAndCollectionResiduals.test.ts`: saved records use active/chosen species and never Rabbit when active is empty.
- `npm run audit:rabbit-isms` exits 0 and no longer lists these 15 hits.

---

## Part C — Stored `defaultSpecies = 'Rabbit'` and startup/restore/reset defaults

Leave existing saved values and records alone. Decide the new default through onboarding or a setting.

**Stored defaults and adjacent defaults outside the audit's scan:**

| File:line | Exact current text | Role |
|---|---|---|
| `src/domain/models/helpers/schemaAndSnapshots.ts:99` | `defaultSpecies: 'Rabbit',` | Empty fallback settings used when storage cannot be read. |
| `src/storage/sqliteRowMappers/settingsRows.ts:44` | `defaultSpecies: 'Rabbit',` | Default row when no settings row exists. |
| `src/storage/sqliteRowMappers/settingsRows.ts:91` | `defaultSpecies: String(s_row.default_species || 'Rabbit'),` | SQLite settings mapper fallback. |
| `src/domain/snapshotChecksum.ts:58` | `defaultSpecies: s.defaultSpecies || 'Rabbit',` | Checksum normalisation mirrors storage default. |
| `src/domain/sampleData/buildFullPredefinedSampleSnapshot.ts:45` | `defaultSpecies: existingSettings?.defaultSpecies || 'Rabbit',` | Factory/sample snapshot default. |
| `src/domain/workspaceBackupParsing/settings.ts:72` | `sanitizeSingleLineText(rawSettings.defaultSpecies, 100) || fallbackSettings.defaultSpecies || 'Rabbit',` | Backup settings parser fallback. |
| `src/domain/workspaceBackupParsing/operations.ts:294` | `.map((wh: unknown) => normalizeWoolHarvest(wh, settings.defaultSpecies || 'Rabbit'))` | Backup wool record species fallback. |
| `src/hooks/workspaceStore/useWorkspaceStoreState.ts:132` | `const [activeSpeciesName, setActiveSpeciesName] = useState<string>('Rabbit');` | Initial active species before startup landing. |
| `src/app/animalProfileSchema.ts:64` | `fallbackSpecies = 'Rabbit'` | Default parameter on `normalizeAnimalProfileRecord` (also `:115`). |
| `src/domain/importers/pedigreeOcrLayoutAndPreview.ts:63` | `fallbackSpecies = 'Rabbit'` | OCR preview default parameter. |
| `src/domain/importers/csvStarterTemplate.ts:68` | `const cleanSpecies = (speciesName || '').trim() || 'Rabbit';` | Starter CSV generator fallback. |
| `src/domain/models/helpers/species.ts:22` | `const clean = (speciesName || 'Rabbit').trim() || 'Rabbit';` | Species profile resolver fallback. |

**Runtime startup, restore and reset defaults (audit hits):**

| File:line | Exact current text | When it picks Rabbit |
|---|---|---|
| `src/hooks/workspaceStore/opfsVaultUnits.ts:170` | `deps.setActiveSpeciesName(payload.migrated.snapshot.settings.defaultSpecies || 'Rabbit'),` | Restore Backup Copy. |
| `src/hooks/workspaceStore/speciesSampleActionUnits.ts:297` | `deps.setActiveSpeciesName(factorySnapshot.settings.defaultSpecies || 'Rabbit');` | Restore factory defaults. |
| `src/hooks/workspaceStore/startupLanding.ts:58` | `const defaultSpecies = initial.settings.defaultSpecies || 'Rabbit';` | Startup landing. |
| `src/hooks/workspaceStore/syncColdStoreActions.ts:179` | `setActiveSpeciesName(fresh.settings.defaultSpecies || 'Rabbit');` | Wiped-storage recovery reset. |
| `src/hooks/workspaceStore/useSpeciesProfileWrites.ts:209` | `currentSnapshot?.speciesProfiles.find((p) => p.id !== profile.id)?.name || 'Rabbit';` | Deleting the active species when no other profile exists. |
| `src/hooks/workspaceStore/useStartupHydration.ts:119` | `setActiveSpeciesName(emergencySnapshot.settings.defaultSpecies || 'Rabbit');` | Emergency startup recovery. |

**What a keeper sees today:** New and fallback workspaces store `defaultSpecies: 'Rabbit'`; if a default is blank, startup lands on the Rabbit dashboard, and Backup Copy restore, wiped-storage reset, factory restore, emergency recovery and deleting the last active species can also select Rabbit. Empty species values in storage, backup parsing, checksum normalisation and factory samples become Rabbit. A non-rabbit keeper can land in the wrong species without choosing it; a Rabbit-only keeper sees Rabbit as expected.

**Proposed neutral behaviour:** The default species comes from onboarding or a Settings choice, with Rabbit offered as one choice. If unset, resolve to the first configured species, or stay blank until the keeper chooses; never literal `Rabbit`. Startup, restore, reset, emergency recovery and delete-profile fallbacks use the saved default if present, else the first configured species, else blank. SQLite mapper, backup parser, checksum normalisation and sample snapshot fallbacks stay aligned so absent defaults round-trip without injecting Rabbit. Existing saved `defaultSpecies` values and records that already say `Rabbit` stay untouched; do not migrate or rewrite them automatically because **existing records cannot be told apart from real Rabbit records and need keeper review**. If a keeper changes species later, show the affected records for review instead of guessing.

**What could change for a Rabbit-only keeper:** A Rabbit-only workspace that already stores `defaultSpecies: 'Rabbit'` opens exactly as before; no saved record changes. Onboarding must make Rabbit a one-tap choice and preselect it when Rabbit is the only configured profile, so a Rabbit-only keeper does not lose the automatic Rabbit landing. Only a new workspace or an explicit keeper choice changes the default.

**Tests that prove it:**
- `src/hooks/__tests__/startupLanding.paths.test.ts`, `startupHydrationArms.test.ts`, `startupHydrationRecovery.test.ts`, `opfsVaultActions.test.ts`, `speciesProfileActions.test.ts`, `speciesProfileWrites.test.ts`, `syncActionsResiduals.test.ts` and `speciesDataActionUnits.paths.test.ts`: blank default with profiles `[Sheep, Rabbit]` selects Sheep/first profile; blank with no profiles stays blank and asks; deleting the last active profile does not create Rabbit.
- `src/domain/__tests__/snapshotChecksum.test.ts`, `backupFieldRoundTrip.test.ts` and `src/domain/__tests__/dataHealthCheck.test.ts`: absent default round-trips through SQLite mapper, backup parser and checksum without injecting Rabbit.
- New legacy-record test: a snapshot with `defaultSpecies: 'Rabbit'` and mixed real Rabbit and other-species records survives boot, Backup Copy restore, wiped reset and factory restore unchanged; no automatic rewrite happens, and an explicit keeper change lists records for review.
- Onboarding/settings test: choosing Sheep writes Sheep only for that workspace; choosing Rabbit in a Rabbit-only workspace writes/keeps Rabbit and lands on Rabbit.
- `npm run audit:rabbit-isms` exits 0 and no longer lists the six Part C runtime hits; `npm run verify:fast` passes after all accepted slices.

---

## Out of Scope

- Editing the live `AskKim/Pedigree` repo, release/deploy files, or boot-locked files.
- Removing the Rabbit preset or Rabbit-specific species features.
- Automatically migrating or rewriting existing saved records or stored `defaultSpecies` values that already say `Rabbit`.
- Turning `npm run audit:rabbit-isms` into a blocking gate; it stays warn-only with exit 0.

## Done When

- Kim records the decision on the recommendation above.
- Each accepted Part has its listed tests passing, `npm run verify:fast` passes, and existing Rabbit-only workspaces and legacy Rabbit records remain unchanged.
