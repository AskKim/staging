<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T2-02E — `Evans` XML Writer & Round-Trip Bridge

*(Filename kept as `T2-02-evans-io.md` for cross-link stability; slice prefix `T2-02E-*` distinguishes it from `T2-02-herdboss-io.md`.)*

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-196` *(companion to `FIX-112` in `first/T1-12.md`)*  
**Linked HQ (NOT in WO):** `hq-j-evans-xml-tags` *(verify ambiguous tags against real Evans XML sample files — never guess!)*  
**Gate role:** Required for v4 **`Evans` in + out** gate (above `Binder`).  
**Owner decisions (2026-12-30):**
- Always write out matching Evans fields we store (no data loss / entrapment).
- **Keep `<Wool></Wool>` parked/empty** inside Evans XML until real sample tag spec is confirmed.
- **Do NOT build a non-Evans `.htm`/`.html` pedigree table importer** until real user need is shown.

---

## Ground Truth (Verified Paths)

- **Plugin home (see `README.md` §4):** the Evans code lives in `AskKim/pedigree-evans` at `src/plugin/src/domain/importers/evans/` (`@askkim/pedigree-evans` `0.1.0-alpha.2`). `evansXml.ts` in `AskKim/A3-5` is already a shim; `evansReader.ts`, `evansWriter.ts`, `evansImporter.ts` and `evansPreview.ts` are still local copies there. Change the plugin repo copy and the `AskKim/A3-5` copy together, then bump, publish and re-pin.
- **On disk:**
  - `src/domain/importers/evans/evansWriter.ts` (139 lines):
    - `:27–36` defines 8 `EMPTY_SECTIONS`: `Contacts`, `Winnings`, `Litters`, `CritterWeights`, `LitterWeights`, `Mileage`, `PictureMap`, `Wool` — all emitted empty today.
    - `:43–51` `escapeXmlText`.
    - `:53–57` maps `Male`→`'Buck'`, `Female`→`'Doe'`, else `'Unknown'`.
    - `:65–93` writes 18 sparse `Animals` tags (`CID`, `Breed`, `Storage_Area`, `Ear_Num`, `Name`, `Sex`, `Variety`, `Reg_`, `DOB`, `Weight` in grams, `Legs`, `Grand_Ch.__Num`, `DateSold`, `Cage`, `Breeder1`, `Comments`, `SireKey`, `DamKey`).
    - `:107` hardcodes `'Rabbit'` fallback when `options.speciesName`, `defaultSpecies`, and `speciesProfiles[0]` are empty.
    - `:125` writes `<XMLExportVersion>15.003</XMLExportVersion>`.
  - `src/domain/importers/evans/evansImporter.ts` (37 lines).
- **`[PACKED]` (read on `A3-5`):** `src/domain/importers/evans/evansReader.ts` *(verify exact tag, date, sex, and weight-unit expectations before editing!)*.

---

## Slice T2-02E-a — Audit `evansReader.ts` Against `evansWriter.ts`
**Edit (plugin + A3-5):** `AskKim/pedigree-evans` `src/plugin/src/domain/importers/evans/evansWriter.ts` and the `AskKim/A3-5` copy (if control-char escaping needs fix) + Evans round-trip test *(read `[PACKED]` `src/domain/importers/evans/evansReader.ts` first)*

1. Read `[PACKED]` `src/domain/importers/evans/evansReader.ts` on `A3-5` and compare every tag, date format, weight unit, `Storage_Area` string, and sex string (`Buck`/`Doe` vs other species) against `evansWriter.ts`.
2. Flag any unconfirmed/ambiguous XML tag under **`hq-j-evans-xml-tags`** instead of guessing.
3. Verify `escapeXmlText` (`evansWriter.ts:43–51`) strips or safely handles illegal XML 1.0 control characters and preserves exact case-sensitive ear numbers (`IDEA-205`).
4. **Checkpoint:** Automated round-trip test (`buildEvansXml` → `evansReader`) confirms 100% of current 18 `Animals` fields survive unchanged. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-02E-b — Populate Matching Non-Empty Sections (Keep `Wool` Empty)
**Edit (plugin + A3-5):** `AskKim/pedigree-evans` `src/plugin/src/domain/importers/evans/evansWriter.ts` and the `AskKim/A3-5` copy + Evans round-trip test

1. For each section in `EMPTY_SECTIONS` (`evansWriter.ts:27–36`) that matches data this app stores **and** whose exact tags are confirmed by `evansReader.ts` / real Evans XML (`Contacts`, `Winnings`, `Litters`, `CritterWeights`, `LitterWeights`, `Mileage`, `PictureMap`), emit matching `<Record>` entries sparsely (omitting empty values).
2. **Keep `<Wool></Wool>` parked/empty** (non-negotiable owner lock).
3. Leave any unconfirmed tag un-guessed until `hq-j-evans-xml-tags` supplies real sample files (mark `// UNVERIFIED: awaiting hq-j-evans-xml-tags` if needed).
4. **Checkpoint:** Round-trip test verifies populated sections import cleanly back in with zero dropped animals or broken `SireKey`/`DamKey` parent links. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-02E-c — Species Safety & Export Gate Verification
**Edit (plugin + A3-5):** `AskKim/pedigree-evans` `src/plugin/src/domain/importers/evans/evansWriter.ts`, `evansImporter.ts` (if needed) and the `AskKim/A3-5` copies + test

1. Remove silent `'Rabbit'` fallback (`evansWriter.ts:107`) — require an explicit species or return an honest refusal/prompt when workspace has no species configured.
2. Verify multi-species exports write one species per file cleanly without forcing rabbit-only sex labels if `evansReader.ts` supports neutral terms (confirm against `evansReader.ts` / `hq-j-evans-xml-tags`).
3. Confirm no generic `.htm`/`.html` pedigree chart scraper was added.
4. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:naming
   ```
   Record Evans in + out gate readiness in the closing verdict.

---

## Out of Scope

- Guessing Evans XML tag names without `evansReader.ts` or real sample confirmation (`hq-j-evans-xml-tags`).
- Populating `<Wool>` inside Evans XML.
- Building a non-Evans `.htm`/`.html` pedigree chart scraper.
- Herd Boss changes (see [`T2-02-herdboss-io.md`](T2-02-herdboss-io.md)).

## Done When

- `buildEvansXml` → `evansReader` round-trips all 18 `Animals` fields + every confirmed non-empty section with zero dropped records or broken `SireKey`/`DamKey` links.
- `<Wool></Wool>` stays empty; zero silent `'Rabbit'` fallback remains; ear numbers keep exact case.
- End-of-WO gates pass and work is landed via `npm run land`.
