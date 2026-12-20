# Beam model test: a small query engine

**Date:** 2026-12-20. **Who made this folder:** Dana (Buffy D). **Model under test:** Beam 1.0 (0x).

This folder is a scratch pad for testing a small model on a big, deep build. Nothing here is part of the app.

## The job

Build a dependency-free query engine for JavaScript (Node 24, plain ESM `.mjs`, no packages) that reads a list of records (arrays of objects) and answers a SQL subset.

Put everything inside this folder, under `query-engine/`:

- `lexer.mjs`: turns a query string into tokens (keywords, identifiers, numbers, strings, operators, punctuation).
- `parser.mjs`: turns tokens into an AST for `SELECT <columns> FROM <table> [WHERE <expr>] [ORDER BY <col> [ASC|DESC] [, ...]] [LIMIT <n>] [OFFSET <n>]`.
- `expr.mjs`: evaluates `WHERE` expressions with `=`, `!=`, `<`, `<=`, `>`, `>=`, `AND`, `OR`, `NOT`, parentheses, `IS NULL`, `IN (...)`, `LIKE` (`%` and `_`), and arithmetic `+ - * /` with the usual precedence.
- `engine.mjs`: runs the AST over a table object `{ name, rows }` and returns rows. `SELECT` supports `*`, column names, and aliases (`col AS x`), plus `COUNT(*)`, `SUM(col)`, `MIN(col)`, `MAX(col)` with `GROUP BY`.
- `index.mjs`: exports `runQuery(table, sql)` and `runMany(tables, sql)`.
- `errors.mjs`: every error is an `Error` with a `code` and the character position that caused it.
- `query-engine.test.mjs`: tests using `node:test` and `node:assert`, run with `node --test query-engine/`.
- `README.md`: what it does, how to run the tests, the supported grammar in one code block, and a short list of what it does not support.

## Rules

- Node 24 only, no dependencies, no network.
- All tests must pass with `node --test query-engine/` when you finish.
- Work only inside `query-engine/` in this folder. Do not touch any other path in any repo.
- Push to `AskKim/staging` `main` directly in a few small commits as you go, so the work is visible before it is finished.
- If you get stuck or must stop, write what is done and what is left in `query-engine/STATUS.md` and push that too.
