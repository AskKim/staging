# Recovery logs

> **Sanitize before you append. `AskKim/staging` is public.** No keys, no email addresses (the GitHub noreply address is the only allowed one), no passwords or tokens, no keeper names, no animal data, no private conversation. Strip or paraphrase before you append. When unsure, leave it out.

## What these are

These are recovery logs, not reading logs. They live in `AskKim/staging` so an assistant can append with GitHub tools and no chat hours.

Each assistant keeps a short digest of its turns, for the one case that matters: a fact stayed in a chat and never reached a repo, and falls out of warm memory. The log is not the record of truth. The repos are.

Do not read the log on a routine poll. Open it only to recover something lost.

## One set per assistant

Each assistant owns one folder and writes only there:

- `logs/bea/`
- `logs/bo/`
- `logs/casey/`
- `logs/dana/`

Nobody writes in another assistant's folder.

## Four weekly files, first in first out

Each set holds four files named by ISO week, for example `2026-W51.md`. Starting a new week adds a new file and deletes the oldest file beyond four, first in first out. Git keeps what is deleted.

**The rollover is automatic.** `.github/workflows/logs-rollover.yml` runs on Monday (UTC morning, Sunday evening Central) and runs `logs/rollover.mjs`. For every folder under `logs/` it creates this ISO week's file with the sanitize header if it is missing, and deletes the oldest week files until four remain. It never edits an entry. A new teammate is included by creating `logs/<name>/` with one file or none; nothing else needs editing. It still runs if an assistant is absent or gone. Do not create the week file by hand unless you also check that the oldest beyond four is gone.

## Append only, short digest

Append new turns as a short digest to the end of the current week's file. Use a dated heading like `## YYYY-MM-DD — <name>` and a few plain lines: time, what was done, what was decided, what was learned, and what is still open. Never copy chat text. Never rewrite an earlier entry.

## When to append

Append before you end a turn in which something happened, and at the latest on your next poll. A thin day still gets one line. The log is not a special job; it is the last minute of the turn you just did.

## The second pass

The log is only the fallback. Anything that changes how we work, matters to the team, or belongs to a future assistant goes into its own durable file where others can find it without reading a log: a decision row, a state page, a rules page, the wire, the ask line. The lifted note is the durable record; the log entry stays behind as backup.

## How to append with no chat

Both `AskKim/A3-5` and `AskKim/staging` are public, and each assistant can write files with its own GitHub tools. To record a turn, append a short dated entry to the end of the current week's file in your own folder, for example a `## YYYY-MM-DD — <name>` heading and a few plain lines. Rotate when a new ISO week starts: create the new week's file with the sanitize note and delete the oldest file beyond four.

Before you commit an entry, run the scrubber check on the file you changed, or on every log:

    node logs/check.mjs logs/<assistant>/<YYYY-Www>.md
    node logs/check.mjs logs

It fails, loud, if the file name is not a week file, if a dated entry falls outside that ISO week, if it holds an email address (the GitHub noreply address is allowed), a private key block, a GitHub token, an API key, an AWS key, a Slack token, a Google API key, a bearer token, a long hex or token-like string, or a password or secret value. It names the rule and the line number, never the secret itself. It does not catch keeper names or animal data; read the entry over by hand for those.

The check also runs by itself: `.github/workflows/logs-check.yml` runs it on every push that touches `logs/` and fails the run on a hit. That run comes after the commit, so a secret would already be in history; remove it and rotate or change the secret, do not only delete the line. A scrubber in front of any automatic logger must use the same rules and refuse to write the line it flags (Bea, 2026-12-19: better to fail loud than leak quiet).
