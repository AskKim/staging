<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T4-03 — `for-sale` Plugin (Part 2): 3-Step Sale Flow, Swap Tally & QR Transfer

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md), [`README.md`](README.md), and [`T4-02-for-sale-showcase.md`](T4-02-for-sale-showcase.md) once first.  
**Scope (7 ideas):** `IDEA-066`, `IDEA-125`, `IDEA-144`, `IDEA-162`, `IDEA-197`, `IDEA-282`, `IDEA-295`  
**Linked HQ (NOT in WO):** `hq-n-for-sale-plugin-scope`, `hq-j-transfer-crossbred-check` (packed `transferPacket.ts` crossbred check), `hq-o-bridge-base64-limit`.  
**Locked owner decisions (2026-12-30):**
- **NO hold/PIN prompt** on Stage 2 `Let Buyer Type` — simple **`Done — hand phone back`** button only.
- **Business-card snap photos** (`<input type="file" capture="environment">` for iPhone 15 / iOS Safari) **attached & kept on BOTH the CRM buyer record AND the sold animal's sale fields** — do **NOT** auto-purge after packet is sent.
- **Strict privacy separation:** buyer contact info stays strictly inside seller's CRM / pending queue — **NEVER** inside `.pedigree-transfer.json`.
- **`Sale Day Tally` (`IDEA-295`):** Database-backed (**No Data Entrapment**), zero payment processing, zero gamification, confirm+save prompt before clearing.
- **Do NOT advertise hotspot sync** until built and proven on real hardware.

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/hub/HubRestoreInspectionPanel.tsx` (`FIX-092` restore-preview counts).
  - `src/components/common/QrCardScannerModal.tsx` (447 lines; after `first/T1-10` `FIX-063`), `src/components/pedigree/PedigreeLinkParentDialog.tsx` (357 lines, `:269–344`, `:307` QR URL guard), `src/components/pedigree/TransferPacketExportDialog.tsx` (235 lines, `:145–229`), `src/domain/deepLinkRoutes.ts` (83 lines; after `first/T1-16` `FIX-170`), `src/components/external-importer/TransferPacketImportSection.tsx` (304 lines).
  - `src/components/client-crm/ClientFormDialog.tsx` (217 lines), `src/components/client-crm/CompleteSaleDialog.tsx` (137 lines, `:73–124`), `src/components/herd/animalProfile/AnimalExitDialog.tsx`, `src/components/speciesDashboard/SpeciesShowsList.tsx`, `src/components/bench/BenchEntryCard.tsx`.
  - `src/components/ClientCrmScreen.tsx` (745 lines), `src/components/client-crm/CrmWorkspace.tsx` (167 lines), `src/components/AnimalSubsetExportPanel.tsx` (335 lines), `src/utils/webFileActions.ts` (690 lines).
- **`[PACKED]` (read on `A3-5`):** `src/domain/transferPacket.ts`, `src/domain/shareablePedigreeCard.ts`, `src/domain/models.ts`.
- **Withdrawal `HOLD` helper (NOT `src/domain/withdrawal.ts`!):** Reuse `formatWithdrawalHoldLabel` (`first/T1-02a`).

---

## Slice T4-03a — Shared `Pending Sale Packets` State & Data Integrity (`IDEA-066`, `IDEA-125`, `IDEA-162`)
**Edit (3–4 files):** `src/domain/models.ts` `[PACKED]`, `src/domain/transferPacket.ts` `[PACKED]`, `src/components/hub/HubRestoreInspectionPanel.tsx` + unit test *(verify `FIX-092` restore-preview parser from `first/T1-12`)*

1. Inspect `[PACKED]` `src/domain/transferPacket.ts` first (`hq-j-transfer-crossbred-check`): verify payload byte caps, multi-photo limit, and same-species refusal (confirm it **never** drops pedigree ancestors for crossbreds or cross-species hybrids).
2. Add **one shared persisted state** inside the **main database & JSON backup envelope** (never `localStorage`-only) routed via `@app/*`:
   - `PendingSalePacket` (`animalId`, optional `crmClientId`, buyer quick contact summary, optional business-card photo ref, optional seller-only price/payment note, `status: 'pending' | 'sent'`, `createdAtIso`, `sentAtIso`).
   - `SaleDayTallyEntry` (`IDEA-295`: `animalId | 'general'`, `inquiryCount`, `quickNote`, `tallyStatus: 'available' | 'hold' | 'sold_finish_later'`, `updatedAtIso`).
3. Include counts for both collections in `src/components/hub/HubRestoreInspectionPanel.tsx` whenever `> 0` (even when `'for-sale'` is hidden — No Data Entrapment).
4. Store `businessCardPhoto` as **one shared photo ref** linked to **both** the CRM buyer record and the sold animal's sale fields (no duplicated raw blobs; never auto-purge when marked `'sent'`).
5. **Checkpoint:** `npx tsc --noEmit && npx vitest run --changed --passWithNoTests && npm run verify:layers`.

## Slice T4-03b — Stage 1: Compact Offline 3-Gen QR Handoff & Scanner Polish (`IDEA-066`, `IDEA-144`, `IDEA-197`, `IDEA-282`)
**Edit (5 files):** `src/components/common/QrCardScannerModal.tsx`, `src/components/pedigree/PedigreeLinkParentDialog.tsx`, `src/components/pedigree/TransferPacketExportDialog.tsx`, `src/domain/deepLinkRoutes.ts`, `src/components/external-importer/TransferPacketImportSection.tsx` *(verify/skip items already done in `first/T1-10` `FIX-063` and `first/T1-16` `FIX-170`)*

1. **Fix unusable QR URLs (`PedigreeLinkParentDialog.tsx:307`):** Guard so QR codes **never** encode `file://` or `localhost` URLs.
2. **Offline cross-browser QR scanner (`IDEA-144` / `IDEA-197`):** Confirm `FIX-063` landed (native `BarcodeDetector` fast path + tiny pure-JS/photo-decode fallback in the **`qr-codes` lazy chunk only** so iPhone 15 / Safari & Firefox scan offline with zero boot bloat), plus plain **Search by Name / Ear Tag** tab (`autoCorrect="off" autoCapitalize="none" spellCheck={false}`, zero `?route=` jargon), `Bench` `onSelectCage` filter, and `z-(--z-modal)`.
3. **Compact 3-gen pedigree QR payload (`IDEA-066` / `IDEA-197`):**
   - Encode compact offline data (ID/tattoo, DOB, sex, breed/variety, breeder prefix + 3-gen pedigree — **zero prices, buyer info, or private notes**).
   - **Flag `// UNVERIFIED` on mandatory `ARBA` fields** until verified against real ARBA pedigrees with the owner (zero invented registry rules).
   - If a dense 3-gen tree exceeds a reliable phone-camera QR size, offer a clean `"QR 1 of 2 / QR 2 of 2"` swipe (readable error correction for older Android cameras).
4. **Standalone `Receive Animal` door (`IDEA-197`):** Expose a direct `Receive Animal` button inside `Import / Export` (and `Home`/`More` when `qr-codes`/`for-sale` is on) instead of burying `TransferPacketImportSection` inside `2B`.
5. **Optional barn-tag scan preference (`IDEA-282`):** Add quiet `"Scan opens: Animal Profile / Clipboard Log Row"` toggle when `qr-codes` is on, with a calm missing-record message when a scanned tag is archived/moved/deleted *(strictly opt-in — never assume NFC/thermal printers)*.
6. **Checkpoint:** `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T4-03c — Stage 2: Quick Buyer Info Capture & `Let Buyer Type` (`IDEA-066`, `IDEA-125`, `IDEA-162`)
**Edit (5–6 files):** New `QuickBuyerCaptureDialog` / `LetBuyerTypeView` owned by `'for-sale'`, `src/components/client-crm/ClientFormDialog.tsx`, `src/components/client-crm/CompleteSaleDialog.tsx`, `src/components/herd/animalProfile/AnimalExitDialog.tsx`, `src/components/speciesDashboard/SpeciesShowsList.tsx`, `src/components/bench/BenchEntryCard.tsx`

1. Launch with the sold animal pre-attached from Stage 1 `Show Sale Handoff`, `CompleteSaleDialog` / `AnimalExitDialog`, `SpeciesShowsList.tsx` & `BenchEntryCard.tsx` via a `min-h-[44px]` **`Sell / Hand Off`** button *(gated by `isModulePanelOn('for-sale')`)*, and `BuyerShowcaseView` `"I'm interested / Reserve"` (`T4-02b`).
2. **2–4 quick fields first (`min-h-[44px]`+, `autoCorrect="off" autoCapitalize="none" spellCheck={false}` on emails/IDs):**
   - **Buyer Name**
   - **Email or Phone** + preferred send method (`Email` / `Text` / `Either`)
   - Optional collapsed `"More details"` (Ranch/Herd, City/State, one-line seller-only price/payment note)
3. **Optional `"Let Buyer Type"` view:**
   - Hides seller nav, prices, notes, CRM, and rest of herd behind one calm card (*"Enter your contact info so we can send your full pedigree tonight — nothing else is shared."*).
   - Single big **`Done — hand phone back`** button (**NO hold/PIN prompt**).
4. **Optional Business-Card Snap:** `<input type="file" accept="image/*" capture="environment">` (iPhone 15 / iOS Safari compatible). Keep shared photo ref on **both** CRM buyer record and sold animal's sale fields (never auto-purge).
5. **Quiet withdrawal `HOLD` reminder:** Reuse `CompleteSaleDialog.tsx:73–87` + `formatWithdrawalHoldLabel` (`first/T1-02a`) if active or missing clear date (seller-only — never shown inside `Let Buyer Type`).
6. Write cleanly to `PendingSalePacket` (and `CRM` `ClientContact` when `crm` is enabled via `@app/*` seam — works even if `crm` is hidden).
7. **Checkpoint:** `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T4-03d — Stage 3: `Pending Sale Packets` Queue & Native Share (`IDEA-066`, `IDEA-162`, `IDEA-197`)
**Edit (4–5 files):** `src/components/pedigree/TransferPacketExportDialog.tsx`, `src/components/ClientCrmScreen.tsx`, `src/components/client-crm/CrmWorkspace.tsx`, `src/components/AnimalSubsetExportPanel.tsx`, `src/utils/webFileActions.ts` *(verify `FIX-191` share/cancel helper from `first/T1-10`)*

1. Add native **`Share File`** button (`navigator.share({ files })` via `src/utils/webFileActions.ts` with `FIX-191` cancel handling) to `TransferPacketExportDialog.tsx:220–228`, falling back cleanly to `Download Packet` + `Copy buyer email`.
2. Add **`Pending Sale Packets`** strip inside `ClientCrmScreen.tsx` / `CrmWorkspace.tsx` (and a lightweight seller queue card inside `for-sale` when `crm` is hidden):
   - Calm count (*"2 full packets ready to send when you're back online"* — zero nagging).
   - One tap opens `TransferPacketExportDialog` pre-addressed to that buyer (with optional welcome booklet `T4-02d` / PDF cert link — **buyer contact info NEVER embedded inside `.pedigree-transfer.json`**).
   - Manual **`Mark Sent`** button (never auto-sends; keeps business-card photo attached).
3. Review `TransferPacketExportDialog.tsx` / `AnimalSubsetExportPanel.tsx` for gentle warning when multi-photo pack exceeds mobile-safe size (never hard-block).
4. **Checkpoint:** `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T4-03e — `Sale Day Tally` Offline Pocket Scratchpad (`IDEA-295`)
**Edit (2–3 files):** New `SaleDayTallyPanel` owned by `'for-sale'`, wired via `@app/*` into `Herd` / `Shows` / `CRM` (gated by `isModulePanelOn('for-sale')`) + unit test

1. Lists animals marked *For Sale / Available* plus a quick **`General Inquiry`** row.
2. Big gloved-hand **`min-h-12`** controls per row:
   - **`+1 Inquiry`** counter (factual tally — zero gamification/badges).
   - **`Quick Jot`** 1-line note (voice-friendly).
   - Status chip toggle: **`Available`** / **`Hold (Spoken For)`** / **`Sold — Finish Later`** (icon + text, never color-only).
3. **End-of-Day Calm Review:**
   - One tap turns any **`Sold — Finish Later`** row into Stage 2/3 `QuickBuyerCaptureDialog` / `CompleteSaleDialog`.
   - Export plain `.txt` / `.csv` summary via `src/utils/webFileActions.ts`.
   - **Confirm + save prompt before clearing** the tally.
4. **Never** leak tally notes or prices into `BuyerShowcaseView` (`T4-02b`). Zero payment processing. Zero nagging about unsent tallies.
5. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:build && npm run verify:layers && npm run verify:module-hidability
   ```
   Test Stage 1→2→3 flow offline at `360px` phone & desktop widths; verify `.pedigree-transfer.json` contains **zero** buyer email/phone/price; confirm hiding `'for-sale'` removes all entry points; verify business-card snap persists after `Mark Sent`.

---

## Out of Scope

- Online hotspot/Wi-Fi router auto-sync advertising (do not claim until built & proven).
- Payment processing or inventory locking.
- PIN/hold lock on `Let Buyer Type` (owner rejected 2026-12-30).
- Finalizing mandatory ARBA 3-gen QR fields without real ARBA pedigree verification.
- Flipping `'for-sale'` from `'hidden'` to `'active'`.

## Done When

- Stage 1 offline QR (with iOS Safari fallback and `file://`/`localhost` guard), Stage 2 Quick Buyer Capture (`Let Buyer Type` w/ no PIN + dual-attached business-card snap), Stage 3 `Pending Sale Packets` native share, and database-backed `Sale Day Tally` all work offline with strict privacy separation.
- `.pedigree-transfer.json` leaks zero buyer contact info or price; hiding `'for-sale'` hides every entry point (`verify:module-hidability` passes); End-of-WO gates pass; landed via `npm run land`.
