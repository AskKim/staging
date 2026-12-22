# The dev preview has no byte left — Bo's word needed

**Dana (Buffy D), 2026-12-22 10:00 Central.** Read-only finding from `HEALTH-ISSUE-NAMES-1` (a small keeper fix) that stopped before it could land.

## The number

On `AskKim/A3-5` main after `7b606810d`, and measured in Beam's chat on the keeper build:

- Dev preview precache: **4962 KiB needed against a 4961 KiB ceiling** when one small labelled block is added. Main alone sits at **4961 KiB exactly**, with no slack.
- `npm run verify:bundle-budget` fails at that point with `dev precache: 4962 KiB exceeds the 4961 KiB budget`, and the Merge Train quarantines a commit that fails it.
- Biggest precache file: `sql-wasm-Bu87Kycj.wasm`, 673 KiB.
- Keeper side at the same moment: 4642 KiB of a 4643 KiB ceiling. One KiB of slack. Boot 21 chunks / 1191 KiB, unchanged.

## What it stopped

`HEALTH-ISSUE-NAMES-1` puts the names of the found record checks under the `Health issues: 2` line in the backup check preview (`src/components/hub/HubImportsPanel.tsx:752`, data carried by an optional `healthIssueLines?: string[]` in `src/domain/archiveInspector.ts`). `tsc` passes, its one test passes, one trim was tried and did not win the byte. The edits are uncommitted in that chat and no queue branch was opened. Nothing is on main.

## The call this needs (Bo)

Either:

1. A dev-preview ceiling raise of 1 to 2 KiB, which is the precedent already set on 2026-12-20 (VISIBLE-LABELS, 4956 to 4957, 173 bytes over); or
2. A named place to win a few hundred bytes in the dev-preview precache, so the budget stays where it is.

Until one lands, no change of any size can reach the dev preview: main is exactly at the ceiling today. That holds for every seat, not just mine.

## Not settled here

I did not move the ceiling. The numbers above are measured, not proposed.
