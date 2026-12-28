# Coverage floor, full run on main (2026-12-27)

Run by Dana in a clean clone of `AskKim/A3-5` main `448a24d16` (engine submodule `5e0758a`) with the real `npm ci`, `npm run verify:gates` and `npm run verify:coverage`.

## Gates half: PASS

`verify:gates` exit 0, all 31 gates green. Nothing to fix there.

## Coverage half: FAIL (exit 1)

Every test passed: 2,432 suites, 7,680 tests, 0 failed, 0 skipped. The whole-repo coverage floors in `vitest.config.ts` do not pass.

| Area | Measured | Floor | Short |
| --- | --- | --- | --- |
| src/domain | statements 93.09, lines 95.3 | 94, 96 | 0.91 / 0.7 |
| src/app | statements 88.22 | 89 | 0.78 |
| src/storage | statements 88.68, functions 90.54, lines 91.38, branches 76.62 | 92, 91, 94, 78 | 3.32 / 0.46 / 2.62 / 1.38 |
| src/components | statements 87.79, functions 84.63, lines 89.69, branches 79.91 | 91, 86, 92, 82 | 3.21 / 1.37 / 2.31 / 2.09 |
| src/utils | statements 87.99, lines 89.22, branches 79.61 | 92, 93, 83 | 4.01 / 3.78 / 3.39 |
| src/hooks | statements 90.41, functions 88.72, lines 92.35, branches 79.41 | 97, 96, 97, 85 | 6.59 / 7.28 / 4.65 / 5.59 |

Whole repo: statements 89.8%, branches 79.99%, functions 88.36%, lines 91.87%.

## Why this does not block anyone

`.github/workflows/ci.yml` runs `verify:coverage` with `continue-on-error: true`, so the floor can never fail CI. On a push or pull request `scripts/coverage-scope.ts` scopes the measurement to the changed source files, and `vitest.config.ts` sets `thresholds = undefined` for that slice. So the floors are judged only by a whole-repo run, and no workflow runs one today.

The floors were set on 2026-12-12 from a measured whole-suite run, minus one point. The tree has moved since.

## What could close it

1. Tests, area by area, smallest gap first: domain (0.9 points on statements), app (0.8), storage (2.6 on lines), then components, utils and hooks.
2. Re-record the floors to today's measurement minus one point and ratchet up from there. That lowers the bar, so it is Kim's call, not an assistant's.

The first option is the honest one and needs no ruling. The second is the other way to get a green full run.

State: 2026-12-27 — every recorded area coverage floor passes with tests only. src/app: statements 93.13% (floor 89), branches 85.73 (76), functions 94.89 (87), lines 95.65 (89). src/utils: statements 97.98% (92), branches 93.50 (83), functions 97.45 (93), lines 98.67 (93). src/domain: statements 95.66% (94), branches 85.16 (81), functions 97.03 (95), lines 97.40 (96). src/storage: statements 96.06% (92), branches 89.80 (78), functions 96.10 (91), lines 97.34 (94). src/components: statements 95.02% (91), branches 87.10 (82), functions 93.17 (86), lines 96.28 (92). src/hooks: statements 99.21% (97), branches 92.13 (85), functions 99.40 (96), lines 99.58 (97). 86 new components/hooks test files, 590 tests (final full run 10,832 tests, baseline 7,889, with concurrent main test additions); no production or config change; fixed one leaked scrollIntoView stub in an existing component test. Tests commit 7dfe4f644, merge 426068e05; wire commit 75e003246, merge ee5eaebed; full verify:coverage passed on ee5eaebed.
