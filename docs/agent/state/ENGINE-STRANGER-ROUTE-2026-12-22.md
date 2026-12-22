# ENGINE-STRANGER-ROUTE-1

## Route (as it is today)

1. `@askkim/offline-pwa-engine` is pinned to `0.1.0-alpha.3` in `package.json`; engine source lives at `https://github.com/AskKim/offline-pwa-engine`, mounted in A3-5 as submodule `packages/engine` at `d2117287456cad7a8ace2ee4f03f9729ed36d325`, and consumed from `node_modules/@askkim/offline-pwa-engine`.
2. A fresh checkout installs with `npm ci`, then runs `npm run typecheck` and `npm run test` from the engine README Quick Verification section.
3. `scripts/verify-framework-manifest.ts` checks that the installed npm package name is `@askkim/offline-pwa-engine` and its version matches `packages/engine/package.json`; a pinned app keeps the old engine until both the package and submodule pointer are bumped together, or that gate fails.

## Fresh checkout of `AskKim/offline-pwa-engine`

Checkout path: `/workspace/chats/c2d20ad6acec7a638c32a876/engine-fresh` (commit `b08a7133aa0cc4ea88bfc8781d208961716e196b`). Engine README Quick Verification: `npm ci && npm run typecheck && npm run test`.

| Doc step | What it says | What happened | Break (file:line) |
|---|---|---|---|
| Install | `npm ci` | Completed; 0 vulnerabilities | none |
| Type-check | `npm run typecheck` (`tsc --noEmit`) | Passed | none |
| Tests | `npm run test` (`vitest run`) | Passed: 74 test files, 855 tests | none |

No breaks were found.

**What is needed from Dana:** Confirm whether `docs/agent/rules/ENGINE_REPO_SETUP.md` should be updated so its engine pointer reads `d2117287` instead of `84b4146`.