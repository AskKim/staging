# WO-58: Read-Only Safe Mode (Export First, Writes Off)

- **Status:** Open | **Source:** Brainstorm `#118`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 3
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let the app run in a **Read-Only Safe Mode** (entered deliberately via Developer page / recovery link or automatically offered when storage looks corrupt/conflicting) where all data writes are disabled while browsing and exporting stay fully available—and exiting safe mode requires an explicit confirmation.

## Read first
1. `src/components/DevelopmentScreen.tsx` (grep safe mode / storage / reset)
2. `src/app/ports/storageProtection.ts` (lines 1–120)
3. `src/components/DeveloperRescueLink.tsx`
4. `src/app/backupNowAction.ts`

## Do NOT
- Do NOT touch boot-locked files (`src/main.tsx`, `src/App.tsx`, `index.html`) or `packages/engine`.
- Do NOT silently swallow failed saves — show a clear banner and message explaining safe mode is blocking writes so the keeper can export first.
- Do NOT auto-exit safe mode on reload; exiting must be an explicit keeper action.

## Spec
- **State helper `src/domain/readOnlySafeMode.ts`:** pure flag/query contract (`isSafeModeActive()`, `setSafeModeReason(reason)`, `clearSafeMode()`) backed by safe `try/catch` `localStorage` + URL param `?safe=1` detection.
- Guard app-level save/write handlers in `src/app/` so writes abort safely when active and surface a consistent status message (`"Read-Only Safe Mode is on — export your data first before making changes."`).
- Persistent high-contrast slim top banner while active with **Export Backup**, **Open Developer Tools**, and **Exit Safe Mode** (inline confirm focusing `Cancel`, `Escape` cancels).

## Slices
- **Slice A:** Add `readOnlySafeMode.ts` + Vitest tests (URL detection, storage errors fallback, explicit exit only).
- **Slice B:** Wire write-gate checks in app-layer save entry points (no boot-locked file edits).
- **Slice C:** Add persistent Safe Mode banner + Developer page toggle + inline exit confirm.

## A11y (delta from WO-COMMON)
- Banner uses `role="region"` `aria-label="Read-Only Safe Mode"`, text + icon (never color alone), all actions `min-h-11`, inline exit confirm focuses `Cancel` and supports `Escape`.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:a11y-keyboard && npm run verify:reflow && npm run build`
Browser (`360px` + `1280px`): enable safe mode → banner stays across reload, edit/save is blocked with clear notice, export still works, explicit exit re-enables saves.
- [ ] Writes blocked while active  [ ] Export works  [ ] Persists across reload  [ ] Boot-locked files untouched.

## Stop if
Blocking all writes requires editing `src/main.tsx`, `src/App.tsx`, or `packages/engine` — stop at app-layer write guards + `humanAttentionRegister.ts` entry rather than editing locked files.
