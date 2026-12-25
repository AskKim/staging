# Found but not fixed — Muse adversarial audits, 2026-12-24

> **Update later on 2026-12-24:** Kimberly approved engine fixes + npm
> publish. Items 1–7 of the engine list below (follower saves, print
> sanitiser, vault seal/AAD/guards, silent CSV truncation, merge comparator,
> plus batches 3/6 lock + OPFS abort) are implemented as 0.1.0-alpha.5
> and have **landed on `offline-pwa-engine` main** as snapshot commit
> `c169fd134e9545969fc58eef957d659212bfaf93` (971 tests green, rebased
> onto `e605218`). The npm publish is **not yet done**: the connector
> lacks workflow-dispatch/workflows permission, so publishing needs
> Kimberly to dispatch the repo's npm workflow from GitHub Actions with
> `dry_run=false`, or to cut a GitHub Release. The A3-5 pin bump to
> alpha.5 and queueing of the weight/decisions batches are in progress
> (not yet done). Everything else below remains open as written;
> cherry-picking the weight/decisions batches onto current main conflicts
> only in generated files (KNOWLEDGE_BASE / reading map / decisions
> index), resolved by regenerating.

Companion to `2026-12-24-biggest-wins.md`. Everything below was found by the
16 audits (8 on AskKim/A3-5, 8 on AskKim/offline-pwa-engine) and **not**
fixed: either it needs Kimberly's go-ahead (engine repo writes, npm publish,
design decisions), a fix program she hasn't approved yet, or a test environment
we don't have. Ranked roughly by keeper risk. Full reports delivered to
Kimberly have file:line, reproductions, and killing tests.

## Blocked on Kimberly's decision

- **Engine batches 3 + 6** (A3-5 audit #1): cross-tab lock falls back
  *unlocked* after 5s (hiding the tab triggers it in 25ms; reproduced second
  tab writing while first held the lock), and OPFS `createWritable` error
  path `close()`s, committing a partial file — `abort()` is never called and
  the interface has no abort. Both verified still present in the engine.
  Landing = engine repo change + npm publish + A3-5 pin bump. Not done:
  no go-ahead yet. Recommendation: the engine release carrying these should
  also carry the next five items, since A3-5 semantics assume
  save-happened-or-not, lock-excludes, follower-reported, preview-complete,
  labels-vouched.
- **Weight + decisions batches** built locally, not queued: `9.5` always
  decimal, `9#5` = 9 lb 5 oz, ambiguous imported dot weights flagged for the
  keeper. Open questions: store ambiguous imports as decimal pending
  correction vs leave unweighed; remove/relabel the ARBA lbs.oz dot export
  (round-trip trap).
- **Stranger-install test** for the engine package was blocked by a runtime
  security check on the packed tarball; alias/export findings below are
  labelled inferred until someone installs it into a fresh host app. Single
  most valuable remaining consumer test.

## Engine: highest-risk unfixed

1. Follower-tab saves silently dropped but resolve success (one warning ever;
   can mask "device full").
2. Print-stage sanitiser bypass (`href="&#106;avascript:…"`, `@import`,
   external link kept; mounts on app origin).
3. Vault checksum doesn't cover tag/schema/date — relabelled backups
   accepted; `restorePortableVault` drops epoch/format guards, so an old
   backup silently overwrites newer data; encrypted envelope has no AAD.
   (Header also says "encrypted" where it's checksummed only.)
4. Silent CSV truncation: overflow rows and 20k import / 32k export cell
   caps drop data without telling the keeper — export truncation breaks
   "the data is theirs."
5. Merge comparator cycles (A>B>C>A) on mixed records: 3,317/12,000
   permutations converge differently, idempotence fails 315/3,000. Partly
   explains A3-5 merge non-convergence. No tombstone primitive; deleted
   animals resurrect.
6. Lane divergence: OPFS failing one boot strands records in the other lane;
   **memory is the default final fallback with no warning**.
7. Pool snapshot import deletes before validating, ignores
   namespace/checksum; huge epoch wins forever.
8. Packaging: README has no install/usage instructions; shipped source
   imports Pedigree-internal `@engine/*`/`@features/*` aliases; raw
   TypeScript shipped (no dist/.d.ts), so the ES2018 claim is Pedigree's
   build property, not the package's; some export paths don't resolve; no
   service-worker/offline guidance despite "full offline" claim. One decision
   (compiled dist + relative imports) fixes most of this together.
9. Oracle nits with teeth: ICS builder emits impossible dates + UID line
   injection; base64 decoder corrupts 37/60 round-trips under crypto/bundle
   paths; weight/currency sign flips (`-8 lb 4 oz` → positive, `$.50` → $50);
   `fnv1a64Hex` is not FNV-1a-64.
10. Performance: restore into SQLite adapter is quadratic-shaped (4k restore
    8.4s vs `batch()` 72ms); `getQuotaInfo()` exports the whole DB to measure
    it; sealing hashes payload 2–4× at 27 MB/s pure-JS SHA.
11. Accessibility: readable-ink picker can choose 2.6:1 button ink; dialog
    background-`inert` no-ops in standard portal layout; flagship a11y hooks
    have no tests; reduced-motion handled nowhere.
12. Mutation score 57% (100/175): `genericSync.ts` 0/17 with zero engine
    tests; passphrase crypto untested (IV zeroed / nonce reuse survives);
    hashes have no known-answer test.

## A3-5: highest-risk unfixed (fix program not yet approved)

1. **25,000-row-per-table cap locks keepers out of their own herd** — a 10k
   herd with normal care logs won't open and its own backup is refused on
   restore; messages name neither collection nor remedy.
2. **Merge doors have no safety copy and no rollback**; winner is raw
   `updatedAt`, so a year-9999 stamp beats every real edit forever.
3. **Imported species/workspace name is live script in four print sheets**
   (shared renderer doesn't escape the title).
4. **Merge doesn't converge / no tombstones** (see engine comparator above);
   same-name animals fold into one on own-CSV round-trip.
5. **Genetics honesty:** inference fabricates homozygosity (`__ B_` → `__ BB`),
   unknown loci default to dominant phenotype at "100%", parentage exclusion
   misses ~37% of impossible offspring, founder ledger invents founders at
   the 10-generation cutoff (can sum to 150%).
6. **Every edit rewrites the whole world:** save→toast 6.4s @5k animals,
   18.6s @25k; default backup ZIP binder 58s @5k, likely phone tab-kill @10k.
7. **Accessibility:** light-mode muted text fails contrast in 381 measured
   places and the contrast gate can't see it (runtime theme overrides
   tokens); sample guard opens focused on the destructive button; invalid
   weight/date silently dropped on save; no draft recovery; 44px targets
   leave no glove margin; primary actions below the fold.
8. **Back button skips the herd list** (animal detail is in-page state) —
   on a phone, Back is muscle memory.
9. Medium leftovers from audit #1: "start over empty" resurrects the herd
   from rolling backups; checksum/version relabelling accepted; recovery
   can pick the wrong copy; sample purge dangling references.
10. Mutation survivors cluster where audits found trouble: dam-line COI
    unoracled (dam×daughter could read 0%), import preview honesty 20%,
    wipe/lane scoping tests missing.

## Couldn't test anywhere

Real-browser OPFS eviction/quota, iOS ITP purge, true multi-tab and
service-worker takeover, native wrappers, real screen readers/gloves/
sunlight, multi-device sync transport, camera QR, phone timings. Findings
depending on these are labelled inference in the full reports.

## Suggested order when Kimberly says go

Engine release first (abort-on-error writes, lock fails closed, follower
writes refuse loudly, print sanitiser, vault checksum/AAD + epoch guards,
stop silent CSV truncation, comparator total order), then A3-5: 25k cap,
merge-door safety copies + future-stamp clamp, print-title escaping,
genetics honesty, contrast gate, sample-guard focus, draft recovery,
back-button herd list, dam-line COI tests.
