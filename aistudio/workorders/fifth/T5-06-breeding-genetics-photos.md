<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T5-06 — Breeding, Genetics & Multi-Photo Extras

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-079`, `IDEA-082`, `IDEA-088`, `IDEA-099`, `IDEA-116`, `IDEA-122`, `IDEA-280`  
**Companion fixes in `first/`:** `T1-15` (`FIX-011`, `FIX-014`–`017`, `FIX-020`–`025`, `FIX-027`–`032`).  
**Hard domain rule:** Never invent unverified breed-club genetics rules or silently overwrite user-entered genotype strings.

---

## Ground Truth (Verified Paths)

- **On disk:**
  - `src/components/GeneticsScreen.tsx` (261 lines), `src/components/CoatExplorerSandbox.tsx`, `src/components/coatExplorer/SandboxGenotypeEditor.tsx`.
  - `src/components/PhotoCompareDialog.tsx` (295 lines).
- **Note:** Genetics domain logic lives in `@askkim/pedigree-genetics` / `[PACKED]` `src/domain/genetics/*` — inspect on `A3-5` before editing loci logic.

---

## Slice T5-06a — Genetics & Breeding Clarity Extras (`IDEA-079`, `IDEA-082`, `IDEA-088`, `IDEA-099`)
**Edit (2–3 files):** `src/components/GeneticsScreen.tsx`, `src/components/CoatExplorerSandbox.tsx`, `src/components/coatExplorer/SandboxGenotypeEditor.tsx` + unit test *(verify/skip items already fixed in `first/T1-15`)*

1. Inspect `GeneticsScreen.tsx`, `CoatExplorerSandbox.tsx`, and `SandboxGenotypeEditor.tsx` alongside `first/T1-15` backlog items.
2. Verify genotype/Punnett/COI displays remain readable (`12px+`, `min-h-[44px]`), strictly species-neutral (never leak rabbit loci onto goats or other species), and keep experimental sandbox tools clearly labeled as estimates.
3. **Checkpoint:** Unit test verifying multi-species genotype view leaks zero rabbit loci onto non-rabbit species. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T5-06b — Multi-Photo Compare & Offline Gallery Polish (`IDEA-116`, `IDEA-122`, `IDEA-280`)
**Edit (1–2 files):** `src/components/PhotoCompareDialog.tsx` + unit test *(verify/skip `h-4 w-4` target fix if already done in `first/T1-09` / `T1-15`)*

1. Harden `src/components/PhotoCompareDialog.tsx`: raise any `h-4 w-4` checkbox/button to `min-h-[44px]`/`min-w-[44px]` tap target and show a calm offline error message (never `"needs internet"` on lazy chunk failure).
2. Keep `photoFocalPoint` **device-only** (`IDEA-217` / `fourth/T3-03a`) and honor Tier 1 storage guard warnings (`fourth/T2-10a`).
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:a11y-targets && npm run verify:layers
   ```
   Visually inspect `PhotoCompareDialog` and `GeneticsScreen` at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Inventing species genetics loci or breed standards not in the species profile.
- Uploading photos to any external server.
- Syncing `photoFocalPoint` across devices (`IDEA-217`).

## Done When

- Genotype/Punnett/COI displays stay readable (`44px`/`12px+`), clearly label sandbox estimates, and leak zero rabbit loci onto non-rabbit species.
- `PhotoCompareDialog` meets `44px` tap targets, handles offline chunk failures calmly, and keeps `photoFocalPoint` device-only.
- End-of-WO gates pass, phone + desktop UI inspected, and landed via `npm run land`.
