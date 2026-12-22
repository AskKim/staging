# Parked rows, sync add - 2026-12-22, from Kim (via Dana)

Two more robustness rows, added to the set in `plans/parked-rows-2026-12-22.md` at Kim's word, 2026-12-22 17:57. Same wait words: a free slot in the V4 build. Neither changes a keeper word without Bea's read.

## OUTBOX-CAP-RECOVERY-1

- **What:** the sync outbox caps how much can wait when a device is off-line for a long time. When the cap is hit, the keeper is not told in plain words what was held, what was not kept, or how to get the rest back. Add one plain message and a recovery path: what is still waiting, what the cap dropped (if anything), and how to recover the rest through an export or a fresh connect. Start from the cap in `src/domain/syncOutbox/` and name it on the page.
- **Page:** none yet; this row is the record.
- **Waits for:** a free slot; Bea's read on the message copy.

## STALE-SYNC-GUARD-1

- **What:** after a device has been off-line long enough, turning old cloud sync back on must not write old queued changes into the shared copy as if they were new information. Decide the line (age, count, or both), then warn or refuse and ask to merge first; write the line and the reason in the decision ledger. This is stored-data behaviour, so it needs Bo's read before a build.
- **Page:** none yet; this row is the record.
- **Waits for:** Bo's read and a free slot.
