#!/usr/bin/env node
// Scrubber and check for the recovery logs.
//   node logs/check.mjs logs/bo/2026-W51.md     one file
//   node logs/check.mjs logs                    every week file under logs/*/
//   node logs/check.mjs --clean [--write] <file|dir>   scrub a hand-written file: hits become [removed]
// Fails loud, and never prints the secret itself: only the rule and the line number.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const cleanMode = args.includes('--clean');
const writeMode = args.includes('--write');
const target = args.find((a) => !a.startsWith('--'));
if (!target) {
  console.error('usage: node logs/check.mjs logs/<assistant>/<YYYY-Www>.md   or   node logs/check.mjs logs');
  console.error('       add --clean [--write] to scrub a hand-written file in place');
  process.exit(2);
}

function weekFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    if (/^\d{4}-W\d{2}\.md$/.test(name)) out.push(path.join(dir, name));
  }
  return out.sort();
}

let files;
if (fs.statSync(target).isDirectory()) {
  files = [];
  for (const name of fs.readdirSync(target)) {
    if (name === 'node_modules' || name.startsWith('.')) continue;
    const sub = path.join(target, name);
    if (fs.statSync(sub).isDirectory()) files.push(...weekFiles(sub));
  }
  if (files.length === 0) {
    console.error(`[logs:check] FAIL — no week files found under ${target}`);
    process.exit(1);
  }
} else {
  files = [target];
}

function isoWeek(dateStr) {
  const d = new Date(dateStr + 'T12:00:00Z');
  if (Number.isNaN(d.getTime())) return null;
  const day = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - day + 3);
  const year = d.getUTCFullYear();
  const first = new Date(Date.UTC(year, 0, 4));
  const fday = (first.getUTCDay() + 6) % 7;
  first.setUTCDate(first.getUTCDate() - fday + 3);
  const week = 1 + Math.round((d - first) / (7 * 86400000));
  return `${year}-W${String(week).padStart(2, '0')}`;
}

// Things that must never appear in a public log. Each rule has a name for the report;
// matches are never echoed.
const rules = [
  ['private key block', /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/g],
  ['GitHub token', /\bgh[pousr]_[A-Za-z0-9]{20,}\b/g],
  ['GitHub fine-grained token', /\bgithub_pat_[A-Za-z0-9_]{20,}\b/g],
  ['API key (sk-)', /\bsk-[A-Za-z0-9_-]{20,}\b/g],
  ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/g],
  ['Slack token', /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/g],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/g],
  ['bearer token', /\bBearer\s+[A-Za-z0-9._~+/-]{12,}=*/g],
  ['long hex string', /\b[A-Fa-f0-9]{64,}\b/g],
  ['long token-like string', /\b[A-Za-z0-9_-]{80,}\b/g],
  ['password or secret value', /\b(?:password|passwd|passcode|passphrase|secret|api[ _-]?key|access[ _-]?token|auth[ _-]?token|private[ _-]?key)\b\s*(?:is|=|:)\s*["']?[^\s"'`]{4,}/gi],
];

// Scrub a hand-written file: every hit becomes [removed]. Only with --clean.
if (cleanMode) {
  const emailPattern = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
  for (const file of files) {
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    let hits = 0;
    const out = lines.map((line, i) => {
      let next = line.replace(emailPattern, (m) => {
        if (m.endsWith('@users.noreply.github.com')) return m;
        hits++;
        console.log(`[logs:scrub] ${file}: line ${i + 1}: removed email address`);
        return '[removed]';
      });
      for (const [name, pattern] of rules) {
        pattern.lastIndex = 0;
        next = next.replace(pattern, () => {
          hits++;
          console.log(`[logs:scrub] ${file}: line ${i + 1}: removed ${name}`);
          return '[removed]';
        });
      }
      return next;
    });
    if (hits === 0) {
      console.log(`[logs:scrub] ${file}: nothing to remove.`);
    } else if (writeMode) {
      fs.writeFileSync(file, out.join('\n'));
      console.log(`[logs:scrub] ${file}: ${hits} item(s) replaced with [removed]. Run the check again.`);
    } else {
      console.log(`[logs:scrub] ${file}: ${hits} item(s) found. Dry run only; add --write to scrub the file.`);
    }
  }
  process.exit(0);
}

let failed = false;
for (const file of files) {
  const base = path.basename(file);
  const problems = [];
  const m = /^(\d{4})-W(\d{2})\.md$/.exec(base);
  if (!m) {
    problems.push('file name must be YYYY-Www.md');
  } else {
    const text = fs.readFileSync(file, 'utf8');
    const wantedWeek = `${m[1]}-W${m[2]}`;
    const dates = [...text.matchAll(/^##\s+(\d{4}-\d{2}-\d{2})\b/gm)].map((x) => x[1]);
    if (dates.length === 0) problems.push('no dated entry heading (## YYYY-MM-DD) found');
    for (const date of dates) {
      const week = isoWeek(date);
      if (week !== wantedWeek) problems.push(`entry ${date} is in ${week}, not ${wantedWeek}`);
    }

    const lines = text.split('\n');
    lines.forEach((line, i) => {
      const emails = [...line.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)]
        .map((x) => x[0])
        .filter((email) => !email.endsWith('@users.noreply.github.com'));
      if (emails.length > 0) problems.push(`line ${i + 1}: email address not allowed`);
      for (const [name, pattern] of rules) {
        pattern.lastIndex = 0;
        if (pattern.test(line)) problems.push(`line ${i + 1}: ${name} not allowed`);
      }
    });
  }

  if (problems.length > 0) {
    failed = true;
    for (const problem of problems) console.error(`[logs:check] FAIL — ${file}: ${problem}`);
  } else {
    const week = m ? `${m[1]}-W${m[2]}` : '?';
    console.log(`[logs:check] PASS — ${file} is in ${week} and clean.`);
  }
}
if (failed) {
  console.error('[logs:check] Do not commit this. Remove the secret from the entry, then run the check again.');
  process.exit(1);
}
