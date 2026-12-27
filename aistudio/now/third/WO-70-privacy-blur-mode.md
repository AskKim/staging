# WO-70: Optional "Privacy Blur" Mode for Screenshots & Screen Shares

- **Status:** Open | **Source:** Brainstorm `#89`
- **Bucket:** `Now` (owner-approved — build directly, no extra approval pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a quick **Privacy Blur (Screen-Share Safe)** toggle inside `SettingsAndSyncScreen.tsx` (extending `displayPrefs` / root data attribute) that visually masks **owner/breeder/buyer names, emails, phones, street addresses, and dollar amounts** with `••••` or blur styling while leaving animal names, pedigrees, and genetics crisp and readable.

## Read first
1. `src/components/SettingsAndSyncScreen.tsx` (grep Appearance / `displayPrefs`)
2. `src/index.css` (grep `data-contrast` / `--app-text-scale`)
3. `src/domain/displayPrefs.ts`

## Do NOT
- Do NOT mutate, wipe, or redact actual stored data (purely visual/CSS display toggle).
- Do NOT flip `crm` or `economics` visibility in `contentPluginManifest.ts`.
- Do NOT blur animal names, tattoos, breeds, pedigrees, or health alerts.

## Spec
- Extend `displayPrefs` (safe `try/catch` `localStorage`) with boolean `privacyBlur: boolean` (default `false`), setting `data-privacy-blur="true"` on `document.documentElement`.
- CSS utility class `.privacy-sensitive` in `src/index.css` that blurs/masks text cleanly when `[data-privacy-blur="true"]` is active (zero inline styles).
- Pure helper `maskIfPrivate(text, enabled)` in `src/domain/displayPrefs.ts` (or tiny export) for plain-text strings where CSS blur isn't enough.
- Apply `.privacy-sensitive` to active contact/owner/breeder/price displays (and `ClientCrmScreen` / `EconomicsLedgerScreen` where present without unhiding them).
- Clear subtle indicator pill/banner when Privacy Blur is ON so keepers don't think data disappeared.

## Slices
- **Slice A:** Add `privacyBlur` pref + CSS class + tests + Settings toggle + apply to active owner/breeder/price fields.

## A11y (delta from WO-COMMON)
- `role="switch"` / checkbox with explicit `<label htmlFor>`; `min-h-11`; `role="status"` `aria-live="polite"` confirmation; text label explaining Privacy Blur is ON (never color alone).

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): enable Privacy Blur → owner/breeder/contact/price fields mask cleanly while animal names & pedigrees stay sharp; reload persists; toggle off restores immediately.
- [ ] Stored data untouched  [ ] Animal names/pedigrees stay readable  [ ] Reload persists  [ ] Hidden modules stay hidden.

## Stop if
A field mixes public animal name and private owner name in one string — split rendering into separate spans rather than blurring the animal name.
