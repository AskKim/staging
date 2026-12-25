# Found but not fixed — Muse adversarial audits, 2026-12-24

## Final status 2026-12-25: fix program complete, remainder is owned

Batches 1-7 landed on A3-5 main; batches 8-13 restacked as one stack and
landed via a single queue branch (main `f3da5717c`); engine batch 12 landed on
`offline-pwa-engine` main as `d53123e` (0.1.0-alpha.6). Every finding in
the lists below was addressed in batches 1-13 except the items named here,
each with its reason:

### Not fixed, with reason
- **Engine alpha.6 publish + A3-5 pin bump** — publish pending (Actions →
  Publish npm, alpha tag, or a GitHub Release); pin bump delegated to
  Kimberly's on-deck person. Until then A3-5 runs alpha.5 engine behavior
  for batch-12 engine fixes (app-side guards cover the keeper paths).
- **Intent items (human queue, with recommendations, not guess-fixed):**
  1.3 native bridge missing/'null' origin (recommend fail closed after
  wrapper proof); 7-9 stale-shell once-per-load (recommend refocus + long
  TTL); 9.6 sandbox module overrides unscoped/runtime (recommend
  deployment-scoped key, dev/sandbox-only honouring).
- **Policy/wording decisions (human queue):** legacy checksum-less backups,
  25k row cap, cloud uploaded-op cursor, unresolved conflicts over cap,
  genetics unknown-locus and COI cycle/Other wording, sync tombstone/merge
  semantics, sync retention unexported cap, stale-shell TTL, bfcache lease,
  importer duplicate/refusal rules, species-migration split links,
  partial-save/background-kill wording, glove density/type, draft-recovery
  scope, custom-theme contrast, binder default in backup, save-coalescing
  durability, thumbnail visibility budget, engine external-URL http-vs-https,
  engine fnv rename/migration, engine compiled dist vs alias source,
  install-budget room rule.
- **Device-verify only:** real-browser OPFS eviction/quota, iOS ITP purge,
  true multi-tab and service-worker takeover, native wrappers (incl. 1.3
  origin proof per wrapper), real screen readers/gloves/sunlight,
  multi-device sync transport, camera QR, phone timings, stranger-install
  of the packed engine tarball into a fresh host app.
- **Performance residuals by design:** whole-image save remains (word-wise
  verify + patched mirror made it measured-fast); save-coalescing is a
  durability decision in the human queue, not a silent change.

The historical lists below are kept as the audit record; read them with
this final status, not as current open work.


> **Final status, 2026-12-24:** Kimberly approved engine fixes + npm
> publish. Items 1–7 of the engine list below (follower saves, print
> sanitiser, vault seal/AAD/guards, silent CSV truncation, merge comparator,
> plus batches 3/6 lock + OPFS abort) are implemented as 0.1.0-alpha.5
> and have **landed on `offline-pwa-engine` main** as commit `c169fd1`
> (971 tests green). **Not yet on npm:** the connector lacks
> workflow-dispatch permission, so publishing needs Kimberly to run
> Actions → Publish npm with `dry_run=false`, or cut a GitHub Release.
> The A3-5 pin bump was intentionally skipped (Kimberly's on-deck person
> owns it). Weight notation **landed** on A3-5 main (`8ae6b759a`);
> decisions **landed** (`634401ba9`, 143 decisions). Access to
> `AskKim/Muse` and `AskKim/A3-6` verified read/write. Everything else
> below remains open as written.

Companion to `2026-12-24-biggest-wins.md`. Everything below was found by the
16 audits (8 on AskKim/A3-5, 8 on AskKim/offline-pwa-engine) and **not**
fixed: either it needs Kimberly's go-ahead (engine repo writes, npm publish,
design decisions), a fix program she hasn't approved yet, or a test environment
we don't have. Ranked roughly by keeper risk. Full reports delivered to
Kimberly have file:line, reproductions, and killing tests.

## Blocked on Kimberly's decision

- **Engine alpha.5 publish + pin bump:** fixes landed on engine main
  (`c169fd1`) but alpha.5 is **not yet on npm** — Kimberly needs to run
  Actions → Publish npm with `dry_run=false` or cut a GitHub Release
  (connector lacks workflow dispatch). A3-5 pin bump intentionally skipped;
  Kimberly's on-deck person owns it. Until publish + pin bump, A3-5 still
  runs alpha.4 behavior (lock fallback, partial-commit writes, etc.).
- **Weight open questions** (batch itself landed, `8ae6b759a`): ambiguous
  imported dot weights stored decimal pending correction vs left unweighed;
  remove/relabel the ARBA lbs.oz dot export (round-trip trap).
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

Publish alpha.5 to npm + A3-5 pin bump first (engine fixes already on
engine main), then A3-5: 25k cap,
merge-door safety copies + future-stamp clamp, print-title escaping,
genetics honesty, contrast gate, sample-guard focus, draft recovery,
back-button herd list, dam-line COI tests.
