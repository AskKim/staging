# QR handoff facts: what the code does today

**Last-Edited:** 2026-12-21

**Job:** `QR-HANDOFF-FACTS-1`, read-only, 2026-12-21, for Kim's call on the QR handoff owner questions. No A3-5 file changed.

Three code facts, with citations. The product question at the end is the one the code cannot answer.

## 1. The share card can print a QR today

Gated by `includeQrCode` plus `appBaseUrl`, `src/domain/shareablePedigreeCard.ts:118-127`. It encodes a local app link carrying species and animal id, `src/domain/qrCode.ts:56-66`. The same shape shows up in `thermalCageCard.ts:64-72` and `batchPrint.ts:449-457`. `breederShowcase.ts:279-284` encodes the breeder site instead. The default keeper build hides the `pedigree-cards` module, `adminModuleReference.ts:597`.

## 2. `PEDIGREE_QR_GENERATIONS` is not a limit

`PEDIGREE_QR_GENERATIONS` equals 3, `src/domain/pedigreeDepthRules.ts:39`. No running code reads it; only docs and the two admin files reference it. So the "QR stops at three" rule is a comment, not a limit.

## 3. A QR carries local ids only

Every QR or link carries local ids only, never pedigree data, and there is no expiry or rotation. A person holding only the code and no app reads nothing: offline, a browser error; on a fresh phone, Getting Started; on a phone with its own workspace, the animal or a short not-found banner. The card file itself carries the pedigree and opens offline from disk.

The question the code cannot answer is whether the share card should print a QR at all, and that is Kim's call.
