<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T5-07 — Youth Project Books, Community Bridges & Pedigree Detective

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope (10 ideas):** `IDEA-170`, `IDEA-178`, `IDEA-180`, `IDEA-191`, `IDEA-240`, `IDEA-273`, `IDEA-285`, `IDEA-287`, `IDEA-292`, `IDEA-298`  
**Confirmed owner decisions (2026-12-30):**
- **`IDEA-178`:** Give **4-H / FFA Project Books** a **separate menu item** (not tucked inside `Economics`).
- **`IDEA-240`:** Plain **JSON community species starter packs** are welcome later (alongside club plugins & pedigree designs — **zero external runtime fetches**).

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/EconomicsLedgerScreen.tsx` (804 lines) & `src/components/economics/ProjectsTab.tsx` — currently house youth books coupling (companion fixes `FIX-087`/`FIX-093`/`FIX-097`/`FIX-098` in `first/T1-14.md`).
  - `src/app/moduleHiderIds.ts` (635 lines), `src/app/contentPluginManifest.ts` (170 lines).
- **Related packages:** `@askkim/youth-4h-books`, `@askkim/youth-ffa-books`.

---

## Slice T5-07a — Standalone `4-H / FFA Project Books` Menu Entry (`IDEA-178`, `IDEA-170`, `IDEA-180`, `IDEA-191`)
**Edit (3–4 files):** `src/components/EconomicsLedgerScreen.tsx`, `src/components/economics/ProjectsTab.tsx`, `src/app/moduleHiderIds.ts`, `src/app/contentPluginManifest.ts` (and unified nav metadata from `fifth/T2-08`) *(verify/skip coupling fixes already done in `first/T1-14`)*

1. Give enabled `youth-4h-books` / `youth-ffa-books` their own clear standalone menu item (via `fifth/T2-08` unified nav metadata — **NOT** buried inside `Economics`).
2. Keep `Economics` cleanly decoupled when youth books are hidden (zero dead `feedLog*` state or leaked labels; reuse `formatYouthBooksLabel` and `isAppRouteEnabled`).
3. **Checkpoint:** Toggle `youth-4h-books`, `youth-ffa-books`, and `economics` independently — confirm clean visibility, zero cross-leaks, and intact saved data. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests && npm run verify:module-hidability`.

## Slice T5-07b — Plain JSON Community Starter Packs & Read-Only Pedigree Detective (`IDEA-240`, `IDEA-273`, `IDEA-285`, `IDEA-287`, `IDEA-292`, `IDEA-298`)
**Edit (2–3 files):** New pure schema validator for local JSON starter packs + read-only pedigree anomaly/detective helper in `src/domain/` + unit test

1. Design and validate a **pure, safe, local JSON schema** for shareable community species starter packs (`IDEA-240`): strict schema validation, preview before import, **zero executable code / zero remote fetch / zero silent overwrite**.
2. Build pedigree anomaly/detective helpers (missing parent links, impossible birth-before-parent dates, duplicate tattoos) strictly as **read-only advisory checks** — never silently mutate pedigrees.
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:module-hidability && npm run verify:naming
   ```
   Unit tests verify malformed/untrusted starter JSON is safely rejected and pedigree detective checks mutate zero records. Visually inspect the standalone youth menu entry at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Cloud marketplace, remote pack auto-downloads, or user accounts.
- Executing untrusted scripts inside starter packs.
- Inventing official 4-H / FFA club curriculum requirements.
- Silently auto-editing pedigree records inside detective checks.

## Done When

- Enabled `youth-4h-books` / `youth-ffa-books` appear as a standalone menu item decoupled from `Economics` (`verify:module-hidability` passes).
- Local JSON community starter packs validate strictly with preview-before-import and reject malformed payloads safely; pedigree detective checks remain strictly read-only.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
