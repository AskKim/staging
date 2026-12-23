# Merge Train red-main hold deadlock — 2026-12-23

## What happened

`ad5241fd8` landed on `main` (the A11Y-TARGET-FLOOR-1 fix). Main CI run `51331989263` then failed on `showsScreen.render.test.tsx` because the CSS rule shape changed. The Merge Train then held every queue branch (`HELD: main CI is red, run 51331989263`), including the one-line fix (`9b57829be`) for that same failure. A landing cannot repair a red main that it caused.

## How it cleared

The queue drained without any override. At 12:53Z the latest CI run on `main` was being re-run: run `51331989263` attempt 2 was created at 12:52:56Z and started at 12:52:54Z. That run was not `completed`, so `defaultGetMainCiRun()` did not see it. The query returned the previous completed CI run instead: run `51330173710` on `c8cf8ef13`, conclusion `success`. The queue drained at 12:53:38Z–12:53:55Z; attempt 2 finished with `failure` at 12:58:09Z, and later Merge Train runs held again (`HELD: main CI is red, run 51331989263` at 12:58:20Z and 12:59:04Z). Main CI on `21d8b30a9` later completed `success` at 13:06:37Z (run `51337237958`).

`defaultGetMainCiRun()` in `scripts/merge-train.ts` (lines 737–760 on `21d8b30a9`) reads up to 10 completed workflow runs on branch `main`, takes the first one whose name is exactly `CI`, and returns its conclusion and id:

```ts
async function defaultGetMainCiRun(): Promise<{ conclusion: string | null; id: number | null }> {
  const token = process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN ?? '';
  const repo = process.env.GITHUB_REPOSITORY ?? '';
  if (!token || !repo) return { conclusion: null, id: null };
  let response: Response;
  try {
    response = await fetch(`https://api.github.com/repos/${repo}/actions/runs?branch=main&status=completed&per_page=10`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
    });
  } catch (err) {
    throw new Error(`cannot list CI runs on main: ${err instanceof Error ? err.message : String(err)}`);
  }
  if (!response.ok) {
    throw new Error(`cannot list CI runs on main: HTTP ${response.status}`);
  }
  const data = (await response.json()) as { workflow_runs?: Array<{ name?: string; conclusion?: string | null; id?: number }> };
  const run = (data.workflow_runs ?? []).find((r) => r.name === 'CI');
  if (!run) return { conclusion: null, id: null };
  return { conclusion: run.conclusion ?? null, id: run.id ?? null };
}
```

It reads a run by branch `main` and workflow name, not by the current `main` head SHA. `status=completed` excludes a run while a re-run of it is in progress. The caller only holds on a red conclusion (`redConclusions = new Set(['failure', 'cancelled', 'timed_out', 'canceled'])` at line 1317, checked at line 1318, logging `HELD: main CI is red, run ${mainCi.id}` at line 1332). A green run from another workflow cannot release the hold: `.find((r) => r.name === 'CI')` ignores every run whose name is not exactly `CI` (for example `Deploy to GitHub Pages`, `Preflight CI`, `CodeQL`, `Repo Guardrails & Workflow Validation` and `Merge Train (queue-* -> main)`). A missing completed `CI` run also releases the hold, because the function returns `{ conclusion: null, id: null }`. The actual release was an accidental side effect of the in-progress re-run hiding the red run from the completed query, not a green run from CI or another workflow.

## Two candidate fixes (no code)

- Read only the run that matches the failing context: filter by the current `main` head SHA, or otherwise require that the CI run belongs to the current `main`, so a green CI run from an older commit cannot mask a red current head while its re-run is in progress.
- Let a queue branch land when its own run is green and its diff touches the failing test or file: compute whether the queue branch changes the file named by the failing test, and require a green run for that branch or diff even while `main` is held.
