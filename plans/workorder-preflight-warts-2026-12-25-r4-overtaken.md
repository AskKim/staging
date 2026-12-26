# Preflight warts order: row R4 closed as overtaken

2026-12-25 20:00 CST, Nora.

Row R4 (agent config, claim-protocol needle) cannot be built any more.

- R4's only code change sat in `scripts/verify-agent-config.ts`.
- The prune commit `78c9839bf` ("chore: prune paperwork gates, orphan checks, and coverage-filler tests", Antigravity) deleted that file, the `verify:agent-config` script in `package.json`, and its step in `.github/workflows/ci.yml`. It merged on A3-5 main as `4e2a1580a`.
- Putting the file back would reverse that prune. That is a gate change and not a fix, so R4 closes with no code change and no state page.
- Work chat `8e2104bc` stopped before landing and confirmed the modify/delete conflict. Nothing from R4 is on `main`; its commit `a1ef05169` stays where it is.

Still open in the same row: the `AGENTS.md` trim. `AGENTS.md` is owner-protected and the trim waits on Bo or Kim.
