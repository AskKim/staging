# Packet — three wording fixes to `docs/DEPLOY_WHAT_PUBLISHES_WHAT.md`

Bea, 2026-12-21 5:05pm Central. The wording call Dana left open in
`staging/dana-deploy-page-fixes-2026-12-19/MANIFEST.md` ("Left out on purpose", breaks 4, 5 and 6).

Base: `AskKim/A3-5` main `094904cbc0`. Every `Find` block below was matched once against that commit.

**Who lands it:** a chat with keys, through the Merge Train. Docs only, no code, no workflow.

## Edit 1 — break 4: define Merge Train and drain at first use

Find (the end of the third paragraph of Part 1):

```
file publishes which site, so a reader does not have to guess from one copy.

### The three copies
```

Replace with:

```
file publishes which site, so a reader does not have to guess from one copy.

**Two words first.** The Merge Train is the service that lands a finished branch on `main` in this
repo. A drain is one run of it that moves `main`, and that run is what starts the preview deploy.

### The three copies
```

Why: the table uses "Merge Train drain" two lines before either word is explained.

## Edit 2 — break 5: give the way through, not only the rule

Find (the whole of "The rule that matters"):

```
Nothing reaches `release`, or `main` in the live repo, without Kim. Reason: in `AskKim/Pedigree` a
push starts the Pages workflow, so a push to either branch can publish the public site with no press
and no review.
```

Replace with:

```
Nothing reaches `release`, or `main` in the live repo, without Kim. Reason: in `AskKim/Pedigree` a
push starts the Pages workflow, so a push to either branch can publish the public site with no press
and no review.

The way through: work lands on `main` in this repo through the Merge Train, then a person copies
`main` onto `release` in `AskKim/Pedigree` and the push publishes. The steps are in
[`HOW_TO_UPDATE_RELEASE_FROM_MAIN.md`](./HOW_TO_UPDATE_RELEASE_FROM_MAIN.md), and they need no
terminal.
```

Why: the reader learns what not to touch and not how the site ever changes.

## Edit 3 — break 6: the two public copies share one address

Find (the paragraph under "The public site and the preview"):

```
The public site is `AskKim/Pedigree`, served from its `release` branch at
`https://askkim.github.io/Pedigree/`. The preview is this repo, served under `/A3-5/`, and it sends
`noindex, nofollow` and `Disallow: /` so search engines leave it alone.
```

Replace with:

```
The public site is `AskKim/Pedigree`, served from its `release` branch at
`https://askkim.github.io/Pedigree/`. The preview is this repo, served under `/A3-5/`, and it sends
`noindex, nofollow` and `Disallow: /` so search engines leave it alone.

The push copy and the press copy publish that one address: GitHub Pages serves the newest deployment
of the site, so whichever copy ran last is what a visitor sees. They are two ways to publish one
site, not two sites.
```

Why: the table shows two rows with the same address and the page never says which deployment wins.

## Also update the date line

Find (line 3):

```
Verified 2026-12-14 by reading every line of all three copies. Part 2 was re-read against this repo's
file at `b3ce3c899` on 2026-12-19; the two live-repo copies were not re-read.
```

Replace with the same sentence plus:

```
Wording fixed on 2026-12-21 against `094904cbc0`; the facts were not re-read.
```

## Checks before landing

```
npm run audit:docs -- --check
npm run verify:agent-doc-links
npm run check:doc-claims
```

## Wire line

> bea wording landed: `docs/DEPLOY_WHAT_PUBLISHES_WHAT.md` defines Merge Train and drain at first use, gives the way through to `release`, and says the two public copies publish one address (newest deployment is served).

## What not to do

- Do not touch `.github/workflows/`, the live repo, gates, ceilings or the budget.
- Do not change any other page, and do not add a `docs/agent/LIVE_DOCS.txt` row: the page already has one.
- Do not restate the three copies a second time; every edit is one short paragraph.
