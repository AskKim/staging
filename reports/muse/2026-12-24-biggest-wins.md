# Biggest wins — Muse adversarial audits, 2026-12-24

Sixteen audits in one day: the same eight complementary audits (data-loss/chaos,
real-user journeys, oracle checks, import security, fuzzing, performance,
accessibility, mutation testing) run on **AskKim/A3-5** and then on
**AskKim/offline-pwa-engine**. These complement the team's existing GitHub
checks rather than duplicating them. Full reports were delivered to Kimberly;
this is the short version for the team.

## The headline

The core honors the project's principles — *hand the user their choices,
never cause them data loss, the user's data is always theirs*. Findings were
places the edges drifted from those principles, not a fragile app.

## A3-5: what proved strong

- **Genetics/COI math is exact.** Wright COI matched an independent
  exact-fraction oracle on every textbook mating and 300 random pedigrees
  (7,154 animals, 6,018 trial matings): max deviation 0.0 percentage points.
  Punnett/coat-color, lethal alerts, and all 11 species' date parameters
  matched independent oracles, including leap years and DST.
- **Journeys work end to end.** Phone-width drive of setup, sample load,
  breeding → kindling → kits, weights, pedigree PDF, export, restore into a
  fresh profile, sample removal, offline reload: zero console errors, no dead
  buttons, no touch targets under 44px on main screens.
- **Seals and safety paths hold.** Backup seal caught 1,500/1,500
  single-character corruptions in fuzzing; safety-backup gating, vault
  checksum, cold offload, and genotype parsing scored 100% under mutation
  testing (overall 73.4%, 232/316 mutants killed).
- **Import doors are broadly defended.** Formula injection escaped on every
  CSV exporter, HTML escaped almost everywhere, dot-date ambiguity blanked
  and counted rather than guessed.
- **Accessibility foundations are unusually strong.** Zero unlabeled controls
  on 14 screens, all keyboard journeys complete, 400% zoom reflow clean,
  destructive guards in plain English.
- **Fine at realistic scale.** At 1,000 animals: boot ~0.7s, search tens of
  ms, virtualised herd list; detail/pedigree/print stay healthy even at 25k.

## A3-5: fixes landed on main the same day (via merge train)

1. **Safety-backup gating** — destructive restore/import/reset now stops if
   no safety copy actually landed; manual-backup toast tells the truth.
2. **Lane freshness + cold offload** — OPFS/IndexedDB lanes stamped by write
   epoch so a stale copy can't win; cold offload no longer deletes animals
   when the bundle never saved.
3. **Wipe scoping + tombstone** — "erase everything" in an A3-5 preview can
   no longer reach the live Pedigree herd on the shared origin, and other
   tabs can't resurrect wiped data.
4. **Sample boundary** — sample animals stay sample (Kimberly's ruling),
   reload preserves edits, and every creation door warns, including import
   previews flagging newly sample-managed animals with keeper choice across
   CSV, HerdBoss, JSON, Evans, OCR, kindling, and calendar imports.

5. **Weight notation** (`8ae6b759a`) — `9.5` is always decimal (9½ lb or
   9.5 kg by regional unit); `9#5` is the only lb/oz shorthand; ambiguous
   imported dot weights are flagged for the keeper instead of silently
   reinterpreted.
6. **Decisions ledger** (`634401ba9`, 143 decisions) — Kimberly's principles
   logged for the whole team: hand the user their choices, never cause data
   loss, easy in / easy out (Rosetta Stone as theory).

Batches 1, 2, 4, 5 plus weight and decisions all landed on A3-5 main.
The A3-5 pin bump to engine alpha.5 was intentionally skipped — Kimberly
has someone on deck for that.

## Engine: what proved strong

- **Crypto/QR/seals exact where tested.** SHA-256 matches known vectors
  including chunked streaming; QR format bits match ISO strings, Reed–Solomon
  passes independent syndrome check, encode→decode exact versions 1–14;
  AES-GCM refuses wrong passphrase and tampering; bundle round-trips 100/100
  byte-identical.
- **Import defences hold.** ZIP declared-size pre-checks before inflation,
  CSV formula neutralisation across whitespace/tab/NBSP prefixes,
  prototype-key defence in depth, PBKDF2 bounds, PDF inflate caps.
- **Storage safety design.** Unreadable-image copy-aside, newer-format
  refusal, bundle digests binding exact entries, writer leases, real
  IndexedDB batch transactions, typed error unions.
- **Performance mostly linear; tree-shaking excellent** (one function via
  barrel = 498 B min; whole engine 219 KB min / 73 KB gzip).
- **Accessibility defaults excellent.** Ink 13.7–15.6:1, muted ≥4.6:1,
  borders ≥3:1, 44px combobox rows, zoom never disabled.
- **858 tests / 74 files, all passing**, bespoke gates, opt-in subpaths,
  `sideEffects:false`.

Engine audited at main `c107a1d` (v0.1.0-alpha.4 + 3 unreleased commits);
the audit itself was report-only (fixes came later — see the update below).
Open items are in the companion report.

## Update later on 2026-12-24: engine fix release built and verified

Kimberly approved engine fixes + npm publish the same evening. All seven
scoped fixes are implemented, integrated, and verified locally as
**0.1.0-alpha.5** (971 tests passing, up from 858; typecheck + all four
script gates green; A3-5 typechecks clean against the packed alpha.5):

1. OPFS writes abort on error instead of committing partial files;
   `.previous` safety copy on both lanes with read-back.
2. Cross-tab lock fails closed — never runs unlocked on timeout/tab-hide.
3. Follower-tab saves refuse loudly instead of silently dropping.
4. Print sanitiser entity-decodes before judging URL schemes; `@import`
   and external links stripped.
5. Vault checksum seals header metadata; encrypted envelopes bind the
   header as AES-GCM additional data; downgrade guards restored; legacy
   vaults/envelopes require explicit opt-in.
6. CSV truncation is never silent — import and export report exact counts
   and warnings.
7. Sync merge comparator is a total order; merge converges and replays
   idempotently, with the first-ever genericSync test suite.

**Final status:** the alpha.5 fixes have **landed on
`offline-pwa-engine` main** as commit `c169fd1` (971 tests green). The npm
publish is **not yet on npm**: the connector lacks workflow-dispatch
permission, so publishing needs Kimberly to run Actions → Publish npm with
`dry_run=false`, or cut a GitHub Release. The A3-5 pin bump was
intentionally skipped (Kimberly's on-deck person owns it). Weight notation
and decisions batches landed on A3-5 main (above). Access to `AskKim/Muse`
and `AskKim/A3-6` verified read/write, per Kimberly's explicit permission.

## Final update 2026-12-25: fix program batches 1-13

Kimberly approved tackling every remaining item. Thirteen batches:
1 storage HIGH, 2 concurrency, 3 security, 4 genetics/domain, 5 sync/cloud/P2P,
6 service worker/offline, 7 importers, 8 species/errors, 9 storage/backup,
10 accessibility/UX, 11 performance, 12 engine, 13 LOW sweep + human queue.

- Batches 1-7 landed on A3-5 main (snapshot `e4ab71198`, main `c6355f618`).
- Batches 8-13 restacked onto current main as one stack and landed via a
  single queue branch through the merge train (main `f3da5717c`).
- Engine batch 12 landed on `offline-pwa-engine` main as `d53123e`,
  version **0.1.0-alpha.6**: formula/URL guards, decrypt salt/IV validation,
  whitespace-passphrase refusal, CSV date/currency guards, WebRTC transfer
  bounds, ICS/base64/weight fixes, measured ink contrast, dialog inert
  refcount, QR codec guards, packaging README + explicit exports, and
  mutation-gap tests (passphrase uniqueness/tamper, SHA-256 known answers).
  Alpha.6 is **not yet published to npm** and the A3-5 pin bump remains
  delegated (no pin bump by Muse).
- Performance (batch 11, measured at 5k animals): save read-back compare
  503ms to 15ms, CSV matching 6.25s to 33ms, facet counts one pass,
  binder 650ms/59.4MiB to 101ms/5.3MiB with opt-in thumbnails.
- Accessibility (batch 10): runtime contrast gate over every preset/mode,
  safe focus on destructive guards, invalid-entry honesty, 7-day draft
  recovery, detail Back returns to herd list, live regions, 48px touch floor.
- LOW sweep (batch 13): canonical backup seal (key-order independent,
  legacy seals still verify), locale/duplicate-safe snapshot checksum with
  stated 0/false/'' distinguished in restore verification, malformed SDP
  fingerprint lines void the pairing code, delete usage counts restored for
  rows stating no species, stale batch 7/8 test expectations repaired.

Everything not fixed is a named human-queue decision, a publish/pin step, or
a device proof — see the companion report. No unowned findings remain.
