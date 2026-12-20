# Row closed: IMPORT-RECEIPT-TOTAL-1

Closed 2026-12-20 16:45 CST. Landed on `AskKim/A3-5` `main` at merge `525f7ff4f` (commit `69c55e53b`).

The walk picture that made this row clear: `walk24-messy-herd.csv` had 7 data lines. 5 imported, 1 was skipped for no name or tag, 1 was refused for 10 cells in a 9-column file. The receipt counted only the parsed rows, so the keeper read `5 animal rows from a 6-row file` and `Left out: 1 row`, and the refused row was in neither number.

Fix: one plain line, `Refused: 1 row — not in the 6-row file total above (named in the preview warning).` Counts unchanged, no import behaviour changed.

Note for next time: my first brief to the chat compressed this and cost 30 minutes of churn. The second brief carried the 7-line picture and the row landed in 2 minutes.
