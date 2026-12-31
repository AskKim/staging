<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# WO-OWNER-01 — Move `AGENTS.md` §5.5 (*Core Copy / Express*) to `ROADMAP.md`

**Authorization:** **OWNER REQUEST ONLY** — confirm explicit owner permission in her own words **in the current turn** before opening or editing `AGENTS.md`. No agent may pick up, queue, or execute this autonomously.  
**Where to run:** Full repo **`AskKim/A3-5`** only *(do NOT run in the lean AI Studio copy)*.  
**Size:** 1 tiny docs-only slice · **Zero `src/` changes.**  
**Goal:** Move the V5–V6 Core Copy (*Pedigree Express / Mini / Light*) entry out of `AGENTS.md` §5.5 into `ROADMAP.md` so `AGENTS.md` holds agent rules and `ROADMAP.md` holds product roadmap plans.

---

## Slice WO-OWNER-01a — Move Section & Regenerate Platform Copies
**Edit (2 hand-edited + 3 generated files):** `AGENTS.md`, `ROADMAP.md` *(regenerated via script: `GEMINI.md`, `CLAUDE.md`, `FREEBUFF.md` — never hand-edit generated files)*

1. **Authorization gate:** Verify the owner explicitly requested `WO-OWNER-01` (or moving `AGENTS.md` §5.5 to `ROADMAP.md`) in the current turn. If not, **STOP immediately** and ask.
2. **Window-read only:** Read `AGENTS.md` around `### 5.5` and inspect headings in `ROADMAP.md` (`grep -n '^#' ROADMAP.md`) to locate the V5–V6 / Core Copy roadmap spot.
3. **Copy verbatim into `ROADMAP.md`:** Move all of §5.5 into `ROADMAP.md`, preserving every fact verbatim:
   - all 5 preconditions (engine, plugins, modules, database settled; main app at MVP with import/export + QR module)
   - rough V5–V6 window (vague on purpose)
   - go/no-go rule (gains not justifying two copies mean binned)
   - no invented size, memory, or browser floor
   - distinction from today's "lean" AI Studio copy
   - link to `docs/agent/rules/PEDIGREE_EXPRESS_PLAN.md`
4. **Remove §5.5 from `AGENTS.md`** using a targeted diff (touch no other section).
5. **Check stale refs:** Run one search across the repo:
   ```bash
   grep -rn '5\.5' AGENTS.md docs/ prompts/ src/ scripts/
   ```
   Update any broken `AGENTS.md` §5.5 pointer to the new `ROADMAP.md` section (skip historical/unrelated `5.5` matches).
6. **Regenerate platform copies:** Run `npm run regen:agent-config` so `GEMINI.md`, `CLAUDE.md`, and `FREEBUFF.md` sync cleanly from canonical `AGENTS.md`.
7. **End-of-WO Check:**
   ```bash
   npm run verify:agent-config && npm run verify:docs && npm run verify:gates && npm run verify:decisions
   ```
   *(Skip `npm run build` — Markdown-only change; note CI-owned coverage skipped as docs-only in final verdict.)*

---

## Out of Scope

- Editing any `src/` code, `package.json`, or any section of `AGENTS.md` other than §5.5.
- Hand-editing generated platform files (`GEMINI.md`, `CLAUDE.md`, `FREEBUFF.md`).
- Deleting or rewriting `docs/agent/rules/PEDIGREE_EXPRESS_PLAN.md`.
- Running without explicit owner confirmation in the current turn.

## Done When

- Explicit owner permission was confirmed in the current turn.
- `ROADMAP.md` holds §5.5's exact content and link; `AGENTS.md` no longer has §5.5; zero broken `§5.5` links remain.
- `npm run regen:agent-config`, `verify:agent-config`, `verify:docs`, `verify:gates`, and `verify:decisions` all pass.
- Landed via `npm run land` (never direct push to `main`).
