# Pre-tag waiver: after-tag rows open for work tonight

Kim, via Bea, 2026-12-20 21:50 CST. Updated 21:50: the V3 tag is now a soft block. Bea hands rows out in chunks.

## What this means

These rows normally say they wait for the V3 tag. That tag condition is removed from them: it is a soft block, not a hard one. Bea hands them out in chunks, one row per chat, so the work moves steady without piling onto main at once.

A chat takes a row only when Bea hands it over, or when this file names it open and no claim holds it. Work happens on fresh `origin/main`, through the Merge Train, under the normal rules: no live deploy, no ceiling change, no prompt change, no `AskKim/Pedigree` write, one landing per row.

Do not mark the V3 tag as cut. The tag stays Kim's call alone.

## Open in chunks (Bea hands these out)

1. `IMPORT-EXPORT-HUB-WORDS-1` — the rest of the row (matched photo names, and the schema registry footer move, settled by Bea: move it to the Developer screen).

## Done, already on main

- `FIRST-IMPORT-COPY-1` — done on main: merge `f55c211812ea3746a8c8bd2a427796728ccbc51e` (commit `f8c1f357dc13247ba327a458f286d2ac817c828e`); state page `docs/agent/state/FIRST-IMPORT-COPY-2026-12-21.md`.
- `QADD-NIT-1` — done on main: merge `fb328843ed5fda73842b15a882c9993bb170ac7f` (commit `de486734e481086389487e2a9bc48f2dfe611d65`); reset toast reads `Database connection reset. Your N animals and P photos are safe.`
- `QADD-NIT-2` — done on main: merge `af78547330fd0c75f272415accca11e4ad7b12fd` (commit `1037c2172c86bf21e00320f70f1ac73dd03f4cac`); Add Rabbit Record header is smaller with Admin Quick Add open.
- `ICS-IMPORT-FIXES-1` — parts 1 to 3 done on main: part 1 merge `75df0ccb9af4dffcc89627c78f40668ddf31e641` (commit `51f9e881c7d5bafa9cd9295dde89586e8f562033`), RT-10 merge `ea520b8749fcc904cb91d57bffc7d6b824b75a5e` (commit `1c400e163a65f2764e83ae9efbef394f8a99e011`), third slice merge `8733dde14b589d583113a3daaa7732ee209d3d97` (commit `1be192579b4ada5153b1824a0c199dd5e646e207`); state page `docs/agent/state/ICS-IMPORT-FIXES-2026-12-21.md`. `ICS-RT-11` (skip already-imported ICS breedings) and `ICS-RT-12` (skip duplicate own-CSV rows) still wait on Kim's duplicate-skip matching rule (`Needs from Kim` item 5); no new matcher and no guessed parent.
- `PHONE-WIDTH-PEDIGREE-1` — done on main: 44 px toolbar controls in commit `867851c60c5bbeee71e4e0054511b10d064785a0` (merge `0be80263a3a969dc6f979f155dae7369e57d5fbd`) and the phone subject picker full-label helper in commit `b14087c7f4c63086e5e77be9ed079b1afc069b2f` (merge `e2cce7dff8b8bb32a683316a1b9c7f6a42cf0992`); state page `docs/agent/state/PHONE-WIDTH-PEDIGREE-2026-12-21.md` landed in merge `4b9917d14ae0282d7089fa24057dc188468e924a` (commit `68a7e1c28f41c5dd567280fc31165c2b1206d3d2`); its landing-hash correction landed in merge `850fedae1` (commit `b2045d89a`). Fit-on-open preview default stays held for Kim's call.
- `ZOOM-REFLOW-390-1` — done on main: merge `376220c036fb6832fe12e329b72436eaf27ad81a` (commit `80346c57652067fed1eba5ad00a539de530259bd`); `verify:chunks`, `verify:bundle-budget`, `tsc` and focused tests PASS. The row notes a full real-browser zoom walk at 400% is still needed for final evidence.
- `ZOOM-REFLOW-200-400-1` — done on main: merge `fd498520751fda14494c899c716489e4aa32bdc4` (commit `b588f9fa1689491aac720037dad9b734c20c2586`); global high-zoom reflow for controls and dialog titles; `verify:chunks`, `verify:bundle-budget` and `tsc` PASS. The row notes per-control real-browser verification is still open.
- `NEW-KEEPER-WALK-12-17-1` — done on main: merge `14e512731ee5bd2930f8452ffdaf115b988bb920` of queue `b31edc3546d36491553461bc66ece4047f6505f2` (commit `e329cc12aabf500bce104414335ed560315b3368`); state page `docs/agent/state/NEW-KEEPER-WALK-12-17-2026-12-21.md`; copy only, focused tests, `tsc`, `knowledge:write` and `verify:gates` PASS; no coverage run and no browser walk.

## Still truly held

- The V3 tag itself — Kim's call alone.
- The `workorder-browser-libs-audit-size-and-c4.yaml` split (C4) — a hard block (Kim, 2026-12-20 21:48 CST). It needs the engine repo created, and the split cannot go live before the tag. Wait for the tag.
- `DB-TIDY-1` — needs Bo's read before it lands.
- `WEBKIT_SELECT_AND_VIEWPORT_2026-12-16` — needs real devices.
- `PEDIGREE-CARD-TEXT-1` — stopped for Kim's call.
- `CSV-IMPORT-CLICKS-1` — needs Kim's call on current vs incoming default.
- `workorder-scanner-posttag.md` — task-list OCR is not a plan now.
- `workorder-mvp-transfer-importers-and-photos.yaml` T2 — Evans and Everbreed importers come after V3.
- `workorder-durable-backup-now-1.yaml` D2 — import and restore from the rescue area stays after the tag.
