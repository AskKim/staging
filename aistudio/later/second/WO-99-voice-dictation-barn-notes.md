# WO-99: Built-In Voice Dictation Button for Barn Notes

- **Status:** Open | **Source:** Brainstorm `#4`
- **Bucket:** `Later` (`later/second` — Field Capture) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a large tap-target **Dictate** button next to note inputs using the browser's `SpeechRecognition` API (progressive enhancement; hidden when unsupported), with a quick preview before saving.

*Why:* Makes logging observations easy with gloved or dusty hands and plays naturally to voice-to-text phone users.

## Read first
1. `src/components/BenchScreen.tsx`
2. `src/components/herd/HerdCareJournal.tsx`
3. `src/components/JournalScreen.tsx`

## Do NOT
- Do NOT auto-save dictated text without letting the keeper review/edit first; hide button cleanly when `SpeechRecognition` is unsupported.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/voiceDictationSupport.ts`** (zero DOM/React imports — scope: Progressive-enhancement SpeechRecognition dictation hook across 3 screens.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/voiceDictationSupport.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/BenchScreen.tsx`, `src/components/herd/HerdCareJournal.tsx`, `src/components/JournalScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/voiceDictationSupport.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
