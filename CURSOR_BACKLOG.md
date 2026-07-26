# RHA Wrapper — Cursor Instructions (ACTIVE) — Execution epoch 2026-07-26G

Shipped and pruned: sets 1–28, 29a/b/c, 30, 31a/b/c, 31d (planner + cross-run corpus compounding), 31e, 32, 33, 34 (report evidence), 35a–e (runtime-poison instrument + lint, monotonicity, repair-oracle/jest, perm aggregate + entropy lint), 36a–g (program-line attribution, placeholder attribution, artifact vet gate, build superbuffer, stall-adaptive entropy, assertion diffs, seam-dump hygiene), R1/R2/R3/R4. Live-verified through vault 1.7.18; 1.7.19 ships SET 36. Doctrine (substrate first; LLM = permutation supplier, algorithm selects; free draw last; prompt = intent oracle) remains binding.

## A. Version bump — standing duty
Any change under `extension/`, `web/`, `src/tier1/`, `src/core/`: bump `extension/manifest.json` patch version.

## A2. Commit + tag at every release — standing duty
At every manifest bump, BEFORE deploy: commit the working tree and tag `vault-<version>`. Uncommitted releases are unbisectable releases.

## B. Build, deploy, replace extension files
1. Bundle-reachable code changed → `npx vite build --config vite.tier1.config.ts` (abort on failure).
2. `npm run build:web`
3. `npx wrangler pages deploy --branch main --commit-dirty=true`
4. Edge-wait: `until curl -s "https://rha.software/api/extension.zip?v=$(uuidgen)" -o /tmp/rha-ext.zip && unzip -p /tmp/rha-ext.zip manifest.json | grep -q '"<NEW VER>"'; do sleep 4; done`
5. Atomic replace: unzip → `~/rha-provider-vault.new`, verify version, `mv` swap, delete old.
6. Andy ⟳'s the card — never mid-run.

---

## Residual verifications

- **R3 (exercised by 35a / 36).** Heal-then-unpark wiring (25d) remains: quarantine diagnosis success → re-measure → un-park → ladders resume. Confirm live combat that healed features un-park after SET 36 attribution + vet gates.
