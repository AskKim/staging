# Idle readings — 2026-12-31

**Job:** Team job board ready job 4: "Shape 28 and shape 42 need days of idle readings. Start the reading for one module and record the numbers." Shape wording from `AskKim/buffy` `agent/IDLE_WORK_SHAPES.md`:

- Shape 28: "The installed app left idle, then read. Done when the reading is written for each day."
- Shape 42: "The app left open for days, memory read each day. Done when the readings are written and the trend named."

**Module:** Shape 42 — app left open, daily memory reading. The reading was taken with the app left open on the Herd screen and the sample Rabbit workspace loaded.

**Build stamp:** `commit=8798117e · entry=assets/index-a_hICxxc.js · appVersion=0.1.0-alpha.4 · builtAt=2026-12-31T16:53:07.668Z · dev=false`. Local keeper build in this workspace from HEAD `8798117e6`, whose tree matched A3-5 `origin/main` `d3cc315e6` at build time. Entry file: 309,897 B, sha256 `2d4408839eaeedad6fc83798e9956c4fc165c458165bab05cff36a0a888ff663`. Precache: 99 entries, 4,692.85 KiB. The build was not landed. No file under `src/` was edited, no chunk was added, and `scripts/chunk-budget.json`, `vite.config.ts` and `src/sw.ts` were not touched.

**Check first:** no `IDLE_READINGS_2026-12-31.md` existed on `AskKim/staging` main before this file. This is the first daily reading; shape 28 was not started.

**Device or browser:** Linux x86_64 sandbox, 4 CPUs, 8,321,658,880 B RAM, Node v24.22.1, Playwright 1.66.1, headless Chrome `161.0.8219.4` (HeadlessChrome/161.0.0.0), 1280 × 900 viewport, local build served at `http://127.0.0.1:4179/`, fresh browser profile.

## First reading — Day 1

**Day:** 2026-12-31 (Day 1, first reading), measured at 11:00:52 CST.

| Field | Reading |
| --- | --- |
| Module | Shape 42 — app left open, daily memory reading |
| Screen | Herd (`/herd/`), sample Rabbit workspace: Active (11), Archived (282) |
| Day | 2026-12-31 (Day 1) |
| Build stamp | `commit=8798117e · entry=assets/index-a_hICxxc.js · builtAt=2026-12-31T16:53:07.668Z` |
| Memory number | **15,101,027 B** (14.401 MiB) retained JS heap used after forced GC (`performance.memory.usedJSHeapSize`) |
| Heap total | 15,732,079 B (15.003 MiB) |
| Heap limit | 4,261,675,008 B; 0.354% used |
| CDP JS heap used | 10,302,032 B (`Runtime.getHeapUsage.usedSize`; total 11,210,752 B) |
| DOM counters | 1 document, 1,131 nodes, 272 JS event listeners |
| Storage estimate | 8,745,053 B used of 10,746,163,293 B quota |

**How the reading was taken:** Fresh profile; completed Getting Started with the sample Rabbit herd; opened `/herd/`; waited 15 seconds with the tab open and visible; ran `HeapProfiler.collectGarbage` three times through CDP; read `performance.memory` and CDP `Runtime.getHeapUsage`. The entry script on the page was `assets/index-a_hICxxc.js`, matching the build stamp. No page errors were recorded.

**Trend:** No trend yet. One reading exists. Shape 42 is open until later daily readings are added and the trend is named. Shape 28 also remains open.
