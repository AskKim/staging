# PREFLIGHT-WARTS-2026-12-25: Bo's row decisions (2026-12-25)

Kim gave this order to Bo on 2026-12-25 and told Bo to solve the human decisions Bo can and move the rest to the human queue. These decisions replace the "needs Kim's yes" holds in the plan for the rows named below.

## Decided by Bo (do the work)
- R1: the verify-contrast default-palette control-border pairs may be re-enabled. This makes the gate stricter, so it is approved.
- R4: the claim-protocol needle and invariant may be added to scripts/verify-agent-config.ts. The `AGENTS.md` trim is NOT approved and stays held.
- R5: `prompts/preflight/uni/` may be excluded from `scanPromptsFolderOnDisk` in vite.config.ts. The gzip budget stays at 2,900 KB; trim by code. Do not raise it.
- R8: the `.gitignore` additions and the `SECURITY.md` rotation step may be done. The `release.yml` `--legacy-peer-deps` fallback removal is NOT approved and stays held.

## Goes to the human queue
Put a row in `src/domain/humanAttentionRegister.ts` for every item below, following the register's existing shape. Every page people read keeps the name "human queue".
- the `AGENTS.md` trim for R4 (owner-protected file).
- the `release.yml` `--legacy-peer-deps` fallback removal for R8 (workflow change).
- a gzip budget raise for R5 only if the code trim cannot reach 2,900 KB; record the measured total.
- R6 HIGH account verification (owner adds secrets and submits the sitemap).
- R7 HIGH iOS/WKWebView SQLite host code (Apple release, owner).
- R8 MED plaintext NativeBackupVault at rest: owner encrypts or records the accepted risk.
- R9 device/HUM-3 rows.
- R10 release-time checks (ver-update and release-recovery reports, post-deploy smoke, APK versionCode).

Nothing else in the order is a human decision. If the work meets a new owner decision, add a human queue row and keep working on the rest.
