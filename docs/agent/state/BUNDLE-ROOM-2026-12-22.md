# BUNDLE-ROOM-1

## Result: no safe win

No safe win was found. The keeper precache has 125 entries / 4641.94 KiB against a 4643 KiB ceiling, and the dev preview has 132 entries / 4960 KiB against a 4961 KiB ceiling. Both directions sit about 1 KiB under their ceiling. No unused, duplicated or oversized precache entry was found that can be removed without risking an offline feature.

## Before and after (no change)

| Direction | Before | After | Ceiling |
|---|---:|---:|---:|
| Keeper precache | 125 entries / 4641.94 KiB | 125 entries / 4641.94 KiB | 4643 KiB |
| Dev preview precache | 132 entries / 4960 KiB | 132 entries / 4960 KiB | 4961 KiB |
| Keeper boot | 21 chunks / 1194 KiB | 21 chunks / 1194 KiB | 1213 KiB |
| Dev preview boot | 21 chunks / 1194 KiB | 21 chunks / 1194 KiB | 1217 KiB |

## Heaviest precache entries (keeper)

| KiB | Entry |
|---:|---|
| 672.15 | `assets/sql-wasm-Bu87Kycj.wasm` |
| 368.69 | `assets/index-BbneCS46.js` |
| 316.64 | `assets/archiveAndImport.worker-CIVf6IXF.js` |
| 213.37 | `assets/vendor-react--9Vuc-3P.js` |
| 213.07 | `assets/ImportExportHubScreen-C-9e5qKH.js` |
| 159.92 | `assets/storage-sqlite-DH3dokuF.js` |
| 151.79 | `assets/DevelopmentRouteView-Cxchv5uZ.js` |
| 146.14 | `assets/SettingsRouteView-w7gVpphR.js` |
| 143.05 | `assets/HerdScreen-GwiiipY6.js` |
| 136.84 | `assets/index-CfYV-gbm.css` |

Largest code chunk: keeper `index-BbneCS46.js` 368.69 KiB; dev preview `index-DGXdbkyW.js` 370 KiB. No chunk is unused or duplicated in the precache.

## Walk

One main screen (Herd) at 390 x 844 and 1280 x 900, online and after an offline reload. Screenshots: `docs/agent/state/bundle-room-2026-12-22/` (`herd-390x844-online.png`, `herd-390x844-offline-reload.png`, `herd-1280x900-online.png`, `herd-1280x900-offline-reload.png`).

**What is needed from Dana:** Take these numbers to Bo; no safe win was found in this job.