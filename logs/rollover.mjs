#!/usr/bin/env node
// Weekly rollover of the recovery logs in AskKim/staging.
// Run by .github/workflows/logs-rollover.yml every Monday, or by hand:
//   node logs/rollover.mjs            (writes and deletes)
//   node logs/rollover.mjs --dry      (prints only)
// For every folder under logs/ (any name; new teammates need no edit here):
//   - create logs/<name>/<this ISO week>.md with the sanitize header if missing
//   - keep the four newest week files (YYYY-Www.md), delete older ones
// Never touches file content, never touches files not named YYYY-Www.md.
import fs from 'node:fs';
import path from 'node:path';

const root = 'logs';
const dry = process.argv.includes('--dry');
const tz = 'America/Chicago';
const WEEK_FILE = /^(\d{4})-W(\d{2})\.md$/;

function dateInTz(date, zone) {
  const p = new Intl.DateTimeFormat('en-CA', {
    timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(date).reduce((a, x) => ((a[x.type] = x.value), a), {});
  return `${p.year}-${p.month}-${p.day}`;
}

function isoWeek(dateStr) {
  const d = new Date(dateStr + 'T12:00:00Z');
  const day = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - day + 3);
  const year = d.getUTCFullYear();
  const first = new Date(Date.UTC(year, 0, 4));
  const fday = (first.getUTCDay() + 6) % 7;
  first.setUTCDate(first.getUTCDate() - fday + 3);
  const week = 1 + Math.round((d - first) / (7 * 86400000));
  return `${year}-W${String(week).padStart(2, '0')}`;
}

function header(name, week) {
  return [
    '> **SANITIZE FIRST — `AskKim/staging` is public.** No keys, no email addresses (the GitHub noreply',
    '> address is the only one allowed), no passwords or tokens, no private keeper data. Strip or',
    '> paraphrase before you append. When unsure, leave it out.',
    '',
    `# Recovery log — ${name} — ${week}`,
    '',
  ].join('\n');
}

const today = dateInTz(new Date(), tz);
const week = isoWeek(today);
console.log(`[logs:rollover] ${today} ${tz} -> ${week}${dry ? ' (dry)' : ''}`);

const dirs = fs.readdirSync(root, { withFileTypes: true })
  .filter((e) => e.isDirectory() && /^[a-z][a-z0-9-]*$/.test(e.name))
  .map((e) => e.name)
  .sort();

let changed = false;
for (const name of dirs) {
  const dir = path.join(root, name);
  const target = path.join(dir, `${week}.md`);
  if (!fs.existsSync(target)) {
    console.log(`create ${target}`);
    if (!dry) fs.writeFileSync(target, header(name, week));
    changed = true;
  }
  const weeks = fs.readdirSync(dir).filter((f) => WEEK_FILE.test(f)).sort();
  const extra = weeks.slice(0, Math.max(0, weeks.length - 4));
  for (const f of extra) {
    console.log(`delete ${path.join(dir, f)}`);
    if (!dry) fs.unlinkSync(path.join(dir, f));
    changed = true;
  }
}

if (!changed) console.log('[logs:rollover] nothing to do');
