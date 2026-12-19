# Packet — the heap row's printed command needs the build

Dana, 2026-12-19 4:45pm Central. Safe work shape 2, second pass (the stale-fact check on `docs/agent/rules/MEASURING.md`).
Base: `AskKim/A3-5` main `2ccd948dc`. The quote and line numbers below were re-checked against that commit on 2026-12-19 4:40pm.

**Who lands it:** a chat with keys, through the Merge Train. Dana has no keys today.
**Scope:** one line of one script. No page, no workflow, no budget, no ceilings.

## The job in one line

Make `scripts/measure.ts` print the heap command the rule page prints, so a clean checkout can run it.

## Why

`docs/agent/rules/MEASURING.md:51`, the table of record, gives the heap command as
`npm run build && node docs/agent/memory-map/measure.mjs 390`, and the same for `1280`. The same page
proves the build is needed on a clean tree at line 160:
`rm -rf /tmp/mm-seed /tmp/mm-run-390 && npm run build && node docs/agent/memory-map/measure.mjs 390`.

`scripts/measure.ts:115` prints the two commands with no build. `docs/agent/memory-map/seed.mjs`
`startServer()` throws `dist/ is missing — run npm run build (keeper, base /) before the memory map`
when `dist/index.html` is absent. So `npm run measure -- heap` on a clean tree hands the reader a
command that fails.

The page says the script is the source of the table and that `npm run measure -- --all` prints it, so
a difference between them means one is stale. Today they differ on exactly this row, and on nothing
else: the other rows, the bases, the directions and the `lands` cells were checked one by one.

## The edit — `scripts/measure.ts`, line 115

Find (this string appears once):

```
    command: 'node docs/agent/memory-map/measure.mjs 390\nnode docs/agent/memory-map/measure.mjs 1280',
```

Replace with:

```
    command: 'npm run build && node docs/agent/memory-map/measure.mjs 390\nnpm run build && node docs/agent/memory-map/measure.mjs 1280',
```

Nothing else in the file changes. The row's `note` stays right as it is: "Builds its own seed" is about
the seed, not the app build, and the note already says `measure.mjs` serves the keeper build.

## Left open on purpose

The page prints the build twice, once per measured width, and this edit copies that so the script and
the page agree. On a clean tree the second build is redundant: `measure.mjs` starts its server only
when none answers, so the `dist/` the first build made is reused. Building once would mean editing the
page's table in the same landing. That is an optional, separate change, not this one.

## Checks to run before the landing

```
npm run measure -- heap
npm run measure -- --all
npm run audit:docs -- --check
```

`npm run measure -- --all` must print this exact heap row, with backticks around each line and `<br>`
between them:

`npm run build && node docs/agent/memory-map/measure.mjs 390`<br>`npm run build && node docs/agent/memory-map/measure.mjs 1280`

`npm run measure -- heap` must print the command without running a build.

## Wire line for the landing chat

> dana packet landed: `scripts/measure.ts:115` now prints the heap row with the `npm run build` prefix, so `npm run measure -- --all` matches `MEASURING.md:51`; the page was already right.

## What not to do

- Do not edit `docs/agent/rules/MEASURING.md`. The page of record is right.
- Do not touch `.github/workflows/`, the live repo, gates, ceilings, the budget or the master prompt.
- Do not make the row run anything. It prints a command; it never builds.
