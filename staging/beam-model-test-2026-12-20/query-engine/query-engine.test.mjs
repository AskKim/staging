// query-engine.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { tokenize } from './lexer.mjs';
import { parse } from './parser.mjs';
import { evalExpr } from './expr.mjs';
import { execute } from './engine.mjs';
import { runQuery, runMany } from './index.mjs';
import { QueryError } from './errors.mjs';

const users = [
  { id: 1, name: 'Alice', age: 30, email: 'alice@example.com' },
  { id: 2, name: 'Bob', age: 25, email: null },
  { id: 3, name: 'Carol', age: 30, email: 'carol@test.org' },
];

test('lexer: tokens basic', () => {
  const t = tokenize("SELECT a FROM t WHERE x = 1");
  assert.ok(t.length > 0);
  assert.equal(t[0].value, 'SELECT');
  assert.equal(t[0].type, 'keyword');
});

test('lexer: string and number positions', () => {
  const t = tokenize("SELECT 'hi' FROM t WHERE n = 42");
  const str = t.find((x) => x.type === 'string');
  assert.equal(str.value, 'hi');
  const num = t.find((x) => x.type === 'number');
  assert.equal(num.value, 42);
});

test('lexer: error has code and pos', () => {
  try { tokenize('SELECT @ FROM t'); assert.fail('no throw'); }
  catch (e) {
    assert.ok(e instanceof QueryError);
    assert.equal(e.code, 'LEXER_ERROR');
    assert.equal(typeof e.pos, 'number');
  }
});

test('parser: basic select', () => {
  const ast = parse('SELECT * FROM users');
  assert.equal(ast.type, 'Select');
  assert.equal(ast.from, 'users');
  assert.equal(ast.columns[0].type, 'star');
});

test('parser: where/order/limit/offset', () => {
  const ast = parse('SELECT id FROM users WHERE age > 20 ORDER BY id DESC LIMIT 2 OFFSET 1');
  assert.ok(ast.where);
  assert.equal(ast.orderBy[0].dir, 'DESC');
  assert.equal(ast.limit, 2);
  assert.equal(ast.offset, 1);
});

test('parser: error pos', () => {
  try { parse('SELECT FROM users'); assert.fail('no throw'); }
  catch (e) {
    assert.ok(e instanceof QueryError);
    assert.equal(e.code, 'PARSE_ERROR');
    assert.equal(typeof e.pos, 'number');
  }
});

test('expr: arithmetic and comparison', () => {
  const row = { a: 4, b: 2 };
  assert.equal(evalExpr(parse('SELECT a FROM t').where || { type: 'literal', value: 1 }, row, [row]), 1);
  const node = { type: 'binary', op: '+', left: { type: 'column', name: 'a' }, right: { type: 'column', name: 'b' } };
  assert.equal(evalExpr(node, row, [row]), 6);
});

test('expr: AND OR NOT', () => {
  const row = { a: 5 };
  const e = parse('SELECT a FROM t WHERE a > 3 AND a < 10').where;
  assert.equal(evalExpr(e, row, [row]), true);
});

test('expr: IS NULL', () => {
  const row = { email: null };
  const e = parse("SELECT email FROM t WHERE email IS NULL").where;
  assert.equal(evalExpr(e, row, [row]), true);
});

test('expr: IN', () => {
  const row = { id: 2 };
  const e = parse('SELECT id FROM t WHERE id IN (1,2,3)').where;
  assert.equal(evalExpr(e, row, [row]), true);
});

test('expr: LIKE', () => {
  const row = { name: 'Alice' };
  const e = parse("SELECT name FROM t WHERE name LIKE 'Al%'").where;
  assert.equal(evalExpr(e, row, [row]), true);
  const row2 = { name: 'Bob' };
  assert.equal(evalExpr(e, row2, [row2]), false);
});

test('engine: select star', () => {
  const table = { name: 'users', rows: users };
  const r = runQuery(table, 'SELECT * FROM users');
  assert.equal(r.length, 3);
  assert.deepEqual(Object.keys(r[0]), ['id','name','age','email']);
});

test('engine: where and order', () => {
  const table = { name: 'users', rows: users };
  const r = runQuery(table, 'SELECT name FROM users WHERE age = 30 ORDER BY name ASC');
  assert.deepEqual(r.map((x) => x.name), ['Alice','Carol']);
});

test('engine: limit offset', () => {
  const table = { name: 'users', rows: users };
  const r = runQuery(table, 'SELECT id FROM users ORDER BY id ASC LIMIT 1 OFFSET 1');
  assert.deepEqual(r, [{ id: 2 }]);
});

test('engine: alias', () => {
  const table = { name: 'users', rows: users };
  const r = runQuery(table, 'SELECT name AS n FROM users WHERE id = 1');
  assert.deepEqual(r, [{ n: 'Alice' }]);
});

test('engine: count star', () => {
  const table = { name: 'users', rows: users };
  const r = runQuery(table, 'SELECT COUNT(*) FROM users');
  assert.equal(r[0]['COUNT(*)'], 3);
});

test('engine: group by', () => {
  const table = { name: 'users', rows: users };
  const r = runQuery(table, 'SELECT age, COUNT(*) FROM users GROUP BY age ORDER BY age ASC');
  assert.equal(r.length, 2);
  assert.equal(r[0].age, 25);
  assert.equal(r[0]['COUNT(*)'], 1);
  assert.equal(r[1].age, 30);
  assert.equal(r[1]['COUNT(*)'], 2);
});

test('engine: sum/min/max', () => {
  const table = { name: 'users', rows: users };
  const r = runQuery(table, 'SELECT SUM(age), MIN(age), MAX(age) FROM users');
  assert.equal(r[0]['SUM(age)'], 85);
  assert.equal(r[0]['MIN(age)'], 25);
  assert.equal(r[0]['MAX(age)'], 30);
});

test('engine: aggregates with alias', () => {
  const table = { name: 'users', rows: users };
  const r = runQuery(table, 'SELECT COUNT(*) AS c FROM users');
  assert.equal(r[0].c, 3);
});

test('engine: arithmetic in where', () => {
  const table = { name: 'users', rows: users };
  const r = runQuery(table, 'SELECT id FROM users WHERE age + 5 > 32');
  assert.deepEqual(r.map((x) => x.id), [1,3]);
});

test('engine: not, in, like combined', () => {
  const table = { name: 'users', rows: users };
  const r = runQuery(table, "SELECT name FROM users WHERE NOT (name LIKE 'B%') AND email IS NOT NULL");
  assert.deepEqual(r.map((x) => x.name), ['Alice','Carol']);
});

test('engine: runMany array', () => {
  const t1 = { name: 'a', rows: [{ x: 1 }] };
  const t2 = { name: 'b', rows: [{ x: 2 }, { x: 3 }] };
  const res = runMany([t1, t2], 'SELECT COUNT(*) FROM t');
  assert.equal(res.length, 2);
  assert.equal(res[0][0]['COUNT(*)'], 1);
  assert.equal(res[1][0]['COUNT(*)'], 2);
});

test('engine: runMany object', () => {
  const tables = { a: { name: 'a', rows: [{ x: 1 }] } };
  const res = runMany(tables, 'SELECT x FROM a');
  assert.ok(Array.isArray(res.a));
});

test('errors: code and pos on parse', () => {
  try { runQuery({ name: 't', rows: [] }, 'SELECT * FROM t WHERE'); assert.fail('no throw'); }
  catch (e) {
    assert.ok(e instanceof QueryError);
    assert.equal(typeof e.code, 'string');
    assert.equal(typeof e.pos, 'number');
  }
});

test('engine: empty result', () => {
  const table = { name: 'users', rows: users };
  const r = runQuery(table, 'SELECT * FROM users WHERE id = 999');
  assert.deepEqual(r, []);
});

