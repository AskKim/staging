# Walk: Settings and Developer pages (keeper build, /A3-5/)

Date: 2026-12-26 01:35 CST. Widths 390x844 and 1280x900. Text only, no images. Entry assets/index-D-blNFPT.js.
No A3-5 page written (reporting rules, 2026-12-25). This folder is the record and is deleted once the fixes are on main and Kim has looked.
76 findings. 71 are a control under 44 px (one systemic fix). The rest are listed first.

## Not size

- 14 OPEN | Developer | Sync Outbox, Cloud Gate & Native Events | 390, 1280 | Open Sync & Delta Channel UI | label promises a sync channel; opens Import/Export with no sync UI | 0 sync tabs, 0 sync headings; 4 tabs: All Sections, System Backup, Imports, Exporters
- 15 OPEN | Developer | Host Telemetry Summary | 390, 1280 | section has no heading element | title is button text
- 16 OPEN | Developer | Testing Fixture Generator | 390, 1280 | section has no heading element | title is a div
- 17 DONE | Developer | Device Tier | 390 | hardware line clipped | now wraps; scrollWidth 574 vs clientWidth 292 -> scrollWidth 292 vs clientWidth 292; landed 4bdd9be80
- 18 DONE | Developer | Device Tier | 1280 | hardware line clipped | now wraps; scrollWidth 574 vs clientWidth 256 -> scrollWidth 256 vs clientWidth 256; landed 4bdd9be80
- 19 DONE | Developer | OPFS Namespace | 390 | pre-reset vault zip name clipped | now wraps; measured manual-vault-202612260835155-233a49.vault.zip scrollWidth 297 vs clientWidth 248 -> scrollWidth 248 vs clientWidth 248; landed 4bdd9be80
- 20 DONE | Developer | Testing Fixture Generator | 390 | seed description clipped | now wraps; scrollWidth 280 vs clientWidth 272 -> scrollWidth 272 vs clientWidth 272; landed 4bdd9be80
- 21 OPEN | Developer | Database Health | 390, 1280 | Purge Stale Caches + Retain Backup | no confirm step | cleared 1 cache and 1 service worker at once
- 12 CLOSED BY RULING (Bo) | Settings | Calendar | disabled Connect Google Calendar, contrast 3.08:1 | disabled controls are exempt, no fix
- 13 CLOSED BY RULING (Bo) | Settings | Calendar | disabled Use access token, contrast 3.09:1 | disabled controls are exempt, no fix

## Under 44 px

- 1 banner 390 Install app 274x14.7
- 2 banner 390 Dismiss install offer 28x16
- 3 banner 1280 Install app 78.2x22.7
- 4 banner 1280 Dismiss 56x14.7
- 5 top header 1280 Settings 98.8x38
- 6 Settings jump 390 Farm & Breeder Identity 314x38
- 7 Settings jump 390 Species & Pedigree Standards 314x38
- 8 Settings jump 390 Appearance & Custom Color Studio 314x38
- 9 Settings jump 390 Calendar Integration & Task Alarms 314x38
- 10 Settings jump 390 Device Storage, Photos & Memory 314x38
- 11 Settings jump 390 Backup, Install & Shortcuts 314x38
- 22 Developer top bar Open All / Collapse All 166.9x34
- 23 Host Telemetry Summary toggle 322x40.5 at 390; 1180x24 at 1280
- 24 Developer header 1280 Import/Export 134.1x38
- 25 Re-probe Hardware 162.1x38; 162.1x34
- 26 Refresh Quota Status 169.1x40; 169.1x34
- 27 Request Persistent Lock 165.3x40; 165.3x34
- 28 Run Quota Pre-Flight Probe 183.4x40; 183.4x34
- 29 Create & Verify Pre-Upgrade Backup 239.1x40; 239.1x34
- 30 Save Manual OPFS Snapshot 190.5x40; 190.5x34
- 31 Rescan OPFS 123.3x40; 123.3x34
- 32 Run Export Canary Probe 187.6x40; 187.6x34
- 33 Sweep Orphan /tmp 144.3x40; 144.3x34
- 34 Flush Vault to Sync Folder 172.8x40; 172.8x34
- 35 Enable Manual Offline Mode 187.2x40; 187.2x34
- 36 Test Live Reachability & Time 188x40; 188x34
- 37 Check Release Manifest Now 212.7x40; 212.7x34
- 38 Terminate Idle Archive Worker 197x40; 197x34
- 39 Refresh Counters 91.9x16.5
- 40 Reload Sync Outbox State 197.7x40; 197.7x34
- 41 Open Sync & Delta Channel UI 198x40; 198x34
- 42 checkbox Verbose logging & 30s memory watchdog 13x16 at 390; 16x16 at 1280
- 43 3 Days 64.2x32
- 44 7 Days 63.5x32
- 45 14 Days 69.3x32
- 46 checkbox Include a copy of my herd records and settings 13x16; 16x16
- 47 Recipient Email input 280x38; 569x38
- 48 Send Bug Report (.ZIP) 280x42; 358x42
- 49 Download Bug Report (.ZIP) 280x42; 358x42
- 50 Download Error Logs (.TXT) 280x38; 358x38
- 51 Download Error Logs (.JSON) 280x38; 358x38
- 52 1280 Inspect Captured Logs (14) 221.1x36
- 53 1280 Test Log 65.9x34
- 54 1280 Clear Logs 93.6x34
- 55 Copy the whole log 155.4x40
- 56 Manual Diagnostic Level select 157x38; 172x38
- 57 Manual Diagnostic Category select 157x38; 172x38
- 58 Manual Diagnostic Message input 322x38; 352x38
- 59 Record Validated Event 162.9x40; 162.9x34
- 60 Testing Fixture Generator toggle 322x38.5; 352x38.5
- 61 Seed Sample Testing Data 195.8x40; 195.8x34
- 62 Analyze Photo Storage 177.1x36
- 63 Scan Herd & DB Health 176.2x36
- 64 Reset DB Connection (Keep Data) 280x40; 565x40
- 65 Purge Stale Caches + Retain Backup 280x40; 565x40
- 66 Purge & Rebuild Local DB (Auto-Backup First) 258.5x32
- 67 Download Pre-Reset JSON 199.1x40; 199.1x34
- 68 Arm Destructive Controls / Safety Armed 191.6x40 and 199.1x40; 191.6x34 and 199.1x34
- 69 Purge /tmp 108.1x34
- 70 Reset Sync Outbox 152.8x34
- 71 Wipe All Records 139.3x34
- 72 Factory Reset App 148.4x34
- 73 phrase input Purge /tmp 171.9x34; 433.9x34
- 74 phrase input Reset Sync Outbox 288x34; 389.2x34
- 75 phrase input Wipe All Records 140.8x34; 402.8x34
- 76 phrase input Factory Reset App 131.6x34; 393.6x34

## Headings now, for the revision

SETTINGS 390: Settings (H1); Farm & Breeder Identity (H2); Species & Pedigree Standards (H2) with UNITS, CURRENCY & PEDIGREE STANDARDS (H3); Device Storage, Photos & Memory (H2); Large herds and many photos (desktop or laptop) (H2); Appearance & Custom Color Studio (H2); Calendar Integration & Task Alarms (H2); Backup, Install & Shortcuts (H2) with BACKUP, INSTALL APP and KEYBOARD NAVIGATION SHORTCUTS (H3); Start over: erase everything in this browser (H2).
SETTINGS 1280: two columns. Left: Farm, Species (with Units), Device (with Large herds). Right: Appearance, Calendar, Backup (with its three H3s). Bottom: Start over.

DEVELOPER 390 (Open All Sections): Development (H1); Host Telemetry Summary (no heading tag); Device Tier & Memory Hierarchy Guidelines (Tiers 1-5) (H2); tabs Storage & OPFS, Runtime & Sync, Logs & Support, Maintenance & Resets; Storage Protection & Quota Pre-Flight (H2); OPFS Namespace & Canary Inspector (H2); Database Collection Footprint & Rolling Mirrors (H2); Connectivity Governor & Clock Causality (H2); App Update Policy & Release Gate Inspector (H2); Browser Capability Matrix & Worker Pool Control (H2); Live Resource Handles & Freeze Queue (H2); Sync Outbox, Cloud Gate & Native Events (H2); Crash Logs and Bug Reports (H2); Boot and crash log (H2); Manual Diagnostic Event (H2); Testing Fixture Generator (no heading tag); Database Health, Photo Pruner & Cache Recovery (H2); Safeguarded Cache, Sync & Data Reset Controls (H2); Extensible External Schema Registry (H3).
DEVELOPER 1280: top full width Host Telemetry Summary, Device Tier, tabs; left column Storage Protection, Database Collection Footprint, Connectivity Governor, Browser Capability Matrix, Live Resource Handles, Crash Logs, Database Health, Safeguarded; right column OPFS Namespace, App Update Policy, Sync Outbox, Boot and crash log, Manual Diagnostic Event, Testing Fixture Generator; bottom Extensible External Schema Registry.

Clean: no sideways scroll on either page at either width; all non-disabled text passed 4.5:1; no dead end.
