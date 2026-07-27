# RHA Wrapper — Cursor Instructions (ACTIVE) — Execution epoch 2026-07-26H

Shipped and pruned: sets 1–28, 29a/b/c, 30, 31a/b/c, 31d (planner + cross-run corpus compounding), 31e, 32, 33, 34 (report evidence), 35a–e, 36a–g, 37a–i (repair relay, solution strata, mock-API mechanical, empty-draw, superbuffer pages, ideation entropy, failure stack, tone map, continue-project), 38a–d (program-parse gate, ddmin, parse-poison loop, planner-bypass), 39a–c (total error catalog), R1/R2/R3/R4, SET 40 (CSP parse-gate fail-open + sandbox probe, born-red, build-failed, vitest harness surface, adaptive desync/hang evidence, concept 3-sentence tune). Live-verified through vault 1.7.20; **1.7.21 ships SET 40**. Doctrine (substrate first; LLM = permutation supplier, algorithm selects; free draw last; prompt = intent oracle) remains binding.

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

## SET 41 — Run records must never silently vanish (Andy: latest run's log gone, viewer shows "Starting…")

**Root cause chain (confirmed in code).** (1) `extension/offscreen.js` — `try { await saveRun(); } catch { /* persistence is best-effort */ }`: a SILENT catch around the run's single most valuable artifact (same anti-pattern family as the 29c notification catch). (2) Suspected thrower: the 37e ship added pages structures to the record — ONE structured-clone-hostile field (Map / undefined / cycle) makes `chrome.runtime.sendMessage` throw, the catch eats it, record never persists. Cancel compounds it (persist races offscreen teardown). (3) The VIEWER conflates "no record" with "run starting": a missing record falls through to the live placeholder "Starting…" instead of an honest error. Run 85d2fc54's log is the casualty.

**41a. Loud persist failures.** Never silent-catch `saveRun`. Emit `persist failed: <reason>` (red) into the live event log AND surface via SW notification. Retry once after a structured-clone sanitize pass (strip non-cloneables).

**41b. Clone-safe run records.** Before sendMessage, JSON round-trip (or equivalent) so Maps/undefined/cycles cannot abort persistence. Test: record with a Map field still persists.

**41c. Viewer honesty.** Missing record → `run record missing (persist failed or never saved)` — never "Starting…" for a finished/cancelled id.
