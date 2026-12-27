# WO-86: Quick "Health Watch" Follow-Up Pin (Daily Observation Log)

- **Status:** Open | **Source:** Brainstorm `#87`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let keepers pin any animal as **"Watch Closely"** for `3` or `7 days` with a short observation reason (*"Soft stool"*, *"Low appetite"*, *"Slight sneeze"*) from `AnimalProfileView.tsx`, showing a compact **Health Watch** card on `SpeciesDashboardScreen.tsx` with 1-tap **Better**, **Still Watching**, and **Log Care** buttons.

## Read first
1. `src/components/herd/AnimalProfileView.tsx` (grep care / watch / notes)
2. `src/components/SpeciesDashboardScreen.tsx` (grep alerts / watch / cards)

## Do NOT
- Do NOT auto-resolve a health watch silently when the 3/7-day window expires — show *"Check-in overdue"* softly so the keeper decides.
- Do NOT clutter the main formal task list unless the keeper explicitly taps **Log Care**.
- Do NOT crash if `localStorage` is blocked or full (use safe `try/catch`).

## Spec
- **Pure helper `src/domain/healthWatchPins.ts`:**
  - `HealthWatchPin` shape (`animalId`, `species`, `reason`, `startedIso`, `checkInIso`, `durationDays: 3 | 7`).
  - `isWatchCheckInDue(pin, todayIso)` using pure UTC date math.
  - Safe `try/catch` `localStorage` CRUD helpers (species-scoped, capped at 50 active pins).
- **UI:**
  - `AnimalProfileView.tsx`: **Watch Closely** toggle button with short reason input + `3 days` / `7 days` picker.
  - `SpeciesDashboardScreen.tsx`: compact **Health Watch** card (hidden when 0 pins) listing watched animals with **Better** (removes pin + calm status notice), **Still Watching** (extends +3 days), and **Log Care** (opens animal care entry).

## Slices
- **Slice A:** Add `healthWatchPins.ts` + Vitest tests (UTC check-in due math, overdue never auto-deleted, extend +3d, species scoping, storage error fallback).
- **Slice B:** Wire **Watch Closely** control in `AnimalProfileView.tsx` and **Health Watch** card in `SpeciesDashboardScreen.tsx`.

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on reason/duration; `min-h-11` controls; overdue state shown with text (not color alone); `role="status"` `aria-live="polite"` announcements on Better/Extend.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): pin an animal for 3 days → appears on Dashboard; tap **Still Watching** → extends 3 days; tap **Better** → clears cleanly and persists reload.
- [ ] Never auto-clears overdue  [ ] Pure UTC date math  [ ] Hidden when 0 pins  [ ] Storage failure safe.

## Stop if
Opening **Log Care** directly from Dashboard requires cross-route modal wiring — link cleanly to that animal's profile/care tab instead of duplicating the care form.
