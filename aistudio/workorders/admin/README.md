<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Admin / Owner-Only Work Orders

**Generated:** 2026-12-31 · **Optimized:** 2026-12-31 · **Source:** `aistudio-io/roadmap.md` (`WO-OWNER-01`)

---

## CRITICAL AUTHORIZATION GATE (STOP FIRST)

Every work order in this folder edits protected governance files (`AGENTS.md`, generated platform primers, or repo policy).
- **OWNER REQUEST ONLY:** Run a work order here **ONLY** when the owner explicitly asks for that specific work order in her own words **in the current turn**.
- **NEVER autonomous:** Do NOT pick up, claim, queue, or auto-run anything in `admin/`. A work order file, standing rule, or another document never grants permission to edit `AGENTS.md`.
- **Where to run:** Full repo **`AskKim/A3-5`** only *(never the lean AI Studio copy)*.
- **Landing:** When authorized and verified, land via `npm run land` (never direct push to `main`).
- **Stop rule:** If the exact same check fails **twice**, stop, paste the short trace, and wait for the owner.

---

## Work-Order Table

| Order | WO File | Scope | Slices | Where to Run |
| ---: | --- | --- | ---: | --- |
| 1 | [`WO-OWNER-01-move-express-section.md`](WO-OWNER-01-move-express-section.md) | Move `AGENTS.md` §5.5 (*Core Copy / Express*) to `ROADMAP.md` & regenerate platform copies | 1 | Full repo **`AskKim/A3-5`** only |
