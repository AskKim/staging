# Pedigree scrub: remove teammate-name and Freebuff references

Written 2027-01-02 by Casey for Kim. Pick this up: Helium, Neon, or any teammate.

## Step 0: add the wording rule to AGENTS.md

Owner-approved wording, the same block that now sits in every AskKim repo's `AGENTS.md`. Add it to Pedigree's `AGENTS.md` under section 1, beside the other stand-alone bullets, before any scrub rename:

- **Vendor-Neutral Wording (Every Repository):** write teammates as people: by their names (Casey, Bea, Bo, Dana, Nora, Frank) or by role. Call the tool that runs them "the app" or "the runner". Do not use brand, vendor or retired team names for the tool or the team. Check your text for those names before you commit.

Do it as its own commit, before the category commits, so a failure can be bisected. Because `AGENTS.md` is the canonical source of the platform primers, run the repo's `regen:agent-config` afterwards and commit the regenerated primer outputs and byte counts with it. It must not push `AGENTS.md` over its 24 KB cap: the block is about 550 bytes, so check the new size and stop and report if it does not fit.

## Why

Kim reported a risk: repo files must not say the teammates are "Buffy" (or "Buffy's") and must not name Freebuff. The one exception is the name of the repository `AskKim/buffy` itself, and paths into it.

Kim's wording rules (2027-01-02):
- Write it the way a human teammate would write it. Kim talks to the team as people, never as "the chat". **Never write "the chat" or "the bot".**
- A teammate is written as a person, with a human-style name or a plain role.
- **The five human-style names stay: Casey, Bea, Bo, Dana and Nora.** They are the team's names and they do not change anywhere.
- Where "Buffy" means the teammate who writes as Casey ("Buffy's go-ahead", "Buffy's polling", "What Buffy can do"), write "Casey". Where it means the whole team or the product persona, write "the team".
- The product is written as "the app" or "the runner".

## Scope

- Only `AskKim/Pedigree`. Do not touch `AskKim/A3-5`, `AskKim/A3-6` (Kim is deleting it), or the AI Studio repo (Kim is wiping and recutting it from A3-5).
- Survey of Pedigree `main` on 2027-01-02: **254 files** carry at least one hit. 177 files contain `freebuff` (any case, 1,603 lines); 121 files contain `buffy` wording, most of which is the allowed repo name.
- Re-scan after the patch must show **zero** hits for `freebuff` (any case) and for `buffy`/`Buffy`/`Buffy's` outside the allowed repo-name forms (`AskKim/buffy`, `` `buffy` `` as a repo path, `buffy repo`, `buffy clone`).

## Words to use

| Placeholder | What it replaces | Use |
| --- | --- | --- |
| TEAMMATE | a person name: "Buffy", "Buffy's", "Buffy E" | "Casey" when it means the assistant teammate (the author of this file); "the team" when it means the team |
| PLATFORM | the product name in prose: "Freebuff", "Freebuff runner rules", "Freebuff Sites" | "the app", "the runner" |
| PLATFORM_ID | the lowercase runner id in code and prompts: `freebuff` | `cloud` (a plain runner id; check it does not collide with an existing id) |
| PRIMER | the generated primer `FREEBUFF.md` and the page `docs/agent/platforms/freebuff.md` | `RUNNER.md` and `docs/agent/platforms/runner.md` |

## Categories and exact work

### 1. Generated platform primer and its checks (do first, everything else depends on it)

Files on `main` (hit count): `FREEBUFF.md` (5), `docs/agent/platforms/freebuff.md` (4), `scripts/regen-agent-config.ts` (11), `scripts/verify-agent-config.ts` (20), `scripts/check-generated-files.ts` (3), `scripts/merge-integrity.json` (1), `.gitattributes` (1, `FREEBUFF.md merge=ours`), `.github/workflows/*` (file lists include `.freebuffignore`), `docs/decisions/decisions.json` (36), `scripts/agent-rules.ts` (1: "Codex / Freebuff / generic agents").

Work:
- Rename the primer (`FREEBUFF.md` -> PRIMER) and the platform page (`docs/agent/platforms/freebuff.md` -> `docs/agent/platforms/<PLATFORM_ID>.md`).
- Update the generator `scripts/regen-agent-config.ts` (entry list, titles, prose), the verifier `scripts/verify-agent-config.ts` (the 32 KiB cap constants `FREEBUFF_BUDGET_BYTES`, `FREEBUFF_HEADROOM_BYTES`, messages), `scripts/check-generated-files.ts` (generated file list), `scripts/merge-integrity.json` (regex `^FREEBUFF\\.md$`), `.gitattributes`, the post-merge hook, and the file lists in the two AI Studio workflows and `.github/workflows/ci.yml` (the `AskKim/buffy` admin-doc copy check is allowed to stay: repo name only).
- Update the tests that hard-code the primer name or platform id: `src/domain/__tests__/regenAgentConfig.test.ts`, `skipTable.test.ts`, `postGitMergeHook.test.ts`.
- Regenerate with the repo's own command (`npm run regen:agent-config`) and land the regenerated primer. Never hand-edit a generated file.
- Update the decision records in `docs/decisions/decisions.json` that quote the old names; keep the decision meaning and dates, change only the words.

### 2. Runner id in prompts and code (the largest group)

- `prompts/preflight/` has **89 files** with the literal `freebuff` (e.g. `prompts/preflight/uni/manifest/manifest.schema.json` enums `["ai-studio", "antigravity", "freebuff"]`; step brackets in every preflight prompt).
- Code and tests that pass the platform id: `scripts/pre-merge-check.ts`, `scripts/sites-stage.mjs`, `scripts/screens-walk.mjs`, `src/domain/humanAttentionRegister.ts`, and the tests `preflightPlan.test.ts`, `preflightPhasePassthrough.test.ts`, `preflightReleaseGuard.test.ts`.
- Work: replace the id `freebuff` with PLATFORM_ID everywhere in the prompts, the manifest schema and its JSON data, the ladder code and its tests, in one commit so the tests stay green. Keep `ai-studio` and `antigravity` ids as they are. Re-run `npm run preflight:lint` and `npm run verify:gates -- --skip-build`.

### 3. Chat and branch labels in history logs

- **53 files** contain branch/chat labels shaped `freebuff/<24 hex>` (team wire/ask logs, findings, state pages), e.g. `docs/agent/team/wire/bo.md`, `docs/agent/findings/BRANCH_TRIAGE_2026-12-20.md`.
- Fixtures in tests: `freebuff/abc` (`src/app/__tests__/startHere.test.ts`), `freebuff-fixture` and `freebuff/1a2b3c4d5e6f708192a3b4c5` (`agentWirePlainTextProof.test.ts`, `orphanDocsRetiredCards.test.ts`), `freebuff/e05d8ada` (`teamWirePerAuthor.test.ts`).
- Work: rewrite only the label prefix (`freebuff/<hex>` -> PLATFORM_ID/<hex>). Keep the hex id, every date and every fact. Do not change code parsing rules. If a parser or gate matches `freebuff/`, change it in the same commit and run its tests.

### 4. Teammate name in prose (hits that are NOT the repo name)

Confirmed non-repo uses to reword:

- `docs/README.md:404` "Bea's and Buffy's lessons log"
- `docs/agent/team/ask/bo.md:70` and `:74` "wired into Buffy's polling"
- `docs/agent/team/wire/bo.md:1352`, `:1381`, `:1383` "needs Buffy's go-ahead"
- `docs/app/admin/spaghetti-w6-coat-explorer-allele-options.md:13` and `:62` "needs Buffy's ..."
- `scripts/move-no-reader-docs.ts:9` "records them in buffy's ..." (comment)
- `docs/agent/findings/BRANCH_TRIAGE_2026-12-20.md:228` commit title "What Buffy can do without spending an agent hour" (reword, keep date and SHA)
- `docs/agent/findings/CODE_REVIEW_IMAGES_2026-12-20.md` many rows "Buffy-linked root screenshots"
- `docs/archive/agent/LESSONS_BUFFY_B_2026-12-13.md` (file name and body)
- Any other `Buffy` that is a person, not the repo path. Search with `grep -rnE "Buffy|buffy's"` and judge each line: `AskKim/buffy`, `` `buffy` `` as repo/path, "buffy repo", "buffy clone" stay; everything else changes to TEAMMATE.
- File names containing the name: rename and fix every link that points at them.
- Do NOT rename Casey, Bea, Bo, Dana or Nora, or any file named after them.

### 5. Product name in prose

- `sites/worker.js:6` "Freebuff Sites entrypoint" -> PLATFORM
- `.gitignore:34` comment "uploaded to Freebuff Sites" -> PLATFORM
- `docs/agent/rules/AGENT_READING_MAP.md`, `docs/agent/rules/GUARDRAILS.md`, `docs/agent/platforms/*`, `prompts/README.md`, and every other prose mention -> PLATFORM. The platform page keeps its facts; only names change.
- `public/privacy.html` mentions `AskKim/buffy` only as a repo name: allowed, leave it.

## Order of work

1. Commit 1: category 1 (generator, verifier, primer rename, regen, decisions, tests).
2. Commit 2: category 2 (runner id in prompts, manifest, code, tests).
3. Commit 3: category 4 and 5 (prose in docs, archive, worker.js, .gitignore; file renames and their links).
4. Commit 4: category 3 (history labels and fixtures).

One category per commit so a failure can be bisected. Do not mix a rename with a content edit.

## Verify after the last commit

- `git grep -inE "freebuff"` -> 0 lines.
- `git grep -nE "Buffy|buffy's"` -> only allowed repo-name forms.
- `git ls-files | grep -iE "buff(y|ies)"` -> only allowed paths.
- `npm run regen:agent-config -- --check` (or the repo's check) PASS.
- `npm run rules:load`, then `MERGE_INTEGRITY_SINCE=origin/main npm run verify:gates -- --skip-build` PASS (init `packages/engine` first).
- `npm run preflight:lint` PASS.
- Read 20 random changed lines by eye and confirm no meaning, date or decision was lost, no line says "the chat", and Casey, Bea, Bo, Dana and Nora are still there.

## Risks

- The primer name is baked into gates, `.gitattributes` merge driver, generated-file checks and tests. Renaming it without regenerating breaks CI.
- The runner id `freebuff` appears in the manifest schema enum; changing it without changing the manifest JSON and the ladder code breaks `preflight:lint` and the preflight tests.
- Do not run a blind search-and-replace over the repo. Every category above has a different target word.
- Keep `AskKim/A3-5` untouched. This file is only for `AskKim/Pedigree`.
