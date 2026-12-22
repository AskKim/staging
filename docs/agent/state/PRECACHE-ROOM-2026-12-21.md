Read: AskKim/A3-5 at commit f628e18bf (origin/main), 2026-12-21. Keeper precache: 127 entries / 4,750,316 B (4639 KiB), ceiling 4639 KiB, about 20 B of headroom.

| Entry | Size (B) | Why start-up does not need it | Risk |
|---|---|---|---|
| assets/archiveAndImport.worker-*.js | 323,313 | Import worker; only runs while importing a file | Import runs only online; offline import already fails |
| assets/offThreadWorkerClient-*.js | 96,369 | Worker client for import/export; no screen uses it at boot | Export/import screens fetch it on demand |
| assets/PrintPreviewModal-*.js | 97,810 | Print preview; only opens when a keeper prints | Offline print preview unavailable until fetched |
| assets/pedigreePdfActions-*.js | 31,477 | Pedigree PDF export; only runs on export | Offline pedigree PDF export unavailable |
| assets/calendarImportWrite-*.js | 38,045 | Builds breeding rows on import; only during import | Import flow fetches it on demand |
| assets/backupArchive-*.js | 18,148 | Backup zip build/parse; only during backup | Offline backup unavailable until fetched |
| assets/vendor-zip-*.js | 17,124 | Zip handling; only for export/backup | Export/backup fetch it on demand |
| assets/encryptedExport-*.js | 749 | Envelope parsing; only for import/export | Import/export fetch it on demand |
| assets/weatherForecast-*.js | 16,844 | Weather panel; not on the start screen | Weather panel fetches it on open |
| assets/SchedulerGantt-*.js | 36,572 | Gantt view; opened from Tasks, not at boot | Tasks gantt fetches it on open |
| assets/sample-tools-*.js + sampleSeedSnapshot + SampleDataNotice | 67,405 | Sample data; only when a keeper loads sample data | Sample load fetches them on demand |
| assets/SyncConflictHarnessPanel-*.js | 2,044 | Dev harness panel; not reachable from a keeper screen | None for keepers |
| assets/sql-wasm-*.wasm | 688,280 | sql.js wasm; only if the web sqlite fallback is used | Breaks offline storage for sql.js keepers (high risk) |
| assets/DevelopmentRouteView-*.js | 156,217 | Developer screen; precached by Kim's offline-rescue ruling | Breaks offline rescue (high risk) |

Safe ones (low risk, on demand, not at start-up): archiveAndImport.worker, offThreadWorkerClient, PrintPreviewModal, pedigreePdfActions, calendarImportWrite, backupArchive, vendor-zip, encryptedExport, sample data, SyncConflictHarnessPanel — about 692,484 B together. To get past 2 KiB you need only one of them: the smallest safe candidate that alone clears 2 KiB is vendor-zip at 17,124 B (SyncConflictHarnessPanel at 2,044 B falls 4 B short). I would take backupArchive first (18,148 B) because a backup is the least frequent keeper action and its loss offline is the least noticed.

I would not touch: the boot closure (index, vendor-react, HerdScreen and the other chunks reachable from the entry), because those are needed the moment the app opens; sql-wasm, because it is the storage fallback for keepers whose browser cannot use the OPFS SAH pool; and DevelopmentRouteView, because Kim ruled on 2026-12-17 that Admin and Developer must stay reachable offline for rescue. I would not edit the ceiling itself — that number is Bo's.

TO REPO: docs/agent/state/PRECACHE-ROOM-2026-12-21.md
