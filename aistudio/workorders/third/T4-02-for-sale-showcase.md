<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T4-02 — `for-sale` Plugin (Part 1): Buyer Showcase Booth, `.html` Pages & Printables

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope (3 ideas):** `IDEA-270`, `IDEA-289`, `IDEA-278` · `FIX-169`, `FIX-166`  
**Linked HQ (NOT in WO):** `hq-n-for-sale-plugin-scope` (final plugin boundary approval).  
**Locked owner decisions (2026-12-30):**
- Asking price is a **toggle — DEFAULT HIDDEN**.
- **Tablet-best — NEVER blocked on phones.**
- **NO hold/PIN prompt** on Showcase View (simple `Done — return to my records` button).
- **Zero private leaks:** never expose purchase costs, cull reasons, vet logs, CRM, buyer names, or non-sale animals.

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/app/contentPluginManifest.ts` (170 lines), `src/app/moduleHiderIds.ts` (635 lines), `src/app/moduleCrosstalk.ts` (152 lines), `src/app/moduleReferenceTable.ts` (681 lines), `src/app/moduleSharedCode.ts:116`.
  - `src/components/settings-sync/IdentitySection.tsx:348–362` (`FIX-169` `'myrabbitry.github.io'` placeholder).
  - `src/components/herd/HerdOverlays.tsx:528–613` (`:543` `generateShareablePedigreeCardHtml`, `:603` `preferThumbnails: deps.isConstrainedDevice`, `:610` `woolModuleVisible`), `src/components/herd/HerdBulkActionBar.tsx:54`.
  - `src/components/print-preview/BatchPrintPanel.tsx` (307 lines), `src/app/pedigreePdfActions.ts:137–151` (`FIX-166` logo parity), `src/components/client-crm/CompleteSaleDialog.tsx` (137 lines), `src/components/herd/AnimalProfileView.tsx`.
- **`[PACKED]` (read on `A3-5`):** `src/domain/breederShowcase.ts`, `src/domain/batchPrint/index.ts`, `src/domain/models.ts`, `src/domain/shareablePedigreeCard.ts`.
- **Withdrawal `HOLD` helper (NOT `src/domain/withdrawal.ts`!):** Reuse `formatWithdrawalHoldLabel` (`first/T1-02a`).

---

## Slice T4-02a — `for-sale` Plugin Shell & Showcase Field-Filter Audit (`IDEA-270` prep)
**Edit (5–6 files):** `src/app/contentPluginManifest.ts`, `src/app/moduleHiderIds.ts`, `src/app/moduleCrosstalk.ts`, `src/app/moduleReferenceTable.ts`, `src/components/settings-sync/IdentitySection.tsx`, `src/domain/breederShowcase.ts` `[PACKED]` + unit test *(verify/skip `FIX-169` if already done in `first/T1-07`)*

1. Register `'for-sale'` in `ROUTELESS_CONTENT_PLUGIN_IDS` + `RAW_CONTENT_PLUGIN_MANIFEST_ROWS` with **`defaultStatus: 'hidden'`** (confirm whether Part 2 adds a route only after `hq-n-for-sale-plugin-scope`).
2. Add all `for-sale` UI exports to `MODULE_MOUNTED_PANELS` so hiding `'for-sale'` removes every showcase, hang-tag, booklet, tally, and handoff button cleanly.
3. Update `src/app/moduleCrosstalk.ts` (`['herd', 'pedigree', 'crm', 'shows', 'bench', 'qr-codes', 'feed', 'economics']` routed strictly via `@app/*` / `@engine/*`) and `src/app/moduleReferenceTable.ts`.
4. Confirm `FIX-169` (`IdentitySection.tsx:348–362` `'All Species'` drift + `'myrabbitry.github.io'` placeholder) is resolved.
5. Audit `[PACKED]` `src/domain/breederShowcase.ts` (`generateBreederShowcaseHtml`):
   - Strictly **exclude** purchase cost, cull notes, buyer CRM, health/vet notes, and withdrawal internals (show only a buyer-safe `"Not available yet"` badge if on hold), and honor `woolModuleVisible` (`HerdOverlays.tsx:610`).
   - HTML-escape **all** user-entered strings.
   - Add unit tests asserting zero private-field leakage and default-hidden asking price.
6. **Checkpoint:** `npx tsc --noEmit && npx vitest run --changed --passWithNoTests && npm run verify:layers && npm run verify:module-hidability`.

## Slice T4-02b — Full-Screen Read-Only `Buyer Showcase View` (`IDEA-270`)
**Edit (3–4 files):** New `BuyerShowcaseView` component(s) owned by `'for-sale'`, `src/components/herd/HerdOverlays.tsx`, `src/components/herd/HerdBulkActionBar.tsx` + test

1. Add **`Open Buyer Showcase View`** (gated by `isModulePanelOn('for-sale')`) from `Herd` (*For Sale / Available* stock or 1–20 selected animals) and `Shows` show-day mode *(only when `shows` enabled)*.
2. Render a calm, full-screen, **strictly read-only** offline gallery (**tablet-optimized yet usable cleanly at `360px` phone width** — never block phones):
   - Photo (reusing `isConstrainedDevice` thumbnail logic from `HerdOverlays.tsx:603` + `FIX-116` Tier 1 photo-hydration warning).
   - Buyer-safe fields only: Name/Tag, Species/Breed/Variety, Sex (`formatSexForSpecies`), Age/DOB, `showcaseTagline`, optional public breeder contact.
   - **Explicit opt-in toggles (set before opening booth):**
     - `Show Asking Price` — **OFF by default**.
     - `Show 3-Gen Pedigree Preview` — toggleable.
     - `Show Public Coat Genotypes` — **OFF by default**, only shown when `genetics` enabled.
3. **Zero navigation chrome, zero edit/delete/CRM/economics access.**
4. Include one clear **`Done — return to my records`** button (**NO PIN/hold trap** — add one honest setup note that it prevents accidental taps, not determined snooping).
5. When `crm` is enabled, include an optional **`I'm interested / Reserve`** button handing off into Stage 2 **Quick Buyer Info Capture** (`T4-03c` / `IDEA-162`).
6. Keep the existing offline **`Download Showcase (.html)`** twin right beside it (zero external CDNs/fonts, escaped HTML).
7. **Checkpoint:** `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T4-02c — Printable Carrier, Transport & Auction Lot Hang-Tags (`IDEA-289`)
**Edit (2–3 files):** `src/domain/batchPrint/index.ts` `[PACKED]`, `src/components/print-preview/BatchPrintPanel.tsx` + test *(reuse `formatWithdrawalHoldLabel` from `first/T1-02a`)*

1. Add **4-Up** and **6-Up Cutout Hang-Tag** templates on plain **8.5×11" / A4 letter paper** with dashed trim lines and corner hole-punch dot for twine/zip-tie (**zero thermal printer assumed**).
2. Each tag prints high-contrast, **Ink-Saver B&W friendly** details:
   - **`LIVE ANIMAL`** header + species-neutral ID / Sex / Variety / Name.
   - **Owner Name & Phone** from `snapshot.settings.breeder*` (`IDEA-145`; optional blank-lines toggle for privacy).
   - **Bold `HOLD — Withdrawal Active` stripe** whenever active OR missing clear date (reusing `formatWithdrawalHoldLabel()` — **icon + text, never color-only**).
   - Optional checkboxes: `Fed/Watered: ___`, `Return Home` / `Picked Up By: _______`, `Do Not Open — Call Owner`.
   - Optional **Auction / Lot #** blank box *(only when `shows` or `for-sale` active)*.
   - **Default OFF:** never print private prices or buyer phone numbers on hang-tags.
3. Gate cleanly via `isModulePanelOn('for-sale')` or `cage-cards` ownership rules (check `src/app/moduleSharedCode.ts:116`).
4. **Checkpoint:** `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T4-02d — 2-Page "New-Owner Welcome Keepsake Booklet" (`IDEA-278`)
**Edit (4–5 files):** `src/domain/shareablePedigreeCard.ts` `[PACKED]` (or companion pure HTML builder), `src/components/herd/HerdOverlays.tsx`, `src/components/herd/AnimalProfileView.tsx`, `src/components/client-crm/CompleteSaleDialog.tsx` (when `crm` on) *(verify `src/app/pedigreePdfActions.ts:137–151` `FIX-166` logo parity)*

1. Build `buildWelcomeBookletHtml` reusing existing pet-cert & shareable-card HTML helpers as a **2-page flat layout** (front/back on standard letter paper — safest across home printers; **defer 4-page saddle-fold**):
   - *Page 1 (Front):* Farm logo/name (`FIX-166` logo parity), animal photo, name/ID, DOB, *"Welcome home!"* keepsake line + **3- or 4-gen pedigree** (or pet lineage story toggle).
   - *Page 2 (Back / Care Transition):* Current feed name/amount *(only if user entered or `feed` enabled)*, editable reusable `"First-Week Care Note"` template (**zero invented diet/medical advice**), optional breeder guarantee note, breeder contact info, blank space for buyer's vet phone, and tiny optional zero-pressure note about saving their Transfer Packet.
2. Persist the reusable `"First-Week Care Note"` template in the **main database / JSON backup envelope** (never `localStorage` only).
3. Add **`Print New-Owner Welcome Booklet`** (1 animal at a time, gated by `isModulePanelOn('for-sale')`) on `AnimalProfileView.tsx`, `HerdOverlays.tsx` sale actions, and `CompleteSaleDialog.tsx` (when `crm` on).
4. **Strict privacy:** Escape all user text; never expose purchase price, cull remarks, sibling/parent health secrets, or unrelated animals.
5. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:build && npm run verify:layers && npm run verify:module-hidability
   ```
   Visually inspect `BuyerShowcaseView` at `360px` phone & `1024px` tablet with `Show Asking Price` OFF by default; print-preview hang-tags & 2-page booklet in B&W.

---

## Out of Scope

- 4-page duplex saddle-fold booklet (deferred).
- Public hosting / online storefront server / payment processing.
- PIN/hold lockout screen (owner rejected 2026-12-30).
- Flipping `'for-sale'` from `'hidden'` to `'active'`.

## Done When

- `'for-sale'` is registered (`defaultStatus: 'hidden'`), hides completely when off (`verify:module-hidability` passes), and ships read-only `BuyerShowcaseView` (price hidden by default, works on phone + tablet), B&W cutout hang-tags, and 2-page welcome booklet with zero private-data leakage.
- End-of-WO gates pass, phone/tablet + B&W print previews inspected, and landed via `npm run land`.
