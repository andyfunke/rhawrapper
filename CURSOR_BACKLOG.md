# RHA Wrapper — Cursor Instructions (ACTIVE) — Execution epoch 2026-07-26E

Shipped and pruned: sets 1–28, 29b, 29c-instrumentation, 31c (verified live in vault 1.7.15, run 055b06a6: purpose-tagged calls, batch targets, honest drop counts, stubs in superbuffer events, notify(sw) logging, tab indicator, `1 artifact fault affecting N features` summary). **Epoch order: 31 → 32 → 33 → 29a → 27 → 30 → residuals.** Every run until 31a ships ends in mass seam-death at first measure — 31 is not first by preference, it is first by arithmetic. Doctrine (substrate first; LLM = permutation supplier, algorithm selects; free draw last; prompt = intent oracle) remains binding.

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

## SET 31 — Kill the seam fault (root cause PROVEN twice; 31c shipped, 31a/b/d/e remain — EXECUTE FIRST)

**Proven root cause.** Two consecutive runs fingerprinted identically: `attribution-miss: program crashed, N/N probes clean — probe set diff: none` (7/7 then 13/13). `buildTestProgram` (src/tier1/testExec.ts) CONCATENATES all transformed modules into one source under `new Function()`; probes eval modules INDIVIDUALLY. JS `/` and neighbors are lexer-context-dependent, so parse validity does NOT compose across concatenation seams: every file clean, the join poisoned. The fault manifests as whatever error the boundary produces (`missing /` in run 72784c2c, `Invalid or unexpected token` in 055b06a6) — same class, same clean-probes signature. One seam artifact kills every feature's measure because all suites share the one program.

**31a. Make the invariant TRUE by construction (primary fix).** Wrap each transformed module in its own statement-isolated unit — `;(function(){ …module…, register exports })();` — joined with `;\n`, so cross-boundary token bleed is impossible. Probes use the SAME wrapper (probe context ≡ program context). Acceptance: fixture pair that parses clean individually but crashes raw-concatenated → program runs; `attribution-miss` becomes structurally unreachable for parse-class crashes (KEEP the event as a tripwire).

**31b. Deterministic recursive seam attribution (fallback).** If crash-with-all-probes-clean ever recurs: binary-search prefix subsets of the concatenation to the minimal failing adjacent pair (O(log n) evals, 0 tokens); emit `boundary-fault: <A> ⨝ <B>`; delimiter-oracle edits at the seam; whole-program probe → heal → un-park per 25d. Test: synthetic seam fixture → pair named, healed, 0 LLM calls.

**31d. The corpus does not compound across runs.** 10 runs, near-identical prompt, every superbuffer logs `0 templates`; run 10 starts as cold as run 1. Same planned cases die every run (`ArticleModel`, `UserModel`, `SessionModel`, unique-constraint, referential-integrity families). Fix: (i) verify distilled lessons persist to chrome.storage AND reload into the next run's retrieval; (ii) implement the ≥3-recurrence scan over stored records → `clade-candidate: "<family>" (failed N consecutive runs)` proposals; (iii) draft the model-schema (XModel anchor) clade first — largest recurring coverage loss. (In-run compounding is PROVEN working — 055b06a6: cold features 0-fill, warm F12 5/5 with `3 frozen + 4 siblings`; the cross-run half is what's dead.)

**31e. Baseline discipline.** Confirm the current tree is committed as the 1.7.15 baseline before 31a work begins, so the seam fix is diffable (A2 standing).

---

## SET 32 — Encode determinism, fill-loop integrity, and the track-relay scheduler (runs 055b06a6/72784c2c)

**32a. Encode determinism.** Same prompt MUST produce the same spec carve. Same 8,661-tok input produced encode out 3,800 vs 6,353 and F1 plans of 8 vs 3 cases across runs. Pin encode to deterministic params (t=0 or fixed); if 1.7.15 changed encode prompt/params, identify via the vault tags and justify or revert. Longitudinal comparison is meaningless while the spec re-rolls.

**32b. Fill-loop behavior-neutrality audit.** Verify SET 28's logging refactor did not reduce per-case draw opportunities vs 1.7.14 semantics (prior: ~7+ draws over 3–4 batches for an 8-case feature; observed after: 5 draws in 2 batches for a 3-case plan — may be plan-size artifact, may be regression). Fixture: same plan → same draw count and batch structure as 1.7.14. If batching deliberately changed, restore first, propose separately.

**32c. All-cases-dead triggers ONE substrate-anchored replan** before deferral: fresh plan with substrate-templated anchors, then refill. Event: `replan (substrate-anchored): N cases (M templated)`.

**32d. Abandonment fan-out must be explicit.** Terminal abandonment (only reachable via 32h/32i): feature state `no-coverage` (loud in problems + summary), every dependent's `uses <feature>` case flagged `dependency uncovered`, run summary counts `N features uncovered`.

**32e. Small fixes.** (i) Drop-message label → `unfilled after 5 draws (1 candidate batch + 1 fallback batch)` — one vocabulary, not two counters (arithmetic itself verified correct). (ii) Live metrics grid showed `Runs → Failed: 1` for an in-progress run — live snapshot classifies a running run as running, never a terminal disposition.

**32f. Anchor invariant.** Every feature's plan MUST include its class-anchor case, anchor leads batch 1. Evidence: anchor-led first batches went 3/3 across most of F4–F12 and seeded the frozen-exemplar cascade; F1's anchor-less plan filled zero. Plan lacking an anchor for a feature that owns a class/stub → inject one deterministically from the stub scaffold. Test: every plan contains ≥1 anchor case named after an owned stub.

**32g. Effort floor + dependency weighting.** Every feature gets ≥2 candidate batches (replan per 32c between them) before it may defer, regardless of plan size; features that others `uses` get the floor raised. F1 (root dependency, 11 dependents) got the LEAST effort in the run (5 draws/68s) purely by plan arithmetic — invert that.

**32h. END-OF-PHASE RETRY QUEUE (track-relay; abandonment abolished as first resort).** A feature whose fill budget exhausts DEFERS instead of abandoning: `feature deferred to end-of-phase retry (N frozen exemplars, M sibling cases now available)`. After the last feature freezes, deferred features retry with FRESH anchor-injected plans against the run's full accumulated buffer. **The Wright-brothers track-relay principle (Andy's framing):** not enough rail for a long runway → pull the section behind, truck it to the front, lay it ahead — elongate the runway with the SAME finite parts. The frozen exemplars laid behind the run are the rail sections, re-laid in front of the failed feature. No new parts: no new machinery, no bigger model, same K-draw batches. Retry ordering: dependency-roots first. Only a failed WARM retry may abandon (then 32d fires). Tests: cold 0-fill feature defers → warm retry freezes; abandonment unreachable without a prior warm retry; deferral-free run byte-identical to today.

**32i. Metaloop bracket — hard bound of 3 prosecutions per feature suite (zombie-loop prevention):**
- Metaloop 1: normal sequential pass. Exhausted features defer.
- Metaloop 2: deferred set prosecuted at end-of-phase, warm buffer, fresh plans.
- Metaloop 3: ONE final bracket pass over every feature still failing — tournament fairness, same per-prosecution floor.
- Hard cap 3, ever; after metaloop 3, abandonment is final.
- **Changed-world precondition:** re-prosecute only if the substrate changed since the feature's last attempt (new frozen/lessons/siblings); else `retry skipped: no new track to lay` — variance without new substrate is a free draw by another name.
- Events: `metaloop 2: retrying [F1, F5, F7] (deferred)`, `metaloop 3: bracket pass [...]`; summary states metaloop count per feature.
- **Parallelism ruling:** sequential on local single-host providers — serialization IS the relay (each freeze lays track for the next). Pool/hosted topologies MAY parallelize metaloop 3 only (buffer maximally warm, compounding argument weakest). Sequential default, parallel opt-in by provider kind.
- **Same primitive downstream:** 20b's parked-re-measure IS this pattern at crash level. Unify as "relay retry" across phases with per-phase caps: IR fill (here), BUILD (one retry after all siblings built — richer dep context), REPAIR (stubborn findings deferred until sibling heals distill lessons, one warm pass). A cross-phase final sweep (no-coverage features re-attempted post-build) is epoch-shaped — future set, not smuggled here.

---

## SET 33 — Restore the admin page with web statistics; exact surface map

**What happened.** Original direction was copy FROM the admin page TO the main page; SET 19's rebuild inverted it and the old web-statistics page was the casualty. Engine-side `/admin` router survives (src/server/admin.ts). Recover the original markup from git (`cb3af33` baseline, `555da66`) — restore, don't reinvent; re-idiomize only for design-token drift (frost-blue headers).

**33a. Restore web statistics** (hits, bot hits, downloads, runs executed/succeeded/failed) as the top of the admin surface.

**33b. Surface map (Andy, exact — do not remix):**
1. **Admin page (footer link) = GLOBAL numbers ONLY.** Publicly visible to every visitor — no extension, no engine, no gate. Fed by deploy-published `/api/site-stats.json`; provenance + generated-at line; unsourced facets OMITTED.
2. **Every PROJECT view = per-project data + global numbers alongside** (same grid component, two labeled scopes: `global` vs `this project`).
3. **Instance aggregates + run idiopathies = the user's app surface, NOT admin.** "Your install" grid moves to a main-app panel opened from the sidebar summary line (`10 runs — 0 clean · 9 partial…` is the entry point); per-run idiopathies stay on run views (24b). Local-only labeling; hash stays plumbing-only (24d).
4. **Engine telemetry** — own demarcated secondary section when a local engine is present; never merged into the global page.

**33c. Publishing pipeline.** `build:site-stats` regenerates at every deploy — confirm no stale dev snapshot ships.

**Acceptance.** Stranger with nothing installed clicks footer "admin" → ONLY global statistics; extension user gets install aggregates from the sidebar entry (not admin) and global+project on every project view; engine user additionally gets the engine section; every section scope-labeled; web typecheck ZERO errors; boot check.

---

## SET 29a — REMOVE the toolbar-icon load demarcation (reversal; 29b/c shipped)

The shipped icon indicator does not render motion and looks broken — because it is. Strip ALL run-state indication from the extension icon: no frames, no `setIcon` swaps, no badge; the normal icon stays STATIC in every state. Delete the SW plumbing (running flag re-apply, frame ticks). The tab-level indicator (29b, shipped) is the sole run demarcation. Test: icon byte-identical before/during/after a run; no `chrome.action.setIcon`/`setBadgeText` calls remain in the SW. Remaining 29c item: verify the PAGE-path notification log (`notify(page): perm=… hidden=… → fired|skipped(reason)`) landed alongside the shipped SW-path log; add if missing.

---

## SET 27 — "Download prompt" button

Button at the BOTTOM of the prompt window: exports the run's SUBMITTED prompt as `.md`, client-side blob (Export-log pattern). Verbatim bytes — no reformatting, no injected metadata. Filename `prompt-<runId>.md`. Live + saved runs; per-epoch on multi-epoch projects. Tests: web typecheck; boot check; file byte-equals stored prompt.

---

## SET 30 — Stats reset controls

**30a. Global reset — password-protected.** Owner surface button resetting global counters (`data/telemetry.json`; site-stats zeroes next build). Password HARDCODED (Andy's explicit call): `foreignhippopotamus998651` — SERVER-SIDE ONLY (engine route / Pages Function), NEVER in any client bundle. Wrong → 403 no-op; correct → zero + logged `global stats reset` with timestamp. Comment: secret lives in git history forever; rotation = edit the constant.

**30b. Your-install reset — separate, UNprotected.** Admin "Your install" button: clear `tier1StatsTotals`, stamp `statsBaseline`; aggregation counts only `ts >= statsBaseline`. Run HISTORY untouched. Confirmation dialog; debug-log line. Test: aggregates zero; old runs open; next run counts exactly itself.

---

## Residual verifications (fold into the next ship)

- **R1.** `MOCK_LLM=1` must take absolute precedence over persisted `data/providers.json` (observed booting mock-flagged but wired to real LM Studio). Regression test: flag + providers.json → meta reports mock, no provider connection.
- **R2.** Route-level tests for POST `/api/jobs` autopilot semantics (omitted → config default; explicit false → supervised; true → autopilot) against the extracted `resolveJobAutopilot` module.
- **R3.** Heal-then-unpark wiring (25d): quarantine diagnosis success → re-measure → un-park all features under that signature → ladders resume. 31a/31b's seam fixture must END with features un-parked and converging.
- **R4.** Per-project metrics reset (24a): confirm fixed across a NEW project compile AND an epoch continuation; epoch view labels per-epoch vs project-cumulative explicitly.
