<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T5-05 — Barn Microclimate, Heat-Sterility Log & Seasonal Packs

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-090`, `IDEA-101`, `IDEA-275`, `IDEA-276`  
**Linked HQ (NOT in WO):** `hq-n-barn-temp-home` (`IDEA-276` — confirm final home: `Clipboard`/`Memo` vs `Cages`).  
**Confirmed owner decision (`IDEA-276`):** Good addition, paired with opt-in external weather port (`src/app/ports/weatherForecast.ts`) for high-temp safety, low-temp / frozen water, and severe-weather tracking (e.g., regional providers like Open-Meteo). **Never invent species temperature/humidity medical thresholds.**

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/app/ports/weatherForecast.ts` (15 lines — thin app-layer port re-exporting `[PACKED]` `src/storage/weatherForecast.ts`).
- **`[PACKED]` (read on `A3-5`):** `src/storage/weatherForecast.ts`, `src/domain/models.ts`.
- **Hard offline guard:** Weather fetch is strictly **opt-in** (default OFF) and **fails calmly offline** — zero background requests when `Pause App Updates` / offline mode is active.

---

## Slice T5-05a — Audit `weatherForecast.ts` Port & Opt-In Barn Temp Log Model (`IDEA-276`, `IDEA-090`)
**Edit (2–3 files):** `src/domain/models.ts` `[PACKED]` (optional barn temp log type), `src/storage/weatherForecast.ts` `[PACKED]` (if offline guard missing), backup round-trip test

1. Read `[PACKED]` `src/storage/weatherForecast.ts` on `A3-5` and confirm opt-in default (`false`) + zero network requests when offline or `Pause App Updates` is active.
2. Add optional barn temperature/condition log records inside the **main DB & JSON backup envelope** (never `localStorage`-only: date `"YYYY-MM-DD"`, optional min/max temp + user-selected unit `°F`/`°C`, note) — keep UI decoupled so it docks cleanly into either `Clipboard`/`Memo` or `Cages` once `hq-n-barn-temp-home` is picked.
3. **Checkpoint:** Backup → restore test preserves barn temp logs; offline test confirms zero network calls. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T5-05b — Heat-Sterility / Low-Temp Warning & Seasonal Packs (`IDEA-101`, `IDEA-275`)
**Edit (2–3 files):** Pure threshold evaluator + user-editable seasonal checklist helper + unit test

1. Support **user-editable** high-temp / low-temp alert thresholds (never hardcode veterinary or breeding heat-sterility numbers as universal facts).
2. Keep seasonal checklist templates optional, editable, and species-neutral (`min-h-[44px]`, `12px+`).
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:a11y-targets
   ```
   Visually inspect any preview/panel UI at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Picking the permanent dock location before `hq-n-barn-temp-home` resolves.
- Inventing universal temperature, humidity, or heat-sterility thresholds.
- Turning on automatic remote weather requests by default.

## Done When

- Opt-in weather port stays silent offline and defaults OFF; barn temp logs persist inside the main DB & JSON backup envelope without committing to a dock before `hq-n-barn-temp-home`.
- High/low temp alerts use strictly user-editable thresholds, seasonal checklists stay optional & species-neutral, End-of-WO gates pass, and landed via `npm run land`.
