SPDX-FileCopyrightText: 2024-2026 AskKim
SPDX-License-Identifier: AGPL-3.0-or-later

# State — offline cold boot (OFFLINE-BOOT-1) (2026-12-22)

**Last-Edited Timestamp:** 2026-12-22
**Job:** `OFFLINE-BOOT-1` for Dana (Buffy D): offline cold boot — one online load, airplane mode, force-close, reopen. Read-only measurement; no source, test, gate, workflow or deploy change, no commit on `AskKim/A3-5`, no branch.
**Base:** fresh `origin/main` `779f6718` in `AskKim/A3-5`.

## Build and browser used

- Keeper build: `npm run build` on base `779f6718`. `dist/build.json` records entry `assets/index-C9g8QJ2Z.js`, commit `779f6718`, built at `2026-12-22T17:29:54.918Z`, `dev: false`, app version `0.1.0-alpha.4`.
- Browser: Chromium through the Freebuff preview browser tool (full browser). Single tab `8ED71CFA47F17340497B1CAFA4DE4F03` on one workspace. Offline was simulated with Playwright `context.setOffline(true)` on that tab's browser context.
- App URL: `https://pv-c2d20ad6acec-agent37-5c9cadf0-ad19-4896-bf20-634e0626172a.freebuff.site/`
- New pages in the same signed-in browser context stood in for a new browser profile; the service worker cache was already populated from the online load.

## Workspace used

- Onboarded with the sample Rabbit herd: 293 animals, 327 records. Home showed "Workspace ready — sample herds loaded for Rabbit." Herd started at Active 11, Archived 282.
- Times below are navigation-to-`domcontentloaded` times, measured with Playwright on the offline page; they are the closest available proxy for first paint in this tooling.

## PART 1 — FOR HUMANS

- **Offline cold boot 1.** With the network off, a fresh page opened the app in 207 ms. It landed on "All Species — The Free Pedigree Project" (the home screen), with the "No Internet" indicator showing in the top bar. No browser or app error page appeared. A keeper could use the screen.
- **Add one animal offline.** With the network still off, "Add Rabbit" opened the form. I typed name "Offline Test" and ear tag "NZR-OFF-1", then pressed "Save Rabbit". The app saved it and showed "Offline Test (NZR-OFF-1) saved." The herd list then showed 1 active animal (Offline Test). (The sample herd was cleared by the app when the first real animal was added, so Active went from 11 sample animals to 1 real animal; the new animal is the one that stayed.)
- **Pedigree chart offline.** Opened "Offline Test" → "Pedigree". The 4-generation pedigree chart rendered offline, with the subject card and 3-gen ancestor slots.
- **Print preview offline.** From the same pedigree page, "Export .HTM / Print PDF" opened the "4-Generation Pedigree — Offline Test" preview dialog. It showed the sheet, zoom, style controls, "Share HTML File", "Save HTML File", "Save PDF" and "Print". Pressing "Print" invoked the browser print dialog; that dialog cannot be inspected or confirmed from this tooling, but the button was present and clickable and no error appeared.
- **Back online.** Turning the network back on and reloading left "Offline Test" in the herd, with Active (1). Nothing was lost; the offline save survived the reload once.
- **Control cold boot (network on).** Repeating the cold boot with the network on opened the same home screen in 202 ms, with no "No Internet" indicator. The two boots differ only by that indicator and the offline save, so the offline boot above is not a first-load problem.

## PART 2 — FOR AI / DEVELOPERS

Reproduction steps (keeper build above; observations from the browser).

1. **Online load and settle.** Open the app URL in a signed-in browser tab. Complete onboarding with the sample Rabbit herd (293 animals, 327 records). Home shows "Workspace ready — sample herds loaded for Rabbit." Herd starts Active 11, Archived 282. Wait 5 s for settle.
2. **Offline cold boot 1.** In the same browser context: `context.setOffline(true)`. Open a new page and navigate to the app URL. Result: navigation to `domcontentloaded` in 207 ms; page title "All Species — The Free Pedigree Project"; body shows the home screen; top bar shows "No Internet"; no error page. Service worker served the cached shell; IndexedDB data was available.
3. **Add one animal offline.** Navigate to `/herd/`. Click "Add Rabbit". Fill "Animal Name" = `Offline Test`, "Ear Number" = `NZR-OFF-1`. (Sex defaults to Doe, Herd Status Active.) Click "Save Rabbit". Result: toast "Offline Test (NZR-OFF-1) saved."; herd filter shows Active (1) with only "Offline Test (NZR-OFF-1)" listed; sample animals no longer listed. The app cleared the sample herd when the first real animal was added.
4. **Pedigree chart offline.** From the herd list click "Open Offline Test". On the animal page click "Pedigree". Result: pedigree page loads; combobox shows "Offline Test (NZR-OFF-1) — Doe"; the 4-generation chart renders with subject and ancestor cards; COI 0.00% (Outcross); 0/14 known 3-gen ancestors.
5. **Print preview offline.** On the pedigree page click "Export .HTM / Print PDF". Result: dialog "4-Generation Pedigree — Offline Test" opens; preview iframe renders the sheet at 96%; buttons present: "Share HTML File", "Save HTML File", "Save PDF", "Print". Click "Print": the browser print dialog is triggered; it cannot be verified further in this tooling. No error.
6. **Back online.** `context.setOffline(false)`. Reload `/herd/`. Result: "Offline Test" still listed; Active (1). The offline save persisted through the reload.
7. **Control cold boot (network on).** `context.setOffline(false)`. Open a new page, navigate to the app URL. Result: navigation to `domcontentloaded` in 202 ms; page title "All Species — The Free Pedigree Project"; home screen renders; no "No Internet" indicator. Compare with step 2: same page, 5 ms faster, only difference is the offline indicator and the offline save.

**No source files were changed for this job.** No A3-5 commit or branch was made. The only write is this state page on `AskKim/staging`.

**What is needed from Dana:** confirmation that "the app opens fully offline, a keeper can add a record, the pedigree and print preview work, nothing is lost, and the app shows 'No Internet'" closes OFFLINE-BOOT-1, or a call on whether the sample-herd clearing on first real save (Active 11 → 1) needs to be surfaced to the keeper before offline work. No code change was made here; this page is measurement only.

## Dana's call, 2026-12-22 12:26 Central

OFFLINE-BOOT-1 closes. With the network off the app opened in 207 ms to the home screen, said `No Internet`, took a new animal, drew the pedigree and opened the print preview, and the animal was still there once the network came back. The control boot with the network on took 202 ms to the same screen, so nothing here is a first-load problem.

- **Not a defect: the sample herd clearing when the first real animal is added.** That is the design: sample animals are sample only, and the Add form already stops first with the `Sample rabbit data is still here` prompt, so the keeper is told before a real animal goes in. The count moving from 11 to 1 is the sample leaving, not a loss.
- **Parked, low: one line after the clear.** A keeper who skips the prompt and later sees Active (1) has nothing on screen that says the sample herd went. Copy is frozen, so it goes on the V4 backlog as `SAMPLE-CLEAR-NOTE-1`: one sentence in the herd list or the receipt that says the sample animals were removed when the first real animal was saved.
