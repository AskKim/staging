// index.mjs
import { parse } from './parser.mjs';
import { execute } from './engine.mjs';

export function runQuery(table, sql) {
  const ast = parse(sql);
  return execute(ast, table);
}

export function runMany(tables, sql) {
  if (Array.isArray(tables)) {
    return tables.map((t) => runQuery(t, sql));
  }
  if (tables && typeof tables === 'object') {
    const out = {};
    for (const key of Object.keys(tables)) {
      out[key] = runQuery(tables[key], sql);
    }
    return out;
  }
  return [];
}

export { parse } from './parser.mjs';
export { execute } from './engine.mjs';
export { tokenize } from './lexer.mjs';
export { evalExpr } from './expr.mjs';
export * from './errors.mjs';
