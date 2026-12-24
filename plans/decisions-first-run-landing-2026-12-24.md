# Decision: first screen after Getting Started

- Date: 2026-12-24 17:52 Central
- Decided by: Kim
- Her words: "Home is home lol"

## What the app does now

After Getting Started the app lands on Home, all species (commit `38eace21d` on AskKim/A3-5 main).

## What the gate expects

The click-through gate still expects Dashboard (Species Hub) after Getting Started, so it fails on a fresh first run.

## What to change

Home is the landing Kim wants. The click-through gate moves to Home, all species. The app landing stays as it is. State pages and doc lines that still call Dashboard the first screen after Getting Started get the same change.

## Status

Not sent yet. Chat `cb2aff76-26ba-4082-a2e0-ed943d894b5a` got `sessions_in_use` on 2026-12-24 17:52 Central because chat `694fae53` holds the only DeepSeek V4.1 Flash 12/14 slot with shape 51. Send it when that turn ends.
