# Walk: label and spacing defects

Date: 2026-12-25
Work chat: Keeper walk: label and spacing defects (Bo)
Merged on AskKim/A3-5 main: `cfdcdd8dae48da6bea69f0f6ae367304f1f0a140`

One goal: find and fix label and spacing defects on the screens a keeper sees. Nothing else changed. No naming calls were made.

## Defects found and fixed

1. Home: Rabbit heading broke across two lines on narrow cards. `src/index.css`. DONE
2. Home: reorder arrow controls touched with no gap. `src/components/home/HomeSpeciesCard.tsx`. DONE
3. Calendar: Month and Agenda controls touched with no gap. `src/components/CalendarScreen.tsx`. DONE
4. Calendar: weather degrees F and degrees C controls touched with no gap. `src/components/breeding/BreedingCalendarPanel.tsx`. DONE
5. Settings: calendar preview labels joined the next text with margin only. `src/components/settings-sync/CalendarSection.tsx`. DONE
6. Breeding: coat explorer labels joined text with margin only. `src/components/CoatExplorerSandbox.tsx`. DONE
7. Breeding: Punnett breakdown rows joined text with margin only. `src/components/breeding/GeneticsBreakdownSection.tsx`. DONE
8. Breeding: comparison matrix ancestor labels joined text with margin only. `src/components/PairingComparisonMatrix.tsx`. DONE
9. Breeding: parent picker option labels joined text with margin only. `src/components/SearchableParentPicker.tsx`. DONE
10. Animals: care journal show-leg count joined the title with margin only. `src/components/herd/HerdCareJournal.tsx`. DONE
11. Animals: photo viewer counter joined the caption with margin only. `src/components/AnimalPhotoGallery.tsx`. DONE
12. Home and Settings: device capability tier title joined the label with margin only. `src/components/DeviceCapabilityCard.tsx`. DONE
13. Settings: species editor default suffix joined the option label with margin only. `src/components/SpeciesEditorModal.tsx`. DONE
14. Breeding: litter milestone age and count fields had no visible unit labels. `src/components/breeding/LitterOutcomeModal.tsx`. DONE

No confirmed defect was left open.

## Checks

- tsc: PASS
- Affected tests: PASS (14 files, 405 tests)
- verify:gates: PASS (after `git submodule update --init --recursive`, because packages/engine files were missing)
- build: PASS
- verify:landing-tree: PASS

No screenshots. Reports are text lines only.
