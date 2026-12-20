# Status

Built and pushed. All 25 tests pass with `node --test query-engine/`.

## Works
- Lexer, parser, expression evaluator, engine, index, errors, README.
- SELECT *, columns, aliases, COUNT/SUM/MIN/MAX with GROUP BY.
- WHERE with comparisons, AND/OR/NOT, IS NULL, IN, LIKE, arithmetic.
- ORDER BY, LIMIT, OFFSET.
- runQuery(table, sql) and runMany(tables, sql).

## Tested
- 25 tests in query-engine.test.mjs, all pass.

## Left
- None known. Division by zero returns null.
