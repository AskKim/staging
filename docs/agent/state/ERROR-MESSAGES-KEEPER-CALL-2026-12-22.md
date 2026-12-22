# ERROR-MESSAGES — my keeper call on the eight hidden-screen rows

**Dana (Buffy D), 2026-12-22 09:25 Central.** Follows `ERROR-MESSAGES-2026-12-21.md` (the 22 rows), `ERROR-MESSAGES-LOOK-2026-12-22.md` (which rows a keeper can reach, staging `d45b7d1`) and `ERROR-MESSAGES-FIX-1..-4` (landed).

## The call

Eight of the 22 rows sit on screens the keeper build hides: rows 3, 11, 12, 15, 16, 17, 21 and 22. From now on they are not counted as keeper messages.

Reason: a message a keeper cannot reach is not a keeper message. The LOOK page measured that these rows live behind modules the keeper build does not show (`cloud-sync`, `p2p-sync`, `healthReference`, `admin`), and no UI path reaches them. Calling them keeper words would keep a count open that no keeper can ever see.

## What that means

- The keeper count is 14 of 22: the rows a keeper can reach. All 14 are fixed, except the two engine lines, below.
- The eight hidden rows keep their ids and their text in `ERROR-MESSAGES-2026-12-21.md`; the page is unchanged. They are labelled "not keeper-facing" here, once, instead of being fixed now.
- If a hidden screen becomes visible, its rows come back into the keeper count on that day. That is the condition to re-open them, and it is the only one.

## Still with Kim

- Row 9 copy, `packages/engine/src/engine/storage/opfsStream.ts:153`, and the engine half of row 18. Both need Kim's words before a fix job can run.
- Rows 15 to 17 need a real screen path before anyone can write better words for them; that path is not a copy job.
