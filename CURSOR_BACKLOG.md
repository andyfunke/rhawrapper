# RHA Wrapper — Cursor Instructions (ACTIVE) — Execution epoch 2026-07-26E

Shipped and pruned: sets 1–28, 29a/b/c, 30, 31a/c, 31d-planner (model-schema + uses-dep substrate-templated), 31e, 32, 33, 34 (report evidence), R1/R2/R4. Live-verified through vault 1.7.17. Doctrine (substrate first; LLM = permutation supplier, algorithm selects; free draw last; prompt = intent oracle) remains binding.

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

## SET 31 — leftovers (31a/c/planner shipped)

**31b. Deterministic recursive seam attribution (fallback).** If crash-with-all-probes-clean ever recurs under 31a isolation: binary-search prefix subsets of the concatenation to the minimal failing adjacent pair (O(log n) evals, 0 tokens); emit `boundary-fault: <A> ⨝ <B>`; delimiter-oracle edits at the seam; whole-program probe → heal → un-park per 25d. Test: synthetic seam fixture → pair named, healed, 0 LLM calls. Keep `attribution-miss` as the tripwire that 31a regressed.

**31d residual — cross-run corpus compounding.** Planner half shipped (model-schema + uses-dep substrate-templated → M>0). Still open: (i) distilled lessons persist to chrome.storage AND reload into the next run's retrieval; (ii) ≥3-recurrence scan over stored records → `clade-candidate: "<family>" (failed N consecutive runs)` proposals. In-run compounding already proven.

---

## Residual verifications

- **R3.** Heal-then-unpark wiring (25d): quarantine diagnosis success → re-measure → un-park all features under that signature → ladders resume. 31b's seam fixture must END with features un-parked and converging.
