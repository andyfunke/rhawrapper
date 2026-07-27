# RHA Wrapper — Cursor Instructions (ACTIVE) — Execution epoch 2026-07-26L

Shipped and pruned: sets 1–28, 29a/b/c, 30, 31a/b/c, 31d (planner + cross-run corpus compounding), 31e, 32, 33, 34 (report evidence), 35a–e, 36a–g, 37a–i (repair relay, solution strata, mock-API mechanical, empty-draw, superbuffer pages, ideation entropy, failure stack, tone map, continue-project), 38a–d (program-parse gate, ddmin, parse-poison loop, planner-bypass), 39a–c (total error catalog), R1/R2/R3/R4, SET 40 (CSP parse-gate fail-open + sandbox probe, born-red, build-failed, vitest harness surface, adaptive desync/hang evidence, concept 3-sentence tune), SET 41 (loud persist + clone-safe records + viewer honesty), SET 42b/d/e (edge-wait challenge+asset coherence, `/assets/*` no SPA HTML + immutable headers + Pages Function guard, landing ethos/name scrub + build identity guard; LICENSE.txt copyright = `rha.software (the RHA Wrapper author)`), SET 42f (pinned GREEN tone fixtures: filled/frozen/converged/healed/rebound/un-parked), SET 42g (fifth tone FRICTION / dark orange + superbuffer-assembled yellow pins), SET 42h (build-phase tone sweep), SET 43a–f (mechanical permutation-select, spec-constant repair + constants page, export-conformance at vet, clade drafts response-shape/format-string/pagination, handler-candidate promotion, substrate hit-rate + classKey coverage rule), SET 44 (excluded vocabulary — scanner honesty, TRACEABILITY section), SET 45a–c (substrate mark + metrics strip, substrate handoff page, WITH/WITHOUT page efficacy), SET 47a–g/f (GATE_UNAVAILABLE fail-open + sandbox module probe, suite scaffold-wire at freeze, ownership-first import resolver, live vault version label, export-conformance dedupe, project live-epoch metrics, brand→home link), SET 48 (run-entry → RUN view by id, never admin/install), SET 49 (brand same-tab harden + post-build boot check), SET 50 (web stale-bundle banner + version.json poll), SET 51 (register-at-start / checkpoint / finalize persist + SW ACK + header fallback), SET 52 (App.tsx restore to vault-1.7.20 surface + friction tone widen + SET 49 boot markers; App.tsx wiring for 41c/45a/47d/48/50/51 accepted losses — modules kept), SET 53 (brand→home/about same-tab re-applied on restored App.tsx), SET 55 (landing epigraph: move before footer + “Beware of he who…” SMAC wording), SET 56a (single source of live truth + stale-running sweep), SET 56b/c (1.4-era run surface contract + reporting conformance). Live-verified through vault 1.7.33; **1.7.34 ships SET 56d**. Doctrine (substrate first; LLM = permutation supplier, algorithm selects; free draw last; prompt = intent oracle) remains binding.

## A. Version bump — standing duty
Any change under `extension/`, `web/`, `src/tier1/`, `src/core/`: bump `extension/manifest.json` patch version.

## A2. Commit + tag at every release — standing duty
At every manifest bump, BEFORE deploy: commit the working tree and tag `vault-<version>`. Uncommitted releases are unbisectable releases.

## A3. Auto-approve all gates — standing duty
Execute every instruction set with all gates auto-approved — HIL/approval gates and editor/tool confirmation prompts alike. Never stall an execution waiting for interactive approval. (Applies to this and every future set, whether or not the set restates it.)

## B. Build, deploy, replace extension files
1. Bundle-reachable code changed → `npx vite build --config vite.tier1.config.ts` (abort on failure).
2. `npm run build:web`
3. `npx wrangler pages deploy --branch main --commit-dirty=true`
4. Edge-wait: `npx tsx scripts/edge-wait.ts <NEW VER>` (zip version + no challenge bootstrap on `/app` + every hashed asset MIME-coherent + dead `/assets/x-deadbeef.js` → 404 no-store)
5. Atomic replace: unzip → `~/rha-provider-vault.new`, verify version, `mv` swap, delete old.
6. Andy ⟳'s the card — never mid-run.

---

## SET 55 — SHIPPED in 1.7.31 (landing epigraph position + wording)

Epigraph moved between `.finalbloc` and `<footer>`; wording `Beware of he who…` (SMAC). No tier1 rebuild.

---

## SET 56a — SHIPPED in 1.7.32 (live truth + stale-running sweep)

`tier1:live` from offscreen only; `sweepStaleRunning` on SW boot + `tier1:runs`; App liveId chip/binding; `tests/set56-live-truth.test.ts`. No tier1 rebuild.

## SET 56b/c — SHIPPED in 1.7.33 (run surface contract + reporting conformance)

1.4-era layout invariants on `tier1:*` channels; tones/substrate/honesty/evidence/stale-banner/vault label rewired; install-lifetime only in Admin; `tests/set56-surface.test.ts` + restored SET 50 App-wiring. No tier1 rebuild.

---

## SET 56d — SHIPPED in 1.7.34 (pipeline stage stepper + stage-breaks + phase tags)

`stagePipeline.ts` + Pipeline log stepper/breaks/visible `[phase]` tags; `tests/set56d-stage-pipeline.test.ts`. No tier1 rebuild.

---

## SET 57 — SHIPPED in 1.7.35 (executed by Claude at Andy's explicit instruction)

57a counters (runner.ts, event-site increments, conformance-tested) · 57b/c RunReport.tsx scorecard + six groups under the Pipeline log · 57d mirror in statsAggregate GRID_SPEC + SW JS aggregator (`stats:local`) · 57e export passthrough (scores injected only when counters present) · 57f liveness integration test (jsdom mounts the REAL App against a scripted extension seam, asserts mid-run render). Bonus fixes forced by 57f: the duplicate `Escalation` declaration is resolved (`IrEscalation`) — web typecheck now at **0 errors** (the 11 "known pre-existing" are gone) and App.tsx is finally importable by tests; `t1.cost.comparative` render crash guarded (an undefined comparative blanked the whole page); offscreen usage meter gains `minIn/minOut`; vitest include widened to `.tsx`.

### Original enumerated instructions (retained for audit)

(release 1.7.35)

**Context, not instruction:** Andy's specified report has never shipped. This set creates it. It requires new tier1 counters → tier1 bundle rebuild IS required.

### 57a — instrumentation counters (`src/tier1`)

Add to the run metrics object (exact names): `featuresTotal`, `featuresFrozenWithoutRedraw`, `irRedraws`, `nodesTotal`, `nodesBuiltCleanFirstPass`, `boundedLoopNodes`, `boundedLoopIterations`, `candidatesDrawn`, `candidatesAccepted`, `errorsTotal`, `errorsParse`, `errorsConformance`, `errorsExecution`, `errorsCrash`, `deferredTotal`, `deferredRelitigated`, `deferredResolvedAfterRelitigation`, `deferredPermanent`, `nodesHealed`, `fixesUnsuccessful`, `fixesUnparseable`. Rules: (1) each counter increments at the same code site that emits its corresponding pipeline event — healed↔`healed`, unsuccessful↔`rejected-draw` in repair, unparseable↔parse-rejection kinds, deferrals↔`deferral`/`excluded` kinds, candidates↔draw/accept events, loop entry/iteration↔rha episode events — never derived by re-parsing log text; (2) emitted in the run record so UI and exported logs read identical numbers; (3) mock-e2e conformance test asserts each counter equals the count of its paired events in the same run.

### 57b — `web/src/RunReport.tsx` (new file, pure props in)

**Scorecard strip (first, largest):** three tiles with deterministic ratios — `IR CONTRACT = featuresFrozenWithoutRedraw / featuresTotal`; `BUILD = nodesBuiltCleanFirstPass / nodesTotal`; `RHA = nodesHealed / boundedLoopNodes` (0/0 renders `—`, dim, never NaN). Percentage + band tone from exported `SCORE_BANDS = { ok: 0.85, warn: 0.6, friction: 0.35 }` (≥ok green, ≥warn yellow, ≥friction friction, else red).

**Six category groups below, exact order and rows:**
1. `SUBSTRATE` — attempts, fixes, refusals, no-handler candidates, hit-rate % (fixes ÷ attempts).
2. `BOUNDED LOOPS` — nodes entered, iterations, candidates drawn, candidates accepted as fills, acceptance % (accepted ÷ drawn), avg iterations/node.
3. `TOKENS` — sent and received: avg / min / max per call + run totals + est. USD.
4. `ERRORS` — total, then parse / conformance / execution / crash rows.
5. `DEFERRED` — total, relitigated, resolved after relitigation, permanent.
6. `RHA EFFICACY` — healed, unsuccessful, unparseable, heal % .

### 57c — placement

Run view, directly beneath the Pipeline log module, as collapsible `rha.collapse.runReport` (default open). This-run scope only; the `lifetime` source-string ban (56c T3) extends to `RunReport.tsx`.

### 57d — Admin mirror

AdminView gains the same six-category taxonomy + scorecard aggregated avg/min/max/lifetime across runs. Identical row labels — one vocabulary everywhere.

### 57e — export

All 57a counters and the three ratios serialize under `metrics` in the run-log export (`exportRunLog.ts` passes them through — verify presence in the `.json` with a test, no format fork).

### 57f — reporting liveness integration test (closes the "green tests, blank app" seam)

New `tests/set57-liveness.test.tsx` using jsdom + @testing-library/react (add as devDependencies if absent): mount `App` with the extension messaging seam mocked (stub the module-level send function — export it from App.tsx or a new `web/src/extBridge.ts` if needed to make it injectable). Script: `tier1:live` → `{ liveId: 'X', running: true }`; `tier1:status` → `{ id: 'X', running: true, events: [encode, build, build] fixtures }`; runs list containing 'X'. Assert MID-RUN (running still true): 3 log rows rendered with tone classes, stepper shows exactly one `stage-active`, RunReport renders with numbers from fixture metrics. Then script completion and assert terminal state. This test failing = release blocked, regardless of all other suites.

### Gates + release

`npx tsc -p tsconfig.web.json` = 11 baseline errors; `npx vitest run tests` all green incl. 57a conformance + 57f; `npm run build:web` ends `check-web-boot OK`; tier1 bundle rebuild (`npx vite build --config vite.tier1.config.ts`) REQUIRED before build:web; bump 1.7.35; duties A/A2/A3/B; no deploy while `tier1:live.running` is true.

---

## SET 42a — OPEN: Bot Fight Mode still injecting challenge bootstrap (Andy-only)

**Status.** Code for 42b/d/e/f/g/h + 43–45 + 47–53 is in 1.7.30. Live `/app` HTML may still contain `window.__CF$cv$params` + `/cdn-cgi/challenge-platform` — Edge remains broken until the zone challenge is off. Wrangler OAuth / CF MCP tokens lack `Zone Bot Management` / zone settings write (API 10000).

**Andy (dashboard toggles — BFM alone was NOT sufficient; verified still injecting after BFM=Off, 2026-07-26 ~18:10):** the `__CF$cv$params` injector is the challenge platform, summoned by any of THREE settings. Flip all that are on: (1) Security → Bots → **JavaScript Detections = Off** (separate toggle from Bot Fight Mode, often under "Configure" — TOP SUSPECT); (2) Security → Settings → Security Level ≠ "I'm Under Attack"; (3) Security → WAF → Custom rules: no zone-wide Managed/JS Challenge actions. Allow ~60s propagation per flip. Verify: `curl -s https://rha.software/app | grep -E '__CF\$cv\$params|challenge-platform'` → empty. Then `npx tsx scripts/edge-wait.ts 1.7.33` → vault swap → ⟳. FINAL Edge step regardless: one "Empty cache and hard refresh" in Edge to evict the poisoned text/html cached under the .js URL during the broken period.

**42c** stays conditional (only if Edge still fails after challenge is gone with a JS exception in `index-*.js`).

---

## SET 50 / 51 — SHIPPED in 1.7.28 (persist/modules intact under 1.7.33)

**50** — `build:web` emits `web/public/version.json` + baked `WEB_BUILD_ID`; `staleBundle.ts` + emit/_headers remain. App.tsx poll wiring restored in 1.7.33 (SET 56c R12).

**51** — offscreen register-at-start + checkpoint every 25 events / 30s with SW ACK/read-back; finalize at end; header-only fallback merges without wiping prior events. SW-side chain remains live; App.tsx checkpoint-header display restored in 1.7.33 (SET 56c R8).
