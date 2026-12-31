<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- DO_NOT_REMOVE_WITHOUT_CONFIRMATION: true -->

# AI Studio Snapshot State (`state-aistudio.md`)

> **DO NOT DELETE** — Keep this file across rounds (protected by owner instruction, 2026-12-30).

> **⚠️ SCOPE NOTICE — AI Studio Lean Snapshot Only:**  
> This file describes the **temporary lean AI Studio snapshot** (`.ai-studio-slim-meta.json` present) where the brainstorming session ran.  
> **If you are NOT in AI Studio** (i.e., you are reading this back in the full repository `AskKim/A3-5` or `AskKim/Pedigree`), the lean-snapshot caveats, packed-file notes, and mid-extraction seams below **likely do not apply**. Read **`aistudio-io/roadmap.md`** for the durable product roadmap, philosophies, and decisions that *do* apply everywhere.

**Last updated:** 2026-12-30  
**Session started:** 2026-12-30  
**Handoff folder:** `aistudio-io/` (synced back to the repo by the AI Studio sync-back workflow)

---

## 1. Snapshot Metadata & Mid-Extraction Context

- **Development repo:** `AskKim/A3-5` (lean AI Studio snapshot — not the full home repository `AskKim/Pedigree`)
- **Source ref:** `queue-1798636225674-e863f6b`
- **Source SHA:** `e863f6b8b263dc49b2df8d147b46b5be7858ede6` (generated `2026-12-30T13:16:50Z`)
- **Packed internals:** `packedInternals: true` (`.ai-studio-internals.tgz` — some internal modules and docs are packed or omitted to fit the lean snapshot cap; verify any packed files on the full repo `A3-5` before writing code work orders).
- **Middle of a plugin extraction:** At the time of this snapshot, the codebase was actively in the middle of extracting features into standalone `@askkim/*` plugin packages (alongside the `@engine/*`, `@features/*`, `@domain/*`, and `@app/*` layer split).
- **Expect some wonkiness (snapshot-era only):** Because of the lean snapshot *plus* the in-progress plugin extraction, rough wiring, odd module boundaries, or partial-looking seams seen in this snapshot are expected and handled separately from brainstorming.
- **Possible mid-WO snapshot cut on Homepage (owner 2026-12-30):** Live preview shows broken layout on the Home page (implying this copy may have been cut mid-work-order) and signs the main team already started work on a post-Quick-Start walkthrough. **Do NOT assume broken homepage CSS in this snapshot is permanent** — treat layout breakage here as a snapshot-era caveat to verify on the full repo (`A3-5`) before writing fix work orders.
- **Tight file-cap headroom:** **Less than 40 free files remain** under AI Studio's maximum file cap (owner 2026-12-30). **Do NOT create extra files** — edit the existing `aistudio-io/*.md` files only!
- **Session mode:** Read-only on source code (ideas, notes, and fixes logged in `aistudio-io/` only — zero `src/` edits, zero coding!).
- **Live Chrome evidence logged (2026-12-30):** Three real phone screenshots (`Screenshot_20261230_101034`, `_101722`, `_102028`) captured in `public/assets/aistudio/` and logged into **`FIX-002`–`FIX-005`** (`aistudio-io/fix.md`) and **`Priority Pieces` (`IDEA-030`–`IDEA-038`)**. Confirmed `SampleHerdTourCard` (`WO-14`) mounts at `SpeciesDashboardHubView.tsx:207` (Rabbit page, not `Home`). Direct **Development App URL** loads cleanly (embedded preview iframe grimace was browser/pane-side, not broken app code).

---

## 2. Known Lean-Snapshot Gotchas (AI Studio Only — Do Not Trip Over These)

Logged 2026-12-30 after briefly hitting both errors inside AI Studio:

1. **Packed `src/domain/` and missing `src/` subfolders (`"path ... does not exist"`):**
   - `MODULES.md` lists the **full repo** (1,514 source files, including 365 in `src/domain/`), **not** what is unpacked on disk inside AI Studio.
   - In this lean snapshot (`.ai-studio-slim-meta.json` has `"packedInternals": true`), `/src` only contains `app/`, `components/`, `domain/`, `native/`, `utils/` (plus 5 root files). `src/engine/`, `src/features/`, `src/hooks/`, and `src/storage/` are packed inside `.ai-studio-internals.tgz` (`@pedigree/lean-internals`).
   - `src/domain/` only has **11 unpacked files** (`deepLinkRoutes.ts`, `humanAttentionRegister.data.json`, `humanAttentionRegister.ts`, `ownershipAttribution.ts`, `promptsCatalog.ts`, `routePaths.ts`, `runtimeCachePrune.ts`, plus `importers/`). Trying to open packed files (like `src/domain/mobileNavPrefs.ts`, `onboarding.ts`, `dashboardQuickActions.ts`, `dashboardPresets.ts`, `sampleData.ts`, `settingsSearchIndex.ts`, `lostAndFound.ts`) throws a file-not-found error in AI Studio.
   - **Rule inside AI Studio:** Check whether a path exists on disk before calling `view_file` on paths listed in `MODULES.md` or imported from `src/domain/*`, `src/hooks/*`, `src/storage/*`, `src/engine/*`, or `src/features/*`. If packed, mark it *"verify on full repo (`A3-5`)"* instead of trying to read it.
2. **Stale edits on `aistudio-io/*.md` (`"target content not found in file"`):**
   - Because `aistudio-io/` is a two-way handoff folder that can be edited between turns (e.g., `goal.md` gained a new section after Turn 1), relying on an earlier read causes `replace_file_content` to miss.
   - **Rule inside AI Studio:** Re-read an `aistudio-io/*.md` file right before editing it if any turn has passed since the last read.
3. **`VarietyIdentifierModal.tsx` lives in `common/`, not `pedigree/` (`"path ... does not exist"`):**
   - Calling `view_file` on `/src/components/pedigree/VarietyIdentifierModal.tsx` fails — the actual path is **`src/components/common/VarietyIdentifierModal.tsx`** (imported by `GeneticsGenotypePart.tsx:14` and `SandboxGenotypeEditor.tsx:25`).
   - **Rule inside AI Studio:** Search with `grep -rn '<ComponentName>' src/` before guessing a subfolder inside `src/components/`.
4. **No `.git/` directory in the AI Studio container (`git status` exits `128`):**
   - `git status -s` returns `fatal: not a git repository (or any of the parent directories): .git` inside this lean container. That is expected — do not retry `git` status/log commands here.
5. **No `public/manifest*` file on disk in this lean snapshot:**
   - Checking `public/` shows icons, `404.html`, `version.json`, `robots.txt`, etc., with no `manifest.webmanifest` / `manifest.json` unpacked there; verify web `file_handlers` / `share_target` manifest wiring on full repo (`AskKim/A3-5`).

---

## 3. Where Durable Context Lives

All repo-wide product state, release stages, hidden-module inventory, owner philosophies, confirmed decisions, and brainstorming progress live in **`aistudio-io/roadmap.md`** (split out on 2026-12-30 so full-repo AI teammates can read it cleanly without AI Studio snapshot noise).
