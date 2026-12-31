<!-- SPDX-FileCopyrightText: 2024-2026 AskKim -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# T5-04 — Audio & Voice: `Read Aloud`, `Morning Barn Briefing` & `Memo` → `Journal` Voice

**Shared rules & helpers:** Read [`../first/README.md`](../first/README.md) and [`README.md`](README.md) once first.  
**Scope:** `IDEA-056`, `IDEA-274`, `IDEA-293`  
**Linked HQ (NOT in WO):** `hq-n-whisper-desktop-feasibility` (`IDEA-293`), `hq-batch1-quickstart-a11y-tts` (`IDEA-038`/`IDEA-056`).  
**Confirmed owner decisions (2026-12-30, from `roadmap.md`):**
- **`IDEA-274`:** `Morning Barn Briefing` **waits until `Read Aloud` (`IDEA-056`) ships**, and **must ALWAYS have a text version with optional audio** (never audio-only).
- **`IDEA-293`:** Voice input goes to **`Memo` first**, expanding to **`Journal`** only if it works well. Phones already have keyboard dictation — target **laptops/PCs** with cheap earbud mics (optional offline Whisper evaluation tracked in `hq-n-whisper-desktop-feasibility`).

---

## Ground Truth (Verified Paths)

- **On disk (note: `MemoPadModal.tsx` and `MemoScreen.tsx` do NOT exist!):**
  - `src/components/SpeciesMemoScreen.tsx`, `src/components/speciesDashboard/PinnedMemoCard.tsx`, `src/components/routes/memo.tsx`.
  - `src/components/JournalScreen.tsx` (355 lines).
- **`[PACKED]` (read on `A3-5`):** `src/domain/speciesMemo.ts`, `src/domain/memoTemplates.ts`.
- **Shared `HOLD` dependency:** Reuse `formatWithdrawalHoldLabel` (`first/T1-02a`) so missing clear dates always announce/display **`Missing clear date — HOLD`**.

---

## Slice T5-04a — Offline `Read Aloud` Helper (`IDEA-056`)
**Edit (2–3 files):** New Web Speech API wrapper under `src/app/ports/` (or `@engine/*` with zero livestock terms) + reusable `Read Aloud` control + unit test

1. Build a thin, graceful `window.speechSynthesis` wrapper under `src/app/ports/` (or livestock-free `@engine/*`) with **zero external cloud TTS calls** and clean feature detection (hides button gracefully when host WebView lacks TTS).
2. Provide big `min-h-[44px]` Play / Pause / Stop controls on readable sheets & notices.
3. **Checkpoint:** Unit tests verify graceful no-op when `speechSynthesis` is absent, and normal play/pause/stop when present. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T5-04b — `Morning Barn Briefing` (Text First + Optional Audio) (`IDEA-274`)
**Edit (2–3 files):** New pure briefing text builder (reusing existing task/litter/withdrawal/backup selectors) + briefing card/modal component + unit test

1. Generate a calm, readable **text summary** of today's due tasks, litters/births, active withdrawal `HOLD`s (`formatWithdrawalHoldLabel` from `first/T1-02a`), and overdue backup age (reusing existing selectors — zero duplicate business logic).
2. Attach optional `Read Aloud` playback from Slice `T5-04a` — **never audio-only**.
3. **Checkpoint:** Unit test verifying text summary renders cleanly offline with TTS disabled, and missing clear dates always show `Missing clear date — HOLD`. Run `npx tsc --noEmit && npx vitest run --changed --passWithNoTests`.

## Slice T5-04c — Desktop Voice Input Seam for `Memo` First (`IDEA-293`)
**Edit (2–3 files):** New optional voice-input hook seam under `src/app/ports/`, wired into `src/components/SpeciesMemoScreen.tsx` / `src/components/speciesDashboard/PinnedMemoCard.tsx` (and `src/components/JournalScreen.tsx` only if `Memo` proves reliable) + unit test

1. Add an **optional** voice-input hook seam (hidden on unsupported hosts; **do NOT bundle 40–150+ MB Whisper models** before `hq-n-whisper-desktop-feasibility` go/no-go).
2. Wire into `src/components/SpeciesMemoScreen.tsx` first; expand to `src/components/JournalScreen.tsx` only after `Memo` voice flow proves reliable.
3. **End-of-WO Check:**
   ```bash
   npm run verify:fast && npm run build && npm run verify:layers && npm run verify:a11y-targets
   ```
   Visually inspect `Morning Barn Briefing` (TTS enabled & disabled) and `SpeciesMemoScreen` at `390px` phone and desktop widths (console open).

---

## Out of Scope

- Bundling large offline Whisper weights before `hq-n-whisper-desktop-feasibility` resolves.
- Cloud speech/transcription APIs (must stay privacy-respecting & offline-capable).
- Audio-only briefing screens with no readable text.

## Done When

- Offline `Read Aloud` wrapper degrades silently when `speechSynthesis` is missing and provides `min-h-[44px]` Play/Pause/Stop when available.
- `Morning Barn Briefing` always shows a full readable text summary first (including shared `HOLD` safety) with optional `Read Aloud`.
- Desktop voice-input seam mounts cleanly in `SpeciesMemoScreen.tsx` with zero cloud calls and zero bundled Whisper weights; End-of-WO gates pass; landed via `npm run land`.
