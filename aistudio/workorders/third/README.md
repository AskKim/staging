<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Tier 3–5 Plugin & Module Work Orders — Shared Contacts, `Reports`, `barn-sitter`, `for-sale`, `Binder`, `Vet`/`CRM` & `Wool`

**Generated:** 2026-12-30 · **Optimized:** 2026-12-31 · **Source:** `aistudio-io/roadmap.md` (Divs F, G, J, L, N & Tier 4–5) + `aistudio-io/brainstorming.md`  
**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) **once** first (stack locks, 3-layer boundary, no type escapes, `44px`/`12px+`, backups-first, canonical labels, 5-step small-model loop, Shared Helpers Cheat Sheet, circuit-breaker). **Do not duplicate those rules here.**  
**Where to run:** Full repo **`AskKim/A3-5`** only (9 referenced `src/domain/*` + `src/storage/*` files are `[PACKED]` in the lean snapshot).  
**Owner rows:** **0** inside these WOs — unresolved decisions stay in `HUMAN_QUEUE.md` (referenced only by `hq-*` IDs).

---

## 1. Hard Gate, Order & Token-Sparing Rules

**Do NOT start Tier 4/5 before the v4 I/O gate ([`../second/README.md`](../second/README.md): `CSV`, `Evans`, `Herd Boss`, `.ics` verified in + out) clears** and these prerequisite Tier 1 WOs land:
- **Safety / shared helpers:** `T1-02` (`formatWithdrawalHoldLabel` 4-site `HOLD` helper) · `T1-06` (canonical labels, no `mailto:`) · `T1-08` (`FIX-155` Reports ownership).
- **QR / bridge / Tier 1 warnings:** `T1-10` (`FIX-063` iOS Safari offline QR fallback, `FIX-116` Tier 1 photo-hydration warning, `FIX-191` share/cancel helper).
- **CRM / deep links / copy / wool:** `T1-16` (`FIX-080`, `FIX-082`, `FIX-083` CRM safety; `FIX-170` `deepLinkRoutes.ts`) · `T1-07` (`FIX-155` Care Sheet, `FIX-169` showcase placeholder) · `T1-17` (`FIX-075` `Wool` baseline hygiene).
- **Run `T4-00` (`T2-09`) first in this folder:** Shared optional **Vet / Emergency / Sitter** contacts (`IDEA-256`) + `breeder*` reuse (`FIX-065`) + opt-in backup/`HOLD` nudges (`IDEA-290`) directly feed `T4-01`, `T4-02`, `T4-03`, `T5-01`, and `T5-02`.
- **Skip-if-done rule:** Overlapping Tier 1 items are tagged `*(verify/skip if done in first/T1-XX)*` — check in 1 window-read and never revert earlier fixes.
- **Per-slice checkpoint (every slice):**
  ```bash
  npx tsc --noEmit && npx vitest run --changed --passWithNoTests
  ```

---

## 2. Plugin Registration & Security Rules (Apply to Every Plugin Here)

Every plugin follows the **Module Hider** pattern (`src/app/contentPluginManifest.ts`, `src/app/moduleHiderIds.ts`):
1. Register with **`defaultStatus: 'hidden'`** in `src/app/contentPluginManifest.ts` (`ROUTELESS_CONTENT_PLUGIN_IDS` for docked panel plugins; `ROUTE_CONTENT_PLUGIN_IDS` only if given a standalone route). **Never flip to `'active'` without explicit owner request.**
2. Add every mounted component/panel to `MODULE_MOUNTED_PANELS` (or `MODULE_BUILD_STUBS`) in `src/app/moduleHiderIds.ts` so hiding the plugin removes **all** UI, buttons, links, reports, dropdowns, and strings from keeper builds (`npm run verify:module-hidability`).
3. Update `src/app/moduleCrosstalk.ts` and `src/app/moduleReferenceTable.ts` with plain-English copy.
4. **No cross-feature imports:** Cross-module handoffs (`for-sale` ↔ `crm` ↔ `economics` ↔ `shows` ↔ `bench` ↔ `qr-codes`; `barn-sitter` ↔ `reports` ↔ `tasks` ↔ `cages` ↔ `feed`) route **only** through `@app/*` or `@engine/*` seams (`npm run verify:layers`).
5. **No Data Entrapment:** Any persisted user records (tally rows, pending sale packets, saved transition-care note, turnaround steps, Vet/Emergency/Sitter contacts) live in the **main database & JSON backup envelope** (never `localStorage`-only sidecars!) and appear in restore-preview counts (`FIX-092`).
6. **Zero invented domain rules:** Never invent ARBA fields, E-Leg scaling, quarantine durations, disinfectant recipes, medication dosages, withdrawal days, stocking densities, fiber grading scales, or diet advice.
7. **HTML Security:** HTML-escape **every** user-entered string (`&`, `<`, `>`, `"`, `'`) in generated `.html` files. Zero external CDN scripts, remote fonts, or remote images inside exported offline `.html` files.

---

## 3. Work-Order Table (8 Files · 27 Slices)

| Order | WO File | Plugin / Scope | Ideas / Fixes Covered | Slices | Linked `hq-*` (NOT in WO) |
| ---: | --- | --- | --- | ---: | --- |
| 0 | [`T4-00-shared-contacts-reminders.md`](T4-00-shared-contacts-reminders.md) | **Shared contacts (`T2-09` — run first!):** Vet / Emergency / Sitter + `breeder*` reuse & opt-in backup/`HOLD` nudges | `IDEA-256`, `IDEA-145`, `IDEA-290` · `FIX-065`, `FIX-155` | 4 | `hq-n-barn-sitter-plugin-scope` |
| 1 | [`T3-08-reports-module-bridges.md`](T3-08-reports-module-bridges.md) | **`Reports` ownership & bridges** (keeps `Reports` plugin-ready) | `IDEA-251`, `IDEA-257`, `IDEA-183`, `IDEA-184`, `IDEA-190` · `FIX-155` | 2 | — |
| 2 | [`T4-01-barn-sitter.md`](T4-01-barn-sitter.md) | **`barn-sitter`** docked plugin (sheet, offline `.html` companion, housing/quarantine tags) | `IDEA-105`, `IDEA-153`, `IDEA-271` *(reads `T4-00` contacts & `HOLD`s)* | 4 | `hq-n-barn-sitter-plugin-scope`, `hq-l-nestbox-planner-design` |
| 3 | [`T4-02-for-sale-showcase.md`](T4-02-for-sale-showcase.md) | **`for-sale`** Part 1: Buyer Showcase Booth, `.html` pages, hang-tags & welcome booklet | `IDEA-270`, `IDEA-289`, `IDEA-278` · `FIX-169`, `FIX-166` | 4 | `hq-n-for-sale-plugin-scope` |
| 4 | [`T4-03-for-sale-handoff.md`](T4-03-for-sale-handoff.md) | **`for-sale`** Part 2: 3-step show-day sale flow, Swap Tally, QR & `TransferPacket` | `IDEA-066`, `IDEA-125`, `IDEA-144`, `IDEA-162`, `IDEA-197`, `IDEA-282`, `IDEA-295` | 5 | `hq-n-for-sale-plugin-scope`, `hq-j-transfer-crossbred-check`, `hq-o-bridge-base64-limit` |
| 5 | [`T5-01-binder-posters-printables.md`](T5-01-binder-posters-printables.md) | **`Binder`**, tiled wall posters (B&W outline default) & continuity printables *(behind v4 I/O gate!)* | `IDEA-143`, `149`, `179`, `195`, `198`, `203`, `204`, `206`, `239`, `269`, `277`, `284`, `286`, `294`, `296` · `FIX-103` | 3 | `hq-f-eleg-print-size` |
| 6 | [`T5-02-vet-withdrawal-crm-wave.md`](T5-02-vet-withdrawal-crm-wave.md) | Post-`Binder` wave: **`vet-visit-packet`**, **`withdrawal-poster`** & **Lean `CRM`** | `IDEA-158`, `IDEA-159`, `IDEA-163`, `IDEA-174`, `IDEA-291` | 3 | `hq-g-offline-precache-feedrun` |
| 7 | [`T5-09-wool-module.md`](T5-09-wool-module.md) | **`Wool`** module buildout *(after `FIX-075`; Evans `<Wool>` stays empty)* | `IDEA-157` | 2 | `hq-j-evans-xml-tags` |

**Explicitly excluded across `third/`:**
- **Vet tools** stay **out** of `barn-sitter` (not enough yet for a standalone plugin, owner 2026-12-30).
- **No PIN/hold lockout** anywhere in `for-sale` (`Buyer Showcase View` / `Let Buyer Type`).
- **No payment processing** inside `Sale Day Tally` (`IDEA-295`) or `CRM`.
- **No hotspot sync advertising** until built and proven on real devices (`IDEA-066`).

---

## 4. Verified `[PACKED]` & Package Inventory (Read on `AskKim/A3-5` Before Editing)

- **Core models & reminders (2 `[PACKED]`):** `src/domain/models.ts` (`WorkspaceSettings`, `buildBarnSitterSheetHtml`, `buildFullBinderPack`), `src/storage/reminderScheduler.ts`
- **Showcase, batch print & transfers (4 `[PACKED]`):** `src/domain/breederShowcase.ts`, `src/domain/batchPrint/index.ts`, `src/domain/shareablePedigreeCard.ts`, `src/domain/transferPacket.ts`
- **Binder & reports (3 `[PACKED]` + subdirs):** `src/domain/binder.ts`, `src/domain/fullBinderPack.ts`, `src/domain/binderSections.ts` *(plus `src/domain/binderSections/*` & `src/domain/reportGenerators/reports/*`)*
- **External package & Tier 1 helper:**
  - `buildWithdrawalHoldPosterRows` / `buildWithdrawalHoldPosterHtml` → `@askkim/care-log/withdrawalHoldPoster` *(note: `src/domain/withdrawal.ts` does NOT exist!)*
  - `formatWithdrawalHoldLabel` → shared helper created in `first/T1-02a` (`@domain/*` or `@app/*`, never `@engine/*`).
- **Verified ON DISK (not `[PACKED]`):** `src/components/herd/HerdSaleSheetModal.tsx` (NOT `src/components/HerdSaleSheetModal.tsx`), `src/components/reportsScreen/useReportsScreen.ts`, `src/components/PrintPreviewModal.tsx`, `src/components/print-preview/BinderOptionsPanel.tsx`, `src/app/pedigreePdfActions.ts` *(note: `BinderScreen.tsx` & `BinderBuilder.tsx` do NOT exist)*.
