<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T5-08 — Shortcuts, `Welcome Back`, Help-a-Friend & Remaining QoL

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-016`, `IDEA-048`, `IDEA-186`, `IDEA-187`, `IDEA-192`, `IDEA-279`, `IDEA-300`, `IDEA-281`  
**Confirmed owner decisions (2026-12-30, from `roadmap.md`):**
- **`IDEA-187` (`decision-shortcuts-phone-door`):** Add the Help / docs menu item **only when the `docs` (`documentation`) plugin is enabled** (module owns its own UI).
- **`IDEA-279` (*Trusted Backup Buddy*):** **NOT a standalone feature** — keep as **short subtext** under password-protected backup bundles or a randomized tip suggesting keeping a copy with a friend. **Do NOT push password complexity bloat.**

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/ShortcutsHelpDialog.tsx` (172 lines), `src/components/AboutModal.tsx` (311 lines; `:180–183` `"→ Downloads."` iOS assumption, `FIX-210`).
  - `src/components/WelcomeBackPanel.tsx` (281 lines), `src/app/ports/welcomeBackBackups.ts` (147 lines), `src/app/installerBuilds.ts` (690 lines).
- **Companion fixes in `first/`:** `T1-06` / `T1-07` (`FIX-094`, `FIX-095`, `FIX-200`, `FIX-206`, `FIX-210`).

---

## Slice T5-08a — Unified Shortcuts, Help Door & `AboutModal` Copy (`IDEA-016`, `IDEA-186`, `IDEA-187`, `IDEA-192`)
**Edit (2 files):** `src/components/ShortcutsHelpDialog.tsx`, `src/components/AboutModal.tsx` + test *(verify/skip `FIX-206`/`FIX-210` lines already fixed in `first/T1-06` / `T1-07`)*

1. Clean `src/components/ShortcutsHelpDialog.tsx` (`'All Species Home'` → `'Home'`, `FIX-206`) and wire the Help/docs door cleanly **only when `documentation` plugin is enabled** (`isAppRouteEnabled('documentation')` — `IDEA-187`).
2. Fix `src/components/AboutModal.tsx:180–183` backup steps (`FIX-210` — remove `"Downloads folder"` iOS assumption).
3. Confirm zero implied email support desk (`mailto:`) links remain.
4. **Checkpoint:** Verify with `documentation` plugin OFF vs ON that no dead Help button leaks; run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests && npm run verify:module-hidability`.

## Slice T5-08b — `Welcome Back`, Trusted Backup Buddy Tip & `"Help a Friend"` Card (`IDEA-048`, `IDEA-279`, `IDEA-300`, `IDEA-281`)
**Edit (3–4 files):** `src/components/WelcomeBackPanel.tsx`, `src/app/ports/welcomeBackBackups.ts`, Help-a-Friend card component (using `src/app/installerBuilds.ts` only on explicit tap) + unit test

1. Polish `src/components/WelcomeBackPanel.tsx` + `src/app/ports/welcomeBackBackups.ts` (calm plain-English copy, `min-h-[44px]`, accurate backup age).
2. Add short **Trusted Backup Buddy** subtext/tip (`IDEA-279`) under password-protected backup bundles — **no standalone wizard or screen**, no password-complexity bloat.
3. Add the printable/offline-readable 1-page **`"Help a Friend Get Started"`** card (`IDEA-300`) reading `src/app/installerBuilds.ts` **only when the user taps Check** (100% readable offline, zero tokens/secrets, zero owner support desk).
4. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:module-hidability && npm run verify:a11y-targets && npm run verify:layers
   ```
   Visually inspect `WelcomeBackPanel`, `ShortcutsHelpDialog`, and the Help-a-Friend card at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Building a standalone "Trusted Backup Buddy" feature/screen (`IDEA-279`).
- Adding any owner email support desk (`mailto:`) or automatic background release polling.

## Done When

- `ShortcutsHelpDialog` uses canonical `Home` copy and gates the Help/docs door strictly on `documentation` (`verify:module-hidability` passes); `AboutModal` removes the iOS `"Downloads"` assumption.
- `WelcomeBackPanel` shows accurate backup age (`44px`/`12px+`), Trusted Backup Buddy stays short subtext/tip only, and the 1-page Help-a-Friend card works offline with manual-tap update check only.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
