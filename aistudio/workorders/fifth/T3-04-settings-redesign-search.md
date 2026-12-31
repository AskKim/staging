<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T3-04 — Calm `Settings` Redesign & Dynamic Synonym Search

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-320`, `IDEA-322`, `IDEA-324`, `IDEA-325`, `IDEA-330`, `IDEA-332`, `IDEA-335`, `IDEA-336`  
**Linked HQ (NOT in WO):** `hq-p-settings-default-open` (`IDEA-322` — undecided whether `Appearance` opens by default or all 6 start collapsed, and top strip vs collapsible card).

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/SettingsAndSyncScreen.tsx` (662 lines), `src/components/settings-sync/SettingsOverviewPanel.tsx` (440 lines), `src/components/settings-sync/StorageMemorySection.tsx` (226 lines), `src/components/settings-sync/settingsClasses.ts` (`FIX-195`–`197`, `FIX-209` shared typography/control tokens).
- **Companion fixes in `first/`:** `T1-09` (`settingsClasses.ts` 5 shared `text-[11px]` tokens, `SettingsOverviewPanel` sub-`44px` controls), `T1-07` (`FIX-195`–`197`, `FIX-209`).

---

## Slice T3-04a — Calm Grouped `Settings` Layout (`IDEA-320`, `IDEA-322`, `IDEA-324`, `IDEA-335`)
**Edit (3–4 files):** `src/components/SettingsAndSyncScreen.tsx`, `src/components/settings-sync/SettingsOverviewPanel.tsx`, `src/components/settings-sync/settingsClasses.ts` *(verify/skip token fixes already done in `first/T1-09`)*

1. Group `src/components/SettingsAndSyncScreen.tsx` cleanly into 6 plain-language collapsible sections (**Look & Reading Comfort**, **Species & Defaults**, **Contacts & Sharing**, **Calendar**, **Backups & Storage**, **App Info**) with `min-h-[44px]` headers and `12px+` (`text-xs`+) body text.
2. Keep default-open state controllable by **one single constant** until the owner resolves **`hq-p-settings-default-open`** (`IDEA-322`).
3. Ensure hidden modules hide their Settings sections cleanly (`isAppRouteEnabled` + shared sandbox-override subscription from `T2-08a`).
4. **Checkpoint:** Verify all 6 sections expand/collapse smoothly at `360px` phone width with zero horizontal overflow. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T3-04b — Dynamic Synonym Search Inside `Settings` (`IDEA-325`, `IDEA-330`, `IDEA-332`, `IDEA-336`)
**Edit (2–3 files):** `src/components/SettingsAndSyncScreen.tsx` + pure synonym search helper + unit test

1. Build/extend local Settings search with plain keeper synonyms (`"bench"` → `Clipboard`, `"font"`/`"big text"`/`"eyes"` → Reading Comfort, `"backup"`/`"save"` → Backups, `"code"`/`"prefix"` → Calendar Species Code, `"pause updates"` → Pause App Updates).
2. Filter dynamically to **enabled modules only** (never surface dead settings for hidden plugins).
3. Auto-expand matching sections and highlight/focus clearly with an `Escape`/Clear button (`min-h-[44px]`).
4. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:module-hidability && npm run verify:a11y-targets && npm run verify:layers
   ```
   Unit test searches 5 keeper synonyms + 1 hidden-module keyword (asserts zero dead results). Visually inspect Settings at `360px` phone and desktop widths (console open).

---

## Out of Scope

- Deciding `hq-p-settings-default-open` permanently without owner input.
- Moving `Rescue Toolbox` tools back into `Settings`.

## Done When

- `Settings` is cleanly organized into 6 plain-language collapsible groups (`44px`/`12px+`) with one flip-ready default-open constant (`hq-p-settings-default-open`) and zero hidden-module leaks.
- Dynamic synonym search matches keeper terms, auto-expands matching groups, and hides disabled-module settings (`verify:module-hidability` passes).
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
