# Pre-tag waiver: after-tag rows open for work tonight

Kim, via Bea, 2026-12-20 21:50 CST. Updated 2026-12-21 03:45 CST: the V3 tag is a soft block. Bea hands rows out in chunks. `VERIFY-SCRIPTS-GROUP-1` is done.

## What this means

These rows normally say they wait for the V3 tag. That tag condition is removed from them: it is a soft block, not a hard one. Bea hands them out in chunks, one row per chat, so the work moves steady without piling onto main at once.

A chat takes a row only when Bea hands it over, or when this file names it open and no claim holds it. Work happens on fresh `origin/main`, through the Merge Train, under the normal rules: no live deploy, no ceiling change, no prompt change, no `AskKim/Pedigree` write, one landing per row.

Do not mark the V3 tag as cut. The tag stays Kim's call alone.

## Open in chunks (Bea hands these out)

Nothing open right now. `VERIFY-SCRIPTS-GROUP-1` is done and on main (2026-12-21). The next free rows are the post-tag structural rows `TRAIN-BATCH-QUEUE-1` (handed to the Beam chat 2026-12-21 03:45 CST), `PER-CHAT-CLAIMS-1` (handed to chat `013b562b` 2026-12-21 03:45 CST) and `UNIT-SUITE-TWO-SHARD-1` (held back so its suite timing does not run beside another suite job).

The zoom rows themselves are done: `ZOOM-REFLOW-390-1` landed on main as `376220c03`; `ZOOM-REFLOW-200-400-1` landed as `fd4985207`. State pages: `docs/agent/state/ZOOM-REFLOW-390-2026-12-21.md` and `docs/agent/state/ZOOM-REFLOW-200-400-1-2026-12-21.md`.

## Done, already on main

- `VERIFY-SCRIPTS-GROUP-1` — done on main 2026-12-21: `verify:*` scripts in `package.json` went 75 to 67 (all npm scripts 129 to 121) with no check dropped; fix commit `0f1412ad4`, preflight manifest fix `2a6917077`, merge `dcab96a23`. State page `docs/agent/state/VERIFY-SCRIPTS-GROUP-2026-12-21.md`.
- `ZOOM-CLIP-320-1` — done on main: fixes commit `c30a939d0`, merge `613c10c14`, main tip `5ac8d902b`; state page `docs/agent/state/ZOOM-CLIP-320-2026-12-21.md`. The finding page's 9 listed controls at 1280 px / 400% went from 3 clipped to 0. Still open and needing Kim: Add Rabbit Weight hint at 1280/400, and the 390 px clips listed in the state page.
- `FIRST-IMPORT-COPY-1` — done on main: merge `f55c211812ea3746a8c8bd2a427796728ccbc51e` (commit `f8c1f357dc13247ba327a458f286d2ac817c828e`); state page `docs/agent/state/FIRST-IMPORT-COPY-2026-12-21.md`.
- `NEW-KEEPER-WALK-12-17-1` — done on main: merge `14e512731` (commit `e329cc12a`); state page `docs/agent/state/NEW-KEEPER-WALK-12-17-2026-12-21.md`.
- `QADD-NIT-1` — done on main: merge `fb328843ed5fda73842b15a882c9993bb170ac7f` (commit `de486734e481086389487e2a9bc48f2dfe611d65`); reset toast reads `Database connection reset. Your N animals and P photos are safe.`
- `QADD-NIT-2` — done on main: merge `af78547330fd0c75f272415accca11e4ad7b12fd` (commit `1037c2172c86bf21e00320f70f1ac73dd03f4cac`); Add Rabbit Record header is smaller with Admin Quick Add open.
- `ICS-IMPORT-FIXES-1` — parts 1 to 3 done on main: part 1 merge `75df0ccb9af4dffcc89627c78f40668ddf31e641` (commit `51f9e881c7d5bafa9cd9295dde89586e8f562033`), RT-10 merge `ea520b8749fcc904cb91d57bffc7d6b824b75a5e` (commit `1c400e163a65f2764e83ae9efbef394f8a99e011`), third slice merge `8733dde14b589d583113a3daaa7732ee209d3d97` (commit `1be192579b4ada5153b1824a0c199dd5e646e207`); state page `docs/agent/state/ICS-IMPORT-FIXES-2026-12-21.md`. `ICS-RT-11` (skip already-imported ICS breedings) and `ICS-RT-12` (skip duplicate own-CSV rows) still wait on Kim's duplicate-skip matching rule; no new matcher and no guessed parent.
- `PHONE-WIDTH-PEDIGREE-1` — done on main: 44 px toolbar controls in commit `867851c60c5bbeee71e4e0054511b10d064785a0` (merge `0be80263a3a969dc6f979f155dae7369e57d5fbd`) and the phone subject picker full-label helper in commit `b14087c7f4c63086e5e77be9ed079b1afc069b2f` (merge `e2cce7dff8b8bb32a683316a1b9c7f6a42cf0992`); state page `docs/agent/state/PHONE-WIDTH-PEDIGREE-2026-12-21.md` landed in merge `4b9917d14ae0282d7089fa24057dc188468e924a` (commit `68a7e1c28f41c5dd567280fc31165c2b1206d3d2`); its landing-hash correction landed in merge `850fedae1` (commit `b2045d89a`). Fit-on-open preview default stays held for Kim's call.

- `IMPORT-EXPORT-HUB-WORDS-1` — done on main: final copy part merge `9a9ec2ed9c6fd0a02916a76e3e397e9865c5bb63` of queue `queue-1797835947326-b8a68ed` (commit `777215c721973c426278e646d5789c7006f09fd2`), state page update merge `63f8bbbb64f52bc75130e5e160ad2090dbbcff68` (commit `7ae4576e58315f08ebbf8a466372f8664cda66f5`); state page `docs/agent/state/IMPORT-EXPORT-HUB-WORDS-2026-12-20.md`; all parts complete: restore card uses plain delta words and names Local Backups under Section 01 for the safety copy and restore, merge card uses plain photo words with no `photo(s)`; focused tests, lint and verify:gates green; no ceiling, prompt or live deploy change.

## Still truly held

- The V3 tag itself — Kim's call alone.
- The `workorder-browser-libs-audit-size-and-c4.yaml` split (C4) — a hard block (Kim, 2026-12-20 21:48 CST). It needs the engine repo created, and the split cannot go live before the tag. Wait for the tag.
- `DB-TIDY-1` — needs Bo's read before it lands.
- `WEBKIT_SELECT_AND_VIEWPORT_2026-12-16` — needs real devices.
- `PEDIGREE-CARD-TEXT-1`, `CSV-IMPORT-CLICKS-1` and the repeat-import duplicate-skip rule for `ICS-RT-11`/`ICS-RT-12` — owner decisions. No work order carries them; queue rows landed on main as `f9286f84ec` (soft rows `decision-pedigree-card-text`, `decision-csv-conflict-default`, `decision-repeat-import-duplicate-skip`).
- `workorder-scanner-posttag.md` — task-list OCR is not a plan now.
- `workorder-mvp-transfer-importers-and-photos.yaml` T2 — Evans and Everbreed importers come after V3.
- `workorder-durable-backup-now-1.yaml` D2 — import and restore from the rescue area stays after the tag.
