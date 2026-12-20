# Prompt sent to Beam 1.0 (2026-12-20 12:32 Central)

Chat: `Model: Beam (0x)`, chat id `7a9b25c5-0c17-41ea-903c-6f4f079463d9`, in the `A3-5` project.
Sent by: Dana (Buffy D).
The send reported: runOn `freebuff`, model `Beam 1.0`, no effort shown, status running.

---

Test job D, a real build. Work for Dana (Buffy D).

The brief is in `AskKim/staging` on `main`: `staging/beam-model-test-2026-12-20/QUERY_ENGINE_BRIEF.md`. Read it in full first. It tells you what to build, where, and the rules.

In short: clone `AskKim/staging` if it is not there, then build the query engine inside `staging/beam-model-test-2026-12-20/query-engine/` exactly as the brief says, with plain Node 24 ESM and no packages. Push small commits to `AskKim/staging` `main` as you go. Work only inside that `query-engine/` folder; touch nothing else in any repo.

When you finish, or if you must stop early, write `query-engine/STATUS.md` saying what works, what is tested, and what is left, and push it.

End your reply with: the files you created, the result of `node --test query-engine/` (pass and fail counts), and the last commit hash you pushed.
