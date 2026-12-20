# Query engine

A dependency-free SQL subset query engine for JavaScript (Node 24, plain ESM `.mjs`, no packages).

## Run the tests

```sh
node --test query-engine/
```

## Supported grammar

```
SELECT <columns> FROM <table>
  [WHERE <expr>]
  [GROUP BY <col> [, ...]]
  [ORDER BY <col> [ASC|DESC] [, ...]]
  [LIMIT <n>]
  [OFFSET <n>]
```

Columns: `*`, column names, `col AS alias`, `COUNT(*)`, `SUM(col)`, `MIN(col)`, `MAX(col)`.

Expressions: `=`, `!=`, `<`, `<=`, `>`, `>=`, `AND`, `OR`, `NOT`, parentheses, `IS NULL`, `IN (...)`, `LIKE` (`%`, `_`), arithmetic `+ - * /`.

## Does not support

- `JOIN`, `DISTINCT`, `HAVING`, subqueries, `CREATE`/`INSERT`/`UPDATE`/`DELETE`.
- `BETWEEN`, `CASE`, window functions, date functions.
- Multi-table queries inside one SQL string (use `runMany`).
