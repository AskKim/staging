<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Fifth Priority Work Orders — Home, Nav, Backup 3-2-1, Settings, `Rescue Toolbox`, Module Maps & Tier 5 Polish

**Generated:** 2026-12-30 · **Optimized:** 2026-12-31 · **Source:** `aistudio-io/roadmap.md` (`T2-07`, `T2-08`, `T3-02`, `T3-04`–`T3-06`, `T5-03`–`T5-06`, `T5-08`) + `aistudio-io/brainstorming.md` + `aistudio-io/fix.md`  
**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) **once** first (stack locks, 3-layer boundary, no type escapes, `44px`/`12px+`, backups-first, canonical labels, 5-step small-model loop, Shared Helpers Cheat Sheet, circuit-breaker). **Do not duplicate those rules here.**  
**Where to run:** Full repo **`AskKim/A3-5`** only (8 referenced `src/domain/*` & `src/storage/*` files below are `[PACKED]` in the lean snapshot).  
**Owner rows:** **0** inside these WOs — unresolved decisions stay in `HUMAN_QUEUE.md` (referenced only by `hq-*` IDs).

---

## 1. Execution Guardrails & Token-Sparing Rules

- **Boot-entry lock:** NEVER edit `src/App.tsx`, `src/main.tsx`, or `index.html` in any `fifth/` WO — `first/T1-06a` owns the sole approved `App.tsx` canonical-label edit.
- **Skip-if-done rule:** Overlapping Tier 1 items are tagged `*(verify/skip if done in first/T1-XX)*` — verify in 1 window-read and never revert earlier fixes.
- **Zero support desk & zero invented rules:** No `mailto:` / `support_email` / `"for a helper"` copy anywhere (`FIX-208`). Never invent ARBA GC/judge rules, species temperature thresholds, or unverified breed genetics.
- **Per-slice checkpoint (every slice):**
  ```bash
  npx tsc --noEmit && npx vitest run --changed --passWithNoTests
  ```

---

## 2. Work-Order Table (11 Files · 32 Slices)

| Order | WO File | Scope | Ideas Covered | Slices | Linked `hq-*` (NOT in WO) |
| ---: | --- | --- | --- | ---: | --- |
| 1 | [`T2-07-home-quickstart-accessibility.md`](T2-07-home-quickstart-accessibility.md) | Calm Alert Slot, `Home` lock, Quick Start `2→3→1→4`, compact mobile header, walkthrough & Simple 3-Screen Mode | `IDEA-030`–`IDEA-038`, `IDEA-023`, `IDEA-024`, `IDEA-241`, `IDEA-259` | 4 | — |
| 2 | [`T2-08-unified-nav-search.md`](T2-08-unified-nav-search.md) | Unified `TopMenu`, `PrimaryNav`, `MobileBottomNav`, `QuickJump` & shared sandbox-override subscription | `IDEA-013`, `IDEA-019`, `IDEA-189`, `IDEA-249`, `IDEA-250`, `IDEA-252`, `IDEA-261`, `IDEA-262`, `IDEA-264` | 4 | — |
| 3 | [`T3-02-backup-manifest-321.md`](T3-02-backup-manifest-321.md) | Honest restore preview, pre-upgrade checkpoints, 3-2-1 off-device copy guide, quota check & safe backup drill | `IDEA-200`, `IDEA-209`, `IDEA-212`, `IDEA-213`, `IDEA-306`, `IDEA-307`, `IDEA-312`, `IDEA-319`, `IDEA-034`, `IDEA-193` | 4 | — |
| 4 | [`T3-04-settings-redesign-search.md`](T3-04-settings-redesign-search.md) | Calm grouped `Settings` redesign & dynamic keeper-synonym search | `IDEA-320`, `322`, `324`, `325`, `330`, `332`, `335`, `336` | 2 | `hq-p-settings-default-open` |
| 5 | [`T3-05-rescue-toolbox-reset.md`](T3-05-rescue-toolbox-reset.md) | Task-first `Rescue Toolbox`, 4-rung reset ladder, safe DB rebuild, photo cleanup & zero-support-desk copy | `IDEA-220`–`IDEA-226`, `IDEA-321`, `IDEA-323`, `IDEA-327`–`IDEA-329`, `IDEA-331`, `IDEA-333`, `IDEA-334` | 5 | `hq-p-reset-rung4-default` |
| 6 | [`T3-06-module-maps-cleanup.md`](T3-06-module-maps-cleanup.md) | Module maps, symmetry test, `UI_ITEM_SWITCHES` (keep!) & orphan cleanup | `IDEA-253`–`255`, `258`, `260`, `265`, `268`, `326` | 2 | `hq-m-ui-item-switches-table`, `hq-m-retire-tasks-ics` |
| 7 | [`T5-03-shows-elegs-judge-clipboard.md`](T5-03-shows-elegs-judge-clipboard.md) | `Shows`, `E-Legs`, `Judge` & `Clipboard` rename / `BCS` `1–9` polish | `IDEA-028`, `039`, `129`, `135`, `140`, `146`, `147` | 2 | `hq-f-post-binder-order`, `hq-f-arba-gc-rules` |
| 8 | [`T5-04-audio-voice-briefing.md`](T5-04-audio-voice-briefing.md) | Offline `Read Aloud`, text-first `Morning Barn Briefing` & `Memo`→`Journal` voice seam | `IDEA-056`, `274`, `293` | 3 | `hq-n-whisper-desktop-feasibility`, `hq-batch1-quickstart-a11y-tts` |
| 9 | [`T5-05-microclimate-seasonal.md`](T5-05-microclimate-seasonal.md) | Opt-in barn temp/microclimate log, user-editable alerts & seasonal checklists | `IDEA-090`, `101`, `275`, `276` | 2 | `hq-n-barn-temp-home` |
| 10 | [`T5-06-breeding-genetics-photos.md`](T5-06-breeding-genetics-photos.md) | Genetics/breeding clarity & multi-photo compare polish | `IDEA-079`, `082`, `088`, `099`, `116`, `122`, `280` | 2 | — |
| 11 | [`T5-08-shortcuts-welcome-qol.md`](T5-08-shortcuts-welcome-qol.md) | Shortcuts, `Welcome Back`, Help-a-Friend card & Trusted Backup Buddy tip | `IDEA-016`, `048`, `186`, `187`, `192`, `279`, `300`, `281` | 2 | — |

---

## 3. Verified `[PACKED]` Inventory (Read on Full Repo `AskKim/A3-5` Before Editing)

Do **not** invent missing types or signatures in the lean snapshot — inspect these 8 core `[PACKED]` files on `A3-5`:
- **Backups & upgrades (4 `[PACKED]`):** `src/domain/upgradeGate.ts`, `src/domain/snapshotCompare.ts`, `src/storage/databaseStore.ts`, `src/domain/models.ts`
- **BCS, Memo & Weather (4 `[PACKED]`):** `src/domain/bodyConditionScale.ts` (`T5-03a`), `src/domain/speciesMemo.ts` & `src/domain/memoTemplates.ts` (`T5-04c`), `src/storage/weatherForecast.ts` *(re-exported by on-disk `src/app/ports/weatherForecast.ts`, `T5-05a`)*
- **Verified ON DISK (not `[PACKED]`):** `src/components/speciesDashboard/DashboardLayoutPresetsBar.tsx`, `src/components/ShellModals.tsx`, `src/components/ModuleReferenceScreen.tsx`, `src/app/uiItemSwitches.ts`, `src/components/SpeciesMemoScreen.tsx`, `src/components/speciesDashboard/PinnedMemoCard.tsx`, `src/components/development/HostTelemetryStrip.tsx` *(note: `MemoPadModal.tsx` and `MemoScreen.tsx` do NOT exist!)*.

---

## 4. Related Folders

- Tier 1 bug backlog + browser floor (`T3-01`): [`../first/README.md`](../first/README.md)
- Tier 2 I/O gate (`CSV`, `Evans`, `Herd Boss`, `Tasks`, `Calendar/.ics`) + multi-species (`T3-07`): [`../second/README.md`](../second/README.md)
- Shared contacts + `Reports` + Tier 4 plugins + `Binder`/`Wool` (`T4-00` → `T4-01`–`T4-03`, `T5-01`, `T5-02`, `T5-09`): [`../third/README.md`](../third/README.md)
- File converter, `Pocket Resume`, cloud sync, offline/`Cold Store` & youth/bridges: [`../fourth/README.md`](../fourth/README.md)
- Owner-only (`WO-OWNER-01`): [`../admin/README.md`](../admin/README.md)
