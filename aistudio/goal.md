<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- DO_NOT_REMOVE_WITHOUT_CONFIRMATION: true -->

# Brainstorming Session Goal

> **DO NOT DELETE** — Keep this file across rounds (protected by owner instruction, 2026-12-30).

For the durable product roadmap, release stages, owner philosophies, confirmed decisions, and brainstorming progress, see **`aistudio-io/roadmap.md`**. For temporary AI Studio lean-snapshot metadata and gotchas (AI Studio only — ignore in the full repo), see **`aistudio-io/state-aistudio.md`**.

---

## What We Are Doing Here

This session is for **hunting for and capturing ideas** — not fixing code.

We are walking systematically through the whole app — from overall shape and user experience, to missing pieces in current work, to brand-new ideas — and writing every worthwhile idea down in detail.

---

## How the Files Work Together (Start Here)

Every file for this brainstorming pass lives inside **`aistudio-io/`**, the two-way handoff tray between the full repo and AI Studio. If you are starting a fresh chat, **this file (`goal.md`) is the front door** — here is what every other file is for:

| File | What It Is For | When to Read It | When to Update It |
| --- | --- | --- | --- |
| **`aistudio-io/goal.md`** *(this file)* | The rulebook: explains what this session is for, how the files relate, the required depth bar, and what "done" looks like. | First, at the start of any fresh chat. | Only when session goals or rules change. |
| **`aistudio-io/roadmap.md`** | Durable, **repo-wide** product roadmap & decisions: release stages, active MVP cut vs. the 35 hidden modules/plugins, 8 core non-content philosophies, confirmed behaviors (`Home`, `Rescue Toolbox`, `Clipboard`/`Bench`, 3-room contract, `Tier`, offline-first-not-only, module ownership, MVP-first Tab order, `Admin → Lost & Found`), and brainstorming progress. **Useful in both AI Studio and the full repo.** | Second, right after `goal.md` (before reading source files). | Whenever roadmap direction, owner decisions, philosophies, or progress move. |
| **`aistudio-io/state-aistudio.md`** | **AI Studio lean-snapshot context ONLY:** repo/SHA snapshot details, packed-internals caveats, mid-plugin-extraction notice, `< 40 free files` cap warning, and known lean-snapshot gotchas. *(Back in the full repo, other AI teammates can safely skip this file.)* | Inside AI Studio only, right after `roadmap.md`. | Only when AI Studio snapshot metadata changes or a new lean-snapshot gotcha is hit. |
| **`aistudio-io/topics.md`** | The master checklist of divisions (**A–P**) and the 8 Core Cross-Cutting Focus Areas so nothing gets skipped. Marks each division `[ ]` Not started, `[~]` In progress, or `[x]` Swept. | Third, to pick or check the next division. | Mark a division `[~]` while working and `[x]` once its ideas are saved in `brainstorming.md`. |
| **`aistudio-io/brainstorming.md`** | The growing **idea log** (the main output of this project). Opens with the **`Priority Pieces` table (`IDEA-030`–`IDEA-038`)** and holds every kept idea (**`IDEA-001`–`IDEA-336`**) using the structured `IDEA-###` template, written with deep thinking so each idea can later be split into small-model work orders. Also holds **Cross-Cutting Notes & Themes**, **Consolidation & Overlap Map**, and the Module Hider release map. | Before adding ideas, to match the existing ID numbering, tone, and template (see Division A `IDEA-001`–`IDEA-038`, `IDEA-010` parked, as the confirmed quality bar). | Continuously as ideas are accepted/drafted; re-read before editing so patches don't go stale. |
| **`aistudio-io/fix.md`** | Separate log of **concrete bugs or miswires** spotted along the way (currently **`FIX-001`–`FIX-210`** — keeps actual fixes from getting lost inside brainstorming prose, with a **Root-Cause & Overlap Clusters** table at the top). | When you spot something broken or want to check whether a bug is already recorded. | Append a new `FIX-###` entry whenever the owner flags or confirms a real bug to fix later on the full repo. |
| **`aistudio-io/README.md`** | Explains how the `aistudio-io/` folder itself syncs between GitHub and AI Studio (preserved in lean snapshots and pulled back by the sync-back PR workflow). | Only if you need to confirm sync/handoff behavior. | Rarely — infrastructure doc. |

### Fresh-Chat Reading Order
1. Read **`goal.md`** (rules, end goal, depth bar).
2. Read **`roadmap.md`** (durable release/MVP vs. hidden-module plan, 8 core philosophies, confirmed decisions, and progress).
3. *If inside AI Studio only:* read **`state-aistudio.md`** (lean-snapshot gotchas so you don't trip over packed files). *Skip this file if you are on the full repository.*
4. Read **`topics.md`** (pick the requested or next unstarted division).
5. Read the top & relevant tail of **`brainstorming.md`** (template, next `IDEA-###` number, and cross-cutting themes). Check **`fix.md`** only if logging/checking bugs.
6. **Important framing:** Remember to brainstorm for the **full planned release** (including the 35 currently hidden modules/plugins listed in `roadmap.md`), **not** just the tiny currently active MVP cut — never mistake a hidden module for broken or dead code.

---

## The End Goal: Ready for Small-Model Work Orders

At the end of this brainstorming pass, every kept idea in `brainstorming.md` will be converted into **self-contained work orders** that smaller AI models can execute cleanly inside a single short session (5-minute shell, one context window).

For an idea to be ready for that later step, each entry in `brainstorming.md` should capture:

1. **Clear ID & Title** — e.g., `IDEA-001` plus a short plain-English name.
2. **Division** — Which section of `topics.md` it came from.
3. **Why It Matters** — The real keeper problem, gap, or opportunity it addresses.
4. **Who It Helps** — e.g., backyard breeder, show exhibitor, judge, barn sitter, youth 4-H/FFA member, voice-to-text/small-screen user, new user.
5. **What It Does (Concrete Behavior)** — Specific screens, actions, inputs, outputs, and edge cases. Enough detail that a smaller model doesn't have to guess the design.
6. **Where It Lives / Touchpoints** — Likely routes, modules, packages, or engine boundaries (`@engine/*`, `@features/*`, `@domain/*`, `@app/*`, `@askkim/*` plugins) — keeping the React + Vite PWA and three-layer boundary intact.
7. **Missing Pieces / Dependencies** — Existing code to reuse, data fields or rules that would be needed, or anything unverified in this lean snapshot that must be checked on the full repo (`AskKim/A3-5`).
8. **Rough Slice Plan** — A quick hint at how to break it into small, independent work-order slices (one checkpoint per slice).
9. **Guardrails & Constraints** — Offline-first, zero mandatory cloud, ES2018 target, `YYYY-MM-DD` date strings, accessibility (small screen / weak eyes / high contrast / touch targets), zero invented livestock/genetics rules, etc.
10. **Open Questions / Decisions Needed** — Anything the owner still needs to pick before a work order is written.

---

## Working Rules for This Session

- **Ideas, not edits:** Keep source code untouched unless the owner explicitly asks for a change.
- **No invented domain rules:** Flag any breed standard, ARBA rule, genetics rule, withdrawal rule, or chore offset that needs owner confirmation instead of guessing.
- **Owner rows go to the human queue, NOT into work orders:** When converting `brainstorming.md` into work orders on a later day, anything that would normally become an **owner row** (owner decisions, confirmations, sign-offs, policy picks, or manual actions) belongs in the **human queue** (`src/domain/humanAttentionRegister.ts` / `npm run owner:queue`), **never** inside the work orders themselves.
- **Confirmed brainstorming bar (2026-12-30):** Owner confirmed the Division A sweep (`IDEA-001`–`IDEA-038`, `IDEA-010` parked) hits the exact style and depth wanted — source-grounded, substantive, keeper-psychology-focused, and thoughtful rather than shallow implementation plans. Keep that bar for Divisions B–P.
- **No extra files in AI Studio (`< 40 free files` left):** Edit existing `aistudio-io/*.md` files only; do not create new files during this snapshot session.
- **Keep it honest about the lean snapshot:** If a question depends on full-repo code that is packed or absent here, note it as *"verify on full repo (`A3-5`)"* inside the idea entry.
- **Stay phone-friendly:** Keep chat turns crisp and easy to scan while putting the rich detail inside `brainstorming.md`.
- **Save as we go:** Append ideas to `brainstorming.md` and mark divisions as we move through `topics.md` so nothing is lost if the chat closes or compacts.
