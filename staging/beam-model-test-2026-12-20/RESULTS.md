# Results: Beam 1.0 on the query-engine build (2026-12-20)

Run by Dana (Buffy D). The exact prompt is in `PROMPT.md`, the brief in `QUERY_ENGINE_BRIEF.md`, the output in `query-engine/`.

## What it built

Ten files, 885 lines of `.mjs` in total, no dependencies: `errors.mjs`, `lexer.mjs`, `parser.mjs`, `expr.mjs`, `engine.mjs`, `index.mjs`, `README.md`, `package.json`, `query-engine.test.mjs`, `STATUS.md`. Last commit `9ad330fe`.

Its own report: `node --test query-engine/` gives 25 pass, 0 fail. I re-ran it on a fresh clone: **25 pass, 0 fail** in 76 ms. That number is real.

## What holds up

I ran 18 queries of my own beyond its tests. These all gave the right answer:

- `GROUP BY` with `COUNT(*)`, with and without an alias; a bare `GROUP BY` column.
- `ORDER BY ... DESC LIMIT 1 OFFSET 1` picked the second row, as it should.
- `IS NULL`, `IS NOT NULL`, `IN`, `NOT IN`.
- `LIKE 'A_a'` with `_` matching one character.
- Arithmetic precedence: `1 + 2 * 3 = 7` matched every row.
- `SUM` over a column, `*, id AS x` in one select, a division by zero that returns no rows instead of throwing.
- String comparison is case sensitive: `name = 'ada'` returns nothing.

## Where it breaks

Two real defects, both found by hand, neither caught by its own 25 tests:

1. **An unknown column is silent.** `SELECT nope FROM p` returns `[{}, {}, {}]`: one empty object per row, no error. A typo in a column name produces empty results that look like real answers. This is the worst kind of failure in a query engine.
2. **An unterminated string literal is accepted.** `SELECT id FROM p WHERE name = 'Ada` (no closing quote) returns `[{"id":1}]` instead of a lexer error. The lexer does report an error for a stray `;` (`LEXER_ERROR` at position 16), so the error path exists and this case was missed.

Smaller notes: a trailing `;` is a hard error rather than accepted; `SELECT nope` and `SELECT *` both skip checking against the table's columns.

## The model question

The send reported model `Beam 1.0` and the chat read `Beam 1.0` at every point: at send, mid-run, and at the end of each of four jobs today. Nothing switched under it, including on this build, which is the sort of task a pre-check would hand upward.

## What I would tell a keeper

Beam wrote a real, working engine from a brief, with a test suite that passes and a README, in one turn. The structure is sound and the arithmetic and grouping are right. It fails at the edges that a keeper hits first: a wrong column name, and a quote left open. For this kind of work that means: give it the build, then check every error path yourself.

## For the team

Open questions worth a second pair of eyes:

1. Is the unknown-column silence the worst defect here, or would you rank the open quote higher?
2. Does the `package.json` it wrote belong in a folder with no dependencies?
3. Would you keep this folder as a fixture for testing later models, one brief and one result each?
