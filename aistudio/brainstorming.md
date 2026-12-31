<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Brainstorming — The Free Pedigree Project

**Started:** 2026-12-30  
**Source snapshot:** `AskKim/A3-5` (`e863f6b`)  
**Goal & rules:** See `aistudio-io/goal.md`  
**Roadmap & decisions:** See `aistudio-io/roadmap.md` *(AI Studio snapshot notes: `aistudio-io/state-aistudio.md`)*  
**Division checklist:** See `aistudio-io/topics.md`  
**Progress:** Cleared to header 2026-12-30 after converting prioritized rounds into `aistudio-io/workorders/` (`first/`, `second/`, `third/`, `fourth/`, `fifth/`). Ready for the next brainstorming pass.

> **Future WO-conversion rule (owner, 2026-12-30):** When turning `brainstorming.md` into work orders on a later day, anything that would normally become an **owner row** goes into the **human queue** (`src/domain/humanAttentionRegister.ts` / `npm run owner:queue`), **not** into the work orders.  
> **Confirmed style/depth bar (owner, 2026-12-30):** Division A (`IDEA-001`–`IDEA-038`, `IDEA-010` parked) is the right type and depth of brainstorming for this project — keep this same standard for Divisions B–P.

---

## Idea Entry Template (for small-model work orders)

Every kept idea uses this shape so it can later be split into clean, single-session work orders:

```markdown
#### IDEA-### — <Short Plain-English Title>
- **Division:** <Letter & name from topics.md>
- **Status:** Proposed | Parked | Needs Owner Decision | Ready for WO | Confirmed -> see `aistudio-io/fix.md`
- **Priority / Value:** High | Medium | Low
- **Effort (rough):** Tiny | Small | Medium | Large (multi-slice)
- **Who It Helps:** <Keeper role(s)>
- **Problem / Opportunity:** <What hurts today or what chance we're missing>
- **What It Does (Concrete Behavior):**
  - <Exact screens, actions, inputs, outputs, empty/error states, and edge cases>
- **Where It Likely Lives / Touchpoints:**
  - <Routes, modules, layers (@engine/*, @features/*, @domain/*, @app/*, @askkim/*)>
  - <Note anything to verify on full repo (A3-5)>
- **Dependencies / Missing Pieces:**
  - <Existing helpers to reuse, missing data fields, or rules that need confirmation>
- **Suggested Work-Order Slices:**
  1. <Slice 1 — smallest standalone checkpoint>
  2. <Slice 2 — next checkpoint>
- **Guardrails & Constraints:**
  - <Offline-first, React+Vite PWA, ES2018, YYYY-MM-DD dates, accessibility/small-screen, zero invented domain rules, etc.>
- **Open Questions:**
  - <Owner decisions needed before writing work orders>
```

---

## Ideas

*(Cleared 2026-12-30 — add new ideas below.)*
