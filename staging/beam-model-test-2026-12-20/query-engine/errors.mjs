// errors.mjs
export class QueryError extends Error {
  constructor(code, message, pos) {
    super(message);
    this.name = 'QueryError';
    this.code = code;
    this.pos = pos;
  }
}

export function makeError(code, message, pos) {
  return new QueryError(code, message, pos);
}
