# Full sweep 2026-12-27: row corrections and closures

Written by Dana, 2026-12-27 02:00 CST, against `AskKim/A3-5` `origin/main`. Read this beside
`plans/workorder-full-sweep-findings-2026-12-27.yaml`. The sweep report was read-only and its rows
were written from one pass, so these three rows drifted.

## Corrections

1. **R4(a), two hosts are not egress.** The row lists `inspection.canada.ca` and `www.wur.nl` among
   the hosts the app reaches. On main they appear only inside `DEFAULT_PREFERRED_WIKI_SOURCES.domains`
   in `src/domain/healthReference.ts` at `:132` and `:211`, where the list is a match and filter set
   for wiki sources. No shipped content links to them. The clickable reference hosts are 16, and they
   are now named in `docs/THREAT_MODEL.md` §4. Do not add the two filter domains to the egress list.

2. **R10(f) is stale.** The row calls `src/components/home/HomeSummaryStrip.tsx` dead, with no
   importer. On main `src/components/HomeSpeciesScreen.tsx` imports it at line 36 and renders it at
   line 299. The component is live; delete or wire in nothing. Drop the row.

3. **R8(b) is owner work, not agent work.** It asks for SPDX headers in `src/main.tsx` (boot-locked,
   checksum in the same commit) and in `.github/workflows/deploy-pages.yml` and
   `.github/workflows/release.yml`. Those are deploy files and a boot-locked entry, so no agent
   touches them without Kim's written yes.

4. **R14 was written before the fix landed, so most of it is stale.** Its child order
   `plans/workorder-full-sweep-findings-2026-12-27-r14.yaml` was checked against `A3-5` `origin/main`
   at `dda13255a` on 2026-12-27 02:25 CST. T1 (Remove sample data asks first), T4 (headings on the
   Host Telemetry Summary and Testing Fixture Generator cards) and T5 (Purge Stale Caches + Retain
   Backup asks first) are already on main, and landings `458ffbef9` and `e81a74650` raised many of
   the tap targets. Only T3 (the Dismiss label and its `aria-label` differ) and a static 44 px sweep
   of the two pages are still open; Dana sent that as one narrow order. The 390 px measurement is
   still owed to a browser walk.

## Closed tonight

- **R6(a)** landed `cf216c29f`, merge `d783abba2`: a factory wipe on `/` or `/Pedigree/` now removes
  the `sf-d` storage-full marker. Order: `plans/workorder-full-sweep-2026-12-27-r6a.yaml`.
- **R8(a)** landed `0529e2f49`, merge `386107589`: both notices files name `lucide-react 1.96.0`, and
  the other 24 listed packages matched `package-lock.json`. Order: `...-r8a.yaml`.
- **R4** landed `70b7dad27`, merge `547562211`: §4 names the real reference hosts, §5 was already
  correct, and the dormant `cdn.jsdelivr.net` string in `public/ocr/worker.min.js` is recorded as an
  accepted risk. Order: `...-r4.yaml`.

## Waiting on Kim

- **R5(a):** on an iPhone in the native shell with no storage bridge, `src/app/pedigreeAppWiring.ts`
  about lines 264 to 281 falls back to the browser store, while `createPedigreeStorageRuntime` in the
  same file refuses with `IOS_STORAGE_BRIDGE_MISSING`. Refuse in the wiring too, or keep the
  fallback? The question is in `AskKim/buffy` `agent/team/CHAT.md`, 2:05am 2026-12-27.

## Still open, and why

R1 needs the engine repo and an engine release; R2 and R3 need Kim's yes on gate and workflow
changes; R9 and R10 need child orders, a browser walk or an owner decision; R14's child order is written and its leftovers are running; R11(c) needs a
browser measurement; R12 waits on Kim's token and her yes; R13's rows are carried by their own open
orders.
