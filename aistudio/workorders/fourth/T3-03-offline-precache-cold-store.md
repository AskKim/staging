<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T3-03 — Offline Precache, Device Fit, `Cold Store` & Sidecar Audit

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-121`, `IDEA-216`, `IDEA-217`, `IDEA-219`, `IDEA-227`, `IDEA-228`, `IDEA-248`, `IDEA-267`, `IDEA-304`, `IDEA-305`, `IDEA-310`  
**Linked HQ (NOT in WO):** `hq-g-offline-precache-feedrun`, `hq-k-vetdocsmeta-backup-scope`, `hq-o-tier-label-placement`, `hq-o-tier1-smoke-fleet`.  
**Confirmed owner decisions (2026-12-30):**
- **`IDEA-217`:** Keep `photoFocalPoint` and `benchViewMode` **device-only** (so laptop restores don't break phone layouts). Check `pedigree.vetDocsMeta.v1` on `A3-5` (`hq-k-vetdocsmeta-backup-scope`).
- **`IDEA-228`:** Bundle `improvement-registry` & `rationales` offline for everyone.
- **`IDEA-310`:** When iOS Home Screen large backups fail, **point users to individual component downloads** (`.json`, `.csv`, `.zip`).

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/ColdStoreModal.tsx` (729 lines), `src/components/settings-sync/StorageMemorySection.tsx` (226 lines), `src/components/settings-sync/StorageForecastCard.tsx` (241 lines).
  - `src/app/ports/vetDocsFolder.ts` (15 lines).
- **`[PACKED]` (read on `A3-5`):** `src/storage/vetDocsFolder.ts` (`pedigree.vetDocsMeta.v1` check).
- **Companion fixes in `first/`:** `T1-04` (`hq-k-vetdocsmeta-backup-scope`), `T1-12` (`FIX-073`, `FIX-103`, `FIX-150`, `FIX-181`).

---

## Slice T3-03a — Sidecar Audit & Device-Only vs Backup Split (`IDEA-217`, `IDEA-228`, `IDEA-267`, `IDEA-248`)
**Edit (1–3 files):** Sidecar classification/wiring in backup serializer + unit test *(read `[PACKED]` `src/storage/vetDocsFolder.ts` on `A3-5`; verify/skip overlap with `first/T1-12`)*

1. Run one grep (`grep -rn 'localStorage' src/`) on `A3-5` and classify every `localStorage` sidecar into:
   - **Device-only view preferences** (keep out of cross-device backup: `photoFocalPoint`, `benchViewMode`).
   - **User records** (must live inside main DB + JSON backup envelope — No Data Entrapment).
   - Inspect `[PACKED]` `src/storage/vetDocsFolder.ts` for `pedigree.vetDocsMeta.v1` (`hq-k-vetdocsmeta-backup-scope`) without guessing.
2. Confirm `improvement-registry` & `rationales` stay bundled offline (`IDEA-228`).
3. **Checkpoint:** Backup → restore on fresh device test: user data intact, device-only view settings stay local. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T3-03b — `Cold Store`, Large-Backup Fallback & Precache Check (`IDEA-121`, `IDEA-216`, `IDEA-219`, `IDEA-304`, `IDEA-305`, `IDEA-310`)
**Edit (2–3 files):** `src/components/ColdStoreModal.tsx`, `src/components/settings-sync/StorageMemorySection.tsx`, `src/components/settings-sync/StorageForecastCard.tsx` + test

1. Audit `src/components/ColdStoreModal.tsx` recovery/warning wording (`min-h-[44px]`, `12px+` text, honest space numbers, backup-first guard).
2. Add calm iOS Home Screen **individual component download** fallback guidance (`.json`, `.csv`, `.zip`) when a single large backup fails (`IDEA-310`).
3. Leave `Health Watch` / `Feed Run List` precache policy unchanged until measured against install budget (`hq-g-offline-precache-feedrun`).
4. Keep raw `Tier 1/2/3` label placement undecided until reviewed (`hq-o-tier-label-placement`).
5. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:hidden-boot && npm run verify:a11y-targets && npm run verify:layers
   ```
   Visually inspect `ColdStoreModal` and `StorageMemorySection` at `390px` phone and desktop widths (console open). Note `hq-o-tier1-smoke-fleet` remains pending real Tier 1 hardware.

---

## Out of Scope

- Advertising Tier 1 hardware pass before testing on real Tier 1 hardware (`hq-o-tier1-smoke-fleet`).
- Adding precache entries for `Health Watch` / `Feed Run List` before budget check (`hq-g-offline-precache-feedrun`).
- Moving `photoFocalPoint` or `benchViewMode` into cross-device backups (`IDEA-217`).

## Done When

- Every `localStorage` sidecar is classified cleanly (user records inside DB/backup; `photoFocalPoint` & `benchViewMode` device-only), and `improvement-registry` / `rationales` stay bundled offline.
- `ColdStoreModal` meets `44px`/`12px+` with backup-first guidance, and iOS large-backup failures offer clear individual component download steps (`.json`, `.csv`, `.zip`).
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
