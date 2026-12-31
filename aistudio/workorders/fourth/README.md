<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Fourth Priority Work Orders — File Intake, `Pocket Resume`, Cloud Sync, `Cold Store` & Youth/Community Packs

**Generated:** 2026-12-30 · **Optimized:** 2026-12-31 · **Source:** `aistudio-io/roadmap.md` (`T2-05`, `T2-06`, `T2-10`, `T3-03`, `T5-07`) + `aistudio-io/brainstorming.md` + `aistudio-io/fix.md`  
**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) **once** first (stack locks, 3-layer boundary, no type escapes, `44px`/`12px+`, backups-first, canonical labels, 5-step small-model loop, Shared Helpers Cheat Sheet, circuit-breaker). **Do not duplicate those rules here.**  
**Where to run:** Full repo **`AskKim/A3-5`** only (8 core `src/domain/*` & `src/storage/*` files + manifests below are `[PACKED]` in the lean snapshot).  
**Owner rows:** **0** inside these WOs — unresolved decisions stay in `HUMAN_QUEUE.md` (referenced only by `hq-*` IDs).

---

## 1. Execution Order & Token-Sparing Rules

This group finishes the I/O story started in [`../second/README.md`](../second/README.md), protects against mobile tab-kills and sync data loss, and covers offline/cold-store & youth/community extensions. *(Shared contacts / `T2-09` moved ahead of `barn-sitter` and `for-sale` in [`../third/T4-00-shared-contacts-reminders.md`](../third/T4-00-shared-contacts-reminders.md).)*
- **`T2-05`** finishes zero-write file conversion and incoming-file intake (`CSV`, `Evans`, `Herd Boss`, `.ics`/`.cal`) — run after `second/T2-01` & `second/T2-04a`.
- **`T2-06`** protects half-typed barn notes when a phone switches to Camera, takes a call, or loses power.
- **`T2-10`** makes hidden folder/cloud sync safe across devices (no silent conflict drop, no Tier 1 photo wipe, unified passphrase rules). Keep `cloud-sync` and `p2p-sync` **hidden by default**.
- **`T3-03`** audits `localStorage` sidecars vs main DB/backup and improves `Cold Store` + iOS large-backup fallback.
- **`T5-07`** gives 4-H/FFA project books a standalone menu entry and defines safe local JSON starter packs + read-only pedigree detective checks.
- **Skip-if-done rule:** Overlapping Tier 1 items are tagged `*(verify/skip if done in first/T1-XX)*` — check in 1 window-read and never revert earlier fixes.
- **Per-slice checkpoint (every slice):**
  ```bash
  npx tsc --noEmit && npx vitest run --changed --passWithNoTests
  ```

---

## 2. Work-Order Table (5 Files · 16 Slices)

| Order | WO File | Scope | Ideas / Fixes Covered | Slices | Linked `hq-*` (NOT in WO) |
| ---: | --- | --- | --- | ---: | --- |
| 1 | [`T2-05-file-converter-intake.md`](T2-05-file-converter-intake.md) | Zero-setup file converter, `incomingFile` triage drawer & content-sniffed routing | `IDEA-272`, `IDEA-288`, `IDEA-208` · `FIX-114`, `FIX-115`, `FIX-118`, `FIX-119`, `FIX-172` | 4 | `hq-j-evans-xml-tags` |
| 2 | [`T2-06-pocket-resume.md`](T2-06-pocket-resume.md) | `Pocket Resume` & power-cut draft guard (`backgroundFreezeCoordinator`) | `IDEA-299` | 4 | — |
| 3 | [`T2-10-cloud-sync-safety.md`](T2-10-cloud-sync-safety.md) | Plain cloud/folder sync copy, full conflict cards & Tier 1 photo-strip guardrails | `IDEA-215`, `IDEA-201`, `IDEA-207` · `FIX-109`, `FIX-115`, `FIX-116`, `FIX-128` | 4 | — |
| 4 | [`T3-03-offline-precache-cold-store.md`](T3-03-offline-precache-cold-store.md) | Offline precache, device fit, `Cold Store`, iOS large-backup fallback & sidecar audit | `IDEA-121`, `216`, `217`, `219`, `227`, `228`, `248`, `267`, `304`, `305`, `310` | 2 | `hq-g-offline-precache-feedrun`, `hq-k-vetdocsmeta-backup-scope`, `hq-o-tier-label-placement`, `hq-o-tier1-smoke-fleet` |
| 5 | [`T5-07-youth-bridges-detective.md`](T5-07-youth-bridges-detective.md) | Standalone 4-H/FFA project books menu, community JSON starter packs & pedigree detective | `IDEA-170`, `178`, `180`, `191`, `240`, `273`, `285`, `287`, `292`, `298` | 2 | — |

---

## 3. Verified `[PACKED]` Inventory (Read on Full Repo `AskKim/A3-5` Before Editing)

Do **not** invent missing types or signatures in the lean snapshot — inspect these exact locations on `A3-5`:
- **Pocket Resume / workers / drafts (4 `[PACKED]`):** `src/storage/backgroundFreezeCoordinator.ts` *(re-exported by on-disk `src/app/ports/backgroundFreezeCoordinator.ts`)*, `src/storage/offThreadWorkerClient.ts` *(port on disk at `src/app/ports/offThreadWorkerClient.ts`)*, `src/storage/webImageOptimizer.ts` *(port on disk at `src/app/ports/imageOptimizer.ts`)*, `src/domain/models/helpers/formDrafts.ts`
- **Cloud / folder sync (3 `[PACKED]` + subdir):** `src/storage/cloudAppFolderSync.ts` *(+ `src/storage/cloudAppFolderSync/{httpHelpers,runner,shared,transports}.ts`)*, `src/storage/cloudAppFolderSyncClientState.ts`, `src/domain/cloudAppFolderSync.ts`
- **Sidecar audit (1 `[PACKED]`):** `src/storage/vetDocsFolder.ts`
- **File-association manifests (verify on `A3-5`):** `public/manifest*`, Android/Tauri file-association manifests (`IDEA-288`).
- **Verified ON DISK (not `[PACKED]`):** `src/components/hub/backupSentences.ts` *(NOT `src/app/backupSentences.ts`!)*, `src/app/ports/incomingFile.tsx`, `src/app/ports/offThreadWorkerClient.ts`, `src/app/ports/imageOptimizer.ts`.

---

## 4. Related Folders

- Tier 1 bug backlog & shared rules: [`../first/README.md`](../first/README.md)
- Tier 2 I/O gate (`CSV`, `Evans`, `Herd Boss`, `Tasks`, `Calendar/.ics`, `T3-07`): [`../second/README.md`](../second/README.md)
- Shared contacts + Tier 3–5 plugins (`T4-00` → `T4-01`–`T4-03`, `T5-01`, `T5-02`, `T5-09`): [`../third/README.md`](../third/README.md)
- Fifth priority (`T2-07`, `T2-08`, `T3-02`, `T3-04`–`T3-06`, `T5-03`–`T5-06`, `T5-08`): [`../fifth/README.md`](../fifth/README.md)
