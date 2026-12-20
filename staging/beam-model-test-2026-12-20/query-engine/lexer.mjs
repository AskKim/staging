// lexer.mjs
import { QueryError } from './errors.mjs';

const KEYWORDS = new Set([
  'SELECT','FROM','WHERE','ORDER','BY','ASC','DESC','LIMIT','OFFSET',
  'AND','OR','NOT','IS','NULL','IN','LIKE','GROUP','AS','COUNT','SUM','MIN','MAX',
]);

export function tokenize(input) {
  const s = String(input);
  const tokens = [];
  let i = 0;
  const n = s.length;
  while (i < n) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    const start = i;
    // string (single quotes)
    if (ch === "'") {
      let str = '';
      i++; // opening
      while (i < n) {
        if (s[i] === "'") {
          if (s[i+1] === "'") { str += "'"; i += 2; continue; }
          i++; break;
        }
        str += s[i]; i++;
      }
      if (i > n) throw new QueryError('LEXER_ERROR', 'Unterminated string', start);
      tokens.push({ type: 'string', value: str, pos: start });
      continue;
    }
    // number
    if (/[0-9]/.test(ch) || (ch === '.' && i+1 < n && /[0-9]/.test(s[i+1]))) {
      let num = '';
      while (i < n && /[0-9.]/.test(s[i])) { num += s[i]; i++; }
      // exponent
      if (i < n && (s[i] === 'e' || s[i] === 'E')) {
        num += s[i]; i++;
        if (i < n && (s[i] === '+' || s[i] === '-')) { num += s[i]; i++; }
        while (i < n && /[0-9]/.test(s[i])) { num += s[i]; i++; }
      }
      if (!/^[0-9]*\.?[0-9]+([eE][+-]?[0-9]+)?$/.test(num) && !/^[0-9]+\.?[0-9]*([eE][+-]?[0-9]+)?$/.test(num)) {
        throw new QueryError('LEXER_ERROR', 'Bad number', start);
      }
      tokens.push({ type: 'number', value: Number(num), pos: start });
      continue;
    }
    // identifier / keyword
    if (/[A-Za-z_]/.test(ch)) {
      let ident = '';
      while (i < n && /[A-Za-z0-9_]/.test(s[i])) { ident += s[i]; i++; }
      const up = ident.toUpperCase();
      if (KEYWORDS.has(up)) {
        tokens.push({ type: 'keyword', value: up, pos: start });
      } else {
        tokens.push({ type: 'identifier', value: ident, pos: start });
      }
      continue;
    }
    // operators
    const two = s.slice(i, i+2);
    if (['!=','<=','>=','<>'].includes(two)) {
      tokens.push({ type: 'operator', value: two === '<>' ? '!=' : two, pos: start });
      i += 2; continue;
    }
    if (ch === '*') {
      tokens.push({ type: 'star', value: '*', pos: start });
      i++; continue;
    }
    if ('=<>+-/'.includes(ch)) {
      tokens.push({ type: 'operator', value: ch, pos: start });
      i++; continue;
    }
    // punctuation
    if ('(),'.includes(ch)) {
      tokens.push({ type: 'punct', value: ch, pos: start });
      i++; continue;
    }
    // star handled as operator? treat as punct-ish
    if (ch === '*') {
      tokens.push({ type: 'star', value: '*', pos: start });
      i++; continue;
    }
    if (ch === '.') {
      tokens.push({ type: 'punct', value: '.', pos: start });
      i++; continue;
    }
    throw new QueryError('LEXER_ERROR', `Unexpected character ${JSON.stringify(ch)}`, start);
  }
  tokens.push({ type: 'eof', value: null, pos: n });
  return tokens;
}
