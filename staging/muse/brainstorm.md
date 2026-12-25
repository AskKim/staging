# Brainstormed Improvements — The Free Pedigree Project

- **Created:** 2026-12-24
- **Scope:** 106 product, UX, mobile/phone, accessibility, and breeder-workflow improvements **outside** `ADVERSARIAL_AUDIT.md` (none repeat the 10 completed audit topics covering security, crypto, storage, backup, importers, sync, SW/offline, domain math, concurrency/species isolation, or error handling/leaks).
- **Moved to Work Orders (removed from list):** #13, #28, #30, #46, #47, #61, #63, #65, #76, #77 → `export/WO-11` through `export/WO-20`.

---

## Quick Top-3 Starting Picks

Highest daily payoff for the smallest effort:

1. **#1 — Text-Size Scale & High-Contrast "Barn Sunlight" Theme**
2. **#6 — Bench Mode Session Upgrades**
3. **#9 — "Save & Add Another" / Duplicate Littermate Flow**

---

## 12 Brainstormed Improvements

### 1. Text-Size Scale & High-Contrast "Barn Sunlight" Theme
- **Where:** `src/components/settings-sync/AppearanceSection.tsx`, `src/domain/themePalette.ts`, `src/index.css`
- **Idea:** Add a saved text-size preset (`100% / 112% / 125% / 140%`) that scales typography cleanly via a root variable, plus a high-contrast outdoor/sunlight preset (crisp dark ink on bright paper, stronger borders).
- **Why:** Several core screens (`BenchScreen`, `PrimaryNav`, `MobileBottomNav`) rely on `10px–11px` micro-labels that are hard to read on small phones, outdoors in sun, or with weaker eyesight.

### 2. Customizable Mobile Bottom Bar + "More" Drawer
- **Where:** `src/components/MobileBottomNav.tsx`, `src/components/PrimaryNav.tsx`
- **Idea:** Replace the fixed 6-button phone bar (`All Species`, `Dashboard`, `Herd`, `Breeding`, `Pedigree`, `Reports`) with 4–5 customizable slots plus a **More** sheet for `Bench`, `Tasks`, `Feed`, `Journal`, `CRM`, `Economics`, `Memo`, and `Growth`. Also surface `Bench`, `Growth`, and `Memo` in a compact overflow menu on tablets (`md`–`lg`), where they are currently hidden until `xl` (1280px).
- **Why:** Phone users walking barn rows shouldn't need multiple detours to reach their daily chore screens.

### 3. Global Quick-Jump Finder (`/` or Single Tap)
- **Where:** `src/components/ShortcutsHelpDialog.tsx` (14 single-letter route jumps today, no cross-app search)
- **Idea:** Add an offline quick-jump sheet triggered by `/` / `Ctrl+K` on desktop or a magnifier icon on mobile that searches animals (name, ear #, tattoo, cage), cages, open tasks, clients, and screens in one list.
- **Why:** Lets keepers jump straight from anywhere to `"4B"` or `"Hutch R-06"` without navigating to the right screen first.

### 4. Built-In Voice Dictation Button for Barn Notes
- **Where:** `src/components/BenchScreen.tsx`, `src/components/herd/HerdCareJournal.tsx`, `src/components/JournalScreen.tsx`
- **Idea:** Add a large tap-target **Dictate** button next to note inputs using the browser's `SpeechRecognition` API (progressive enhancement; hidden when unsupported), with a quick preview before saving.
- **Why:** Makes logging observations easy with gloved or dusty hands and plays naturally to voice-to-text phone users.

### 5. In-App Camera QR Scanner for Printed Cage Cards
- **Where:** `src/domain/qrCode.ts` (already generates offline deep-link QR codes via `buildAnimalProfileDeepLink` / `buildCageBoardDeepLink`)
- **Idea:** Add a **Scan Card** camera button (using `BarcodeDetector` when available, with a clear fallback) inside the header, Herd, and Bench screens to open the scanned animal profile or cage directly inside the active app.
- **Why:** External phone camera apps can open QR links in a separate browser context instead of the installed PWA, breaking the offline barn workflow.

### 6. Bench Mode Session Upgrades
- **Where:** `src/components/BenchScreen.tsx`
- **Idea:**
  - Persist `loggedSessionMap` per species so green session checkmarks survive phone tab reloads or kills.
  - Show a live **weight delta badge** next to `Current:` (e.g., `+4 oz since 12/01` or a highlighted drop alert).
  - Add a one-tap **"Repeat last entry/note"** button (e.g., logging nail trims or identical weights down a whole row).
- **Why:** Turns Bench from a single-sitting checklist into a resilient, feedback-rich barn-walk tool.

### 7. Expanded Bulk Herd Actions
- **Where:** `src/components/herd/HerdBulkActionBar.tsx` (currently only Batch Print, Tick Sheet, Compare Rate of Gain, Archive/Restore, Move to Species, and Delete)
- **Idea:** Add bulk **Assign Cage**, **Set Status / For Sale**, and **Log Group Care / Dewormer / Weight** for selected animals.
- **Why:** Processing a weaned litter or moving a rack of growouts today means opening and saving each animal individually.

### 8. Saved Herd Views & Remembered Filters
- **Where:** `src/components/herd/useHerdFilterState.ts` (resets to `INITIAL` every time)
- **Idea:** Remember the last active filter/sort per species and let keepers save 1-tap named filter views (e.g., `"Junior Does for Sale"`, `"Active Withdrawal"`, `"Needs Fix"`, `"Show String"`).
- **Why:** Eliminates repeatedly re-applying the same status, category, carrier, and sort selections on every visit.

### 9. "Save & Add Another" / Duplicate Littermate Flow
- **Where:** `src/components/AnimalEditorModal.tsx`, `src/components/bench/BenchQuickAddModal.tsx`
- **Idea:** Add a **Save & Clone Littermate** button that keeps breed, variety, DOB, sire/dam, cage, and source breeder filled in while clearing only name, tattoo/ear #, and sex.
- **Why:** Adding a litter of 6–10 kits or a multi-animal purchase from the same breeder is currently tedious one-by-one re-typing.

### 10. Single-Animal Offline Transfer Packet (Phone-to-Phone Sale Handoff)
- **Where:** `src/domain/qrCode.ts` (explicitly notes record transfer isn't built yet), `src/components/pedigree/PedigreeControlsPanel.tsx`
- **Idea:** Add a **Buyer Transfer Packet** export containing one animal's 3–4 gen pedigree, photo, genotype/carrier disclosures, and show legs as a tiny self-contained `.pedigree-transfer.json` (plus a compact QR option when data fits without photos) that another copy of the app imports in one tap.
- **Why:** Lets breeders hand over complete, importable pedigrees at shows with zero cell service, cloud storage, or accounts.

### 11. Genetic Goal Finder ("Work Backward From a Variety")
- **Where:** `src/components/PairingComparisonMatrix.tsx` (currently compares 1 fixed anchor animal against candidate mates)
- **Idea:** Add a **Goal Finder** mode where a keeper picks a target coat variety, trait, or `"carrier-free"` / `"max COI"` ceiling and sees the best active male × female pairs across the herd ranked by probability and lowest COI.
- **Why:** Reuses the existing genetics and COI engines to answer the real question breeders ask at breeding time: *"Which pair in my barn gives me the best shot at this variety safely?"*

### 12. Dam / Doe Season Scorecard & Rest-Window Summary
- **Where:** `src/components/herd/AnimalProfileView.tsx`, `src/components/breeding/`
- **Idea:** Add a compact production summary card on breeding-female (and optionally sire) profiles showing litters count, born vs. weaned totals, survival %, average weaning weight, best litter, days since last kindling, and suggested rest window.
- **Why:** Surfaces selection decisions directly from litter and weight records breeders are already logging, without digging across multiple screens.
