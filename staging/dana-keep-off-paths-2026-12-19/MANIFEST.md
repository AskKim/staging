# Keep-off page: two cited state pages that moved

**Job:** KEEP-OFF-PATHS-1 (Dana, 2026-12-19 19:45 Central)
**Repo:** `AskKim/A3-5`
**Base:** `a1d5a1df3`
**Files:** one page, `docs/agent/state/MODULE_KEEP_OFF.md`, lines 35 and 36
**Size:** two cells. Read-only finding, plus the fix below.

## What I found

A fresh-eyes read of `docs/agent/state/MODULE_KEEP_OFF.md` at `a1d5a1df3`, checking every claim on the page.

Everything else on the page holds:

- `npm run verify:keep-off` passes on the real tree: `PASS — 11 module(s) on the keep-off list stay hidden in the keeper build: feed, crm, judge, genetics, calendar, shows, e-legs, journal, wool, cages, growth.`
- All 11 ids are registered in `MODULE_STATUS` in `src/app/moduleHiderIds.ts` and all 11 are `HIDDEN`.
- The script `scripts/verify-keep-off-modules.ts` does what the page says: it reads `docs/agent/state/MODULE_KEEP_OFF.md` (`LIST_PATH`), reads one status source, `moduleStatusForBuild(false)`, and it fails on an unregistered id, a repeated id and an empty table.
- `verify:keep-off` is in `scripts/gates.json` line 7, so the gates and the merge train run it.
- Decision `2026-12-14-five-hidden-modules-are-not-a-bundle` is in `docs/decisions/decisions.json`. `WOOL-HIDE-1`, `HIDE-CAGES-1`, `HIDE-GROWTH-1`, `HIDE-CROSSBREED-1`, `BIND-2` and `KOFF-1` are all cited in the tree.

The one break: the `cages` and `growth` rows send a reader to `docs/agent/state/hide-cages-1.md` and `docs/agent/state/hide-growth-1.md`. Neither page is in `AskKim/A3-5` any more. The 2026-12-19 docs cleanup moved both to `AskKim/buffy` `agent/archive/state/`. So the two rows that say where a ruling is recorded point at nothing, and the page's own rule is that a row carries where its ruling is recorded.

The check cannot see this: it reads the id column only, so it stays green while the reason column sends a person down a dead end.

## The fix

In `docs/agent/state/MODULE_KEEP_OFF.md`, two find and replace blocks, each matching once.

**1. Line 35, find:**

```
recorded on the state page `docs/agent/state/hide-cages-1.md`)
```

**Replace with:**

```
recorded on the state page `AskKim/buffy` `agent/archive/state/hide-cages-1.md`, moved there by the 2026-12-19 docs cleanup)
```

**2. Line 36, find:**

```
recorded on the state page `docs/agent/state/hide-growth-1.md`)
```

**Replace with:**

```
recorded on the state page `AskKim/buffy` `agent/archive/state/hide-growth-1.md`, moved there by the 2026-12-19 docs cleanup)
```

Then bump `**Last-Edited Timestamp:**` on line 5 from 2026-12-17 to 2026-12-19.

## The checks to run

1. `npm run verify:keep-off`: expect the same PASS line, 11 modules, because the ids are untouched.
2. `npm run audit:docs`: expect 0.
3. `npm run verify:human-register`: expect PASS with the same row and anchor counts.

## The wire line

```
- Did: keep-off page `docs/agent/state/MODULE_KEEP_OFF.md`: the `cages` and `growth` rows now send a reader to the ruling pages where they now live, `AskKim/buffy` `agent/archive/state/`. `verify:keep-off` still PASS with 11 modules.
- Ref: KEEP-OFF-PATHS-1
- Do not repeat: Nothing.
```

## Left alone on purpose

- No id column, no status and no script changed. The barrier is right.
- The page still says `Last-Edited Timestamp: 2026-12-17` until the fix lands; the landing changes it.
