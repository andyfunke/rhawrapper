# RHA Wrapper — Cursor Instructions (ACTIVE) — Execution epoch 2026-07-26L

Shipped and pruned: sets 1–28, 29a/b/c, 30, 31a/b/c, 31d (planner + cross-run corpus compounding), 31e, 32, 33, 34 (report evidence), 35a–e, 36a–g, 37a–i (repair relay, solution strata, mock-API mechanical, empty-draw, superbuffer pages, ideation entropy, failure stack, tone map, continue-project), 38a–d (program-parse gate, ddmin, parse-poison loop, planner-bypass), 39a–c (total error catalog), R1/R2/R3/R4, SET 40 (CSP parse-gate fail-open + sandbox probe, born-red, build-failed, vitest harness surface, adaptive desync/hang evidence, concept 3-sentence tune), SET 41 (loud persist + clone-safe records + viewer honesty), SET 42b/d/e (edge-wait challenge+asset coherence, `/assets/*` no SPA HTML + immutable headers + Pages Function guard, landing ethos/name scrub + build identity guard; LICENSE.txt copyright = `rha.software (the RHA Wrapper author)`), SET 42f (pinned GREEN tone fixtures: filled/frozen/converged/healed/rebound/un-parked), SET 42g (fifth tone FRICTION / dark orange + superbuffer-assembled yellow pins), SET 42h (build-phase tone sweep), SET 43a–f (mechanical permutation-select, spec-constant repair + constants page, export-conformance at vet, clade drafts response-shape/format-string/pagination, handler-candidate promotion, substrate hit-rate + classKey coverage rule), SET 44 (excluded vocabulary — scanner honesty, TRACEABILITY section), SET 45a–c (substrate mark + metrics strip, substrate handoff page, WITH/WITHOUT page efficacy), SET 47a–g/f (GATE_UNAVAILABLE fail-open + sandbox module probe, suite scaffold-wire at freeze, ownership-first import resolver, live vault version label, export-conformance dedupe, project live-epoch metrics, brand→home link), SET 48 (run-entry → RUN view by id, never admin/install), SET 49 (brand same-tab harden + post-build boot check), SET 50 (web stale-bundle banner + version.json poll), SET 51 (register-at-start / checkpoint / finalize persist + SW ACK + header fallback), SET 52 (App.tsx restore to vault-1.7.20 surface + friction tone widen + SET 49 boot markers; App.tsx wiring for 41c/45a/47d/48/50/51 accepted losses — modules kept), SET 53 (brand→home/about same-tab re-applied on restored App.tsx), SET 55 (landing epigraph: move before footer + “Beware of he who…” SMAC wording), SET 56a (single source of live truth + stale-running sweep). Live-verified through vault 1.7.31; **1.7.32 ships SET 56a**. Doctrine (substrate first; LLM = permutation supplier, algorithm selects; free draw last; prompt = intent oracle) remains binding.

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

## SET 55 — SHIPPED in 1.7.31 (landing epigraph position + wording)

Epigraph moved between `.finalbloc` and `<footer>`; wording `Beware of he who…` (SMAC). No tier1 rebuild.

---

## SET 56 — EXECUTE IN ORDER, MINIMAL INTERPRETATION. Live-truth fix, static-surface rebuild, reporting conformance.

**Global constraints (binding for every part):** (0) If `tier1:live` (56a.1) reports a running job — or before 56a exists, if the extension popup shows an active job — do NOT deploy or swap the vault; wait. (1) 56a ships ALONE as 1.7.32 before any 56b/c work begins. (2) 56b+56c ship TOGETHER as 1.7.33. (3) Standing duties A/A2/B apply to both releases. (4) Where these instructions name a file, function, field, or string, use it verbatim — do not substitute.

## SET 56a — SHIPPED in 1.7.32 (live truth + stale-running sweep)

`tier1:live` from offscreen only; `sweepStaleRunning` on SW boot + `tier1:runs`; App liveId chip/binding; `tests/set56-live-truth.test.ts`. No tier1 rebuild.

### 56b — rebuild the run surface to the 1.4-era layout contract (release 1.7.33, with 56c)

**Fact (context, not instruction):** the 1.4-era UI (`git show 106cb58:web/src/App.tsx`, 1444 lines) is a Tier-2 REST/EventSource client; the extension runtime did not exist. Literal restore is impossible. Implement its layout/behavior contract, below, on the current `tier1:*` channels. Use that file as the read-only layout oracle for JSX structure, ordering, and classNames wherever an S-invariant references it.

- **S1 — fixed layout:** left sidebar (brand block → status line → prompt textarea → Compile button → runs list), main pane = exactly one run view. The main pane NEVER swaps to admin/install surfaces; AdminView and InstallStatsPanel remain gated overlays exactly as currently wired (`adminOpen` / `installPanelOpen` default `useState(false)`).
- **S2 — one live binding:** the run view's live region binds to `liveId` from 56a. No other run may render live-updating UI.
- **S3 — append-only log:** during a run, log rows append; existing DOM rows are never restructured, re-ordered, or re-toned retroactively.
- **S4 — runs-list entry anatomy:** title (first prompt line, truncated), timestamp (`toLocaleString()`), status chip (`running` per S2 · `complete` · `failed` · `interrupted` · `cancelled`). Click opens that run only.
- **S5 — prompt lock:** while `tier1:live.running` is true, the compose textarea and Compile are disabled with the existing copy `Locked — a process is underway. New submissions unlock when it finishes.`
- **S6 — collapsibles:** the pipeline log container and the submitted-prompt container are `<details>`-style collapsibles; collapse state persists in `localStorage` keys `rha.collapse.pipelineLog`, `rha.collapse.prompt`. Defaults: log open, prompt collapsed.
- **S7 — aggregate scopes (Andy's standing order):** run view renders ONLY `this epoch` and `this project` metric scopes. Install-lifetime and site-wide tables (`MetricsGridTable` GLOBAL scope, `InstallStatsPanel` content) render ONLY inside AdminView. The string `lifetime` must not appear in the run-view render path — enforced by test (56c.T3).
- **S8 — boot invariants:** keep `data-rha-boot="control-prompt"` on the compose textarea and `data-rha-boot="control-compile"` on Compile. If state variable names change, update the regexes in `scripts/check-web-boot.ts` to match — the semantic assertions (panels default closed, AdminView gated, control surface at boot) must not weaken.

### 56c — reporting conformance on the rebuilt surface (same release)

Render obligations — each MUST use the named existing source function; no local reimplementations, no new tone tables:

- **R1 tones:** every log row's class is `tone-${t1EventToneCss(e)}` (Tier-1 log) or `tone-${jobEventToneCss(ev)}` (engine audit log) from `src/tier1/eventTone.ts`. No other tone logic anywhere in web/src.
- **R2 palette:** unchanged `styles.css` vars — ok `#3fb96f`, warn `#d9a441`, friction `#c2410c`, bad `#e5604c`, dim `#9990b3`, accent `#b14dff`, frost `#5fd7ee`. Do not add or remove tone classes.
- **R3 substrate mark:** rows where `isSubstrateEvent(...)` is true get class `substrate-mark` (existing CSS: ⚙ prefix + 3px frost left border), tone unchanged.
- **R4 row anatomy:** `[relative offset via formatRelOffset] [featureId · ]message`, phase available as a title attribute.
- **R5 epoch demarcation:** each epoch under a header `#N · <toLocaleString(ts)> · <model>`; events grouped strictly by epoch.
- **R6 unbounded log:** no row cap; autoscroll while live, suspended when the user scrolls up.
- **R7 evidence block:** rendered from `collectReportEvidence(events, problems)` — all line families it emits (seam-dump/seam-dump-program, attribution-miss, spec-hash, superbuffer + concept efficacy, solution-strata, substrate hit-rate, classKey coverage, planner bypass, parse-poison incidents, permanent deferrals, excluded TRACEABILITY bullets, continue-project note, hang lines, born-red, crash) — none filtered.
- **R8 honesty labels:** empty/missing states via `src/tier1/persistSafe` helpers only: `emptyPipelineLogLabel`, `RUN_RECORD_MISSING`, `isCheckpointedUnfinalized` + `formatCheckpointHeader`. Record-missing renders red; checkpointed-unfinalized renders the checkpoint header in friction tone.
- **R9 run metrics strip** (this run only): elapsed, cycles, LLM calls, tokens in/out (+ per-stage), permBatches/permCandidates/permImproved, irSurgeries, irGenAttempts, `mechanicalFixes` as `N substrate fixes (0 tok)`, substrateAttempts/Fixes/Refusals/NoHandler strip, templatedCases, est. USD via `fmtUsd`.
- **R10 scope labels:** `this epoch` with the exact existing tooltip `Resets to zero at the start of every compile — this project's prior epochs are not summed in here`; `this project` with `K epochs` / `epoch in progress` labels (tests/r4-metrics-epoch-labels.test.ts must pass unmodified).
- **R11 vault version label:** live SW manifest version via the existing `vaultVersion` field on `tier1:status`.
- **R12 stale-bundle banner:** rewire from `web/src/staleBundle.ts` (`shouldShowStaleBundleBanner`, `STALE_BUNDLE_BANNER`, `STALE_BUNDLE_POLL_MS`, `/version.json`, class `stalebanner`).
- **R13 brand link:** brandmark + wordmark → `/` same-tab (47f behavior).
- **R14 export:** run-log zip via `web/src/exportRunLog.ts` unchanged (header run id/ts/model/contract/vault/corpus/elapsed; sections events/problems/evidence/metrics).

Tests: **T1** restore the stale-banner App-wiring assertions (mirror the deleted SET 50 it-block) against the new surface. **T2** new `tests/set56-surface.test.ts`: S6 localStorage keys, S8 markers, R5 epoch-header format string, R8 helper imports present. **T3** run-view source file(s) contain no string `lifetime` (S7). **T4** `tests/r4-metrics-epoch-labels.test.ts` passes unmodified.

Final gates before release 1.7.33: `npx tsc -p tsconfig.web.json` = exactly the 11 known pre-existing Escalation/TS7006 errors; `npx vitest run tests` all green; `npm run build:web` ends `check-web-boot OK`; mock e2e run shows tones + ⚙ marks + evidence block + epoch headers in the log.

---

## SET 42a — OPEN: Bot Fight Mode still injecting challenge bootstrap (Andy-only)

**Status.** Code for 42b/d/e/f/g/h + 43–45 + 47–53 is in 1.7.30. Live `/app` HTML may still contain `window.__CF$cv$params` + `/cdn-cgi/challenge-platform` — Edge remains broken until the zone challenge is off. Wrangler OAuth / CF MCP tokens lack `Zone Bot Management` / zone settings write (API 10000).

**Andy (dashboard toggles — BFM alone was NOT sufficient; verified still injecting after BFM=Off, 2026-07-26 ~18:10):** the `__CF$cv$params` injector is the challenge platform, summoned by any of THREE settings. Flip all that are on: (1) Security → Bots → **JavaScript Detections = Off** (separate toggle from Bot Fight Mode, often under "Configure" — TOP SUSPECT); (2) Security → Settings → Security Level ≠ "I'm Under Attack"; (3) Security → WAF → Custom rules: no zone-wide Managed/JS Challenge actions. Allow ~60s propagation per flip. Verify: `curl -s https://rha.software/app | grep -E '__CF\$cv\$params|challenge-platform'` → empty. Then `npx tsx scripts/edge-wait.ts 1.7.30` → vault swap → ⟳. FINAL Edge step regardless: one "Empty cache and hard refresh" in Edge to evict the poisoned text/html cached under the .js URL during the broken period.

**42c** stays conditional (only if Edge still fails after challenge is gone with a JS exception in `index-*.js`).

---

## SET 50 / 51 — SHIPPED in 1.7.28 (persist/modules intact under 1.7.30)

**50** — `build:web` emits `web/public/version.json` + baked `WEB_BUILD_ID`; `staleBundle.ts` + emit/_headers remain. App.tsx poll wiring was an accepted-loss under SET 52 restore.

**51** — offscreen register-at-start + checkpoint every 25 events / 30s with SW ACK/read-back; finalize at end; header-only fallback merges without wiping prior events. SW-side chain remains live; App.tsx checkpoint-header display was an accepted-loss under SET 52.
