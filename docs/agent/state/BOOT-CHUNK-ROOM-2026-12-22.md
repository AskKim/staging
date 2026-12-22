# BOOT-CHUNK-ROOM-1: boot size facts for the parked rows

**Job:** `BOOT-CHUNK-ROOM-1`, read-only on `AskKim/A3-5`, 2026-12-22, for Dana.
**Tree measured:** fresh `AskKim/A3-5` `origin/main` `7cb3ab596`, keeper build at base `/` (`npm run build`, then `npm run verify:chunks`). No A3-5 file, code, budget or plan changed.

## Headroom today

- Keeper boot closure: 21 chunks, **1,212,705 B** (1184.28 KiB; `verify:chunks` prints `boot 21 chunks / 1185 KiB`).
- Boot ceiling: `boot.maxKiB` 1213 KiB = **1,242,112 B** (`scripts/chunk-budget.json:4`), checked at `scripts/verify-chunk-graph.ts:642-646`.
- Room under the ceiling: **29,407 B**.
- The "about 8 B left" on the drafts page (`docs/agent/state/ERROR-MESSAGES-DRAFTS-2026-12-22.md:3`) is the rest of the 200 B growth cap from ERROR-MESSAGES-FIX-1: 192 B used (`ERROR-MESSAGES-DRAFTS-2026-12-22.md:5`), 8 B left of that cap. It is not the boot ceiling. On this build the ceiling has 29,407 B free.

## 1. Modules in boot now, and the five largest

Module bytes are each module's rendered bytes in the measured boot chunks, from a source-map build (same method as `docs/agent/state/BOOT-BYTE-HEADROOM-2026-12-21.md:20`; within a few bytes). Chunk bytes are exact from the keeper build. The 21 boot chunks are grouped by the rules in `vite.config.ts` (for example `vendor-react` at `vite.config.ts:997`, `storage-sqlite` at `vite.config.ts:1077`, `domain-foundations` at `vite.config.ts:1190`).

| Boot chunk | Bytes |
| --- | ---: |
| `index` | 376,800 |
| `vendor-react` | 218,495 |
| `storage-sqlite` | 163,760 |
| `offThreadWorkerClient` | 96,813 |
| `domain-foundations` | 67,799 |
| `pedigreeAppWiring` | 66,766 |
| `deviceCapabilityDetector` | 47,270 |
| `storage-sync` | 40,618 |
| `vendor-icons` | 40,117 |
| `storageProtection` | 20,516 |
| `vendor-zip` | 17,124 |
| `inputSanitization` | 11,498 |
| `webFileActions` | 8,153 |
| `woolFiber` | 7,705 |
| `crypto` | 7,291 |
| `sanitization` | 5,980 |
| `showResults` | 5,453 |
| `es2018Shims` | 5,331 |
| `speciesMemo` | 3,597 |
| `rolldown-runtime` | 870 |
| `encryptedExport` | 749 |

The five largest modules in that set:

| Module | Bytes in boot | Chunk | When it runs |
| --- | ---: | --- | --- |
| `node_modules/react-dom/cjs/react-dom-client.production.js` | 202,563 | `vendor-react` | Renders the app from the first paint (`src/main.tsx:2`, `src/main.tsx:78`). |
| `src/App.tsx` | 30,299 | `index` | Root shell and route switch; creates the store (`src/App.tsx:132`) and renders the home route (`src/App.tsx:1518`). |
| `src/storage/sqliteRowMappers.ts` | 28,229 | `storage-sqlite` | Maps saved SQLite rows to domain records; the snapshot readers import it (`src/storage/sqliteSnapshotReaders.ts:70-72`) and the store loads the snapshot at startup (`src/hooks/useWorkspaceStore.ts:484`). |
| `src/hooks/useWorkspaceStore.ts` | 23,557 | `index` | Creates the workspace store before the shell renders (`src/App.tsx:64`, `src/App.tsx:132`). |
| `packages/engine/src/engine/primitives/browserRuntimeSurfaces.ts` | 21,648 | `deviceCapabilityDetector` | Builds the browser report in the Device Capability card on the Home screen (`src/components/DeviceCapabilityCard.tsx:32`, `src/components/DeviceCapabilityCard.tsx:144`; the card is rendered at `src/components/HomeSpeciesScreen.tsx:63`, `src/components/HomeSpeciesScreen.tsx:467`). |

Next after those five: `src/storage/webSqliteAdapter.ts` 21,226 B and `src/native/pedigreeBridge.ts` 20,606 B.

## 2. Which of the five can load later with no new wait

**None.** All five do work for the first screen: react-dom paints it, `App.tsx` and `useWorkspaceStore` start it, `sqliteRowMappers` reads the saved data at boot hydration, and `browserRuntimeSurfaces` runs in the Device Capability card on Home, which is the landing page (`src/app/routeHeadMetadata.ts:24`) and calls `buildBrowserRuntimeReport` during render (`src/components/DeviceCapabilityCard.tsx:144`).

## 3. Boot room that move would free

**0 B.** No module of the five can move, so there is no move to measure. The ceiling already has 29,407 B of room (see Headroom today).

## 4. Does `verify:chunks` limit one chunk as well as the boot total

**Yes.** It caps the largest single code chunk at **372 KiB** (`largestChunkKiB`, `scripts/chunk-budget.json:53`; dev preview 371 KiB at `scripts/chunk-budget.json:44`). The check is at `scripts/verify-chunk-graph.ts:581-587`, and the largest chunk is picked at `scripts/verify-chunk-graph.ts:332-335`. Declared data chunks (`prompts-prose`, `scripts/chunk-budget.json:58`) are left out of that pick and get a derived ceiling instead (`scripts/verify-chunk-graph.ts:606-620`). The same run also caps boot chunks and boot size (`scripts/chunk-budget.json:3-4`, checked at `scripts/verify-chunk-graph.ts:640-646`), precache entries and size (`scripts/chunk-budget.json:55`, `scripts/chunk-budget.json:57`), chunk count and static edges (`scripts/chunk-budget.json:51-52`).

## 5. What a move would touch

**Nothing**, because there is no move. Checks made for the closest case, `browserRuntimeSurfaces`: all 21 boot chunks are already in the precache today (126 entries, `dist/sw.js`; keeper precache 4,628 KiB of the 4,643 KiB ceiling), and the Home route is lazy (`src/components/routes/home.tsx:28-30`) while the `DeviceCapabilityCard` chunk is precached and imported by `HomeSpeciesScreen` (`src/components/DeviceCapabilityCard.tsx:144`, `src/components/HomeSpeciesScreen.tsx:63`); moving the module there would still load it with the Home screen, not later. Two tests name the module: `packages/engine/src/engine/__tests__/browserFeatureCopy.test.ts:9` and `packages/engine/src/engine/__tests__/deviceCapabilityProfile.test.ts:8`.
