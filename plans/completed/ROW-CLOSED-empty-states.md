# Row closed: EMPTY-STATES-1

Closed 2026-12-20 16:54 CST. Landed on `AskKim/A3-5` `main` at `ad1f032` (commit `ca9c528ab`).

Most of the row was already done on `main` before the chat picked it up: the ledger, mileage and calendar empty cards already had the plain filter-free wording, and Per Litter and Per Animal already carried a next step. Two real changes landed:

- `src/components/breeding/PairingLoggerSection.tsx`: removed the dead sentence "No Master Task List tasks are set up for this species yet."
- `src/components/ShowsScreen.tsx`: `activeAnimals={animals}` became `activeAnimals={activeAnimals}`, so archived animals no longer arrive in the shows screen as active.

Two red-first tests, 141 related tests, lint, gates and the bundle budget all passed. State page: `docs/agent/state/EMPTY-STATES-2026-12-20.md`.

Note for the plan: several rows in `workorder-after-tag-tidy.yaml` are already done on `main`. Check a row against `main` before writing its brief.
