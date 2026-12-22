# QR handoff: the three code facts, and the one call left

**Last-Edited Timestamp:** 2026-12-21

Saved from the Dev Chat Box (Dana's 5:12pm read, `QR-HANDOFF-FACTS-1`, read-only, cited `file:line`). Kept here so the facts do not die with the box.

## Facts

1. **The share card can print a QR today.** Gated by `includeQrCode` plus `appBaseUrl` in `src/domain/shareablePedigreeCard.ts:118-127`. The code carries a local app link with species and animal id (`src/domain/qrCode.ts:56-66`). Same shape in `thermalCageCard.ts:64-72` and `batchPrint.ts:449-457`; `breederShowcase.ts:279-284` encodes the breeder site instead. The default keeper build hides the `pedigree-cards` module (`adminModuleReference.ts:597`).
2. **`PEDIGREE_QR_GENERATIONS` is not enforced.** It is 3 (`src/domain/pedigreeDepthRules.ts:39`) and the running code reads it nowhere. "QR stops at three" is a comment, not a limit.
3. **A code alone shows no pedigree.** Every QR or link carries local ids only, never pedigree data, and none of them expire or rotate. Offline gives a browser error, a fresh phone lands on Getting Started, a phone with its own workspace opens the animal or a not-found line. The card file itself holds the pedigree and opens offline from disk.

## The call left

Whether the share card should print a QR at all. That is Kim's, and it sits in the human-cue register.
