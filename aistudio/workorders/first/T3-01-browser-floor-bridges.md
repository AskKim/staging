<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T3-01 — Old-Browser Floor, Safe Bridges & Warn-First Drift Gate

**Scope:** `IDEA-301`–`IDEA-303`, `IDEA-309`, `IDEA-313`–`IDEA-318` *(companion floor WO — run after `T1-03` & `T1-10`)*  
**Shared rules & helpers:** Read [`README.md`](README.md) once. **Linked HQ (NOT in WO):** `hq-o-bridge-base64-limit` *(real-device ceiling — keep provisional until hardware-tested!)*.  
**Owner decision (`IDEA-313`):** **Fail gracefully where possible, warn as likely, notify if issues present** (warn-first stance — never hard-crash unrelated work).

---

## Ground Truth (Verified on Disk)

- **On disk:** `scripts/buildTargets.ts`, `vite.config.ts`, `src/native/pedigreeBridge/bridge.ts`, `src/components/development/runtimeBrowserMatrix.ts`, `src/utils/browserUiHelpers.ts`, `src/utils/es2018Shims.ts`, `src/utils/webFileActions.ts`, `src/components/printPreview/usePrintPreviewPrintStage.ts`, `src/app/installerBuilds.ts`.
- **Companion fixes already in `first/`:** `T1-03` (`FIX-174`, `FIX-175`, `FIX-177`, `FIX-187`–`190`) + `T1-10` (`FIX-176`, `FIX-182`, `FIX-184`–`186`, `FIX-191`, `FIX-193`). Verify rather than duplicating already-landed guards.

---

## Slice T3-01a — Warn-First Browser-Floor & CSS/JS Drift Gate (`IDEA-313`, `IDEA-301`–`303`)

**Edit (3–4 files):** `scripts/buildTargets.ts`, `scripts/verify-browser-floor.ts` / `scripts/verify-syntax-floor.ts` *(read on `A3-5`)*, `vite.config.ts`, `src/components/development/runtimeBrowserMatrix.ts`

1. Inspect `scripts/buildTargets.ts`, `vite.config.ts`, and floor verify scripts on `AskKim/A3-5`.
2. Make drift checks **warn-first** (`IDEA-313`): surface clear warnings for unsupported CSS (`:has()`, `color-mix()`, unguarded `dvh`) or newer JS/DOM APIs (`AbortSignal.timeout`, unguarded `TextEncoder`/`TextDecoder`, `dialog.showModal`) without breaking unrelated builds.
3. Confirm graceful fallback UI copy on older Android `<116` and iOS `12–15` WebViews (`runtimeBrowserMatrix.ts`).

**Checkpoint:** `npx tsc --noEmit && npm run verify:browser-floor && npm run verify:syntax-floor && npm run build`

---

## Slice T3-01b — Bridge & Print-Dialog Wait Hardening (`IDEA-309`, `IDEA-317`)

**Edit (2 files + unit tests):** `src/native/pedigreeBridge/bridge.ts`, `src/components/printPreview/usePrintPreviewPrintStage.ts`

1. Audit `src/native/pedigreeBridge/bridge.ts` base64 transfer path (`hq-o-bridge-base64-limit`; builds on `T1-10c` `FIX-184`). Do **NOT** invent or claim a proven device ceiling — enforce a clearly labeled provisional safe guard (`// UNVERIFIED: pending real iPhone/Android hardware cap test`) with calm fallback download guidance.
2. Verify print-preview fallback wait (`IDEA-317`, builds on `T1-10b` `FIX-193`): **`1.2s` fallback wait is acceptable as long as the user can close it anytime** (`min-h-[44px]` Close button + `Escape`).
3. Add/update unit tests proving oversized bridge export warns/falls back cleanly and print-preview fallback closes immediately on click/`Escape`.

**Checkpoint:** `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`

---

## Slice T3-01c — Remaining Bridge/Compat Audits (`IDEA-314`–`316`, `IDEA-318`)

**Edit (3 files):** `src/utils/{browserUiHelpers.ts, es2018Shims.ts, webFileActions.ts}` *(plus any unguarded caller found via targeted `grep`)*

1. Run targeted `grep` across `src/` for unguarded `performance.timeOrigin`, `URLSearchParams`, `navigator.canShare`, `setSelectionRange`, and raw `.arrayBuffer()` (Safari Lockdown compatibility — builds on `T1-03c` & `T1-10b`/`c`).
2. Route any remaining unguarded caller through shared helpers (`readBlobAsArrayBuffer`, `copyTextWithFallback`, `afterPaint`) and add calm plain fallback copy whenever a host blocks an optional API (never dump stack traces to keepers).

**End-of-WO Check:** `npm run verify:fast && npm run verify:browser-floor && npm run verify:syntax-floor && npm run verify:layers && npm run build`

---

## Out of Scope
- Raising the minimum browser floor (`chrome68`, `safari12`, `firefox63`, `edge79`) or dropping ES2018 compatibility.
- Claiming a real-device base64 limit is proven before hardware testing (`hq-o-bridge-base64-limit`).

## Done When
- Browser/syntax drift checks warn clearly without breaking unrelated builds (`IDEA-313`).
- `src/native/pedigreeBridge/bridge.ts` enforces a clearly labeled provisional base64 guard with fallback download guidance, and print-preview closes anytime (`44px` + `Escape`).
- Zero unguarded `performance.timeOrigin`, `URLSearchParams`, `canShare`, or raw `.arrayBuffer()` regressions remain; `npm run verify:fast && npm run verify:browser-floor && npm run verify:syntax-floor && npm run verify:layers && npm run build` green.
