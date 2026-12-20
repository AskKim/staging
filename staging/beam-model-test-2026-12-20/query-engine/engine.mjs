// engine.mjs
import { parse } from './parser.mjs';
import { evalExpr, isTruthy } from './expr.mjs';
import { QueryError } from './errors.mjs';

function rowsOf(table) {
  if (Array.isArray(table)) return table;
  if (table && Array.isArray(table.rows)) return table.rows;
  return [];
}

function unionKeys(rows) {
  const keys = [];
  const seen = new Set();
  for (const r of rows) {
    if (r && typeof r === 'object') {
      for (const k of Object.keys(r)) {
        if (!seen.has(k)) { seen.add(k); keys.push(k); }
      }
    }
  }
  return keys;
}

function computeAgg(node, groupRows) {
  const fn = node.fn;
  if (fn === 'COUNT') {
    if (node.arg === null) return groupRows.length;
    let c = 0;
    for (const r of groupRows) {
      const v = r[node.arg];
      if (v !== null && v !== undefined) c++;
    }
    return c;
  }
  if (fn === 'SUM') {
    let s = 0; let any = false;
    for (const r of groupRows) {
      const v = r[node.arg];
      if (v !== null && v !== undefined) { s += Number(v); any = true; }
    }
    return any ? s : null;
  }
  if (fn === 'MIN') {
    let m = null; let any = false;
    for (const r of groupRows) {
      const v = r[node.arg];
      if (v !== null && v !== undefined) {
        if (!any || v < m) m = v;
        any = true;
      }
    }
    return any ? m : null;
  }
  if (fn === 'MAX') {
    let m = null; let any = false;
    for (const r of groupRows) {
      const v = r[node.arg];
      if (v !== null && v !== undefined) {
        if (!any || v > m) m = v;
        any = true;
      }
    }
    return any ? m : null;
  }
  throw new QueryError('ENGINE_ERROR', `Unknown aggregate ${fn}`, 0);
}

function aggKey(node) {
  return `${node.fn}(${node.arg === null ? '*' : node.arg})`;
}

function projectGroup(ast, groupRows, allRows) {
  const rep = groupRows.length ? groupRows[0] : {};
  const out = {};
  const allKeys = unionKeys(allRows);
  for (const col of ast.columns) {
    if (col.type === 'star') {
      for (const k of allKeys) out[k] = rep[k];
    } else if (col.type === 'column') {
      const key = col.alias || col.name;
      out[key] = rep[col.name];
    } else if (col.type === 'aggregate') {
      const key = col.alias || aggKey(col);
      out[key] = computeAgg(col, groupRows);
    }
  }
  return out;
}

function sortRows(rows, orderBy) {
  if (!orderBy || !orderBy.length) return rows;
  const sorted = rows.slice();
  sorted.sort((a, b) => {
    for (const spec of orderBy) {
      const col = spec.col;
      let va = a[col];
      let vb = b[col];
      // resolve alias? already in row keys
      if (va === undefined) {
        // try case-insensitive key
        const key = Object.keys(a).find((k) => k.toLowerCase() === col.toLowerCase());
        if (key) { va = a[key]; vb = b[key]; }
      }
      if (va === null || va === undefined) {
        if (vb === null || vb === undefined) continue;
        return spec.dir === 'DESC' ? 1 : -1;
      }
      if (vb === null || vb === undefined) {
        return spec.dir === 'DESC' ? -1 : 1;
      }
      let cmp = 0;
      if (typeof va === 'number' && typeof vb === 'number') cmp = va - vb;
      else cmp = String(va).localeCompare(String(vb));
      if (spec.dir === 'DESC') cmp = -cmp;
      if (cmp !== 0) return cmp;
    }
    return 0;
  });
  return sorted;
}

export function execute(ast, table) {
  const allRows = rowsOf(table);
  // filter
  let filtered = allRows;
  if (ast.where) {
    filtered = allRows.filter((r) => isTruthy(evalExpr(ast.where, r, allRows)));
  }
  const hasAgg = ast.columns.some((c) => c.type === 'aggregate');
  const hasGroup = Array.isArray(ast.groupBy) && ast.groupBy.length > 0;

  let resultRows;
  if (!hasAgg && !hasGroup) {
    resultRows = filtered.map((r) => projectGroup(ast, [r], allRows));
  } else {
    let groups;
    if (hasGroup) {
      const map = new Map();
      for (const r of filtered) {
        const key = JSON.stringify(ast.groupBy.map((c) => r[c]));
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(r);
      }
      groups = [...map.values()];
    } else {
      groups = [filtered];
    }
    resultRows = groups.map((g) => projectGroup(ast, g, allRows));
  }

  resultRows = sortRows(resultRows, ast.orderBy);
  if (ast.offset != null) resultRows = resultRows.slice(ast.offset);
  if (ast.limit != null) resultRows = resultRows.slice(0, ast.limit);
  return resultRows;
}

export function runQueryOnTable(table, sql) {
  const ast = parse(sql);
  return execute(ast, table);
}
