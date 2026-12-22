# Windows 11 checklist — Phase 1 shell run and WIN-SHELL-UPDATER-1 proof

Built 2026-12-21 from `AskKim/A3-5` `main` `5250ac88e`, run 18: https://github.com/AskKim/A3-5/actions/runs/50705710325

- **A build needs no Windows device:** run 18 was built on the GitHub `windows-latest` runner and succeeded; every check in this file needs a real Windows 11 device, but building does not.
- **Runtime that ships with all three artifacts:** x64 Fixed Version WebView2 Runtime, manifest `webview2-fixed-runtime/159.0.4402.55.manifest`.
- **What the portable zip and NSIS payload contain (Linux inspection 2026-12-21):** portable zip: 260 entries — `pedigree-desktop.exe` (17,995,264 bytes), `portable.marker` (text `portable`), 258 `webview2-fixed-runtime/` files; NSIS payload: 264 files — the same `pedigree-desktop.exe`, 258 `webview2-fixed-runtime/` entries, 5 `$PLUGINSDIR` installer files, no `portable.marker`. Both exes carry version `0.1.0-alpha.3` and embed `index-C6zw20Hc.js` and `desktop-print.html`.
- **MSI (Linux look 2026-12-21):** the MSI is one file, `Free Pedigree Project_0.1.0-alpha.3_x64_en-US.msi` (445,867,540 B); ProductName `Free Pedigree Project`, ProductVersion `0.1.0.3` (the expected WiX version), Manufacturer `askkim`, ALLUSERS=1 (per-machine), WiX toolset `3.14.1.8722`; `app.cab` holds 259 files (1,003,414,971 B): `pedigree-desktop.exe` (17,995,264 B; exe strings `0.1.0-alpha.3`; SHA-256 `3d48c56e485583292dd0c3910d88239c8b54947e03eaeef3bd586cb4d217c14f`) and 258 `webview2-fixed-runtime/` files (manifest `159.0.4402.55.manifest`), with no `$PLUGINSDIR` files and no `portable.marker` file. **Windows runner (optional):** if you install the MSI, record the UAC prompt, the install folder `C:\Program Files\Free Pedigree Project`, the Start Menu and Desktop shortcuts `Free Pedigree Project`, the `Uninstall Free Pedigree Project` shortcut in that folder, the version in Apps & features (expect `0.1.0.3`), and whether A1–A14 pass on the MSI copy.

Download from that run:
- `windows-installer-nsis` → `Free Pedigree Project_0.1.0-alpha.3_x64-setup.exe` (unsigned; if SmartScreen says "Windows protected your PC", choose **More info**, then **Run anyway**).
- `windows-portable-zip` → `pedigree-desktop.exe`, `portable.marker`, `webview2-fixed-runtime/` (unzip to a folder, run `pedigree-desktop.exe` from there).
- `windows-installer-msi` → `Free Pedigree Project_0.1.0-alpha.3_x64_en-US.msi` (unsigned; per-machine install, so expect a UAC prompt; installs to `C:\Program Files\Free Pedigree Project`; optional for this run).

Copy every `Record:` line into `AskKim/buffy` `agent/archive/state/windows-installer-phase-1-2026-12-15.md` under a new heading "Real Windows 11 run 2026-12-21", then tick the plan rows.

## Part A — installed copy, first launch (lines A1–A14)

- [ ] A1. Start → Settings → System → About → "Windows specifications". Record: Edition (must be Windows 11), Version, OS build number.
- [ ] A2. Open `Free Pedigree Project_0.1.0-alpha.3_x64-setup.exe` from the `windows-installer-nsis` zip. Record: SmartScreen words seen (or "none"), installer window opened yes/no.
- [ ] A3. Installer screens: keep the default per-user install and finish. Record: install path, Start menu entry `Free Pedigree Project` present yes/no, Settings → Apps lists `Free Pedigree Project` yes/no.
- [ ] A4. Start → `Free Pedigree Project`. Record: window opens yes/no, title bar text, default window size, and the version text in Settings → About (expect `v0.1.0-alpha.3`); copy the exact build line shown in Settings.
- [ ] A5. Start `Free Pedigree Project` a second time from the Start menu while the first window is open. Record: window count and whether the first window comes forward (expect 1 window).
- [ ] A6. Right-click the Free Pedigree Project tray icon. Record: menu items in order (expect `Show App`, `Back`, `Quit`); minimize, press `Show App`, record whether the window returns; press `Quit`, record whether the window and tray icon close.
- [ ] A7. Open `%LOCALAPPDATA%\org.askkim.pedigree\` in File Explorer. Record: folder exists yes/no and its top-level subfolder names (expect a `sandboxes` folder after first run).
- [ ] A8. Add or edit one animal in Herd (or add one task in Tasks), close with tray → `Quit`, reopen from Start. Record: the change is still there yes/no and the record name you used.
- [ ] A9. Tray `Back` (`app://back-press`): go Home → Herd → open one animal card, then tray icon → `Back`. Record: the screen it returns to and app still usable yes/no.
- [ ] A10. Back/Forward history: on Home scroll down a little, open Herd, then use Back and Forward (WebView2 history: Alt+Left / Alt+Right or mouse Back/Forward buttons); then reload on Home and repeat Back/Forward. Record: screens visited, Home opens at scrollY 0 with the top banner not clipped yes/no, no console error yes/no.
- [ ] A11. Settings → Calendar Integration → `Connect Google Calendar` (`bridge_oauth_start` + `app://oauth-callback`). Record: system browser opened `accounts.google.com` yes/no, browser page words (`Sign-in complete` / `Sign-in not completed`), app shows connected or the exact error words, app window stayed on the app screen yes/no. If Kim has not yet added the loopback redirect URI `http://127.0.0.1:45871/oauth/callback` to the Google Cloud OAuth client, write "not run — redirect URI not registered".
- [ ] A12. Settings → `About` → `Project releases and app updates` (`bridge_open_external`). Record: default browser opened `https://github.com/AskKim/Pedigree/releases` yes/no and app stayed open yes/no.
- [ ] A13. Import/Export Hub → `01 · System Backup` → `Timestamped Full Backup (.JSON)` → in the Windows Save dialog press **Cancel**. Record: Save dialog opened yes/no, any toast or error words after Cancel (expect none), app usable yes/no, no file written yes/no.
- [ ] A14. Same button `Timestamped Full Backup (.JSON)` → choose Desktop, press **Save**. Record: saved file name, size in bytes, saved yes/no.

## Part B — printing, folder picker, OCR and camera (lines B1–B7)

- [ ] B1. Print — pedigree: Herd → open one animal → `Pedigree Tree` → `Export .HTM / Print PDF` → `Print` (`bridge_print_document`). Record: print window opens yes/no, page size at A4 yes/no, orientation, page count, Windows print dialog appears yes/no, certificate/preview matches the pedigree yes/no, print window closes after the dialog closes yes/no, app still on the same screen and no second app window.
- [ ] B2. Print — birth certificate: Herd → open one animal → `Birth Cert` → `Print`. Record: print window opens yes/no, page size at A4 yes/no, page count, print window closes yes/no, app usable yes/no.
- [ ] B3. Print — barn task list: Tasks → `Print task list` → `Print`. Record: print window opens yes/no, page size at A4 yes/no, page count, print window closes yes/no, app usable yes/no.
- [ ] B4. Import/Export Hub → `01 · System Backup` → `Connect Backup Folder` (`showDirectoryPicker`). Record: Windows folder picker opened yes/no, folder connected yes/no, or the exact error/message words; close any picker without choosing a folder.
- [ ] B5. Import/Export Hub → `02 · Imports`. Record: is a Paper / PDF OCR Scanner control shown yes/no, and the exact heading words. Expected No: `ocr-parser` is hidden in this keeper build and `public/ocr` is not in the artifacts; record "N/A — OCR off in keeper build".
- [ ] B6. Look for any camera or QR scan button on Herd, an animal card, and Import/Export. Record: found yes/no; if found, the exact button words and whether Windows asks for camera permission (`getUserMedia`). Expected No: current source has no `getUserMedia` call; record "N/A — no camera scanner in this build".
- [ ] B7. File-name characters: in A14's Save dialog, first type a name containing `: * ? " < > |` (for example `backup:test?.json`) and press Save. Record: exact saved file name Windows shows (expect illegal characters replaced by `-`) and saved yes/no.

## Part C — portable copy (lines C1–C5)

- [ ] C1. Unzip `windows-portable-zip` to a new folder (for example `Desktop\PedigreePortable`). Record: the files present at the top level (expect `pedigree-desktop.exe`, `portable.marker`, `webview2-fixed-runtime\`).
- [ ] C2. Run `pedigree-desktop.exe` from that folder. Record: opens without install yes/no, `sandboxes\` folder appears beside the exe yes/no, records folder label in Settings (expect `Beside the app (portable)`).
- [ ] C3. Add one animal in the portable copy named `Portable Check`, then open the installed copy from Start. Record: installed copy does not show `Portable Check` yes/no; each copy keeps its own records yes/no.
- [ ] C4. In the portable copy, open Settings → Development and read the Windows update line. Record: the exact line shown (expect `Windows app updates are checked on launch. A signed update shows an update line in the app.`) and no update line on launch yes/no (`portable` copy does not update in place).
- [ ] C5. Close the portable app and delete the portable folder. Record: removed yes/no.

## Part D — WIN-SHELL-UPDATER-1 real-Windows proof (lines U1–U9)

Source: `desktop-wrapper/UPDATER_RELEASE.md` ("Real-Windows checklist"). Do not start until there is a newer signed build to publish.

- [ ] U1. On a Windows runner build two installers: the older `0.1.0-alpha.3` (keep its NSIS setup exe) and a newer one with `package.json` and `Cargo.toml` raised (for example `0.1.0-alpha.4`, WiX `0.1.0.4` if MSI is used). Record: each artifact file name, version string, and SHA-256 checksum.
- [ ] U2. Install the older `0.1.0-alpha.3` build on Windows 11 with bundled WebView2; launch it with no update published. Record: no update line shown yes/no; build stamp reads `Windows app updates are checked on launch. A signed update shows an update line in the app.` yes/no.
- [ ] U3. Tampering test first: publish `latest.json` with a missing signature, then one with a signature copied from a different file (HTTPS endpoint). Relaunch the older app. Record: no update line (or failed check logged) yes/no, installer never ran yes/no, app usable yes/no.
- [ ] U4. Publish the signed newer release: sign the newer NSIS setup exe with `signer sign --app-version 0.1.0-alpha.4`, put the `.sig` contents in `latest.json` with its HTTPS installer URL. Record: installer SHA-256, `latest.json` URL, published version.
- [ ] U5. Close and reopen the installed older app. Record: exact line `Update 0.1.0-alpha.4 is ready` shown yes/no; `Install Update & Restart` button enabled yes/no.
- [ ] U6. Idle gate: with the update line visible, open a dialog, start an import, start a print job, then start a save. Record: for each one, the waiting sentence and whether the button is disabled; after closing/finishing it, button enables again without a restart yes/no.
- [ ] U7. Apply: press `Install Update & Restart` while idle. Record: installer ran yes/no, app restarted on `0.1.0-alpha.4` yes/no (check Settings → About), one existing record survived (name it) yes/no, time in seconds.
- [ ] U8. Disconnect the network and reopen the app. Record: no error words yes/no, no update line yes/no, build stamp keeps the checked-on-launch sentence yes/no.
- [ ] U9. Record results and checksums in `AskKim/buffy` `agent/archive/state/windows-installer-phase-1-2026-12-15.md` and link that page from `desktop-wrapper/UPDATER_RELEASE.md`. Record: state page updated yes/no.

## After the run

- Paste every `Record:` line into the state page named above.
- Tick the `[DONE] PHASE 1 — built, fixed, and real Windows run proved` status row in `plans/workorder-windows-installer.yaml` against A1–A14, B1–B7 and C1–C5.
- Tick the `[DONE] PHASE 3 — the shell's own updater (WIN-SHELL-UPDATER-1)` status row in `plans/workorder-windows-installer.yaml` against U1–U9.
- Phase 2 and the Phase 3 network/hardware extras are built and landed; see `workorder-windows-installer.yaml`.
