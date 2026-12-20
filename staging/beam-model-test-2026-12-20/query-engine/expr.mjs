// expr.mjs
import { QueryError } from './errors.mjs';

function isNull(v) { return v === null || v === undefined; }

function valuesEqual(a, b) {
  if (isNull(a) || isNull(b)) return a === b; // null === null true? SQL null comparison unknown; for IN/=
  return a === b;
}

function isTruthy(v) {
  if (v === true) return true;
  if (v === false || isNull(v)) return false;
  if (v === 0 || v === '') return false;
  return true;
}

function likeMatch(str, pattern) {
  if (isNull(str) || isNull(pattern)) return null;
  const s = String(str);
  const p = String(pattern);
  let regex = '^';
  for (const c of p) {
    if (c === '%') regex += '.*';
    else if (c === '_') regex += '.';
    else regex += c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
  regex += '$';
  return new RegExp(regex, 'i').test(s);
}

function getColumn(row, name) {
  if (name.indexOf('.') === -1) return row[name];
  const parts = name.split('.');
  let cur = row;
  for (const part of parts) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

export function evalExpr(node, row, allRows) {
  switch (node.type) {
    case 'literal':
      return node.value;
    case 'column':
      return getColumn(row, node.name);
    case 'unary':
      if (node.op === '-') {
        const v = evalExpr(node.expr, row, allRows);
        if (isNull(v)) return null;
        return -v;
      }
      if (node.op === 'NOT') {
        const v = evalExpr(node.expr, row, allRows);
        if (isNull(v)) return null;
        return !isTruthy(v);
      }
      throw new QueryError('EXPR_ERROR', `Unknown unary op ${node.op}`, node.pos ?? 0);
    case 'binary': {
      const op = node.op;
      if (op === 'AND') {
        const l = evalExpr(node.left, row, allRows);
        const r = evalExpr(node.right, row, allRows);
        if (l === false || r === false) return false;
        if (isNull(l) || isNull(r)) return null;
        return true;
      }
      if (op === 'OR') {
        const l = evalExpr(node.left, row, allRows);
        const r = evalExpr(node.right, row, allRows);
        if (l === true || r === true) return true;
        if (isNull(l) || isNull(r)) return null;
        return false;
      }
      if (op === '+' || op === '-' || op === '*' || op === '/') {
        const l = evalExpr(node.left, row, allRows);
        const r = evalExpr(node.right, row, allRows);
        if (isNull(l) || isNull(r)) return null;
        const ln = Number(l); const rn = Number(r);
        if (op === '+') return ln + rn;
        if (op === '-') return ln - rn;
        if (op === '*') return ln * rn;
        if (op === '/') {
          if (rn === 0) return null;
          return ln / rn;
        }
      }
      // comparison
      const l = evalExpr(node.left, row, allRows);
      const r = evalExpr(node.right, row, allRows);
      if (isNull(l) || isNull(r)) return null;
      switch (op) {
        case '=': return valuesEqual(l, r);
        case '!=': return !valuesEqual(l, r);
        case '<': return l < r;
        case '<=': return l <= r;
        case '>': return l > r;
        case '>=': return l >= r;
      }
      throw new QueryError('EXPR_ERROR', `Unknown binary op ${op}`, node.pos ?? 0);
    }
    case 'isNull': {
      const v = evalExpr(node.expr, row, allRows);
      const isN = isNull(v);
      return node.negated ? !isN : isN;
    }
    case 'in': {
      const v = evalExpr(node.expr, row, allRows);
      const vals = node.list.map((e) => evalExpr(e, row, allRows));
      const found = vals.some((x) => valuesEqual(v, x));
      return node.negated ? !found : found;
    }
    case 'like': {
      const v = evalExpr(node.expr, row, allRows);
      const pat = evalExpr(node.pattern, row, allRows);
      const res = likeMatch(v, pat);
      return node.negated ? (res === null ? null : !res) : res;
    }
    case 'func':
      throw new QueryError('EXPR_ERROR', `Function ${node.name} not allowed in expression`, node.pos ?? 0);
    default:
      throw new QueryError('EXPR_ERROR', `Unknown node type ${node.type}`, node.pos ?? 0);
  }
}

export { isTruthy };
export default evalExpr;
