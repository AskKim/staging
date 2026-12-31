<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T5-02 — Post-`Binder` Wave: `vet-visit-packet`, `withdrawal-poster` & Lean `CRM`

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope (5 ideas):** `IDEA-158`, `IDEA-159`, `IDEA-163`, `IDEA-174`, `IDEA-291`  
**Linked HQ (NOT in WO):** `hq-g-offline-precache-feedrun` (`IDEA-155`, `IDEA-160` offline precache policy).  
**Confirmed owner decision (`IDEA-163`):** Ship **Lean `CRM` Wave 1 first** (Contacts + Quick Buyer Capture + Pending Sale Packets + tap-to-call/text/email).  
**Prerequisite:** Waits behind `second/` v4 I/O gate + `T5-01` (`Binder`) + `T4-00` shared contacts + `first/T1-02` shared `HOLD` helper.

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/VetPacketButton.tsx` (62 lines), `src/app/ports/vetDocsFolder.ts` (15 lines).
  - `src/components/WithdrawalPoster.tsx` (109 lines; `:16–19` imports `buildWithdrawalHoldPosterHtml` & `buildWithdrawalHoldPosterRows` from `@askkim/care-log/withdrawalHoldPoster`; `:71–73` missing clear-date guard) and `src/components/WithdrawalPosterPluginProps.ts` (25 lines).
  - `src/components/ClientCrmScreen.tsx` (745 lines), `src/components/client-crm/CrmWorkspace.tsx` (167 lines).
- **Safety invariant:** Reuse `formatWithdrawalHoldLabel` (`first/T1-02a`) + `WithdrawalPoster.tsx:71–73` guard — **missing clear date MUST always display `Missing Clear Date — HOLD`, never `CLEAR`**. Zero invented drug dosages or withdrawal days.

---

## Slice T5-02a — `vet-visit-packet` Polish & Shared Contacts (`IDEA-158`, `IDEA-291`)
**Edit (2–3 files):** `src/components/VetPacketButton.tsx`, `src/app/ports/vetDocsFolder.ts` (if needed), vet packet builder + unit test *(reads `T4-00` contacts)*

1. Wire `src/components/VetPacketButton.tsx` to pull optional Vet / Owner contacts from `T4-00` (`WorkspaceSettings` — blank write-in lines when unset) and honor `src/app/ports/vetDocsFolder.ts`.
2. Ensure offline export HTML-escapes every user-entered string (`&`, `<`, `>`, `"`, `'`), includes zero external CDN links, and keeps `defaultStatus: 'hidden'` until owner flips module status.
3. **Checkpoint:** Test packet generation with (a) active treatment + clear date, (b) missing clear date (`Missing Clear Date — HOLD`), (c) no vet contact set, (d) `<script>` injection text. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T5-02b — `withdrawal-poster` & Shared `HOLD` Parity (`IDEA-159`)
**Edit (1–2 files):** `src/components/WithdrawalPoster.tsx` + unit test *(uses `@askkim/care-log/withdrawalHoldPoster` & `formatWithdrawalHoldLabel` from `first/T1-02a`)*

1. Verify `src/components/WithdrawalPoster.tsx` prints cleanly in B&W Ink-Saver mode (`T5-01a`), uses species-neutral labels, and shares the exact same `HOLD` logic as `Home`, `Shows`, `barn-sitter`, and `for-sale` (`first/T1-02`).
2. **Checkpoint:** Unit test proving missing clear date renders `Missing Clear Date — HOLD` prominently on screen and printed poster (icon + text, never color-only). Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T5-02c — Lean `CRM` Wave 1 (`IDEA-163`, `IDEA-174`)
**Edit (2–3 files):** `src/components/ClientCrmScreen.tsx`, `src/components/client-crm/CrmWorkspace.tsx` + test *(verify/skip `FIX-080`/`082`/`083` already fixed in `first/T1-16`)*

1. Focus `ClientCrmScreen.tsx` & `CrmWorkspace.tsx` on Lean Wave 1: **Contacts**, **Quick Buyer Capture**, **Pending Sale Packets** (bridging cleanly with `T4-03` via `@app/*`), and tap-to-call/text/email (`min-h-[44px]`, `autoCorrect="off" autoCapitalize="none" spellCheck={false}` on emails/phones).
2. Gate any sections waiting on future hidden modules via `isAppRouteEnabled` / `isModulePanelOn` so zero dead buttons appear.
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:module-hidability && npm run verify:a11y-targets
   ```
   Visually verify `VetPacketButton`, `WithdrawalPoster`, and `ClientCrmScreen` → `for-sale` handoff at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Inventing veterinary dosages, diagnoses, or medication withdrawal intervals.
- Adding CRM payment processing or cloud contact sync.
- Flipping hidden modules (`vet-visit-packet`, `withdrawal-poster`, `crm`) to `'active'` without explicit owner instruction.

## Done When

- `vet-visit-packet` pulls `T4-00` contacts (blank lines when unset), escapes all HTML output, and flags missing withdrawal clear dates as `HOLD`.
- `withdrawal-poster` prints cleanly in B&W Ink-Saver mode with shared `HOLD` parity.
- Lean `CRM` Wave 1 ships Contacts, Quick Buyer Capture, Pending Sale Packets, and accessible tap-to-call/text/email with zero dead hidden-module buttons.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
