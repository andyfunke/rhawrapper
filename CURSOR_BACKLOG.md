# RHA Wrapper — Cursor Instructions (ACTIVE) — Execution epoch 2026-07-26L

Shipped and pruned: sets 1–28, 29a/b/c, 30, 31a/b/c, 31d (planner + cross-run corpus compounding), 31e, 32, 33, 34 (report evidence), 35a–e, 36a–g, 37a–i (repair relay, solution strata, mock-API mechanical, empty-draw, superbuffer pages, ideation entropy, failure stack, tone map, continue-project), 38a–d (program-parse gate, ddmin, parse-poison loop, planner-bypass), 39a–c (total error catalog), R1/R2/R3/R4, SET 40 (CSP parse-gate fail-open + sandbox probe, born-red, build-failed, vitest harness surface, adaptive desync/hang evidence, concept 3-sentence tune), SET 41 (loud persist + clone-safe records + viewer honesty), SET 42b/d/e (edge-wait challenge+asset coherence, `/assets/*` no SPA HTML + immutable headers + Pages Function guard, landing ethos/name scrub + build identity guard; LICENSE.txt copyright = `rha.software (the RHA Wrapper author)`), SET 42f (pinned GREEN tone fixtures: filled/frozen/converged/healed/rebound/un-parked), SET 42g (fifth tone FRICTION / dark orange + superbuffer-assembled yellow pins), SET 42h (build-phase tone sweep), SET 43a–f (mechanical permutation-select, spec-constant repair + constants page, export-conformance at vet, clade drafts response-shape/format-string/pagination, handler-candidate promotion, substrate hit-rate + classKey coverage rule), SET 44 (excluded vocabulary — scanner honesty, TRACEABILITY section), SET 45a–c (substrate mark + metrics strip, substrate handoff page, WITH/WITHOUT page efficacy), SET 47a–g/f (GATE_UNAVAILABLE fail-open + sandbox module probe, suite scaffold-wire at freeze, ownership-first import resolver, live vault version label, export-conformance dedupe, project live-epoch metrics, brand→home link), SET 48 (run-entry → RUN view by id, never admin/install), SET 49 (brand same-tab harden + post-build boot check), SET 50 (web stale-bundle banner + version.json poll), SET 51 (register-at-start / checkpoint / finalize persist + SW ACK + header fallback), SET 52 (App.tsx restore to vault-1.7.20 surface + friction tone widen + SET 49 boot markers; App.tsx wiring for 41c/45a/47d/47f/48/50/51 accepted losses — modules kept). Live-verified through vault 1.7.28; **1.7.29 ships SET 52**. Doctrine (substrate first; LLM = permutation supplier, algorithm selects; free draw last; prompt = intent oracle) remains binding.

## A. Version bump — standing duty
Any change under `extension/`, `web/`, `src/tier1/`, `src/core/`: bump `extension/manifest.json` patch version.

## A2. Commit + tag at every release — standing duty
At every manifest bump, BEFORE deploy: commit the working tree and tag `vault-<version>`. Uncommitted releases are unbisectable releases.

## B. Build, deploy, replace extension files
1. Bundle-reachable code changed → `npx vite build --config vite.tier1.config.ts` (abort on failure).
2. `npm run build:web`
3. `npx wrangler pages deploy --branch main --commit-dirty=true`
4. Edge-wait: `npx tsx scripts/edge-wait.ts <NEW VER>` (zip version + no challenge bootstrap on `/app` + every hashed asset MIME-coherent + dead `/assets/x-deadbeef.js` → 404 no-store)
5. Atomic replace: unzip → `~/rha-provider-vault.new`, verify version, `mv` swap, delete old.
6. Andy ⟳'s the card — never mid-run.

---

## SET 53 — EXECUTE NEXT: re-apply 47f brand link as a fresh isolated change

On the restored App.tsx (1.7.29): make the header brandmark + "RHAWrapper" wordmark link to the home/about screen, same-tab only (Andy's 7/26 request). One minimal diff, nothing else rides along. Bump + release per standing duties.

---

## SET 42a — OPEN: Bot Fight Mode still injecting challenge bootstrap (Andy-only)

**Status.** Code for 42b/d/e/f/g/h + 43–45 + 47–52 is in 1.7.29. Live `/app` HTML may still contain `window.__CF$cv$params` + `/cdn-cgi/challenge-platform` — Edge remains broken until the zone challenge is off. Wrangler OAuth / CF MCP tokens lack `Zone Bot Management` / zone settings write (API 10000).

**Andy (dashboard toggles — BFM alone was NOT sufficient; verified still injecting after BFM=Off, 2026-07-26 ~18:10):** the `__CF$cv$params` injector is the challenge platform, summoned by any of THREE settings. Flip all that are on: (1) Security → Bots → **JavaScript Detections = Off** (separate toggle from Bot Fight Mode, often under "Configure" — TOP SUSPECT); (2) Security → Settings → Security Level ≠ "I'm Under Attack"; (3) Security → WAF → Custom rules: no zone-wide Managed/JS Challenge actions. Allow ~60s propagation per flip. Verify: `curl -s https://rha.software/app | grep -E '__CF\$cv\$params|challenge-platform'` → empty. Then `npx tsx scripts/edge-wait.ts 1.7.29` → vault swap → ⟳. FINAL Edge step regardless: one "Empty cache and hard refresh" in Edge to evict the poisoned text/html cached under the .js URL during the broken period.

**42c** stays conditional (only if Edge still fails after challenge is gone with a JS exception in `index-*.js`).

---

## SET 50 / 51 — SHIPPED in 1.7.28

**50** — `build:web` emits `web/public/version.json` + baked `WEB_BUILD_ID`; app polls every 2 min; mismatch → friction stalebanner (dismiss-until-next-mismatch); silent poll failures. (App.tsx poll wiring accepted-loss under SET 52 restore; `staleBundle.ts` + emit/_headers remain.)

**51** — offscreen register-at-start + checkpoint every 25 events / 30s with SW ACK/read-back; finalize at end; header-only fallback merges without wiping prior events; viewer shows `record checkpointed through <ts> — finalization failed` for unfinalized checkpoints. The 7:35 “epoch counted, zero record” mode is structurally closed. (App.tsx checkpoint-header display accepted-loss under SET 52; SW-side chain remains live.)
