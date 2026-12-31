# Tap targets and contrast at phone width — 2026-12-31

Base: A3-5 main `251cb0cbe`. Method: styles and classes only, no browser layout, no screenshots, no app code changed.

This file records the findings that had active keeper-screen usages. The full table with every control, size and file line is in the chat turn of 2026-12-31 11:50 CST on the A3-5 `Sweep R10(a) backupArchive split` chat.

## Contrast failures with active on-screen use

Terracotta text on terracotta tints, at the palette's own values:

| Theme | Text | Background | Ratio |
| --- | --- | --- | --- |
| Original Woodland & Copper, dark | `#C68163` | `#283229` | 4.26:1 |
| Heritage Red, dark | `#C08065` | `#332C28` | 4.25:1 |
| Harvest Meadow & Ochre, light | `#8E581C` | `#E5DDCE` | 4.37:1 |
| Homestead Espresso & Sage, dark | `#C38367` | `#312E28` | 4.36:1 |
| Accessible High Contrast, dark | `#C28066` | `#242C26` | 4.49:1 |

All five fail the 4.5:1 normal-text bar. Hover-state uses found in keeper screens:

| Screen | Control | Font size | File:line |
| --- | --- | --- | --- |
| Species Hub, clear data overlay | `Clear Non-Testing Data (<breakdown>)` hover background | 12 px | `src/components/speciesDashboard/SpeciesDashboardOverlays.tsx:371` |
| Species Hub, tasks checkoff | `Missed / Open` hover background | 14 px | `src/components/speciesDashboard/TaskCheckoffTray.tsx:77` |
| Species Hub, kindling checkoff | `Missed or slipped` hover background | 12 px | `src/components/speciesDashboard/TaskCheckoffTray.tsx:171` |
| Diagnostics & Support, photo pruner | `Compact Full-Res to Thumbnails (<count> · ~<size>)` hover background | 11 px | `src/components/diagnostics/DiagnosticsPhotoPrunerCard.tsx:234` |

`src/components/herd/animalProfile/AnimalProfileHeader.tsx:244-259` uses `bg-[var(--workspace-terracotta-tint)]/60`; the alpha means it is not counted without a composited ratio.

## Tap targets

Several small controls in the same screens fall under the phone target size, including 11 px and 12 px labelled buttons listed above. Radio-label heights depend on wrapped text, so the two radio groups named in the chat turn should get an explicit 44 or 48 px minimum if the owner wants a guaranteed phone target.

## Not counted

The same terracotta patterns appear in Calendar, Genetics, Client CRM, eLegs, Economics, Feed Ledger, Journal, Mileage and Tax, Shows, Breeding Calendar and Suggestions components. Those modules are hidden in the keeper build, so they are a follow-up only if they return. Other mathematically failing palette pairs (slate on tints, danger on tints, placeholder on tints and subtle) had no direct active base usage found; placeholders sit on surface and canvas fields.

## Limits

Sizes come from CSS classes and the touch media rule, not a rendered layout. No code, test, chunk, precache or screenshot was added.
