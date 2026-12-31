<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T2-10 — Plain Cloud / Folder Sync Safety, Conflict Cards & Tier-Safe Photo Guardrails

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-215`, `IDEA-201`, `IDEA-207` · `FIX-109`, `FIX-115`, `FIX-116`, `FIX-128`  
**Module lock:** Keep `cloud-sync` and `p2p-sync` **`defaultStatus: 'hidden'`** — do **not** flip visibility or advertise hotspot/mini-router sync until built and proven on real devices. *(Keep slice ID `T2-10a` intact — referenced by `fifth/T5-06-breeding-genetics-photos.md`.)*

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/hub/useHubDirectorySync.ts` (244 lines):
    - `:74–76, 179–181` run `stripPhotoDataUrlsFromSnapshot` on Tier 1 before writing `masterBackupJson` — risks wiping photos on a Tier 2/3 device if the receiver lacks a `photosOmitted` guard (`FIX-115`, `IDEA-207`).
    - **Passphrase mismatch bug:** `:81` checks `syncPassphrase.length >= 4` on resume while `:167` enforces `< 8` on initial sync (`FIX-115`).
    - `:116–122, 195` leak raw jargon (`AES-GCM encrypted`, `delta_${ctx.deviceId}.json`, `encrypted peer delta(s)`) and omit *which* peer file was skipped.
  - `src/components/hub/HubSyncPanel.tsx` (549 lines) — silently caps conflicts at `slice(0, 10)` (`:457`), truncates competing values (`:471–475`), exposes raw `winning_device_id`/`field_name`, shrinks conflict buttons to `36px` / checkbox `28px` (`FIX-109`, `IDEA-201`).
  - `src/components/CloudAppFolderSyncPanel.tsx` (566 lines) — heavy OAuth/PKCE/HTTP jargon (`PKCE`, `Bearer`, `HTTP 403/507`, `Circuit Breaker`, `48 KiB / 256 KiB chunks`, `delta op(s)`, `JS memory only`) and `36–42px` buttons (`FIX-128`).
  - `src/components/hub/useHubImportUnits.ts` (198 lines) — skips photo hydration on Tier 1 exports (`:133–146`) with zero warning (`FIX-116`).
  - `src/app/ports/cloudAppFolderSync.ts` (16 lines) — re-exports `[PACKED]` `src/storage/cloudAppFolderSync.ts`.
- **`[PACKED]` (read on `A3-5`):** `src/storage/cloudAppFolderSync.ts` *(+ `src/storage/cloudAppFolderSync/{httpHelpers,runner,shared,transports}.ts`)*, `src/storage/cloudAppFolderSyncClientState.ts`, `src/domain/cloudAppFolderSync.ts`.

---

## Slice T2-10a — Tier 1 `photosOmitted` Guard & Unified Passphrase Rule (`FIX-115`, `FIX-116`, `IDEA-207`)
**Edit (3–4 files):** `src/components/hub/useHubDirectorySync.ts`, `src/components/hub/useHubImportUnits.ts`, `src/storage/cloudAppFolderSync.ts` `[PACKED]` / merge path + unit test *(verify/skip lines already done in `first/T1-10` `FIX-116` or `first/T1-12` `FIX-115`)*

1. Add an explicit `photosOmitted: true` marker whenever Tier 1 runs `stripPhotoDataUrlsFromSnapshot` in `src/components/hub/useHubDirectorySync.ts:74–76, 179–181` (and verify `[PACKED]` `src/storage/cloudAppFolderSync.ts` on `A3-5`).
2. Update the receiving merge path so `photosOmitted: true` merges **text records only** and **never overwrites or deletes existing photos** on a Tier 2/3 device.
3. Add a clear, honest warning when `src/components/hub/useHubImportUnits.ts:133–146` skips photo hydration on Tier 1 exports (`single-animal-transfer-file` / showcase `.html`).
4. Unify passphrase minimum length to **one shared constant (`>= 8`)** across `useHubDirectorySync.ts:81` and `:167` — show a calm inline error when too short instead of silently dropping encryption on resume.
5. Replace raw `AES-GCM`, `delta_${deviceId}.json`, and anonymous skip counts with plain English naming which device/file was skipped.
6. **Checkpoint:** Unit test: Tier 1 (`photosOmitted: true`) syncs into Tier 3 device holding 2 photos → text updates merge, **all 2 photos stay intact**; resume with a 5-char passphrase refuses clearly instead of disabling encryption. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-10b — Calm Full-List Conflict Cards (`FIX-109`, `IDEA-201`)
**Edit (1–2 files):** `src/components/hub/HubSyncPanel.tsx` + unit test *(verify/skip lines already done in `first/T1-12` `FIX-109`)*

1. In `src/components/hub/HubSyncPanel.tsx`:
   - Remove the silent `slice(0, 10)` cap (`:457`): show the first 10 with total unresolved count at top and a **`Show all [N] conflicts`** button (`min-h-[44px]`).
   - Replace `truncate` boxes (`:471–475`) with full wrapping text so weak-eyes users can read both competing values completely.
   - Map internal field keys to human labels (e.g., `birthDateIso` → `Birth Date`), highlight differing text calmly, and support optional **device nicknames** (*"Kitchen Laptop"*, *"Barn Phone"*) instead of raw device IDs.
   - Raise conflict action buttons to `min-h-[44px]` and encrypt checkbox tap target to `44px`.
   - Swap unexplained `"AES-256-GCM"` / `"SyncThing"` jargon for plain wording (e.g., *"password-locked sync file"*, *"shared folder"*).
2. **Checkpoint:** Unit/UI test with 23 simulated conflicts confirming count = 23, expanding shows all 23, long values wrap cleanly at `360px` phone width with zero horizontal overflow. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-10c — Plain-Language `CloudAppFolderSyncPanel` (`FIX-128`, `IDEA-215`)
**Edit (1–2 files):** `src/components/CloudAppFolderSyncPanel.tsx` + test *(verify/skip lines already done in `first/T1-12` `FIX-128`)*

1. In `src/components/CloudAppFolderSyncPanel.tsx`: replace engineering jargon (`PKCE`, `Bearer`, `HTTP 403/507`, `Circuit Breaker`, `48 KiB / 256 KiB chunks`, `delta op(s)`, `JS memory only`) with calm keeper-language explanations (keeping technical details collapsed inside an optional *Details* toggle only if helpful).
2. Raise all interactive buttons/inputs to `min-h-[44px]` and eliminate micro-text below `12px` (`text-xs`+).
3. Keep `cloud-sync` strictly `defaultStatus: 'hidden'`.
4. **Checkpoint:** Verify no bare `PKCE` / `Bearer` / `Circuit Breaker` / `delta op` leaks in keeper-facing text; run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T2-10d — Under-Promise Multi-Device Sync Spec Check (`IDEA-215`)
**Edit (1–2 files):** Copy/docs check only (no fake UI stubs!)

1. Verify `docs/` and module copy **do NOT advertise** unbuilt phone-hotspot sync, mini-router sync, or `"drawer phone"` sync as shipping features today.
2. Record one short, accurate boundary note covering the two future local-network lanes (phone hotspot & travel mini-router via `@engine/*` sync contracts) strictly as **planned future work** — zero fake UI stubs or dead buttons.
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:hidden-boot && npm run verify:module-hidability && npm run verify:a11y-targets
   ```
   Visually inspect `HubSyncPanel` and `CloudAppFolderSyncPanel` at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Turning on `cloud-sync` or `p2p-sync` by default.
- Building a hosted cloud server, user accounts, or paid subscription sync backend.
- Advertising hotspot or mini-router sync before real-device testing proves it works.

## Done When

- Tier 1 sync emits `photosOmitted: true` and Tier 2/3 receivers preserve existing photos untouched; passphrase length `>= 8` is enforced consistently on initial sync and resume.
- `HubSyncPanel` shows exact conflict totals with `Show all [N] conflicts`, wraps full text cleanly at `360px`, and uses plain English + `min-h-[44px]` targets.
- `CloudAppFolderSyncPanel` replaces OAuth/HTTP/chunk jargon with calm keeper copy and meets `44px`/`12px+`; `cloud-sync` and `p2p-sync` remain hidden by default with zero unbuilt hotspot claims.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
