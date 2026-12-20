# Branch triage — 2026-12-19

**Base:** fresh `origin/main` `465a894ad` (2026-12-20 03:28Z), all 321 remote heads fetched 2026-12-20. `main`, `release` and `backup*` are excluded. Nothing was deleted, forced or pushed by this triage except this report and the rescued code landing named in the rescue notes.

**Method:** for every branch, `git diff main...<branch>` (files and size), `git cherry origin/main <branch>`, `git merge-tree --write-tree origin/main <branch>`, added-line containment in `main`, and main-history search for the branch commit subjects and for commits that later touched the same files. Branches are compared by content, not by commit id.

## Summary

| Label | Count | Meaning |
| --- | ---: | --- |
| A landed | 267 | Its change is in `main` (or it adds nothing to `main`); safe for cleanup. |
| B superseded | 40 | A later landing in `main` rewrote or covers the same ground; the covering commit is named. |
| C unlanded and likely wanted | 8 | Still holds work not in `main`; see the rescue note. |
| D cannot tell | 6 | Needs a decision or a queue outcome; see what settles it. |
| **Total** | **321** | Every remote head except `main`, `release*`, `backup*`. |

### C — unlanded and still likely wanted

| Branch | Topic (one line) |
| --- | --- |
| `failed-1797117143000-baf844964` | Shared breeding due-date check in `breedingDateRules.ts` and four callers (+184/-32, 5 files) — unlanded; written up in `FINDINGS_due-date-check.md`. |
| `failed-1797117374000-a75228519` | Same due-date check plus kindling-dialog walk screenshots and plan note — written up with the same findings page. |
| `failed-1797117766000-a75228519` | Same due-date check plus ultrasound due-date sentence note — written up with the same findings page. |
| `failed-1797611344841-79ce55163` | `healthReferenceBacklog.test.ts` (253 lines) and coverage doc row — unlanded; written up in `FINDINGS_healthreference-tests.md`. |
| `failed-1797612012182-76316e9d6` | Same healthReference backlog test (duplicate branch) — written up with the same findings page. |
| `failed-1797613867626-cc18c4edb` | Same healthReference backlog test plus stale plan summary line — written up with the same findings page. |
| `failed-1797693811712-81450dd08` | OAuth redirect uses build base (`webOAuthRedirectPath`) in `cloudAppFolderSync.ts` and `googleCalendarClient.ts` plus tests (+90/-11, 7 files). |
| `failed-1797695133961-0c60ee9f9` | Same OAuth redirect base commit (duplicate branch). |

### D — cannot tell

- `dependabot/npm_and_yarn/dev-dependencies-9c83fea29e` — owner decision: an old Dependabot dev-dependencies bump (8 packages) from 2026-12-17; `package.json`/lockfile changed many times since. A fresh Dependabot branch or the owner dismissing it settles it.
- `queue-1797737584201-76171ec8d` — fresh `queue-*` branch (2026-12-20 03:32Z, after main tip 03:28Z); active merge-queue work. The next merge-train run settles whether it lands or parks as `failed-*`.
- `queue-1797737658250-a68a6c7` — fresh `queue-*` branch (03:34Z); active merge-queue work (`PLANS-RUN-DROP-2` orphan-docs fix). The next merge-train run settles it.
- `queue-1797737800000-7d7e1c4` — fresh `queue-*` branch (03:36Z) based on landed `a0a209ade` plus Tasks print commit `502385e17`; active merge-queue work. The next merge-train run settles it.
- `queue-1797737811772-5e0b2dff7` — fresh `queue-*` branch (03:36Z); active merge-queue work (boot-file stale-name sweep). The next merge-train run settles it.
- `queue-1797737865971-bbeca6ce9` — fresh `queue-*` branch (03:37Z); active merge-queue work (job 13 QR handoff read). The next merge-train run settles it.

## Branches by area

### CI, workflows, dependencies and build scripts (11)

| Branch | Last commit | Author | Files touched | Size | Label | Evidence / note |
| --- | --- | --- | --- | ---: | :---: | --- |
| `dependabot/github_actions/actions/checkout-7` | 2026-12-20 | dependabot[bot] | `.github/workflows/deploy-pages.yml` | +1/-1 | A | all 1 commit(s) landed on main by subject (main: 39cd4fb43) |
| `failed-1797234804244-6379a85` | 2026-12-14 | Buffy | `docs/README.md`, `docs/agent/MEASURING.md`, `docs/agent/RED_TESTS.md`, `docs/agent/memory-map/measure.mjs` +4 more | +142/-25 | A | all 1 commit(s) landed on main by subject (main: a8af37a17) |
| `failed-1797235452598-6379a85` | 2026-12-14 | Buffy | `docs/README.md`, `docs/agent/MEASURING.md`, `docs/agent/RED_TESTS.md`, `docs/agent/memory-map/measure.mjs` +4 more | +142/-25 | A | all 1 commit(s) landed on main by subject (main: a8af37a17) |
| `failed-1797703321087-bc9db99` | 2026-12-19 | Buffy | `.github/README.md`, `.github/WORKFLOWS_GUIDE.md`, `.github/structure.txt`, `ARCHITECTURE.md` +105 more | +173/-3848 | A | all 1 commit(s) landed on main by subject (main: 1d812481e) |
| `freebuff/322d9227a579a1482bb63702` | 2026-12-17 | github-actions[bot] | `.github/dependabot.yml`, `.github/workflows/build-android-apk.yml`, `.github/workflows/release.yml`, `.github/workflows/reusable-android-apk.yml` +6 more | +24/-16 | A | all 2 commit(s) landed on main by subject (main: ab9c59021, 65372b70d) |
| `AskKim-patch-1` | 2026-12-09 | AskKim | `.github/workflows/cleanup-failed-branches.yml` | +77/-0 | B | superseded by the script-based cleanup workflow: `7df41c982` (automatic cleanup) and `8b1c90093` (delete only when all changes are on main) rewrote `.github/workflows/cleanup-failed-branches.yml`. |
| `docs/handoff-and-titles` | 2026-12-13 | AskKim | `AGENTS.md`, `docs/README.md`, `docs/agent/AGENT_READING_MAP.md`, `docs/agent/PLATFORM_RULES_FINDINGS.md` +8 more | +310/-52 | B | old deferred-split proposal for AGENTS.md and rule pages; main later sorted `docs/agent` in `ad82a13d3` and retired the plan claim/rule lines in `e41e35f0a`. Deferred split is gone from live rules (only archive history keeps the term). |
| `failed-1796947821476-c5a0443` | 2026-12-11 | AskKim | `.github/WORKFLOWS_GUIDE.md`, `.github/workflows/push-to-dev-repo.yml` | +21/-4 | B | the dev-repo write-permission check landed earlier as `2e7b6efc9` (`fix(workflows): check dev-repo write access before checkout`); main `push-to-dev-repo.yml` reads `.permissions.push`. |
| `failed-1796948075751-170453d` | 2026-12-11 | AskKim | `.github/WORKFLOWS_GUIDE.md` | +1/-0 | B | same commit as `failed-1796947821476-c5a0443`; covered by `2e7b6efc9`. |
| `failed-1797174786868-2df7169` | 2026-12-13 | AskKim | `.github/workflows/ci.yml`, `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/AGENT_READING_MAP.md` +6 more | +279/-5 | B | the hands-off list gate was rescued later as `7eb517ed3` (`feat(gates): rescue hands-off list gate and recovery-keys decision`); main has `scripts/verify-hands-off.ts`, `docs/agent/team/HANDS_OFF.md` and the gate entry. |
| `dependabot/npm_and_yarn/dev-dependencies-9c83fea29e` | 2026-12-17 | dependabot[bot] | `package-lock.json`, `package.json` | +173/-161 | D | owner decision: an old Dependabot dev-dependencies bump (8 packages) from 2026-12-17; `package.json`/lockfile changed many times since. A fresh Dependabot branch or the owner dismissing it settles it. |

### Plans, registry renders and plan claims (22)

| Branch | Last commit | Author | Files touched | Size | Label | Evidence / note |
| --- | --- | --- | --- | ---: | :---: | --- |
| `failed-1797100847-82458abf` | 2026-12-12 | AskKim | `docs/agent/REMAINING_WORK.md`, `docs/plans/claims/handoff-opfs-sahpool-hardening.json`, `docs/plans/claims/workorder-dogfood-next-three.json`, `docs/plans/handoff-opfs-sahpool-hardening.yaml` +2 more | +10/-60 | A | all 1 commit(s) landed on main by subject (main: 4fe2226fe) |
| `failed-1797101262000-d43a4994` | 2026-12-12 | t | `docs/agent/REMAINING_WORK.md`, `docs/plans/claims/workorder-cull-counts.json`, `docs/plans/workorder-cull-counts.yaml`, `src/app/adminPlanRunSummary.ts` | +79/-6 | A | all 1 commit(s) landed on main by subject (main: 7f8d3c631) |
| `failed-1797487703458-caea70237` | 2026-12-17 | Buffy | `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/PLAN_LIFECYCLE_FRESH_EYES_2026-12-16.md` | +85/-0 | A | all 1 commit(s) landed on main by subject (main: e96d3745d) |
| `failed-1797650238000-c1cedd540` | 2026-12-19 | github-actions[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797650379000-d8a626ca2` | 2026-12-19 | github-actions[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797705683881-488e1ac` | 2026-12-19 | bo | `.github/workflows/ci.yml`, `KNOWLEDGE_BASE.md`, `docs/agent/rules/AGENT_READING_MAP.md`, `scripts/gates.json` +15 more | +335/-143 | A | all 1 commit(s) landed on main by subject (main: 3da239027) |
| `failed-1797707598030-eb603cd` | 2026-12-19 | bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797708094812-253b2b5` | 2026-12-19 | bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/05576909022f61b09ed15d2a` | 2026-12-11 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/0a323531fb4b84ba2a42b938` | 2026-12-18 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/314fb836f8f0b8ff14e75cba` | 2026-12-11 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/64196dfe54b34dbd10fe0201` | 2026-12-15 | Bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/aa50237efd0741dc93c418c6` | 2026-12-11 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/b0eff1fc8f80527de81211e3` | 2026-12-11 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/c77667a905c6825311be4cb5` | 2026-12-18 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/cf1e8f13bf03a4db7a74e98a` | 2026-12-18 | Bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/d3fa31dd308ebacd5a5e7d8c` | 2026-12-11 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `job-46-network-cut-mid-save` | 2026-12-17 | Bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1796914215225-b9e0c6c` | 2026-12-10 | AskKim | `docs/plans/claims/handoff-coverage-storage.json`, `docs/plans/handoff-coverage-storage.yaml` | +0/-11 | B | the claim/plan pair it released was deleted when `docs/plans` left A3-5 in `df408ca8a` (`refactor(plans): drop the plan queue from A3-5`). |
| `failed-1797733304232-41206474e` | 2026-12-20 | Buffy | `KNOWLEDGE_BASE.md`, `docs/agent/state/REMAINING_WORK.md`, `docs/agent/team/wire/INDEX.md`, `docs/agent/team/wire/chats.md` +4 more | +323/-22 | B | plan-queue empty-root render fix is obsolete: `df408ca8a` removed the plan queue from A3-5 on 2026-12-20. |
| `freebuff/4e018c9c8363387a4deca2c6` | 2026-12-18 | bo | `docs/README.md`, `docs/agent/README.md`, `docs/agent/rules/COVERAGE.md`, `docs/agent/state/REMAINING_WORK.md` +6 more | +138/-5 | B | its test commit landed (`b5cea1434`); the residual claim release is obsolete after `df408ca8a` removed `docs/plans`. |
| `queue-1797737658250-a68a6c7` | 2026-12-20 | Dana (Buffy D) | `docs/agent/rules/ORPHAN_DOCS_AND_RETIRED_WAKE_CARDS.md`, `docs/agent/state/orphan-docs-retired-cards-2026-12-17.md`, `scripts/orphan-docs-retired-cards.ts`, `src/domain/__tests__/orphanDocsRetiredCards.test.ts` | +15/-33 | D | fresh `queue-*` branch (03:34Z); active merge-queue work (`PLANS-RUN-DROP-2` orphan-docs fix). The next merge-train run settles it. |

### Team wire, ask and team folders (15)

| Branch | Last commit | Author | Files touched | Size | Label | Evidence / note |
| --- | --- | --- | --- | ---: | :---: | --- |
| `failed-1797236923603-2ac15e1` | 2026-12-14 | AskKim | `docs/agent/team/wire/INDEX.md`, `docs/agent/team/wire/bea.md` | +7/-1 | A | all 1 commit(s) landed on main by subject (main: d75ae5c73) |
| `failed-1797237252837-bb175b0` | 2026-12-14 | AskKim | `docs/agent/team/wire/INDEX.md`, `docs/agent/team/wire/bea.md` | +7/-1 | A | all 1 commit(s) landed on main by subject (main: d75ae5c73) |
| `failed-1797248792945-1b464c7` | 2026-12-14 | AskKim | `docs/agent/team/ask/INDEX.md`, `docs/agent/team/ask/bea.md`, `docs/agent/team/ask/bo.md` | +12/-2 | A | all 1 commit(s) landed on main by subject (main: 9306084ee) |
| `failed-1797356336034-73cc156` | 2026-12-15 | Codebuff | `docs/agent/team/wire/INDEX.md`, `docs/agent/team/wire/chats.md` | +8/-1 | A | all 1 commit(s) landed on main by subject (main: 4814f2247) |
| `failed-1797550588900-b8ad8fb` | 2026-12-17 | Buffy | `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/KB_REFRESH_FRESH_EYES_2026-12-17.md`, `docs/agent/team/wire/chats.md` | +148/-3 | A | all 1 commit(s) landed on main by subject (main: d62d60c7f) |
| `failed-1797650905266-8810f7517` | 2026-12-19 | askkim-merge-train[bot] | `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/SCANNER_PRETAG_1_FRESH_EYES_2026-12-18.md`, `docs/agent/state/scanner-pretag-1-2026-12-18.md` +2 more | +21/-9 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797692190372-172557f` | 2026-12-19 | Buffy | `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/DATA_DICTIONARY_FRESH_EYES_2026-12-19.md`, `docs/agent/team/wire/INDEX.md` +1 more | +381/-1 | A | all 1 commit(s) landed on main by subject (main: bff4fb8d3) |
| `failed-1797736156137-f27b84a57` | 2026-12-20 | Buffy | `docs/agent/state/ARCHIVE.md`, `docs/agent/state/doc-index-check-2026-12-17.md`, `docs/agent/team/wire/INDEX.md`, `docs/agent/team/wire/dana.md` | +12/-6 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797345631077-5b2756b` | 2026-12-15 | Bo | `docs/agent/state/shows-awards-legs-fixes-2026-12-15.md`, `docs/agent/team/LANDED.md`, `docs/agent/team/wire/INDEX.md`, `docs/agent/team/wire/bo.md` | +14/-6 | B | docs/wire record only; the shows fixes landed and the state page now lives in `AskKim/buffy` `agent/archive/state/shows-awards-legs-fixes-2026-12-15.md`; the old row edits conflict with later docs moves. |
| `failed-1797425408934-022acf1` | 2026-12-16 | Buffy B | `KNOWLEDGE_BASE.md`, `docs/agent/rules/AGENT_READING_MAP.md`, `docs/agent/team/wire/INDEX.md`, `docs/agent/team/wire/bo.md` +1 more | +19/-4 | B | the recovery-keys decision row was rescued with the hands-off gate as `7eb517ed3`; main `docs/decisions/decisions.json` has the row. |
| `freebuff/8dd42d2a26ddaf95a69dd87a` | 2026-12-19 | Buffy B | `docs/README.md`, `docs/agent/README.md`, `docs/agent/state/reading-cycle-walkthrough-2026-12-19.md`, `docs/agent/team/wire/INDEX.md` +1 more | +55/-1 | B | the state page now lives in `AskKim/buffy` `agent/archive/state/reading-cycle-walkthrough-2026-12-19.md`; branch holds an older copy. |
| `freebuff/b6331b9bc16907b3592bbfae` | 2026-12-16 | AskKim | `docs/agent/team/wire/INDEX.md`, `docs/agent/team/wire/bo.md`, `docs/archive/agent/LESSONS_BUFFY_B_2026-12-13.md` | +22/-5 | B | lesson 10 was restored on main as `772f177f9` (`docs(lessons): restore lesson 10 between lessons 9 and 11`); old branch edits the moved lessons file. |
| `team/state-of-play` | 2026-12-12 | AskKim | `docs/agent/team/DECISIONS.md`, `docs/agent/team/LANDED.md`, `docs/agent/team/OWNERSHIP.md`, `docs/agent/team/README.md` +1 more | +153/-0 | B | the team folder landed as `49704cfc5` (`docs(agent): add the team folder and its five index rows`) and was rewritten since; main has the current team pages. |
| `queue-1797737584201-76171ec8d` | 2026-12-20 | Buffy | `docs/agent/state/REMAINING_WORK.md`, `docs/agent/team/wire/INDEX.md`, `docs/agent/team/wire/dana.md` | +10/-2 | D | fresh `queue-*` branch (2026-12-20 03:32Z, after main tip 03:28Z); active merge-queue work. The next merge-train run settles whether it lands or parks as `failed-*`. |
| `queue-1797737865971-bbeca6ce9` | 2026-12-20 | Buffy | `docs/agent/state/job-13-qr-handoff-2026-12-16.md`, `docs/agent/team/wire/INDEX.md`, `docs/agent/team/wire/dana.md` | +28/-14 | D | fresh `queue-*` branch (03:37Z); active merge-queue work (job 13 QR handoff read). The next merge-train run settles it. |

### Docs: rules, findings, state and walk notes (188)

| Branch | Last commit | Author | Files touched | Size | Label | Evidence / note |
| --- | --- | --- | --- | ---: | :---: | --- |
| `audit-sweep-2026-12-14` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `chore/screenshot-cleanup-2026-12-16` | 2026-12-16 | askkim-merge-train[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `ci/doc-index-check-2026-12-17` | 2026-12-17 | Bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `ci/nightly-upkeep-2026-12-16` | 2026-12-16 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `ci/weekly-doc-sweep-2026-12-17` | 2026-12-17 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/close-c20-2026-12-14` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/close-stale-rows-2026-12-14` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/close-tonight-2026-12-14` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/daily-model-limit-2026-12-16` | 2026-12-16 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/data-dictionary-2026-12-16` | 2026-12-16 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/decisions-2026-12-14` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/failed-branch-rescue-2026-12-16` | 2026-12-17 | Codebuff | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/keeper-error-messages` | 2026-12-14 | Freebuff Agent | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/lesson-11-poll-files-2026-12-16` | 2026-12-16 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/low-end-onboarding-2026-12-15` | 2026-12-16 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/misc-bridge-2026-12-16` | 2026-12-16 | Bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/point-to-docs-repo-2026-12-16` | 2026-12-16 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/quarantine-branch-pile-2026-12-16` | 2026-12-16 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/record-sample-chooser-2026-12-15` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/recovery-logs-2026-12-16` | 2026-12-16 | askkim-merge-train[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/release-walk-at-tip-2026-12-15` | 2026-12-16 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/reregister-2026-12-14` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/rules-from-casey-2026-12-16` | 2026-12-16 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/sample-remove-proof-2026-12-15` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/scratch-todo-and-idle-pages-2026-12-16` | 2026-12-16 | bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/stale-proof-flags-2026-12-16` | 2026-12-16 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/tag-readiness-2026-12-14` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/tag-readiness-size-reading-2026-12-16` | 2026-12-16 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/tag-readiness-truth-2026-12-15` | 2026-12-16 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/two-tab-real-windows-2026-12-15` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `docs/windows-order-rebuild-2026-12-16` | 2026-12-16 | Bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797489154244-4eb3f8235` | 2026-12-17 | Buffy | `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/WIRE_HOWTO_FRESH_EYES_2026-12-16.md` | +74/-0 | A | all 1 commit(s) landed on main by subject (main: f065f73fa) |
| `failed-1797491050493-5875cc7a4` | 2026-12-17 | Buffy | `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/TEAM_README_FRESH_EYES_2026-12-16.md` | +92/-0 | A | all 1 commit(s) landed on main by subject (main: 6f928951d) |
| `failed-1797556545115-3c44ea0` | 2026-12-18 | Buffy | `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/HERD_WALK_FRESH_EYES_2026-12-17.md` | +150/-0 | A | all 1 commit(s) landed on main by subject (main: cb2dcc6c1) |
| `failed-1797610753000-e013225` | 2026-12-18 | Antigravity | `docs/audits/code-evaluation-2026-12-18.md` | +73/-0 | A | all 1 commit(s) landed on main by subject (main: 2368906f1) |
| `failed-1797612385000-04ae037b7` | 2026-12-18 | askkim-merge-train[bot] | `docs/audits/code-evaluation-2026-12-18.md` | +73/-0 | A | all 1 commit(s) landed on main by subject (main: 2368906f1) |
| `failed-1797612878000-04ae037b7` | 2026-12-18 | askkim-merge-train[bot] | `docs/audits/code-evaluation-2026-12-18.md` | +73/-0 | A | all 1 commit(s) landed on main by subject (main: 2368906f1) |
| `failed-1797631828389-cdffc33` | 2026-12-18 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797657466402-166bc2ba5` | 2026-12-19 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797658298974-6150e4dfc` | 2026-12-19 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797658678535-069b8b4cc` | 2026-12-19 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797659198627-518ac0d88` | 2026-12-19 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797661285000-2c078d244` | 2026-12-19 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797669779494-8bc8bc1` | 2026-12-19 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797678522618-cd3eb609f` | 2026-12-19 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797679183399-0ea2f34b9` | 2026-12-19 | askkim-merge-train[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797680319950-1b675c82f` | 2026-12-19 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797683919264-e31951c` | 2026-12-19 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797687438402-969bdc7d9` | 2026-12-19 | bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797690652771-615a58c` | 2026-12-19 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797691806367-ee7b6de` | 2026-12-19 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797699261999-f4b7cbd` | 2026-12-19 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797717749378-9c124cc16` | 2026-12-19 | Codebuff | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797721320209-9dd96a3b8` | 2026-12-19 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797724071685-8ed9c0d` | 2026-12-19 | askkim-merge-train[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797725513619-a694b2c34` | 2026-12-20 | askkim-merge-train[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797728530802-397794ba3` | 2026-12-20 | bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797729829731-c4177c0e8` | 2026-12-20 | bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797731095589-bf5ad4b` | 2026-12-20 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797731205818-8f67f91` | 2026-12-20 | Freebuff | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797731636947-76beaa219` | 2026-12-20 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797732223817-a82e2e5fb` | 2026-12-20 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797732240463-d98c3f7` | 2026-12-20 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797734040708-a2ce583` | 2026-12-20 | bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797735657332-faa700e22` | 2026-12-20 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `feat/admin-quick-add-1` | 2026-12-18 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `finding-import-receipt-words` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `finding-storage-cleared` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/about-in-plain-words-2026-12-15` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/admin-button-in-header-2026-12-15` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/archived-empty-words` | 2026-12-15 | Codebuff | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/audit-tail-2026-12-15` | 2026-12-16 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/backup-banner-direction-2026-12-15` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/backup-directions-refusals` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/breed-warning-form` | 2026-12-15 | askkim-merge-train[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/clock-warning-words-2026-12-15` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/contrast-misses-2026-12-15` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/device-check-plain-2026-12-15` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/device-words-and-memo-2026-12-15` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/empty-state-fails-2026-12-15` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/evans-stale-claims-2026-12-15` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/explore-more-chooser` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/explore-more-one-species` | 2026-12-15 | Codebuff | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/f10-2-share-htm` | 2026-12-14 | Codebuff | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/f10-3-settings-section-name` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/f10-4-breed-default` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/f10-5-pedigree-counts` | 2026-12-14 | Codebuff | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/first-run-holds-everywhere-2026-12-15` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/header-offline-1024` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/import-counts-true` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/import-preview-clarity-2026-12-15` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/kit-double-count` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/next-open-row` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/next-open-row-b` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/next-open-row-c` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/next-open-row-d` | 2026-12-15 | askkim-merge-train[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/next-open-row-e` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/next-open-row-f` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/next-open-row-g` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/next-open-row-h` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/next-open-row-i` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/notice-never-covers-header-2026-12-15` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/parent-missing-wording-2026-12-14` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/pedigree-phone-fit` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/pedigree-phone-order` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/queue-retrigger-on-online-2026-12-17` | 2026-12-17 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/sample-count-gap` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/share-card-qr-words` | 2026-12-16 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/slow-save-loaded-store` | 2026-12-16 | Bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/stud-fee-anchored-to-breeding-2026-12-15` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/two-tab-notice` | 2026-12-15 | askkim-merge-train[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/two-tab-photos` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/update-check-stale-2026-12-15` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/wire-append-ref` | 2026-12-15 | Bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `fix/wizard-scroll-spacing` | 2026-12-15 | Codebuff | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/0b498950ca2290b2438afa9d` | 2026-12-14 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/1c19e3a6bef12560cf92fe73` | 2026-12-15 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/1cbba776c6b896609b4b30cf` | 2026-12-15 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/24f845e9c2bb266b34a7ce70` | 2026-12-15 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/30083b3fbfdd3bbb08ade591` | 2026-12-18 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/35bd0958b8409838d6857fde` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/3925724e33a83eda60dc0db7` | 2026-12-15 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/3b5533a631abf80f32dca4f3` | 2026-12-17 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/41d21ccbfb9ee80d0ea913e7` | 2026-12-02 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/4eb2af66f8630c3c33951087` | 2026-12-12 | github-actions[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/4effa6a4f8f0f4203f608929` | 2026-12-16 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/548c9e2e944c9a1d4d3a336a` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/57610749981f785306caf637` | 2026-12-10 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/5ad2aa1483a6c9f258a904ba` | 2026-12-11 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/6a3fffc4dc0f7de3c81ce988` | 2026-12-13 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/6b38ffd1b0270708fe55e783` | 2026-12-15 | askkim-merge-train[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/6c41a22de95cc7748aebb01a` | 2026-12-17 | Bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/6e17cdf2217a771b9c599c6b` | 2026-12-18 | askkim-merge-train[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/6e6556792824666586a4026e` | 2026-12-18 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/802aa3797a2fa136339e78f0` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/80cd5dbe2c4d09391aa966e5` | 2026-12-12 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/8a9de0a57801455a709cde40` | 2026-12-14 | Codebuff | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/8b75ddd35f83d1f07dbc1a3c` | 2026-12-15 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/8ba98f9bc7f28e7f75061f15` | 2026-12-15 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/8cf9b5ede951a48b50443728` | 2026-12-19 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/8f304e48099e7fbd027afa81` | 2026-12-17 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/922d914d0edc9d6a80470fa3` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/936944802a14be451558ab1c` | 2026-12-18 | Bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/9cf7cf9805c01d1965093f9b` | 2026-12-14 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/a1205c721a1f0efcbb32e81e` | 2026-12-20 | bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/a3e6711558b8a776e1735568` | 2026-12-19 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/a95666745263605b7690dd6b` | 2026-12-19 | bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/a9fa99fbf7c69711b36fce4f` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/aaa2bb257e276733df65b7c7` | 2026-12-17 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/b04dc56fff7214a86da69c9a` | 2026-12-18 | askkim-merge-train[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/b099ec94230427a8a1395e30` | 2026-12-18 | askkim-merge-train[bot] | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/b3e8d40e8eb690ad93302099` | 2026-12-14 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/bd5e3cc098e2cd80baf888fc` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/c13c4a6c7ce963389a881ae3` | 2026-12-18 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/c5b9fcf3dcd0c36bdc0d78ff` | 2026-12-20 | Freebuff | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/d22dbb5a3ea1db88b1d9cc19` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/d3111cc142fa1318e337b90e` | 2026-12-16 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/da5983e813b39022c5d693cc` | 2026-12-16 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/ed3411b087e9e735a0d625c9` | 2026-12-18 | Bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/f10-7-import-counts` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/f3b969fbe2989909e8c9be57` | 2026-12-18 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/f605b31a7dbca16af0c44f17` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/f95d167b79fdef589d0128da` | 2026-12-14 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/m8-a3-animal-csv-config` | 2026-12-18 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `freebuff/offline-readiness-2026-12-14` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `job-10-delete-restore-counts` | 2026-12-16 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `job-13-qr-handoff` | 2026-12-16 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `job-15-check-cost` | 2026-12-16 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `job-16-cheap-check` | 2026-12-16 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `job-23-one-thing-two-names` | 2026-12-16 | AskKim | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `job-8-network-and-full-storage` | 2026-12-16 | Bo | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `job4-empty-states-2026-12-14` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `measure/keeper-build-2026-12-14` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `measure/sample-row-counts` | 2026-12-14 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `perf/entry-chunk-room-372` | 2026-12-15 | Freebuff | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `regression-walk-2026-12-14` | 2026-12-15 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `regression-walk-desktop-2026-12-14` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `tag-walk-2026-12-14` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `test/inbreeding-phone-2026-12-15` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `v3-bar-recheck-2026-12-14` | 2026-12-15 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `walk/module-seams-2026-12-16` | 2026-12-16 | Buffy B | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `wire/casey-2026-12-15` | 2026-12-15 | Casey | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `wire/casey-install-hint-2026-12-15` | 2026-12-15 | Codebuff | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `wo/f14-external-importer-parse-signal` | 2026-12-17 | Buffy | (none) | +0/-0 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `bo-capabilities` | 2026-12-13 | AskKim | `docs/agent/WHAT_BUFFY_CAN_DO.md` | +29/-0 | B | superseded by the live page `AskKim/buffy` `agent/WHAT_AN_ASSISTANT_CAN_DO.md`; the old `docs/agent/WHAT_BUFFY_CAN_DO.md` page was never landed and the team docs now live in buffy. |
| `docs/assistant-round-2026-12-15` | 2026-12-15 | Casey | `docs/agent/rules/ASSISTANT_ROUND.md` | +53/-0 | B | the same rule page landed as `f92583421` (`docs(agent): add the assistant-round rule page and §7 pointer`); main later edited it. |
| `fix/merge-button-weights` | 2026-12-15 | Buffy | `docs/README.md`, `docs/agent/README.md`, `docs/agent/state/fix-merge-button-weights-2026-12-14.md` | +108/-0 | B | the question was answered and logged: main `docs/decisions/decisions.json` has the ruling (merge button names no weights), added in `e427e6403`; the old state page was not kept. |
| `queue-1797737811772-5e0b2dff7` | 2026-12-20 | Buffy | `docs/README.md`, `docs/agent/LIVE_DOCS.txt`, `docs/agent/README.md`, `docs/agent/findings/BOOT_NAMES_SWEEP_2026-12-20.md` | +40/-0 | D | fresh `queue-*` branch (03:36Z); active merge-queue work (boot-file stale-name sweep). The next merge-train run settles it. |

### Breeding, calendar, tasks, herd and domain code (43)

| Branch | Last commit | Author | Files touched | Size | Label | Evidence / note |
| --- | --- | --- | --- | ---: | :---: | --- |
| `failed-1796945353862-cd0861b` | 2026-12-10 | AskKim | `CHANGELOG.md`, `KNOWLEDGE_BASE.md`, `docs/plans/claims/plan-show-legs-calendar-split.json`, `docs/plans/plan-show-legs-calendar-split.yaml` +22 more | +418/-111 | A | all 1 commit(s) landed on main by subject (main: 88ac35b9e) |
| `failed-1796945428143-3d0537f` | 2026-12-10 | AskKim | `CHANGELOG.md`, `KNOWLEDGE_BASE.md`, `docs/plans/claims/plan-show-legs-calendar-split.json`, `docs/plans/plan-show-legs-calendar-split.yaml` +22 more | +412/-110 | A | all 1 commit(s) landed on main by subject (main: 88ac35b9e) |
| `failed-1796945926109-4fae0e7` | 2026-12-10 | AskKim | `CHANGELOG.md`, `KNOWLEDGE_BASE.md`, `docs/plans/claims/plan-show-legs-calendar-split.json`, `docs/plans/plan-show-legs-calendar-split.yaml` +23 more | +416/-112 | A | all 1 commit(s) landed on main by subject (main: 88ac35b9e) |
| `failed-1797016914000-679b993` | 2026-12-11 | AskKim | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/workorder-breeding-calendar.yaml`, `src/components/BreedingCalendarPanel.tsx` +3 more | +261/-64 | A | all 1 commit(s) landed on main by subject (main: 0b90d1353) |
| `failed-1797073976176-4f3516b` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `src/app/__tests__/pedigreePdfActions.test.ts`, `src/app/adminPlanRunSummary.ts`, `src/app/pedigreePdfActions.ts` +6 more | +467/-17 | A | all 1 commit(s) landed on main by subject (main: f2cac8c7a) |
| `failed-1797092433-1fa08b17` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/workorder-prompt10-part-b.yaml`, `src/components/BreedingCalendarPanel.tsx` +7 more | +165/-21 | A | all 1 commit(s) landed on main by subject (main: e5b1f570a) |
| `failed-1797100247-286b9811` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/claims/handoff-opfs-sahpool-hardening.json`, `docs/plans/claims/workorder-prompt10-part-b.json` +9 more | +129/-63 | A | all 2 commit(s) landed on main by subject (main: 3fd02d171, 5d0e8423f) |
| `failed-1797113785-645d8fd6` | 2026-12-12 | Buff | `EXTRACTION_INVENTORY.md`, `KNOWLEDGE_BASE.md`, `MODULES.md`, `docs/agent/AGENT_READING_MAP.md` +17 more | +471/-31 | A | all 1 commit(s) landed on main by subject (main: 18ec15adb) |
| `failed-1797153769659-bca31f3` | 2026-12-13 | Freebuff agent | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/claims/workorder-first-run-walk-fixes.json`, `docs/plans/workorder-first-run-walk-fixes.yaml` +10 more | +175/-78 | A | two of three commits landed (`d3ce7feee`, `deec0f7c1`); the residual is only a generated-render rebuild commit. |
| `failed-1797154069477-bca31f3` | 2026-12-13 | Freebuff agent | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/claims/workorder-first-run-walk-fixes.json`, `docs/plans/workorder-first-run-walk-fixes.yaml` +10 more | +175/-78 | A | same branch content as `failed-1797153769659-bca31f3`; both landed commits are on main, residual is generated renders only. |
| `failed-1797154823716-ed24e09` | 2026-12-13 | AskKim | `KNOWLEDGE_BASE.md`, `src/components/HerdScreen.tsx`, `src/components/__tests__/animalProfileView.render.test.tsx`, `src/components/__tests__/herdScreenResiduals.render.test.tsx` +2 more | +79/-11 | A | all 1 commit(s) landed on main by subject (main: 6b7e779c5) |
| `failed-1797155489714-d7193ae` | 2026-12-13 | AskKim | `KNOWLEDGE_BASE.md`, `src/components/__tests__/herdScreenResiduals.render.test.tsx`, `src/components/herd/HerdCareJournal.tsx` | +69/-13 | A | all 2 commit(s) landed on main by subject (main: 6b7e779c5, 6b7e779c5) |
| `failed-1797155995939-9dd1528` | 2026-12-13 | askkim-merge-train[bot] | `KNOWLEDGE_BASE.md`, `src/components/__tests__/herdScreenResiduals.render.test.tsx`, `src/components/herd/HerdCareJournal.tsx`, `src/domain/__tests__/modelsHelpers.test.ts` +1 more | +92/-24 | A | all 2 commit(s) landed on main by subject (main: 6b7e779c5, 6b7e779c5) |
| `failed-1797156386586-9045ee1` | 2026-12-13 | AskKim | `KNOWLEDGE_BASE.md`, `src/components/__tests__/herdScreenResiduals.render.test.tsx`, `src/components/herd/HerdCareJournal.tsx`, `src/domain/__tests__/modelsHelpers.test.ts` +1 more | +92/-24 | A | all 1 commit(s) landed on main by subject (main: 6b7e779c5) |
| `failed-1797156770805-dde575f` | 2026-12-13 | AskKim | `KNOWLEDGE_BASE.md`, `src/components/__tests__/herdScreenResiduals.render.test.tsx`, `src/components/herd/HerdCareJournal.tsx`, `src/domain/__tests__/modelsHelpers.test.ts` +1 more | +91/-29 | A | all 1 commit(s) landed on main by subject (main: 6b7e779c5) |
| `failed-1797185538119-7bfdafa` | 2026-12-13 | askkim-merge-train[bot] | `KNOWLEDGE_BASE.md`, `docs/agent/MEMORY_MAP.md`, `docs/agent/memory-map/README.md`, `docs/agent/memory-map/generate.mjs` +8 more | +746/-18 | A | two of three commits landed (`a95942139`, `e69085dae`); the residual is a `knowledge: regenerate after the merge` commit only. |
| `failed-1797356690189-5eb25f8` | 2026-12-15 | Codebuff | `KNOWLEDGE_BASE.md`, `docs/agent/team/wire/INDEX.md`, `docs/agent/team/wire/chats.md`, `src/components/__tests__/breedingCascadeHub.render.test.tsx` +1 more | +193/-4 | A | code/test commits landed (`4814f2247`, `e86621d36`); net branch diff is only two wire books plus a revert commit. |
| `failed-1797510960478-ead403e` | 2026-12-17 | Buffy | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/COVERAGE_FLOORS_2026-12-17.md` +10 more | +1020/-6 | A | all 1 commit(s) landed on main by subject (main: d7532e967) |
| `failed-1797511707187-8f6a2a6` | 2026-12-17 | Buffy | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/COVERAGE_FLOORS_2026-12-17.md` +10 more | +1020/-6 | A | all 1 commit(s) landed on main by subject (main: d7532e967) |
| `failed-1797511978353-8f6a2a6` | 2026-12-17 | Buffy | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/COVERAGE_FLOORS_2026-12-17.md` +10 more | +1020/-6 | A | all 1 commit(s) landed on main by subject (main: d7532e967) |
| `failed-1797513218177-d1858b9` | 2026-12-17 | Buffy | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/COVERAGE_FLOORS_2026-12-17.md` +10 more | +1020/-6 | A | all 1 commit(s) landed on main by subject (main: d7532e967) |
| `fix/f10-6-doors` | 2026-12-15 | Buffy | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/state/fix-f10-6-doors-2026-12-14.md` +9 more | +203/-65 | A | all 1 commit(s) landed on main by subject (main: 27a21fc59) |
| `freebuff/9eff2abc985d475c6cf47d7e` | 2026-12-15 | Bo | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/findings/KEEPER_WALK_BACKUP_RESTORE_COLD_STORE_2026-12-15.md`, `docs/agent/rules/AGENT_READING_MAP.md` +75 more | +1245/-200 | A | all 14 commit(s) landed on main by subject (main: d0ac9a277, 1ce5e6098, 1feea833a…) |
| `perf/entry-chunk-room-final` | 2026-12-15 | Freebuff | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/state/BUDGET_DIRECTIONS.md` +8 more | +502/-152 | A | all 1 commit(s) landed on main by subject (main: 4bf9dd359) |
| `failed-1796791294452-cec8a49` | 2026-12-09 | AskKim | `AGENTS.md`, `KNOWLEDGE_BASE.md`, `docs/agent/AGENT_READING_MAP.md`, `docs/agent/PLATFORM_RULES_FINDINGS.md` +20 more | +154/-75 | B | the Vitest sql.js memoization and DOM-free split landed as `86121ae35` (`perf(vitest): memoize sql.js and run 12 DOM-free suites in node`); later refactors moved the remaining test files. |
| `failed-1797026000000-ff7e4add` | 2026-12-11 | AskKim | `KNOWLEDGE_BASE.md`, `docs/agent/AGENT_READING_MAP.md`, `docs/knowledge/07-engineering-system.md`, `src/components/__tests__/breedingScreen.deep.render.test.tsx` | +30/-7 | B | the blank-parent and origin-dialog breeding-test fixes landed as `8427c7f5c` (`test(breeding): read the pairing logger and outcome dialog through the blank-parent rules`) and later breeding test updates; main tests carry the new expectations. |
| `failed-1797185550603-a19e47a` | 2026-12-13 | Buffy | `KNOWLEDGE_BASE.md`, `docs/agent/FRIEND_READY_FLOOR.md`, `docs/agent/WALK_FIRST_TIME_KEEPER.md`, `docs/agent/team/WIRE.md` +6 more | +131/-50 | B | the three fixes landed separately on 2026-12-13: `a9994c64f` (ARBA readiness note), `c822702f4` (parents leave collapsed details) and `b0d9ea3dc` (first keeper registers from Home). Floor-doc change was superseded by later readiness/floors moves. |
| `failed-1797217669387-5ff6ad8` | 2026-12-14 | AskKim | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `src/app/adminPlanRunSummary.ts`, `src/components/__tests__/pedigreeScreenModes.render.test.tsx` +3 more | +32/-24 | B | landed as `edc91f189` (`test(pedigree): read the five-generation floor and its note`). |
| `failed-1797559222331-901c3f1cc` | 2026-12-18 | github-actions[bot] | `EXTRACTION_INVENTORY.md`, `KNOWLEDGE_BASE.md`, `MODULES.md`, `THIRD_PARTY_NOTICES.md` +27 more | +2113/-61 | B | Admin Quick Add landed as `5e1171613` (`feat(admin): add Admin Quick Add and cached photo pack`) plus follow-ups `00048feeb` and `68a48a74c`. |
| `failed-1797560803614-ba0c63a63` | 2026-12-18 | github-actions[bot] | `EXTRACTION_INVENTORY.md`, `KNOWLEDGE_BASE.md`, `MODULES.md`, `THIRD_PARTY_NOTICES.md` +27 more | +2120/-61 | B | same Admin Quick Add work; covered by `5e1171613`, `00048feeb` and `68a48a74c`. |
| `failed-1797737362812-af7203790` | 2026-12-20 | Buffy | `KNOWLEDGE_BASE.md`, `src/components/BreedingScreen.tsx`, `src/components/HelpDocumentationModal.tsx`, `src/components/__tests__/breedingScreen.deep.render.test.tsx` +10 more | +448/-183 | B | breeding kit-count helpers were superseded later the same day by `b38b36b31` (`fix(breeding): create one kit per live-born kit, never fewer after weaning`) touching the same files. |
| `freebuff/0b7b38448c6638cd3bd5a21d` | 2026-12-16 | Buffy | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/MESSY_DATA_2026-12-16.md` +11 more | +228/-14 | B | MESSY-5 sex warning landed as `8d7e279a4` (`fix(import/csv): warn when an unreadable sex value becomes Unknown`); main has the warning and tests. |
| `perf/entry-chunk-room` | 2026-12-15 | Freebuff | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/state/entry-chunk-room-2026-12-14.md` +5 more | +452/-141 | B | superseded by `perf/entry-chunk-room-final`, whose commit landed as `4bf9dd359` (`perf(chunks): find 1,251 B for the entry chunk and put both ceilings back`). |
| `walk/messy-data-2026-12-16` | 2026-12-16 | Buffy B | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/findings/MESSY_DATA_2026-12-16.md`, `docs/agent/team/wire/INDEX.md` +7 more | +255/-34 | B | MESSY-1 fix (`keep untagged same-name animals apart`) landed as `93e65e2e6` (`fix(import/calendar): fix MESSY-1 and MESSY-6, keep MESSY-4 guard`); main `pedigreeImportEngine.ts` has the untagged-name rule. |
| `failed-1797117143000-baf844964` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `src/components/__tests__/breedingDateValidation.test.ts`, `src/components/breeding/LitterOutcomeModal.tsx`, `src/components/breeding/useBreedingBindings.tsx` +2 more | +189/-37 | C | one shared breeding due-date check (`breedingDateImpossibility`, due-before-kindling and missing-bred-date guards) in `src/domain/models/breedingDateRules.ts` plus `LitterOutcomeModal.tsx`, `useBreedingBindings.tsx`, `useBreeding.ts`, `breedingDateValidation.test.ts`; 5 files +184/-32; unlanded — main has the older two checks only. |
| `failed-1797117374000-a75228519` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `out/us-1280.png`, `out/us-390.png`, `src/components/__tests__/breedingDateValidation.test.ts` +4 more | +189/-37 | C | same unlanded due-date check as `failed-1797117143000-baf844964` plus two walk screenshots and a plan note; files as above plus `out/us-*.png`. |
| `failed-1797117766000-a75228519` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `docs/plans/workorder-first-run-walk-fixes.yaml`, `out/us-1280.png`, `out/us-390.png` +5 more | +191/-37 | C | same unlanded due-date check plus an ultrasound due-date sentence note and one plan line; files as above plus `docs/plans/workorder-first-run-walk-fixes.yaml`. |
| `failed-1797611344841-79ce55163` | 2026-12-18 | AskKim | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/rules/COVERAGE.md` +4 more | +335/-2 | C | adds `src/domain/__tests__/healthReferenceBacklog.test.ts` (253 lines) and the coverage doc row for healthReference backlog edges; unlanded, no test of that name on main. |
| `failed-1797612012182-76316e9d6` | 2026-12-18 | AskKim | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/rules/COVERAGE.md` +4 more | +335/-2 | C | same healthReference backlog test commit (`79ce55163`) as `failed-1797611344841-79ce55163`; unlanded duplicate branch. |
| `failed-1797613867626-cc18c4edb` | 2026-12-18 | askkim-merge-train[bot] | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/rules/COVERAGE.md` +4 more | +334/-2 | C | same healthReference backlog test commit plus a stale `adminPlanRunSummary.ts` line; unlanded duplicate branch. |
| `failed-1797693811712-81450dd08` | 2026-12-19 | github-actions[bot] | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/state/google-oauth-redirect-setup-2026-12-19.md` +9 more | +292/-16 | C | OAuth redirect base fix: add `webOAuthRedirectPath()` and use `import.meta.env.BASE_URL` in `src/storage/cloudAppFolderSync.ts` and `src/utils/googleCalendarClient.ts` plus tests; 7 files +90/-11; unlanded — main still uses `window.location.pathname`. |
| `failed-1797695133961-0c60ee9f9` | 2026-12-19 | github-actions[bot] | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/state/google-oauth-redirect-setup-2026-12-19.md` +9 more | +293/-16 | C | same OAuth redirect base commit (`fecb0f3e3`) as `failed-1797693811712-81450dd08`; unlanded duplicate branch. |
| `queue-1797737800000-7d7e1c4` | 2026-12-20 | Buffy | `EXTRACTION_INVENTORY.md`, `KNOWLEDGE_BASE.md`, `MODULES.md`, `docs/agent/findings/tasks-print-2026-12-20/tasks-print-preview-1280.png` +11 more | +699/-24 | D | fresh `queue-*` branch (03:36Z) based on landed `a0a209ade` plus Tasks print commit `502385e17`; active merge-queue work. The next merge-train run settles it. |

### Import/export, storage, PWA and OAuth code (26)

| Branch | Last commit | Author | Files touched | Size | Label | Evidence / note |
| --- | --- | --- | --- | ---: | :---: | --- |
| `failed-1796884255253-99af2d6` | 2026-12-10 | AskKim | `KNOWLEDGE_BASE.md`, `docs/plans/claims/handoff-coverage-post-split.json`, `docs/plans/claims/handoff-coverage-storage.json`, `docs/plans/handoff-coverage-storage.yaml` +1 more | +109/-5 | A | all 1 commit(s) landed on main by subject (main: 79e9e14f2) |
| `failed-1796889677656-fe2a310` | 2026-12-10 | AskKim | `KNOWLEDGE_BASE.md`, `docs/plans/claims/handoff-coverage-app-shell.json`, `docs/plans/claims/handoff-coverage-post-split.json`, `docs/plans/handoff-coverage-app-shell.yaml` +1 more | +107/-5 | A | all 1 commit(s) landed on main by subject (main: 0b3e29f4f) |
| `failed-1796889775055-8700bed` | 2026-12-10 | AskKim | `KNOWLEDGE_BASE.md`, `docs/plans/claims/handoff-coverage-app-shell.json`, `docs/plans/claims/handoff-coverage-post-split.json`, `docs/plans/handoff-coverage-app-shell.yaml` +1 more | +107/-5 | A | all 1 commit(s) landed on main by subject (main: 0b3e29f4f) |
| `failed-1797098843-76f5125c` | 2026-12-12 | AskKim | `EXTRACTION_INVENTORY.md`, `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/claims/README.md` +12 more | +131/-226 | A | all 8 commit(s) landed on main by subject (main: 2d3a1e076, 0887baa05, 0887baa05…) |
| `failed-1797099897-e2479ef4` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/claims/handoff-opfs-sahpool-hardening.json`, `docs/plans/handoff-opfs-sahpool-hardening.yaml` +4 more | +93/-18 | A | all 1 commit(s) landed on main by subject (main: 5d0e8423f) |
| `failed-1797102078-359e70c7` | 2026-12-12 | AskKim | `EXTRACTION_INVENTORY.md`, `KNOWLEDGE_BASE.md`, `MODULES.md`, `docs/agent/AGENT_READING_MAP.md` +15 more | +371/-38 | A | all 2 commit(s) landed on main by subject (main: 1497be118, 83b189cdc) |
| `failed-1797103517000-279aa35f` | 2026-12-12 | AskKim | `.github/workflows/ci.yml`, `docs/agent/AGENT_READING_MAP.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/handoff-v4-package-shell-and-gate-split.yaml` +6 more | +337/-5 | A | all 1 commit(s) landed on main by subject (main: 9ad53c574) |
| `failed-1797109592-13418159` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/claims/workorder-data-in-out.json`, `docs/plans/workorder-data-in-out.yaml` +5 more | +223/-9 | A | all 1 commit(s) landed on main by subject (main: d25c0a0ef) |
| `failed-1797218912096-ddaaf4d` | 2026-12-14 | AskKim | `KNOWLEDGE_BASE.md`, `src/storage/__tests__/es2018AndPwaUpdate.test.ts` | +4/-1 | A | the test mock line is in main: `es2018AndPwaUpdate.test.ts` sets `controller: { state: 'activated' }` (added in `fc43bea26`). |
| `failed-1797367089861-1f0f5dd` | 2026-12-15 | Codebuff | `KNOWLEDGE_BASE.md`, `MODULES.md`, `docs/README.md`, `docs/agent/findings/STORAGE_CLEARED_DIALOG.md` +16 more | +827/-17 | A | all 2 commit(s) landed on main by subject (main: 090c8e731, c49f0b36e) |
| `failed-1797468022606-af3a8ed` | 2026-12-17 | AskKim | `.github/workflows/build-windows-installer.yml`, `KNOWLEDGE_BASE.md`, `desktop-wrapper/BRIDGE_CONTRACT.md`, `desktop-wrapper/INSTALLER_TARGETS.md` +19 more | +1013/-113 | A | all 5 commit(s) landed on main by subject (main: 8b062dbe5, 533076e3a, 0c9c4be53…) |
| `failed-1797567297442-47a52e1f6` | 2026-12-18 | Buffy | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/PHONE_TEST_LIST.md`, `docs/agent/README.md` +25 more | +577/-85 | A | all 2 commit(s) landed on main by subject (main: c31ed7cba, 1f921f318) |
| `failed-1797568716539-66dc58078` | 2026-12-18 | Buffy | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/PHONE_TEST_LIST.md`, `docs/agent/README.md` +25 more | +584/-85 | A | all 2 commit(s) landed on main by subject (main: c31ed7cba, 1f921f318) |
| `failed-1797574747303-700b8ac1b` | 2026-12-18 | Buffy | `KNOWLEDGE_BASE.md`, `apple-wrapper/BRIDGE_CONTRACT.md`, `desktop-wrapper/BRIDGE_CONTRACT.md`, `desktop-wrapper/src-tauri/src/shell_naming.rs` +5 more | +268/-72 | A | all 1 commit(s) landed on main by subject (main: 8f0e5c4b9) |
| `failed-1797575283132-2330d7e14` | 2026-12-18 | Buffy | `KNOWLEDGE_BASE.md`, `apple-wrapper/BRIDGE_CONTRACT.md`, `desktop-wrapper/BRIDGE_CONTRACT.md`, `desktop-wrapper/src-tauri/src/shell_naming.rs` +5 more | +268/-72 | A | all 1 commit(s) landed on main by subject (main: 8f0e5c4b9) |
| `failed-1797612344105-11404e263` | 2026-12-18 | Buffy B | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/state/coverage-backlog-backupstatus-2026-12-18.md` +3 more | +299/-2 | A | all 1 commit(s) landed on main by subject (main: 378170c03) |
| `check/untested-area-2026-12-16` | 2026-12-16 | Bo | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/findings/UNTESTED_AREA_BACKUP_RESTORE_2026-12-16.md`, `docs/agent/state/IDLE_WORK.md` +6 more | +143/-6 | B | the fix and its worker tests landed as `063c1ff5a` (same idle job 18, SyntaxError across worker reply); the branch residual is stale docs/wire and older test drift. |
| `failed-1797026520000-5918cfc3` | 2026-12-11 | AskKim | `KNOWLEDGE_BASE.md`, `src/__tests__/serviceWorker.test.ts`, `src/sw.ts`, `vite.config.ts` | +82/-11 | B | same precache change landed as `910ebf872` (`perf(pwa): keep the developer console out of the precache, with the Admin toolkit`); main `src/sw.ts` has the on-demand route. |
| `failed-1797110972-c0022744` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `scripts/chunk-budget.json`, `src/components/StorageWarningBanner.tsx`, `src/domain/__tests__/csvExport.test.ts` +3 more | +87/-107 | B | the kindling-card precache work landed under `a59d9cba7` (`Put the precache ceiling back and hold the kindling card`) and `6499bfa5b` (`Bring the kindling card back under the rebuilt tree`); main has the kindling CSV exporter. |
| `failed-1797111495-f1dcaa1b` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `scripts/chunk-budget.json`, `src/components/StorageWarningBanner.tsx`, `src/domain/__tests__/csvExport.test.ts` +6 more | +84/-123 | B | same work as `failed-1797110972-c0022744`; covered by `a59d9cba7` and `6499bfa5b`. |
| `failed-1797523526671-3d4bbb035` | 2026-12-17 | AskKim | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/IPHONE_UPDATE_PAGE_NOT_FOUND_2026-12-17.md` +9 more | +468/-10 | B | landed as `aca0f01e4` (`Fix iPhone stale-update recovery notice and evaluate stale screens`): same `lazyRoute.tsx`, `sw.ts`, `DevelopmentErrorBoundary.tsx`, tests and `IPHONE_UPDATE_PAGE_NOT_FOUND_2026-12-17.md` (307 lines vs 295). |
| `failed-1797524286873-2d02cff2a` | 2026-12-17 | Codebuff | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/IPHONE_UPDATE_PAGE_NOT_FOUND_2026-12-17.md` +9 more | +467/-10 | B | same stale-update branch as `3d4bbb035` plus a docs status commit; all code and the iPhone finding landed in `aca0f01e4`. |
| `failed-1797525320018-99be4244f` | 2026-12-17 | Codebuff | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/IPHONE_UPDATE_PAGE_NOT_FOUND_2026-12-17.md` +9 more | +467/-10 | B | same stale-update branch as `3d4bbb035`; covered by `aca0f01e4`. |
| `failed-1797526946390-1fbb42549` | 2026-12-17 | Buffy | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/IPHONE_UPDATE_PAGE_NOT_FOUND_2026-12-17.md` +7 more | +459/-21 | B | same stale-update branch as `3d4bbb035`; covered by `aca0f01e4`. |
| `failed-1797527697826-f4840e9bf` | 2026-12-17 | AskKim | `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/README.md`, `docs/agent/findings/IPHONE_UPDATE_PAGE_NOT_FOUND_2026-12-17.md` +7 more | +459/-21 | B | its substantive docs commits landed by subject; the residual is stale-update work covered by `aca0f01e4` plus a wire timestamp-order edit superseded by later bot wire rebuilds. |
| `failed-1797555254357-8f2038c` | 2026-12-18 | Buffy | `EXTRACTION_INVENTORY.md`, `KNOWLEDGE_BASE.md`, `MODULES.md`, `docs/README.md` +13 more | +518/-177 | B | Back Up Now rescue landed as `60d897728` (`DURABLE-BACKUP-NOW-1: add Back Up Now rescue backup action`) and `e252820c4` (`make Back Up Now rescue durable before V3 tag`). |

### UI, admin, shell and test code (16)

| Branch | Last commit | Author | Files touched | Size | Label | Evidence / note |
| --- | --- | --- | --- | ---: | :---: | --- |
| `failed-1796879838358-faaeb35` | 2026-12-10 | AskKim | `KNOWLEDGE_BASE.md`, `docs/plans/handoff-coverage-store-hooks.yaml`, `src/hooks/__tests__/speciesSelectors.test.ts` | +235/-2 | A | all 1 commit(s) landed on main by subject (main: 390995371) |
| `failed-1796890053445-2605a30` | 2026-12-10 | AskKim | `KNOWLEDGE_BASE.md`, `docs/plans/claims/handoff-coverage-app-shell.json`, `docs/plans/claims/handoff-coverage-post-split.json`, `docs/plans/handoff-coverage-app-shell.yaml` +1 more | +98/-5 | A | all 1 commit(s) landed on main by subject (main: e7fe3a3c7) |
| `failed-1797012475681-379b89b` | 2026-12-11 | AskKim | `KNOWLEDGE_BASE.md`, `src/components/__tests__/reportsJournalBench.render.test.tsx` | +6/-2 | A | test fix already in main: `reportsJournalBench.render.test.tsx` now derives the queue count from the rendered Bench Queue line. |
| `failed-1797095858-1abb00af` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/workorder-prompt11-part-c.yaml`, `src/app/adminPlanRunSummary.ts` +1 more | +23/-9 | A | all 1 commit(s) landed on main by subject (main: 0825e00ce) |
| `failed-1797096109-411cb74f` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/workorder-prompt11-part-c.yaml`, `src/app/adminPlanRunSummary.ts` +2 more | +30/-11 | A | all 2 commit(s) landed on main by subject (main: 8f8e71714, 0825e00ce) |
| `failed-1797096328-8a605164` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/workorder-prompt11-part-c.yaml`, `src/app/adminModuleReference.ts` +5 more | +35/-22 | A | all 3 commit(s) landed on main by subject (main: 19d2f9d91, 8f8e71714, 0825e00ce) |
| `failed-1797098156-23dd5fd1` | 2026-12-12 | AskKim | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/plans/claims/workorder-prompt11-part-c.json`, `docs/plans/workorder-prompt11-part-c.yaml` +6 more | +108/-65 | A | all 1 commit(s) landed on main by subject (main: 5f36ae33b) |
| `failed-1797173386933-5af885d` | 2026-12-13 | Buffy | `KNOWLEDGE_BASE.md`, `scripts/hidden-omission-pages.ts`, `scripts/verify-hidden-omission.ts`, `src/app/__tests__/hiddenOmissionPages.test.ts` | +212/-18 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797173867173-b76d123` | 2026-12-13 | Buffy | `KNOWLEDGE_BASE.md`, `scripts/hidden-omission-pages.ts`, `scripts/verify-hidden-omission.ts`, `src/app/__tests__/hiddenOmissionPages.test.ts` | +211/-32 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797185202449-c83dc12` | 2026-12-13 | Freebuff agent | `KNOWLEDGE_BASE.md`, `docs/agent/REMAINING_WORK.md`, `docs/agent/team/ASK.md`, `docs/agent/team/WIRE.md` +2 more | +61/-7 | A | adds nothing to main (three-dot diff or merge-tree equals main tree) |
| `failed-1797686330356-96695c14b` | 2026-12-19 | bo | `.github/structure.txt`, `.github/workflows/generated-files-check.yml`, `KNOWLEDGE_BASE.md`, `docs/README.md` +9 more | +799/-9 | A | all 1 commit(s) landed on main by subject (main: 969bdc7d9) |
| `fix/offline-notice-words` | 2026-12-15 | Buffy | `EXTRACTION_INVENTORY.md`, `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/state/fix-offline-words-2026-12-14.md` +7 more | +224/-8 | A | all 1 commit(s) landed on main by subject (main: 357da2c63) |
| `failed-1797518163259-be0f816` | 2026-12-17 | AskKim | `docs/README.md`, `docs/agent/MEMORY_JOGGER.md`, `docs/agent/README.md`, `docs/agent/rules/MEMORY_AND_JUDGEMENT.md` +12 more | +76/-68 | B | the AskKim/Misc → AskKim/staging rename was completed by later docs moves; main live rule pages already say `AskKim/staging` and no live rule page mentions AskKim/Misc. |
| `failed-1797518590255-2ef613e` | 2026-12-17 | AskKim | `docs/README.md`, `docs/agent/MEMORY_JOGGER.md`, `docs/agent/README.md`, `docs/agent/rules/MEMORY_AND_JUDGEMENT.md` +12 more | +76/-68 | B | same commit as `failed-1797518163259-be0f816`; rename completed by later docs moves. |
| `failed-1797561356608-c6a3ec026` | 2026-12-18 | AskKim | `EXTRACTION_INVENTORY.md`, `KNOWLEDGE_BASE.md`, `docs/README.md`, `docs/agent/PHONE_TEST_LIST.md` +14 more | +762/-88 | B | Home calm stack landed as `d0fbf73e0` (`fix(home): compress Home notices into one calm stack`) with its own `homeBannerCalm` tests and state page. |
| `failed-1797615146642-e419995` | 2026-12-18 | github-actions[bot] | `KNOWLEDGE_BASE.md`, `scripts/verify-audit-budget.ts`, `src/domain/__tests__/windowsGates.test.ts` | +7/-1 | B | superseded by `2a9aa60dc` (`fix(merge-train): stop keeper budget reusing the dev-preview dist`): main now passes `{ ...process.env, PEDIGREE_HIDDEN_AUDIT: '', DEV_PAGES_REPO: '' }` to the keeper build, so the old `delete env.DEV_PAGES_REPO` fix is no longer needed. |



## Rescue notes (Step 3)

- **C ported and queued, not yet confirmed on main:** `failed-1797693811712-81450dd08` (and its duplicate `failed-1797695133961-0c60ee9f9`) — the OAuth redirect base fix was ported cleanly onto fresh `main` as commit `75e8141e9` (`fix(oauth): use build base for browser redirects (OAUTH-REDIRECT-BASE-1)`) and pushed on `queue-1797739902121-75e8141`. Comments were adjusted to avoid the domain term that the extraction gate forbids. Focused tests (5 files, 217 tests), `npx tsc --noEmit`, `npm run verify:gates` and `npm run build` passed on the port. The Merge Train had not merged the queue branch when this job ended; `origin/main` was `3cf9fbd9f` (other queue landings) and the queue branch was still open. The triage base stayed `465a894ad`.
- **C written up as findings, not ported:** the three shared due-date check branches (`failed-1797117143000-baf844964`, `failed-1797117374000-a75228519`, `failed-1797117766000-a75228519`) → `FINDINGS_due-date-check.md`; the three healthReference backlog test branches (`failed-1797611344841-79ce55163`, `failed-1797612012182-76316e9d6`, `failed-1797613867626-cc18c4edb`) → `FINDINGS_healthreference-tests.md`. Both are medium-sized or touch files rewritten since the branch date.
- **D left alone:** the old Dependabot dev-dependencies branch needs the owner's decision; the five fresh `queue-*` branches are merge-queue work and were not ported by hand. One of them, `queue-1797737811772-5e0b2dff7`, landed on `main` at `e8a5b9dbd` while this job ran; the other four were still in the queue at report write.
- **Not changed:** no branch was deleted, forced, or merged as-is; no prompt, gate, budget or test was edited; `release` and `backup*` were not touched.
