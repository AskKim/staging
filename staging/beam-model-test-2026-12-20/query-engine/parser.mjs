// parser.mjs
import { tokenize } from './lexer.mjs';
import { QueryError } from './errors.mjs';

function P(tokens) { return { tokens, i: 0 }; }
function peek(p) { return p.tokens[p.i]; }
function advance(p) { return p.tokens[p.i++]; }
function expect(p, type, value) {
  const t = peek(p);
  if (type && t.type !== type) throw new QueryError('PARSE_ERROR', `Expected ${type} but got ${t.type}`, t.pos);
  if (value !== undefined && t.value !== value) throw new QueryError('PARSE_ERROR', `Expected ${value} but got ${t.value}`, t.pos);
  return advance(p);
}
function isKw(p, v) { const t = peek(p); return t.type === 'keyword' && t.value === v; }

const AGG = new Set(['COUNT','SUM','MIN','MAX']);

function parse(sql) {
  const tokens = tokenize(sql);
  const p = P(tokens);
  const stmt = parseSelect(p);
  if (peek(p).type !== 'eof') throw new QueryError('PARSE_ERROR', 'Unexpected trailing tokens', peek(p).pos);
  return stmt;
}

function parseSelect(p) {
  expect(p, 'keyword', 'SELECT');
  const columns = parseColumnList(p);
  expect(p, 'keyword', 'FROM');
  const tableToken = peek(p);
  if (tableToken.type !== 'identifier' && tableToken.type !== 'string') throw new QueryError('PARSE_ERROR', 'Expected table name', tableToken.pos);
  const from = String(advance(p).value);
  let where = null;
  if (isKw(p, 'WHERE')) { advance(p); where = parseExpr(p); }
  let groupBy = null;
  if (isKw(p, 'GROUP')) {
    advance(p); expect(p, 'keyword', 'BY');
    groupBy = [];
    groupBy.push(parseColumnRefName(p));
    while (peek(p).value === ',') { advance(p); groupBy.push(parseColumnRefName(p)); }
  }
  let orderBy = null;
  if (isKw(p, 'ORDER')) {
    advance(p); expect(p, 'keyword', 'BY');
    orderBy = [];
    orderBy.push(parseOrderItem(p));
    while (peek(p).value === ',') { advance(p); orderBy.push(parseOrderItem(p)); }
  }
  let limit = null;
  if (isKw(p, 'LIMIT')) { advance(p); const t = peek(p); if (t.type !== 'number') throw new QueryError('PARSE_ERROR', 'Expected number after LIMIT', t.pos); limit = advance(p).value; }
  let offset = null;
  if (isKw(p, 'OFFSET')) { advance(p); const t = peek(p); if (t.type !== 'number') throw new QueryError('PARSE_ERROR', 'Expected number after OFFSET', t.pos); offset = advance(p).value; }
  return { type: 'Select', columns, from, where, groupBy, orderBy, limit, offset };
}

function parseColumnList(p) {
  const cols = [parseSelectItem(p)];
  while (peek(p).value === ',') { advance(p); cols.push(parseSelectItem(p)); }
  return cols;
}

function parseOrderItem(p) {
  const col = parseColumnRefName(p);
  let dir = 'ASC';
  if (isKw(p, 'ASC')) { advance(p); dir = 'ASC'; }
  else if (isKw(p, 'DESC')) { advance(p); dir = 'DESC'; }
  return { col, dir };
}

function parseColumnRefName(p) {
  const t = peek(p);
  if (t.type !== 'identifier') throw new QueryError('PARSE_ERROR', 'Expected column name', t.pos);
  let name = advance(p).value;
  while (peek(p).value === '.') {
    advance(p);
    const t2 = peek(p);
    if (t2.type !== 'identifier') throw new QueryError('PARSE_ERROR', 'Expected identifier after .', t2.pos);
    name += '.' + advance(p).value;
  }
  return name;
}

function parseSelectItem(p) {
  const t = peek(p);
  // aggregate
  if ((t.type === 'identifier' || t.type === 'keyword') && AGG.has(t.value.toUpperCase()) && p.tokens[p.i+1] && p.tokens[p.i+1].value === '(') {
    const fn = advance(p).value.toUpperCase();
    expect(p, 'punct', '(');
    let arg = null;
    if (peek(p).type === 'star') { advance(p); arg = null; }
    else { arg = parseColumnRefName(p); }
    expect(p, 'punct', ')');
    const node = { type: 'aggregate', fn, arg };
    applyAlias(p, node);
    return node;
  }
  if (peek(p).type === 'star') {
    advance(p);
    const node = { type: 'star' };
    applyAlias(p, node);
    return node;
  }
  // column (could be dotted)
  const name = parseColumnRefName(p);
  const node = { type: 'column', name };
  applyAlias(p, node);
  return node;
}

function applyAlias(p, node) {
  if (isKw(p, 'AS')) {
    advance(p);
    const t = peek(p);
    if (t.type !== 'identifier') throw new QueryError('PARSE_ERROR', 'Expected alias name', t.pos);
    node.alias = advance(p).value;
  } else if (peek(p).type === 'identifier' && !isClauseStart(peek(p)) && !isCommaOrPunct(peek(p))) {
    // implicit alias: only if next token is not a clause keyword / comma
    node.alias = advance(p).value;
  }
}

function isClauseStart(t) {
  return t.type === 'keyword' && ['FROM','WHERE','GROUP','ORDER','LIMIT','OFFSET'].includes(t.value);
}
function isCommaOrPunct(t) {
  return t.value === ',' || t.value === ')' || t.value === '(';
}

// Expression parsing
function parseExpr(p) { return parseOr(p); }
function parseOr(p) {
  let left = parseAnd(p);
  while (isKw(p, 'OR')) { advance(p); const right = parseAnd(p); left = { type: 'binary', op: 'OR', left, right }; }
  return left;
}
function parseAnd(p) {
  let left = parseNot(p);
  while (isKw(p, 'AND')) { advance(p); const right = parseNot(p); left = { type: 'binary', op: 'AND', left, right }; }
  return left;
}
function parseNot(p) {
  if (isKw(p, 'NOT')) {
    advance(p);
    // NOT IN / NOT LIKE / NOT IS handled at comparison level? handle NOT before comparison here by wrapping
    const operand = parseNot(p);
    return { type: 'unary', op: 'NOT', expr: operand };
  }
  return parseComparison(p);
}

function parseComparison(p) {
  const left = parseAddSub(p);
  const t = peek(p);
  // IS [NOT] NULL
  if (isKw(p, 'IS')) {
    advance(p);
    let neg = false;
    if (isKw(p, 'NOT')) { neg = true; advance(p); }
    expect(p, 'keyword', 'NULL');
    return { type: 'isNull', expr: left, negated: neg };
  }
  // IN
  if (isKw(p, 'IN')) {
    advance(p);
    expect(p, 'punct', '(');
    const list = parseExprList(p);
    expect(p, 'punct', ')');
    return { type: 'in', expr: left, list, negated: false };
  }
  // NOT IN / NOT LIKE
  if (isKw(p, 'NOT')) {
    // lookahead
    if (p.tokens[p.i+1] && p.tokens[p.i+1].value === 'IN') {
      advance(p); advance(p);
      expect(p, 'punct', '(');
      const list = parseExprList(p);
      expect(p, 'punct', ')');
      return { type: 'in', expr: left, list, negated: true };
    }
    if (p.tokens[p.i+1] && p.tokens[p.i+1].value === 'LIKE') {
      advance(p); advance(p);
      const pat = parseAddSub(p);
      return { type: 'like', expr: left, pattern: pat, negated: true };
    }
  }
  if (isKw(p, 'LIKE')) {
    advance(p);
    const pat = parseAddSub(p);
    return { type: 'like', expr: left, pattern: pat, negated: false };
  }
  // comparison operators
  if (t.type === 'operator' && ['=','!=','<','<=','>','>='].includes(t.value)) {
    const op = advance(p).value;
    const right = parseAddSub(p);
    return { type: 'binary', op, left, right };
  }
  return left;
}

function parseAddSub(p) {
  let left = parseMulDiv(p);
  while (peek(p).type === 'operator' && (peek(p).value === '+' || peek(p).value === '-')) {
    const op = advance(p).value;
    const right = parseMulDiv(p);
    left = { type: 'binary', op, left, right };
  }
  return left;
}
function parseMulDiv(p) {
  let left = parseUnary(p);
  while ((peek(p).type === 'star' || (peek(p).type === 'operator' && peek(p).value === '/'))) {
    const op = advance(p).value;
    const right = parseUnary(p);
    left = { type: 'binary', op, left, right };
  }
  return left;
}
function parseUnary(p) {
  if (peek(p).type === 'operator' && peek(p).value === '-') {
    advance(p);
    return { type: 'unary', op: '-', expr: parseUnary(p) };
  }
  if (isKw(p, 'NOT')) {
    // already handled mostly; support here too
    advance(p);
    return { type: 'unary', op: 'NOT', expr: parseUnary(p) };
  }
  return parsePrimary(p);
}
function parsePrimary(p) {
  const t = peek(p);
  if (t.type === 'number') { advance(p); return { type: 'literal', value: t.value }; }
  if (t.type === 'string') { advance(p); return { type: 'literal', value: t.value }; }
  if (t.type === 'keyword' && t.value === 'NULL') { advance(p); return { type: 'literal', value: null }; }
  if (t.type === 'punct' && t.value === '(') {
    advance(p);
    const e = parseExpr(p);
    expect(p, 'punct', ')');
    return e;
  }
  if (t.type === 'identifier') {
    // function call?
    if (p.tokens[p.i+1] && p.tokens[p.i+1].value === '(') {
      const fn = advance(p).value.toUpperCase();
      expect(p, 'punct', '(');
      const args = [];
      if (peek(p).value !== ')') {
        args.push(parseExpr(p));
        while (peek(p).value === ',') { advance(p); args.push(parseExpr(p)); }
      }
      expect(p, 'punct', ')');
      return { type: 'func', name: fn, args };
    }
    const name = parseColumnRefName(p);
    return { type: 'column', name };
  }
  throw new QueryError('PARSE_ERROR', `Unexpected token ${JSON.stringify(t.value)}`, t.pos);
}

function parseExprList(p) {
  const list = [parseExpr(p)];
  while (peek(p).value === ',') { advance(p); list.push(parseExpr(p)); }
  return list;
}

export { parse };
export default parse;
