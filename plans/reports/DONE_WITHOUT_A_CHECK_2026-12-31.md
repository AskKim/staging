SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

# Done-without-check sweep (2026-12-31)

**Last-Edited Timestamp:** 2026-12-31

## PART 1 — FOR HUMANS

- **Chat and base:** shape 19 look job on fresh `origin/main` of `AskKim/A3-5`
  (local tip `ab36a0932`, parked BenchQuickAddModal split left uncommitted) and
  `AskKim/buffy` `main` (FRIEND_READY_FLOOR.md unchanged in substance since the
  2026-12-19 sweep). Shape 19 in `AskKim/buffy` `agent/IDLE_WORK_SHAPES.md`
  says: "The defect list swept for anything marked done without a check. Done
  when each one says whether a keeper could still hit it."
- **Defect list read:** `AskKim/buffy` `agent/FRIEND_READY_FLOOR.md` (32 rows:
  10 musts M1–M10, 22 can-waits C1–C22), with every defect/state page it links,
  plus `src/domain/humanAttentionRegister.ts` (all items open; none marked done).
  No page titled "defect index" exists; `FRIEND_READY_FLOOR.md` is the short
  list of defects.
- **FLOOR counts:** 32 rows — 29 **CLOSED** (10 musts M1–M10 and 19 can-waits
  C1–C8, C10, C12–C18, C20–C22), 1 **OPEN** (C11), 2 **moot while hidden**
  (C9, C19). M10 and C12 are the same ARBA wording defect. Unchanged from the
  2026-12-19 sweep.
- **Further fixed items in the linked pages (not FLOOR rows):** backup refusal
  reason sentences (`25880e461`), the delete-confirmation `Hub → Backups` path
  (`193f8cb68`), `CLOCK-WORD-DEVICE-1` (`451587a24`), the restore-prompt stale
  count (`1be8715ff`) and the marker-only recovery card (`693e09841`).
- **Result:** 34 done/fixed entries swept (29 closed FLOOR rows plus the 5
  linked-page items):
  - **No check for the fixed symptom: 1 entry — M5.** Its phone-width 404
    viewport meta has no test or gate that reads it; the other half, the base-path
    links, is checked by `verify:site-identity` (PASS). No other entry lacks a
    check.
  - **No keeper can still hit any swept entry today** on current `main`: every
    check below passes, the source has each fix, and the recorded browser numbers
    are on the linked records. This look job did not do a new browser walk; it
    checked source, tests, gates and the recorded measurements.
  - **No fix commit:** M6 and M7 (browser proofs only), C7 (stale, not a code
    defect) and C14 (working as intended).

### The one entry with no check: M5, the 404 page at phone width

- **What was marked done:** M5 says the 404 page laid out at 980 px at phone
  width and its links pointed at `/Pedigree/…` while the build serves at `/`. It
  is marked **CLOSED** by `2ad0df8db`: "the page carries a viewport meta and
  follows Vite's resolved base (`%SITE_BASE%`)".
- **What is checked:** the link half is checked by `npm run verify:site-identity`
  (PASS on this tree: canonicals, sitemap URLs, robots.txt and the 404.html
  redirect all agree on base `/`). The viewport half has no test or `scripts/`
  check: `rg` hits for `width=device-width` / viewport meta are only
  `htmlDocument.test.ts`; `scripts/verify-site-identity.ts` does not read the
  viewport meta. `public/404.html:3` currently carries
  `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- **Could a keeper still hit it?** No. The viewport meta is present in the
  served `404.html`, so the page renders at phone width instead of 980 px, and
  the base-path links are gate-checked. The gap is only the missing automated
  check, not a live defect. `FRIEND_READY_FLOOR.md` § *How a floor row is proved*
  is not met for the viewport half.

### Other records checked

- **HUMAN_REGISTER (A3-5):** all items are open (`HUMAN_REGISTER_OPEN_ITEMS`
  spreads `HUMAN_REGISTER_ITEMS`); none is marked done or fixed. Four open rows
  name defects or gate changes and stay out of the sweep because they are open:
  `decision-offline-outbox-drain-or-stop`, `decision-offline-switch-stops-updates`,
  `device-calendar-final-check`, `decision-soft-404-gate-direction`.
- **REMAINING_WORK.md / OWNER-CALLS-2026-12-23.md (A3-5):** every CLOSED row
  carries a commit hash and a named test or gate; no new "done without a check"
  found. The one already-flagged gap (`HUMAN_QUEUE.md`
  `decision-engine-csv-local-day-slug`, no A3-5 check) stays open and is not
  re-reported here.
- **CROSS_TALK_FINDINGS.md (buffy):** team-system defects, not app defects; not
  swept by this shape.

### Checks run

- Source check: `public/404.html` viewport meta present (line 3).
- `npm run verify:site-identity` PASS on this tree.
- `FRIEND_READY_FLOOR.md` read in full (32 rows); counts unchanged
  (29 closed, 1 open, 2 moot).
- No browser walk performed; measurements quoted from the linked records.

## PART 2 — FOR AI / DEVELOPERS

- **Scope:** same as the 2026-12-19 sweep. One entry (M5) still lacks a check;
  no keeper can still hit it. No new "done without a check" items found in the
  records swept.
- **Recommended follow-up (not done here):** add a check that reads the viewport
  meta in `public/404.html` (or the built `dist/404.html`), so M5 meets the
  floor's proof rule. This is a test/gate addition, not a code change; it needs
  Kim's decision on which check owns it.
- **No app code, budget, ceiling, gate, workflow or chunk change in this job.**
