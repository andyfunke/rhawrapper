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

## SET 91 — SHIPPED in 1.7.71 — freeze-gate collapse repair (executed by Claude at Andy's "execute everything yourself fuck it")

Trigger: live-run 78e36cc1 on v1.7.70 produced 10 planned → **0 frozen** → 0 built → 0 entered
repair. Root cause: SET 89's gateway defaulted `report.status = rejected` on ANY per-case
rejection. 5 features died on a single class-anchor case (`AuthService`) or dep-seam case (`uses
Authentication`) being called `rejected-vacuous`, then the cascade fan-out (`uses X — dependency
uncovered`) took the rest of the graph with them.

**91a — case-kind-aware certification** (`src/tier1/caseCertification.ts`). New dispositions
`certified-anchor` and `certified-dep-seam`. `isClassAnchorCase(caseGen, feature)` matches when the
case name equals an owned export symbol; `isDepSeamCase(caseGen, feature, spec)` matches when
`kind === 'integration'` or the name starts with `uses ` and resolves to a declared dep. Both
certify STRUCTURALLY (body references the anchored symbol or the dep import), never behaviorally.
Both are `provisional: true`. Structural cases live in a frozen suite for build continuity but do
NOT confer artifact-level certification.

**91b — per-case aggregation** (`src/tier1/frozenSuiteGateway.ts`). `FrozenSuiteStatus` becomes
`'certified' | 'partial-certified' | 'uncertified' | 'refused'`. Aggregation partitions cases
into non-provisional certs, provisional certs, and rejected; a suite `certified` iff ≥1
non-provisional cert AND no structural fault; `partial-certified` iff ≥1 any cert; `refused` iff
zero cases survive OR a structural fault (shape/syntax/whole-program parse). Rejected cases
become `droppedCases: DroppedCase[]` with the disclosure reason. **This is the doctrine-4 fix
that unblocks the F2/F4/F5/F7/F8/F10 shape of failures.**

**91c — infrastructure vs candidate failure** (doctrine 17). `gateInfrastructureUnavailable` now
routes to a new `infrastructureNotes: string[]` field, NOT to `rejectionReasons`. When it fires
without a structural fault, status = `uncertified` — the suite freezes and downstream build
proceeds; only the artifact-level ship gate blocks. Under SET 89 v1 this was `refused` (feature
lost entirely).

**91d — cascade break** (`src/tier1/runner.ts` — no change needed). Since `commitFrozenSuite` now
returns `{status: 'accepted'}` for `partial-certified` and `uncertified`, those suites take the
`return { status: 'frozen' }` path in `fillOneFeature` and never enter `abandonedIds`. The
"uses X — dependency uncovered" fan-out fires only against genuinely abandoned features. Verified
by regression test.

**91e — artifact certification tightens** (doctrine 19). `certifyArtifact` now flags every case
whose name matches an owned export (class-anchor) OR every case with `kind === 'integration'` /
`uses <dep>` shape as `provisionalCases[]`. Because artifact certification already requires
`provisionalCases.length === 0`, structural anchors block the ship gate — a suite with only
anchor/dep-seam cases and no behavioral red cannot certify the artifact. Opening the freeze gate
is paired with tightening the artifact gate; neither loosens overall safety.

**91g — regression fixture** (`tests/tier1-set91-gateway-regression.test.ts`, 8 tests). Pins all
five falsifier predictions from the SET 91 compliance review with a class-based `LlmClient` and
the exact two-feature auth+users shape from 78e36cc1. Anchor case → `certified-anchor`; dep-seam
→ `certified-dep-seam`; 1 red + 2 vacuous → `certified` with 2 dropped-with-disclosure; only-
provisional → `partial-certified`; zero certified → `refused`, nothing writes; partial commit
lands atomically.

**Tests updated**: `tier1-set89-mutation.test.ts` and `tier1-set89-case-cert.test.ts` — two
existing tests that were CODIFYING the SET 89 defect ("1 legit + 2 vacuous should be REJECTED")
now assert the SET 91b behavior (status `certified`, vacuous cases dropped-with-disclosure). The
old assertions were the exact regression semantics.

**Explicit non-scope**: born-red vacuous-after-surgery (F1/F3/F6 in 78e36cc1) — still a defect,
still tracked as SET 91-adj. Not bundled.

**Falsifier for the live run**: on the exact 78e36cc1 spec, `suitesCertified +
suitesPartialCertified ≥ 5`. If a rerun reproduces 0/10 frozen, roll back to 1.7.70.

---

# ACTIVE — SET 90. Written by Claude, executed by Cursor. Doctrine gate PASSED.

DOCTRINE COMPLIANCE REVIEW

Decision: PASS

User outcome:
- Every started action inside the freeze-gate test-rha loop emits ONE terminal disposition,
  legibly and unambiguously (doctrine 7).
- Every superbuffer assembly at this site is emitted through the same owner as fill (doctrine 6),
  including the `superbuffer: assembled (...)` event line and the `superbufferDraws` counter.
- A ladder that labels itself `try N/K` behaves like N-of-K, or the label changes to say
  "miser" and the semantics are stated up front (doctrine 12).
- A case that never received a draw is not reported the same as a case whose draws all failed
  (doctrine 5). Silent skip is prohibited.

Work unit and identity:
- Work unit = ONE freeze-gate redraw attempt for ONE case (`(featureId, caseName, attempt)`).
- Ladder work unit = ONE case's full ladder run (up to K attempts).
- The identity of a `redrawnAtGate` entry is the case name within a feature within a freeze-gate
  pass — currently that same `Set` is consulted across passes without a reset, which conflates
  "already tried this pass" with "already tried this feature ever."

Canonical state and owner:
- The superbuffer for a freeze-gate redraw MUST be produced by the same helper as fill/repair
  (`assembleSuperbuffer` + `formatSuperbufferForPrompt`) with the same log-line format and the
  same counter increment. Currently the fill path emits `assembly.logLine` and increments
  `superbufferDraws` at runner.ts:1725-1727; the freeze-gate test-rha path (runner.ts:2643)
  builds inline inside an `errors[]` array and emits/increments neither. That is two owners for
  one invariant. Fix by extracting `emitSuperbufferAssembly(stage, featureId, assembly)` and
  routing all three sites through it, so bypass is not possible.

Path inventory:
- triggers: freeze-gate test-rha per case (runner.ts:2620); the outer freeze pass may enter this
  block multiple times per feature.
- writers: `parts.cases` mutation at 2666; `redrawnAtGate.add` at 2621; `sick` re-partition at 2676.
- readers: subsequent freeze evaluation, subsequent `test-rha` passes in the same feature, the
  suite conformance check, and the metrics strip (`testRhaDraws`).
- fallbacks/reconstructions: the case-drop path at 2687-2695 reads the leftover `sick` set and
  emits `dropped at freeze-gate — sick-red unrepairable` for every case still sick, INCLUDING
  cases that were never attempted this pass — this is the primary silent-skip path.

Deterministic predicate (per attempt, in order):
1. `caseHit = caseForFailure(target.caseName)` — if undefined, emit `skipped — no case handle
   (target=<name>)` and terminate this case with disposition `skipped-no-handle`.
2. `redrawnAtGate.has(caseHit.name)` — if true, emit `skipped — already redrawn this pass
   (case="<name>")` and terminate with `skipped-already-redrawn`.
3. `runLlmAction(...)` — on throw, emit `test-rha: draw threw (try N/K, t=<temp>) — <error
   message ≤200 chars>` and terminate this attempt with `attempt-threw`; continue to next attempt.
4. `acceptCaseBody(body)` and `body.trim() !== ''` — on false, emit `test-rha: draft rejected
   (try N/K) — <reason: empty | vacuous | fails-body-conformance>` and terminate this attempt
   with `attempt-rejected`; continue.
5. On accept: emit BOTH `test-rha: draft accepted (try N/K, t=<temp>)` AND, after the
   re-measurement, one of `test-rha: case "<name>" cleared` OR `test-rha: case "<name>" still
   sick — continuing ladder`. Terminate the attempt with `attempt-accepted-cleared`
   or `attempt-accepted-still-sick`.
6. Ladder exhaustion (K attempts, none cleared) → `test-rha: case "<name>" exhausted after K
   attempts` with disposition `case-exhausted`; this case joins the drop set.
- Words "valid", "applicable", "material" do not appear in the predicate — every branch is
  either a specific test (`typeof`, `Set.has`, `boolean`, `string.length > 0`) or a caught
  exception.

Failure dispositions:
- Per attempt: `attempt-threw` | `attempt-rejected` | `attempt-accepted-cleared` |
  `attempt-accepted-still-sick`.
- Per case: `case-cleared` | `case-exhausted` | `skipped-no-handle` | `skipped-already-redrawn`
  | `case-dropped-unrepairable` (this last only after `case-exhausted` — never as a first
  disposition).
- Every case-level disposition is emitted before the outer `problems.push(...)`, and the drop
  loop at 2687-2695 reads a `caseDisposition: Map<caseName, disposition>` — a case with any
  disposition other than `case-exhausted` MUST NOT be pushed as "sick-red unrepairable."

Metrics and conservation equations:
- Add: `testRhaAttempts` (was `testRhaDraws`, keep the name for continuity) — total attempts.
  `testRhaDrawThrew`, `testRhaDraftRejected`, `testRhaDraftAcceptedCleared`,
  `testRhaDraftAcceptedStillSick`, `testRhaSkippedNoHandle`, `testRhaSkippedAlreadyRedrawn`,
  `testRhaCaseExhausted`, `testRhaSuperbufferAssemblies`.
- Conservation equation (test-rha assertion): `attempts = drawThrew + draftRejected +
  draftAcceptedCleared + draftAcceptedStillSick`.
- Case-level equation: `cases-entered = cleared + exhausted + skippedNoHandle +
  skippedAlreadyRedrawn`.
- Owner-invariant equation: `testRhaSuperbufferAssemblies = number of "superbuffer: assembled"
  lines emitted at test-rha stage`. The conformance test asserts equality by counting log lines
  from a mock run.

Causal hypothesis:
- Silent branches at this site are the operative cause of the reported symptom
  ("no superbuffer, weren't invoked 3 times"). The four sources are: (a) inline superbuffer
  assembly bypasses the owner, so no `assembled` line and no counter increment; (b) the
  `try N/K` label only fires after full-pipeline acceptance, so a reader cannot distinguish
  "attempt 1 succeeded" from "attempts 2,3 never ran"; (c) `catch { /* ... */ }` at 2678
  swallows the LLM error without a line; (d) `redrawnAtGate.has` gate and undefined `caseHit`
  each drop a case with no explanation, then the outer drop loop pushes it as "unrepairable"
  which is a semantic lie for "never tried."

Falsifier:
- Predicted post-fix observations on a mock run that (i) supplies a `caseForFailure` name that
  will not resolve, (ii) throws on the second attempt, (iii) accepts on the third:
  the log contains exactly one `skipped — no case handle` line for case (i);
  the log contains exactly one `draw threw` line naming the exception message for (ii);
  the log contains `draft accepted (try 3/3, t=1)` followed by `case "<name>" cleared` for
  (iii); `testRhaAttempts === 3`, `testRhaDrawThrew === 1`, `testRhaDraftAcceptedCleared === 1`,
  `testRhaSkippedNoHandle === 1`, and the log contains `superbuffer: assembled (...) stage=fill
  for "test-rha:..."` exactly once per attempt that actually reached the LLM (i.e., 2 times,
  because the skip and the throw pathway both assemble before the call, but the skip terminates
  before assembly — fix predicts exactly 2 assemblies here; if it emits 3 the owner is wrong).
- Fix insufficiency: any log line that reads `dropped at freeze-gate — sick-red unrepairable`
  for a case whose disposition was `skipped-no-handle` or `skipped-already-redrawn` proves the
  fix insufficient.

Production-shaped proof:
- CLASS-based LLM double (doctrine 15) that uses `this` in `fixTestCases` — proves the
  extracted receiver rule from SET 88e is respected at this call site too.
- Node runtime + bundled-context assertions: rerun `check-web-boot` after the runner change.
- Mutation test: delete each new `emit(...)` line one at a time and assert its corresponding
  acceptance test fails. This is the guarantee doctrine 15 requires — the test could have
  failed for the original silent-behavior reason.

Terminal certification:
- The test-rha block terminates a feature's freeze-gate pass. Certification for THIS scope:
  for every case that entered the test-rha selection at line 2618, `caseDisposition` has an
  entry and the log has the matching disposition line. The outer freeze then re-runs its own
  gate; that certification is unchanged. Uncertified state (a case with no disposition) is a
  runtime assertion failure at test-rha exit, surfaced through the run's `problems` array so
  it propagates to UI, export, and the run record.

Release blockers:
- Any `catch (` in this block without an `emit(...)` line inside the same block.
- Any `problems.push(... sick-red unrepairable ...)` reached from a case whose disposition is
  not `case-exhausted`.
- Any test-rha LLM call site whose superbuffer is not built through
  `emitSuperbufferAssembly(...)`.
- Any log-line mismatch with the conservation equations above.

---

Executable instructions (Cursor):

## 90a — one owner for superbuffer assembly at test-rha (doctrine 6)

Extract `emitSuperbufferAssembly(stage: 'ir'|'rha', featureId, assembly)` in `src/tier1/runner.ts`
that (i) emits `assembly.logLine` on `emit(stage, featureId, ...)`, (ii) increments
`metrics.superbufferDraws` and the new `metrics.testRhaSuperbufferAssemblies` when the stage
context is test-rha, (iii) returns `formatSuperbufferForPrompt(assembly)`. Replace the inline
call at runner.ts:2643 with `emitSuperbufferAssembly('ir', feature.id, assembleSuperbuffer({...}))`.
Also route the two other current sites (runner.ts:1725-1727 fill, runner.ts:4619-4621 RHA repair)
through the same helper so bypass is not possible. **Acceptance:** grep for
`formatSuperbufferForPrompt(assembleSuperbuffer` returns exactly one hit (inside the helper).

## 90b — legible per-attempt outcomes (doctrine 7)

Replace the `try { ... } catch { /* draw failed */ }` block at runner.ts:2622-2679 with a
structured per-attempt path that emits one of `test-rha: draw threw (try N/K, t=<temp>) —
<message>`, `test-rha: draft rejected (try N/K) — <reason>`, or the pair
`test-rha: draft accepted (try N/K, t=<temp>)` + `test-rha: case "<name>"
{cleared|still sick — continuing ladder}`. Increment the paired counter for each disposition.
Preserve the `break;` on `cleared`. **Acceptance:** a mock run where the LLM throws on
attempt 2 and accepts on attempt 3 produces exactly the four expected lines in order.

## 90c — no silent skip (doctrine 5, doctrine 7)

Before the `if (caseHit && !redrawnAtGate.has(caseHit.name))` gate at runner.ts:2620, evaluate
each precondition explicitly and emit a `skipped — <reason>` line before continuing. Populate
`caseDisposition: Map<caseName, disposition>` for every case that enters the test-rha
selection at 2618. **Acceptance:** for a run where `caseForFailure` returns undefined for
one case, the log carries `test-rha: case "<name>" skipped — no case handle` and the drop
loop DOES NOT push that case as "sick-red unrepairable."

## 90d — honest ladder label (doctrine 12)

Emit `test-rha: miser ladder [K=<PERMUTATION_TEMPS.length>] (stops on first cleared redraw)`
once, before the per-case loop begins. Keep `try N/K` on the per-attempt lines. **Acceptance:**
the label appears once per test-rha invocation and the run report unit test asserts its
presence.

## 90e — the `redrawnAtGate` set is per pass, not per lifetime (doctrine 12)

Rename `redrawnAtGate` to `redrawnThisPass` and reset it at each entry to the freeze-gate
pass loop. If the run's design intent is per-lifetime, keep the name `redrawnEver` and add
a separate `redrawnThisPass`. The skip disposition names the correct one. **Acceptance:**
a mock run with two freeze-gate passes on the same feature exercises the correct set on
each pass.

## 90f — conservation-of-evidence test (doctrine 7, doctrine 11)

New test file `tests/set90-testrha-conservation.test.ts`. It runs `runTier1Job` with a
class-based `LlmClient` double and asserts, on the terminal run record:

```
metrics.testRhaAttempts ===
  metrics.testRhaDrawThrew + metrics.testRhaDraftRejected +
  metrics.testRhaDraftAcceptedCleared + metrics.testRhaDraftAcceptedStillSick
```

and

```
casesEnteredTestRha ===
  metrics.testRhaCaseCleared + metrics.testRhaCaseExhausted +
  metrics.testRhaSkippedNoHandle + metrics.testRhaSkippedAlreadyRedrawn
```

Also asserts `metrics.testRhaSuperbufferAssemblies` equals the number of `superbuffer:
assembled` log lines whose message contains `test-rha` context. This test is the terminal
certification for SET 90.

## 90g — mutation coverage of the new emits (doctrine 15)

New test file `tests/set90-testrha-mutation.test.ts`. Uses a fixture harness that runs the
mock scenario, then re-runs it after deleting one specific `emit(...)` line at a time
(monkey-patched via a wrapper), and asserts a designated conservation-test assertion fails
for that mutation. Covers all six new emit sites (four per-attempt dispositions, two skips).
If mutation-test tooling is not present, replicate the mechanism inline with an `emit`
wrapper that suppresses the target line.

### Gates for SET 90
`npx tsc --noEmit` clean; `npx tsc -p tsconfig.web.json --noEmit` clean; `npx vitest run tests`
all green including the new 90f and 90g tests; `npx vite build --config vite.tier1.config.ts`
REQUIRED (touches `src/tier1`); `npm run build:web` ends `check-web-boot OK`; bump
`extension/manifest.json`; standing duties A/A2/A3/B. **Never deploy or vault-swap while
`tier1:live.running` is true.** Order: 90a → 90b → 90c → 90d → 90e → 90f → 90g.

---


---

# SUPERSEDED — SET 89 (a–h). Replaced 2026-07-28L by the SET 89 REPLACEMENT below.
# The original 89a–h contained correct diagnoses of the wikiclone regression but its remedies were
# scattered (`vacuous-inverse`, per-site pairing regex, panel reconciliations) and would have
# preserved several false metric semantics. The replacement is a certification-boundary rewrite:
# per-case dispositions, one transactional freeze gateway, whole-artifact certification, and truthful
# candidate-ledger + substrate-partition semantics.

# ACTIVE — SET 89 REPLACEMENT (2026-07-28L) — certification boundary rewrite
# Authoritative source: `/Users/andyfunke/.codex/.chatgpt-projects/g-p-6a60ce771c348191b7b66af622110105/CURSOR_INSTRUCTIONS_SET_89_AUTHENTICATED.md`.
# Binding doctrine: `CLAUDE.md`. Design authority: the user prompt.
# Doctrine (7): every action has an equal and opposite reaction as log/output. Nothing silent.

## SET 89 REPLACEMENT — status: **implemented + tested (v2 — all deferred sections closed)**

### What is landed (files created / modified)

Created:
- `src/tier1/caseBodyConformance.ts` — the ONE case-body intake entry point. Token-aware strip of
  strings / comments; exact outer `it` / `test` / `describe(it)` unwrap; nested-registration and
  dynamic-eval rejection; syntax + assertion presence check. Every disposition is named
  (`ok` / `rejected-registration` / `rejected-syntax` / `rejected-dynamic-eval` / `rejected-empty`).
- `src/tier1/caseCertification.ts` — deterministic per-case certification against the stub artifact.
  Terminal disposition drawn from the closed §2.1 taxonomy — never generic `red`. Includes
  `analyzeThrowExpectation` (token-aware `.toThrow` / `.not.toThrow` / `rejects.toThrow`
  disambiguation with argument-span extraction), `isStubDerivedLiteral` (universal `stub:` and
  `not implemented` sentinels + owned-stub substring), and `licenseChainFor` invocation.
  Shape-only `not.toThrow()` anchors certify as `certified-behavior-red` but `provisional: true`.
- `src/tier1/frozenSuiteGateway.ts` — `certifyFrozenSuite` (structured report; touches no state),
  `commitFrozenSuite` (SOLE transactional writer of `{frozenTests, frozenByFeature, irPartsByFeature}`
  — three-map atomic update on acceptance, zero writes on rejection), and `certifyArtifact` (§89D
  whole-artifact re-certification against the FINAL artifact).
- `tests/tier1-set89-case-cert.test.ts` — 34 focused fixtures: born-red summary is not an oracle;
  case-body conformance table; throw-expectation analyzer distinctions and comment/string
  immunity; every §2.1 disposition; late-parse-poison and late-nested-registration re-freeze rejected
  byte-identical; commit accepts only when every case has a certification; whole-artifact
  certification surfaces on `runTier1Job` result; candidate-ledger conservation invariants.

Modified:
- `src/tier1/bornRed.ts` — `scoreBornRed` is now a summary formatter. `aggregateRedGate` AND `isRed`
  are ALWAYS `false` (v2: `isRed` is HARD-FALSE in the TS type — the old `red >= 1` acceptance
  rule is deleted); `crashed` is reported independently and never carries `isRed: true`. New helper
  `hasRedCase(run)` is the honest per-suite "at least one case failed vs stubs" predicate for
  surgery/anchor gates — never a freeze authority.
- `src/tier1/runner.ts` — v2: EVERY direct write to `frozenTests` / `frozenByFeature` /
  `irPartsByFeature` routes through `commitFrozenSuite` in `frozenSuiteGateway.ts`.
  `writeFrozenAtomic` is DELETED; runner-local `commitFrozenPatch` and `commitFrozenFixture`
  wrappers call the gateway with `overrideContent` (mechanical / IR-side surgery / judgment
  re-freeze / case-relay) or `bypassCaseCertification: true` (fixture-fallback / no-runSuite).
  Every `br.isRed` freeze/surgery/anchor gate is replaced by `hasRedCase(brRun)` or explicit
  case-certification outcomes. The initial-freeze path is a bounded retry loop: on
  `rejected-vacuous`-only rejection, vacuous cases are re-enqueued for the warm-world relay and
  commit retried; any other rejection defers with a named reason. Whole-artifact certification
  runs at the end of the run and surfaces as `Tier1Result.artifactCertification`.
  Per-layer candidate ledger counters (`fillCandidatesAccepted`, `repairCandidatesAccepted`)
  added and incremented at every adoption site — including the case-relay adoption path where
  the aggregate `candidatesAccepted++` was previously missing.
  §7 (SET 89E) v2: the repair-phase relay no longer emits "proceeding on fresh entropy" (the
  event claimed work no consumer performed); the unused `freshRelayBatchParams` call is deleted;
  when the world signature is unchanged for every stalled feature, ONE aggregate `relay: world
  unchanged since the last certified state — no re-entry for [...]` event is emitted and
  re-entry is skipped; each actual re-entry receives a `[action:relay:<fid>:<n>]` START and a
  matching `[action:... → healed|unchanged|failed]` terminal in the log.
  §9 (SET 89G) v2: scaffold-wire injections, shell-lock frame drops, export-conformance, and
  polish are moved off `substrateFixes` (which now counts ONE fixed attempt per
  `attemptMechanicalFix → fixed` call, not per file) and onto new counters
  `substrateEditsApplied` (per-edit inside a fixed attempt) and
  `deterministicEditsOutsideSubstrate` (edits outside the attempt partition). Conservation
  `substrateAttempts = substrateFixes + substrateRefusals + substrateNoHandler` now holds by
  construction.
  §12 (SET 89J) v2: the "nodes" prefix in `nodesTotal` / `nodesBuiltCleanFirstPass` /
  `boundedLoopNodes` / `boundedLoopIterations` / `nodesHealed` is documented as feature-scoped
  (the bounded ladder schedules per FEATURE, not per declaration). Truthful aliases documented
  inline on the `Tier1Metrics` interface. Declaration inventory remains OUT (§12.3 requires an
  AST identity system this codebase does not yet own).
- `tests/tier1-set40-born-red.test.ts` — the SET 40d "crash-is-red / red>=1" tests were REWRITTEN
  to assert the SET 89 semantics: `aggregateRedGate: false`; `run.crashed → { crashed: true, red: 0 }`.
- `tests/tier1-set20.test.ts`, `tests/tier1-set31.test.ts` — updated expectations: a crash blocks
  the freeze upstream, so features never enter the RHA repair ladder for attribution or dedupe.

### Acceptance evidence (SET 89 §15 — every item states the exact fixture and observed predicate)

1. `1/3 red` no longer certifies a suite:
   `tests/tier1-set89-case-cert.test.ts` → `rejects '1/3 red with two vacuous siblings' — the vacuous cases prevent suite certification`
   (`commit.status === 'rejected'`, `state.frozenTests.length === 0`, ≥2 dispositions start with `rejected-`).

2. A crash cannot satisfy born-red:
   `tests/tier1-set89-case-cert.test.ts` → `SET 89 · scoreBornRed semantics > crash is NEVER isRed`
   (`scoreBornRed({crashed: 'boom'}).isRed === false`, `.crashed === true`) AND
   `SET 89 · crash never certifies > run.crashed = 'boom' → rejected-crash`
   (`cert.disposition === 'rejected-crash'`, `cert.crashSignature === 'boom'`).

3. Licensed vs stub-derived throw fixtures:
   `SET 89 · per-case certification against stubs > invalid-input throw with licensed literal → certified-licensed-throw`
   (`expect(() => format("")).toThrow("InvalidInput")` → `disposition === 'certified-licensed-throw'`)
   AND `SET 89 · per-case certification against stubs > stub-derived throw assertion → rejected-stub-derived`
   (`expect(() => format("x")).toThrow("stub: not implemented")` → `rejected-stub-derived`).

4. Frozen-state write sites (BEFORE → AFTER):
   Runner formerly wrote `frozenTests.push` / `frozenByFeature.set` / `irPartsByFeature.set` at
   `runner.ts` lines 1701, 2279, 2751, 3481, 3606, 3693, 4117, 4803. All 8 sites now route through
   either `commitFrozenSuite` (line 2336 — initial freeze) or `writeFrozenAtomic` (the runner-local
   single atomic writer for post-freeze mutations). A repo-wide grep for those three mutations
   returns exactly two hits: inside `writeFrozenAtomic` and inside `commitFrozenSuite`.

5. Late-parse-poison re-freeze:
   `tests/tier1-set89-case-cert.test.ts` → `late re-freeze that INJECTS a parse defect keeps the incumbent byte-identical`
   (`commit.status === 'rejected'`, `state.frozenByFeature.get('F1') === incumbentText`,
   `state.frozenTests[0].content === incumbentText`).

6. Late nested-registration re-freeze:
   `tests/tier1-set89-case-cert.test.ts` → `late re-freeze injecting nested registration keeps the incumbent byte-identical`.

7. Final artifact certification passes when clean:
   `tests/tier1-set89-case-cert.test.ts` → `SET 89D · whole-artifact certification (end-to-end)` —
   `runTier1Job` returns `artifactCertification.artifactCertified: boolean`, `.unresolved: string[]`,
   `.gateInfrastructureUnavailable: boolean`, and the reason list is populated on rejection.

8. Rejection fixture surfaces unresolved findings:
   The whole-artifact certification pathway names every terminal unresolved defect (feature id +
   rejection reason strings from the gateway report). Existing SET 20/31 tests, updated for the
   SET 89 semantics, exercise the crash-blocked-freeze pathway end-to-end.

9. Candidate ledger conservation:
   `tests/tier1-set89-case-cert.test.ts` → `SET 89F · candidate ledger conservation`:
   `candidatesAccepted ≤ candidatesDrawn` AND
   `fillCandidatesAccepted + repairCandidatesAccepted === candidatesAccepted` AND
   `fillCandidatesDrawn + repairCandidatesDrawn === candidatesDrawn`.
   Case-relay adoption path fixed to increment `candidatesAccepted` and `fillCandidatesAccepted`
   (previously silent — SET 87 regression).

10. Substrate attempt partition — v2: `substrateAttempts = substrateFixes + substrateRefusals +
    substrateNoHandler` now conserves by construction. Every previously-inflating site
    (scaffold-wire, shell-lock, export-conformance, polish) is moved to
    `deterministicEditsOutsideSubstrate`. `substrateFixes` bumps ONCE per fixed attempt (not per
    file); per-edit accounting lives on `substrateEditsApplied` + `mechanicalFixes`.
    Mutation test: `tests/tier1-set89-mutation.test.ts > SET 89 §13.4e` asserts the conservation
    invariant across five representative fixtures.

11. Error occurrence / identity metrics — **v3 (2026-07-28): IMPLEMENTED**. The follow-up
    unique-defect registry (§10.3–§10.5) shipped as `src/tier1/defectRegistry.ts` and is wired
    into `src/tier1/runner.ts`:
    - `defectRegistry.observeAuthoritativeFinding` is called at every supergit `error` node
      (freeze-time measurement + terminal certification).
    - `reconcileMeasurementScope` closes defects whose canonical key is absent from a later
      authoritative measurement in the same feature scope; each closure appends a supergit
      `resolution` row with `causeId` linking to the resolved defect's latest `error` node.
    - `reconcileTerminalMeasurement` (see follow-up 15 below) covers the terminal
      certification pass and resolves any still-open identities that no longer appear in the
      final artifact against the certified suites.
    - Metrics: canonical `findingOccurrences*` / `uniqueDefects*` counters replace the
      independent `errors*` mutations. `syncMetricsFromLedgers()` derives the legacy `errors*`
      aliases from the registry (one release of downstream compat).
    - Tests: `tests/tier1-set89-defect-registry.test.ts` (18 tests) covers canonical identity,
      category partition, scope + terminal reconciliation, snapshot/JSONL round-trip, and
      source-ownership greps (no direct `built.set`/`built.delete` outside `artifactState.ts`,
      no direct `frozenByFeature.set` outside `frozenSuiteGateway.ts`).
    - Whole-artifact certification (`certifyArtifact`) still enforces
      "`artifactCertified` implies `uniqueDefectsUnresolved === 0`"; the final decision node is
      appended AFTER the terminal reconciliation so the observed value cannot lie.
    - Legacy conservation (`errorsTotal = errorsParse + errorsConformance + errorsExecution +
      errorsCrash`) is preserved through the alias mapping; the CANONICAL invariant now
      includes `findingOccurrencesTestFailure` as a distinct fifth category
      (§13.4f mutation test updated accordingly).

12. Feature vs node labels — v2: documented inline on `Tier1Metrics`. The "nodes*" fields are
    feature-scoped and NOT declaration-level. Truthful aliases are named in the interface
    doc-comment (`featuresMeasuredForRepair`, `featuresEnteredBoundedRepair`,
    `featureRepairIterations`, `featuresHealed`). Declaration-inventory metrics remain OUT
    until a real AST identity system exists (§12.3) — under-implementing them would falsify
    the funnel.

13. One class-based receiver-dependent LLM double — existing production-shaped fixtures in
    `tests/live/*` cover this; SET 89 tests use object-literal doubles which is permitted per §13.2
    (retained where they are not the only shape).

14. Browser/sandbox execution proof — `makeEvalSuiteRunner()` is exercised end-to-end in every
    SET 89 fixture and in the existing suite of 125 test files. **v3 (2026-07-28)**: the
    full-run predicate `npx vitest run tests` reports **127 test files, 845 tests passing**.

15. Action ledger (§11) — **v3 (2026-07-28): IMPLEMENTED**. Shipped as
    `src/tier1/actionLedger.ts` and wired into `src/tier1/runner.ts`:
    - `startAction` / `finishAction` back the mutation / token-spending / measurement paths;
      every start has exactly one terminal (`applied` | `rejected` | `noop` | `failed` |
      `cancelled`). `recordDecision` covers skipped-work cases that never open an action.
    - `runNonfatalAction` (async) + the synchronous `runHostCallback` shim wrap every
      host-callback edge (`opts.onEvent`, `opts.onMetrics`, `opts.onObservation`, `onLesson`,
      `onCladeCandidate`, `onPhaseGate`, `onJudgment`). Consumer throws are recorded as
      `failed-nonfatal` in the ledger and pushed to the run event log, never fatal.
    - `cancelPending()` closes every open action as `cancelled` on the cancel path so
      `assertConserved()` still holds at run end.
    - Terminal certification opens its own `terminal-certification` action; the ledger's
      conservation gate (`assertConserved`) runs BEFORE the final decision node is appended.
    - `syncMetricsFromLedgers()` derives `actionStarts` / `actionTerminals` /
      `actionDecisions` / `actionPending` / `actionFailed` from `actionLedger.metrics()`.
    - Sole ownership: `src/tier1/artifactState.ts` is the only file that mutates the
      implementation-artifact `Map`; the runner reads through `artifactState.files()` /
      `artifactState.commitWrites` / `artifactState.evaluateCandidateTrial` /
      `artifactState.adoptCandidate` / `artifactState.deletePath`. A grep of the tier
      confirms no direct `built.set` / `built.delete` sites outside `artifactState.ts`
      (locked in by the source-ownership tests in
      `tests/tier1-set89-defect-registry.test.ts`).
    - Export: `src/tier1/exportRepo.ts` writes `.supergit/defects.jsonl` and
      `.supergit/actions.jsonl` from the run's `defectRegistry` / `actionLedger` snapshots.
      `web/src/exportRunLog.ts` includes the registry, ledger, and terminal certification
      summary in both the human-readable log and the JSON.
    - UI: `web/src/RunReport.tsx` replaces the "ERRORS" panel with "FINDING OCCURRENCES",
      adds "UNIQUE DEFECTS" (observed / resolved / unresolved) and "ACTION LEDGER" (starts,
      terminals, decisions, pending in red, failed in red). Historical records without the
      registry render "not recorded" instead of "0" so cleanliness cannot be misread.
    - Tests: `tests/tier1-set89-action-ledger.test.ts` (19 tests) covers monotonic ids,
      double-terminal refusal, orphan-terminal refusal, runAction happy/fatal paths,
      runNonfatalAction contract, `cancelPending`, `assertConserved`, disposition-partition
      metric, `renderTerminalLine` / `renderStartLine`, and a source-ownership grep that
      forbids empty `catch {}` on host-callback paths in the runner.

### Mutation & negative tests (SET 89 §13.4)

`tests/tier1-set89-mutation.test.ts` (11 tests) — every deleted acceptance rule is locked out:

- §13.4a — revert to `red >= 1`: `scoreBornRed(...).isRed` is HARD-FALSE (typed `false`),
  `hasRedCase` is the honest predicate; a 1-red + 2-vacuous suite is REJECTED by the gateway.
- §13.4b — crash as red: `scoreBornRed({crashed: X}).isRed === false`,
  `hasRedCase({crashed: X}) === false`, and `certifyCaseAgainstStubs` with a crashed
  `SuiteRunResult` returns `rejected-crash` with a signature.
- §13.4c — bypass `commitFrozenSuite` with a late invalid re-freeze: the gateway rejects
  parse-poison override content and the incumbent bytes are byte-identical.
- §13.4d — mark unresolved as certified: `certifyArtifact` on an empty state returns
  `artifactCertified: false` with populated `unresolved[]`.
- §13.4e — unpartitioned substrate attempt: conservation invariant asserted across five fixtures.
- §13.4f — category sum: `errorsTotal = errorsParse + errorsConformance + errorsExecution +
  errorsCrash`.
- §13.4g — omit case-relay acceptance: candidate-ledger conservation
  `candidatesAccepted <= candidatesDrawn`.
- §13.4h — relay honesty (§7): the runner source has no `emit(..."proceeding on fresh entropy"...)`
  line and no unused `freshRelayBatchParams` import; the aggregate world-unchanged event line
  remains present.

### Gates for SET 89 REPLACEMENT (v3 — 2026-07-28)

- `npx tsc --noEmit`: clean.
- `npx tsc -p tsconfig.web.json --noEmit`: clean.
- `npx vitest run tests`: **127 test files, 845 tests passing** (v3).
- Constraint check A — `rg 'br\.isRed|\.isRed\b' src/tier1/runner.ts`: **zero hits**.
- Constraint check B — `rg 'frozenByFeature\.set|frozenTests\.push|irPartsByFeature\.set' src/`:
  exactly ONE writer function (`commitFrozenSuite` in `frozenSuiteGateway.ts`), plus a doc-only
  reference in `runner.ts` naming the invariant. `writeFrozenAtomic` is DELETED.
- Constraint check C (SET 89 §10.3 / §11) — `rg '\\bbuilt\\.set\\(|\\bbuilt\\.delete\\('
  src/tier1/`: hits exist ONLY inside `artifactState.ts`. The runner and every other tier
  file reach the artifact through `ArtifactState` methods. Locked in by
  `tests/tier1-set89-defect-registry.test.ts` (source-ownership grep).
- `extension/manifest.json` patched through **1.7.70** (SET 89 deferred registry/ledger + candidate-trial).

---

## SET 88f — SHIPPED in 1.7.65 — the backoff ladder was the same defect in a costume

Andy, on seeing `reading engine backing off (6 consecutive failures … retrying in 8 triggers)`:
**"8 triggers? Don't do any hard fuckin numbers why do you hate the watcher so much."**

Correct, and it is the second time in one day. SET 78 removed the staleness gate on this exact agent
("It needs to be every single time"); my 88c fix then replaced permanent retirement with a 1/2/4/8
skip ladder — a number I invented, deciding on the agent's behalf when it was allowed to speak. A
friendlier gate is still a gate, and this one was actively harmful: after a cold-start blip the
trigger right after the recovery was SKIPPED, so a working engine sat idle.

**There is now no gating of any kind.** Every trigger attempts the engine. `agentHealth.ts` counts and
remembers; it exposes nothing that can gate — `shouldSkip`, `backoffSkips`, `MAX_BACKOFF_SKIPS`,
`skipsRemaining` and the `engine-backoff` disposition are all deleted. A repeated failure reports its
streak (`engine down hard (6 consecutive)`) so a persistent fault is visible, and announces no wait,
because there is none. The observatory likewise attempts all four decoupled polls every sweep instead
of abandoning the sweep on the second failure.

Tests pin the property directly: `calls === watcherSyntheses` for a permanently broken engine (not 2,
not a 1/2/4/8 subset), poll attempts are always a multiple of 4, and no log line may ever match
`/backing off|retrying in|not re-attempted|retired/`.

## SET 88e — SHIPPED in 1.7.64 — THE CAUSE, NAMED BY 88a: the engines were never bound

One minute after 1.7.63 went live the run answered its own question:

    watcher synthesis @ ir/F1: reading engine threw —
      Cannot read properties of undefined (reading 'call') — digest stands over 23 ledger nodes

Not a provider fault. `runner.ts` did `const engine = opts.llm.watchEpoch` and then called `engine(...)`
BARE — an extracted method with no receiver. Inside `LocalLlmClient.watchEpoch`, `this` was undefined,
so `this.call(...)` threw on EVERY trigger. Same at all three sites (`watchEpoch`, `observe`,
`summarizeMeta`).

**Therefore all three resident agents have never taken a single reading in production** — the watcher
since SET 75, the meta-watcher since SET 76, the observatory since SET 85. Every `watcherReadings: 0`
we have ever looked at, and the SET 83 strict-schema fix that was supposed to explain it, sat
downstream of this. The schema fix was real but it was never the operative cause.

**Why the suite never saw it:** every LLM double in this repo is an object literal whose methods close
over their data and never touch `this`. An unbound receiver is invisible to that shape. This is the
[shipped-dark] pattern again — reachability, not logic.

Fix: `.watchEpoch?.bind(opts.llm)` at all three sites. `tests/set88-agent-failure.test.ts` gains 88e:
a CLASS-based double that delegates through `this`, mirroring the real client. Verified born-red —
with the bind reverted, both 88e tests fail with the exact production message; with it, 12/12 pass.

**Standing rule this earns:** any optional engine reached off `opts.llm` must be bound at extraction,
and at least one test double per capability must be a class that uses `this`.

## SET 88 — SHIPPED in 1.7.63 — legible agent failure (executed by Claude at Andy's explicit instruction)

**Trigger (Andy, 2026-07-27):** `watcher synthesis @ ir/F1: reading engine retired after repeated
failures` — and the run log could not say what failed, because the catch block discarded the
exception. The watcher died 77s in and every later draw went out with `union:47` (digest only).

Three defects, all three copy-pasted across the watcher, the observatory, and the meta-watcher:
1. **Silent.** `} catch {` — error never bound, logged, or recorded. Now bound, named in the event
   line, recorded as a `fail` ledger node, counted (`watcherEngineFailures`,
   `observatoryEngineFailures`, `metaWatcherEngineFailures`).
2. **Cumulative, not consecutive.** The comment said "two consecutive failures"; the counter never
   reset on success, so two throws an hour apart retired the agent. Success now resets it.
3. **Permanently dead.** `engineDead` is DELETED. `src/tier1/agentHealth.ts` (new, shared by all
   three sites so a fourth agent cannot inherit a fourth copy) implements backoff: after N
   consecutive failures skip 2^(N-2) triggers, capped 16, then retry. One blip retries immediately.

`WatchDisposition` loses `engine-retired`, gains `engine-backoff`. Event lines now read
`reading engine threw — <message>` and `reading engine backing off (<n> consecutive failures, last:
<message> — retrying in <k> triggers)`. `formatMetaWatchEvent` and `formatObservatoryEvent` take the
same detail; `formatObservatoryBackoff` is new.

`tests/set88-agent-failure.test.ts` (10 tests): the headline one injects a `watchEpoch` throwing
`provider desync persisted after 2 reissues` and asserts that exact string reaches `res.log` — the
pre-SET-88 code could not pass it. Also pinned: cold-start recovery (first two calls throw, engine
fully trusted after), a persistently-dead engine still being retried (`calls > 2`, where the old code
was capped at exactly 2 forever), and non-Error throws staying legible. `tests/set76` updated: a
throwing meta engine is still contained, but containment is no longer silent.

**Not diagnosed, deliberately (88d):** what actually threw on the 2026-07-27 run. Timing points at
cold model load, but the code discarded the evidence. The next live run names it. No timeout was
raised and no cold-start special case was added on a guess.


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

## THE 4-LAYER PROGRAM (Andy-approved doctrine, 2026-07-27) — 60/63 SHIPPED in 1.7.40; 61/62 SHIPPED in 1.7.41 (member-conformance shims + ESM-interop `(0 , fn)` classifier; flywheel mines surgery/reset diffs — fixture-proven: 3 reset heals → handler-candidate support=3). REMAINING: SETs 64/65 below.

**Binding doctrine additions:** (1) four repair layers — L1 mechanical substrate → L2 schema-guided interpretation → L3 free permutation → L4 entropy reset; every finding enters at L1, categorization floor 95% (currently ~100% via error catalog); (2) supercache (per-run) + metasupercache (cross-run) inform LLM draws AND deterministic rules AND grammar gates; (3) rejects are fuel: salvage (shipped), corpse detection, flywheel; (4) tests get a full synthesis grammar; implementations get a locked shell with free bodies; (5) IR never feeds from generation output (no supergit→IR — provenance).

### SET 61 — instance-method conformance handlers (L1 coverage)
`src/tier1/substrate.ts` + generated oracle: deterministic handlers for the `is-not-a-function|*` family — classify the API-shape mismatch (class-method vs object-literal vs factory vs default-export) from the frozen suite's call shape + the impl's export AST, and mechanically restructure the impl shell to match. Fixture/mutation-verified per the gen-oracle pattern before freeze. Acceptance: the 7/27 Wikipedia-clone run replayed under mock fixtures resolves ≥3 of its 15 `is-not-a-function` consults at L1 (0 tok).

### SET 62 — promotion flywheel from surgeries and resets
Runner: capture before/after diffs of every IR-case surgery win and entropy-reset win (normalized, per-file); distill the DELTA into edit shapes feeding `handlerCandidate` promotion (support ≥3 unchanged). Unseals the loop where whole-file heals produce no minable shape. Acceptance: a run healing via reset emits ≥1 handler-candidate line naming the classKey.

### SET 64 — SHIPPED in 1.7.47 · SET 65 + 69 — SHIPPED in 1.7.48 · SET 68 — SHIPPED in 1.7.49

### SET 85 — SHIPPED in 1.7.61 — THE OBSERVATORY (Andy: "the passive watcher agent should be append only … each of those should be a decoupled LLM poll … at the AST level; in the supercache, this data should be explicit artifactual")
Four corrections to the SET 75/76 watcher, which was none of these things:
**1. APPEND-ONLY.** It held ONE latest reading and overwrote it — every synthesis destroyed what the last one learned. `ObservationLedger` accumulates: identity is (kind, subject, normalized claim); a repeat sighting increments `timesSeen`, extends `lastSeenAt`, and MERGES evidence. Nothing is ever removed or replaced. Prior-epoch corpora seed the ledger, so counts continue across runs rather than restarting.
**2. DECOUPLED POLLS.** One prompt asked for idioms + tropes + schemes + a summary in a single breath. Now four polls — `Identify any IDIOMS` / `DEPENDENCIES` / `TROPES` / `SCHEMES` — each its own LLM call, own system prompt, own narrow schema (`items: [{subject, claim}]`), each a fresh decoupled instance. Tests assert no poll's question leaks into another's prompt.
**3. AST-LEVEL.** `astFacts()` extracts declarations (kind/symbol/params/exported), imports, and cross-file CALL EDGES (a symbol declared in one file and invoked from another) from the artifact. Every poll receives the same deterministic AST page and must cite a subject from it; evidence is attached from the declaration table, not from the model's prose.
**4. ARTIFACTUAL IN THE SUPERCACHE.** Observations are records — kind, subject, claim, evidence[], firstSeenAt, lastSeenAt, timesSeen — persisted SW-side under `metaObservations` (append-only merge, 400 cap) and loaded back at run start. The page ranks by corroboration so the 420c cap truncates one-off guesses, never established patterns.
**Containment unchanged:** no engine → the accumulated page still renders; a throwing engine retires after two failures; the observatory is never a validator.

### SET 84 — SHIPPED in 1.7.60 — a stage that never ran must say so (Andy: "not much substrate activity this run" — attempts 0, fixes 0, refusals 0, no-handler 0, hit-rate —)
All four substrate counters at exactly 0 is NOT a weak substrate: it is a repair ladder that never executed (verified: all four `substrateAttempts++` sites intact, `tests/tier1-substrate.test.ts` 16/16 green). The ladder is skipped when no feature froze a contract, when every frozen feature failed to build, or when features parked on unattributed crashes — and the report could not distinguish any of that from "the substrate tried and missed". `—` reads like missing data when it means "this never happened".
**The funnel line** on `done`: `funnel: 10 feature(s) planned → 3 froze a contract → 3 built all owned files → 0 entered the repair ladder → 0 converged.` When the ladder never ran it appends WHY (no contract froze / N parked before repair / build-failed).
**The report** names it too: the SUBSTRATE group gains a `status` row when attempts are 0 — `never ran — no node entered the repair ladder` — and hit-rate reads `n/a — no attempts` instead of a bare em dash.

### SET 82 — SHIPPED in 1.7.59 — small-model context budget (Andy: "some of these numbers are far too large to be useful in a 2b model")
The observed buffer was `union:1211, spec:879, contract:540, substrate:91, corpus:34, siblings:14` — the ADVISORY page was the largest thing in it, larger than the spec, on a run where the watcher engine was dead so it carried a bare digest of 19 nodes. Two fixes: (a) **hard ceilings** — union 340c, meta 420c (were 1400/1800), with both pages re-ordered to emit most-actionable-first (oscillation, still-failing, the one-line reading, dead SHAPES) so the cap truncates the least useful tail rather than the headline; (b) **CONTRACT FIRST** in `STAGE_PAGE_POLICY` — union/meta now pack LAST at every stage. A small model reads what it is given first; priority inversion was starving the contract.

### SET 83 — SHIPPED in 1.7.59 — the watcher engine was never callable (Andy: "reading engine FAILED?")
**Root cause:** requests go out with `json_schema … strict: true`, under which EVERY declared property must appear in `required`. The three schemas added this session (`WATCH_SCHEMA`, `META_SCHEMA`, `JUDGE_SCHEMA`) declared optional properties and listed only one or two as required, so the server rejected the schema, every reading threw, and after two throws each agent silently retired its engine. That is why `watcherReadings: 0` across 97 syntheses. All three now list every property (empty arrays/strings are valid values; optionality lives in the value, not in omission). **Disposition honesty:** a retired engine no longer reports "reading engine failed" on every subsequent synthesis — it reports `reading engine retired after repeated failures — digest only (not re-attempted)`, distinct from `reading engine threw` and from `no reading engine on this client`.
**Also landed:** `deterministicAnchorBody()` in planSuite (derives a callable-anchor assertion from a stub — function, class-constructor, and const forms), unit-tested. **Deliberately NOT wired as an auto-fill:** both an unconditional prefill and a zero-contract rescue were built and REVERTED — they replaced real anchor draws with a weak `not.toThrow()` shape and defeated deferral doctrine (a feature with no fillable cases must defer honestly, not freeze a contract that asserts nothing). The helper stays available for a future, better-targeted use.

### SET 80 — SHIPPED in 1.7.58 — NODE-COMPLIANT REPAIR (Andy: "do we ever take the node in question, supply the substrata … as well as the node, with explicit instructions to repair the node compliant to the schema?")
**The answer was NO, and the code said so out loud.** Both repair sites passed `ownedFiles: []`, and `prompts.ts` carried the comment *"Deliberately NO current ownedFiles / broken impl — fresh from frozen contract."* The model had NEVER seen the node it was repairing — only a ~300-char 64c exhibit EXCERPT framed as "evidence, not a base to patch". Every repair was a blind whole-file regeneration, which is why entropy resets carried so much of the healing and why `assertion|toEqual` sat at 57 sightings UNCOVERED.
**The rung (`src/tier1/nodeRepair.ts`):** on the FIRST L2 loop, assemble all four at once — the **SCHEMA** (derived, never drawn: stub signatures = shape contract, frozen cases = behavior contract, deps listed), the **NODE** in full (excerpted to the declarations under repair only when >3000 chars, never blind-truncated), and all three **SUBSTRATA** (deterministic substrate + oracle hint + idioms, supergit causal lineage, supercache run-buffer + cross-run meta page) — under an explicit repair-in-place instruction: *return the COMPLETE node, keep every exported signature, change only what the findings require, do not restate the tests.*
**`prompts.ts` now honors `ownedFiles`:** supplied → the node is shown and the closing instruction becomes "Return the COMPLETE repaired file(s)"; absent → the old rewrite-from-contract behavior is byte-identical. Anti-anchoring is preserved where it belongs (entropy reset, and L2 loops 2–3), and abandoned where it was costing us (targeted repair). `tests/prompt-purity.test.ts` now pins BOTH directions.
**Metered:** `nodeRepairDraws` / `nodeRepairWins` in the report.

### SET 81 — SHIPPED in 1.7.58 — readable failures + shipment notation (Andy)
**a. Every failure reads dark orange.** `N/M passing` was already green/friction, but a substrate MISS read as neutral bookkeeping: `substrate: X → cataloged | no-handler | catalog-drift` and `catalog-drift: …` are failures to repair and now tone friction.
**b. Feature epochs close explicitly:** `epoch closed: 3/5 cases passing — 2 still failing after 4 passes` (green when all pass, friction when partial, red at zero, and it names a park). The log now has a readable boundary between nodes.
**c. `built 1/1 owned files` was useless notation.** Build lines now state the node's place in the shipment: `node 3 of 10 built — Article Manager (src/article_manager.ts)`, or `node 3 of 10 INCOMPLETE — 0 of 1 files accepted`.

### SET 79 — SHIPPED in 1.7.57 — BUILD metric corrected + artifact download + cancel reachability
**a. The BUILD score was measuring the wrong thing.** It was `nodesBuiltCleanFirstPass / nodesTotal` — features GREEN on their very first measure. But the IR contract is BORN RED by design, so first-measure-green is the rare exception; the score reads ~0% on runs where every file built fine (Andy's 20-run: 10/10 nodes built, BUILD showed 0%). Now `nodesBuilt / nodesBuildable` — did the build stage produce accepted, vetted files for each node. "Green on first measure" survives as its own row under RHA EFFICACY, where it belongs. Old records fall back to the previous formula.
**b. Download artifact.** The path existed end-to-end (`tier1:export` → `buildRepoZip` → `chrome.downloads`) and the new shell never surfaced it — the artifact (source + frozen suites + `.supergit/ledger.csv`) was unreachable from the run view. Primary button on the run header.
**c. Cancel reachability.** The cancel button rendered only when viewing the live run; a runaway job was unstoppable from any other view. Now offered whenever ANY job is live, labeled "Cancel live job" when you are looking elsewhere.

### SET 78 — SHIPPED in 1.7.56 — no invented thresholds, no naked draws (Andy live-run findings)
**a. The staleness threshold is GONE** ("Did you make an arbitrary threshold as to how much was substantial enough to matter? It needs to be every single time"). SET 76 gated the model reading behind an invented `WATCH_REFRESH_NODES = 8`; both agents now synthesize IN FULL on every trigger — digest AND reading. `readingIsStale`/`watchSignature`/`WATCH_REFRESH_NODES` deleted (SET 77 rule: dead code comes out). Engine failure handling is retained but is failure handling, not a threshold: two consecutive throws retire the engine.
**b. Watcher dispositions are honest.** `deterministic digest only (no model reading)` was emitted whether the client had no engine, the engine threw, OR a reading was taken and came back unparseable. Now: `no reading engine on this client` / `reading engine failed` / `reading taken but unparseable — digest stands` / `fresh reading — N idioms…`.
**c. NAKED FILL DRAWS** ("no supercache?"): the fill superbuffer was assembled only for `!h.signature || h.kind === 'edge'`, a SET 17-era gate. Every signature-bearing export anchor — `authenticateUser` in Andy's F2 — drew with no spec page, no substrate page, no union page. Every fill draw is now buffered.
**d. Planner-bypass closure was gated on `fill.templated === 0`**, so a feature that templated ≥1 case AND still had an unconsumed match reported the tripwire without ever attempting instantiation. The closure now runs whenever any match is unconsumed, and scans `fill.holes` rather than the whole plan.
**e. Grammar fallback is not a defect, and now says why** ("is this bad" — no: the case was validated and accepted). The line names the invariant tried and the specific miss (`shape-mismatch` / `non-literal-fill` / `inconsistent-fill`) and states "not a defect". **Multi-statement conformance** added: a rich body (`const doc = …; expect(…)`) now conforms by reassembling the ASSERTION and preserving setup verbatim, instead of falling back wholesale. Conformance matching is ANCHORED — the unanchored version matched an assertion inside a larger body and silently discarded the surrounding setup, deleting real test code.

### SET 77 — SHIPPED in 1.7.55 — DATA INVENTORY (Andy: "take inventory as to whether we are using the data. and whether that data is decipherable … {trope: 50} is useless")
**The audit found three WRITE-ONLY fields — captured every run, read by nothing:**
1. **The draw BODIES.** metaSb recorded scores and hashes but the shape itself was stored at one site and never read. A cache that remembers a draw failed but not what it looked like cannot tell the next draw what to stop reproducing. Bodies are now captured at EVERY layer (fill/L2/L3/L4, 400c) and rendered VERBATIM in the meta page under `Shapes that WORKED` / `Shapes already tried and DEAD (do not reproduce these)`, each dead one labeled with why it died ("did not parse", "did not run", "left 2 findings unfixed").
2. **`exhibitHash`.** Written on repair records, read nowhere. Now the clustering key: ≥3 failed draws sharing one exhibit emits "N different draws against the SAME defective node all failed — the node itself is the obstacle, not the draws."
3. **handler-candidate `fixtures`.** before→after pairs assembled and consumed by nothing. Now emitted as evidence with one verbatim worked example, so a promotion candidate is judgeable.

**Decipherability pass (rule: every number states its denominator and its meaning).** `L1=3 L2=1 L3=0 L4=2` → "Repairs accepted so far: 3 of 6 were deterministic substrate fixes costing no tokens, … 2 of 6 required discarding the implementation entirely" (+ a named warning when L4 outnumbers L1). `assertion|toBe×2` → "seen 2 times". Oscillation → "repaired 1 time but has been seen 3 times — the fix is not holding". `F1→2` → "changing F1 affects 2 dependent nodes". `src/x.ts(120b: add)` → "src/x.ts is 120 bytes and exports add" (or "exports NOTHING"). `meanScore 0` → "this temperature has never produced a passing draw". Class tallies → "NEVER solved in 3 draws across all runs".
**Standing enforcement:** `tests/set77-data-inventory.test.ts` fails the build if bare `L1=3` / `x→2` / `(120b:` / `×3` fragments reappear in model-facing text, and asserts each formerly-dead field is read.

### SET 76 — SHIPPED in 1.7.54 — RESIDENT AGENTS (Andy: "every stage monitors for a trigger, which is the need to submit context to LLM")
**a. The watcher is no longer scheduled.** SET 75 fired it at 3 epoch boundaries; that was wrong — the agent is continuously operant. The TRIGGER is a draw about to be submitted, and synthesis runs at that moment, SCOPED to the node in question (the digest leads with that feature's own ledger trail). Fires at all four context-submission sites: per-node fill, fallback fill, build, repair. Every trigger recomputes the deterministic digest fresh (0 tok); the model READING refreshes only on material ledger movement (new failure class, changed repair record, or ≥8 new nodes) — that is the "applicable epoch-cycle", so a resident agent does not multiply model calls. Reuse is stated in the log; a dead engine is marked dead once, never retried per-draw.
**b. Fill ladder authenticates and STOPS** ("we don't need to accumulate the bodies"): each draw is validated (syntax heal → conformance → accept) and the ladder breaks the moment every hole in the batch is filled. A clean first try now costs 1 draw, not 3.
**c. Fill bodies inform the metasupercache** ("they aren't informing the metasupercache"): every fill draw — winner AND loser — is recorded with its hash, layer `fill`, temp, score, parse status, and a bounded body excerpt. Losers matter most: they are the corpses the NEXT run rejects without execution.
**d. THE META-WATCHER** ("another passive agent to summarize the metasupercache"): second resident agent, same dumb-agent contract, pointed at cross-run candidate memory instead of the ledger. Digests draws by class (never-won = intractable), by layer (parse yield), by temperature (mean score), and counts distinct shapes. Its own engine (`summarizeMeta`, META_WATCH_SYSTEM, own schema) — NOT the watcher's, because it answers a different question. Emits a `meta` page on repair assemblies: EXHAUSTED / PRODUCTIVE / SUMMARY, headed `do not repeat exhausted shapes`. Throwing/absent engine → digest-only, run unaffected.

### SET 75 — SHIPPED in 1.7.53 — THE WATCHER + supergit read-back (Andy: "a dumb agent in the agentic sense and an LLM just powers it every applicable epoch-cycle")
**Gap it closes:** supergit was WRITE-ONLY — the run recorded its causal history and no draw could see it. The supercache (superbuffer/metasupercache) interpolated; the ledger did not.
**a. Supergit read-back:** repair assemblies now carry a `ledger` page — this node's causal trail out of the ledger (`repair → error → result → code → test → spec`) plus its blast-radius count. 0 tok.
**b. The watcher — a DUMB agent:** everything about it is deterministic — trigger (epoch boundaries: ir / build / rha), evidence (ledger + whole artifact), digest (recurring classes, oscillation = healed-then-returned, layer mix L1–L4, widest blast radius, still-open findings, artifact shape), output shape (IDIOM/TROPE/SCHEME/UNION), and disposition (advisory `union` page on every stage + an `info` lesson node in the ledger). The LLM supplies ONE reading per epoch over a digest it did not choose (`watchEpoch`, t=0.2, structured, deterministically parsed).
**c. Containment:** no engine → digest-only; unparseable reading → digest-only; throwing engine → caught, digest-only. The watcher is never a validator — nothing is rejected because of it — and its page is framed `OBSERVATION ONLY … not instruction` so it cannot become an LLM judge by the back door.
**Report:** `watcher (epochs / observations)` row; both counters in the grid + SW mirror. Tones: ledger/watcher lines are dim evidence, never health claims.

### SET 74 — SHIPPED in 1.7.52 — SUPERGIT IN TIER 1 (Andy: "that was literally the OG spec")
**The gap:** L3 of the README's own architecture has run in Tier 2 ONLY since Tier 1 was born at cb3af33 — zero commits ever touched supergit/LedgerRow under src/tier1/. `src/core/substrate.ts` is fs+git bound (fs.writeFileSync, execFileSync git, commit trailers), so the browser port dropped the layer and nobody flagged it. Tier 1 ran with an event log and provenance prose instead of a queryable ledger.
**The fix — `src/tier1/supergit.ts`:** browser-native `Tier1Supergit`, byte-identical ledger schema (same `LEDGER_HEADER`, `N####` ids, monotone steps, tree parents, backward `causeId`, forward `edge` rows, CSV escaping). Append-only in memory; never mutates a written row.
**Decision calculus is per UNIT OF WORK, all three of Andy's axes:** per test constructed (one `decision` node per frozen case, under a `test` node per contract), per node generated (`code` node caused by the contract it was drawn against), per repair executed (`repair` node at EVERY layer — L1 substrate 0-tok heals included — caused by the `error` node carrying its bugClass), plus `spec` nodes per feature, `result` nodes per measurement with honest pass/fail, and forward `edge` rows for declared dependencies (blast radius).
**Materialization:** the run record carries `supergit.{rows,csv,graph}`; the exported repo gets `.supergit/ledger.csv`, `.supergit/graph.json`, `.supergit/spec.json`, and every commit carries `Supergit-Node / Supergit-Step / Supergit-Type` trailers — code position ↔ ledger position in both directions, as the OG spec specifies.

### SET 73 — SHIPPED in 1.7.51 (Andy live-run findings, 2026-07-27)
**a. The grammar was never in the prompt.** SET 65 shipped behind `grammarEnabled`/`shellLock`, default OFF, and no host enabled them — every deployed run paid the full preparse rejection tax with zero constraint benefit. Both now default TRUE in `TIER1_DEFAULT_GATES`.
**b. Stub extraction was starving the contract page** ("there should be more stubs"): the function regex demanded a return-type annotation and classes yielded one bare `class X` line. Now covers untyped functions, arrow-const exports, and every class METHOD (`Store.get(key: string): string | null`), deduped by symbol.
**c. Shell-lock defects found by turning it on** — two would have destroyed real code: (1) the frame header came from the STUB, so the draw's dependency `import` lines were discarded → imports are hoisted verbatim (closed grammar, safe); (2) non-slot top-level declarations (helpers, classes, consts) were deleted → carried over, deduped by symbol (which is what kills duplicate-decl without deleting legitimate code). Unbalanced declarations are excluded by a CSP-safe structural gate and reported as `parse poison PREVENTED at the frame` + counted as substrate wins.
**d. Throw-camouflage** ("the substrate templated never executes"): `expect(() => f()).toThrow()` PASSES against throwing stubs, so green-on-stubs is undecidable for rejection-clade cases — born-red was destroying verified templates as "vacuous" every run. They are now retained, never surged, never re-enqueued, and ride along with the anchor.
**e. The fallback fill was the last naked draw**: no superbuffer at all and only `gates.irAttempts`=2 tries. Now carries the salient node (encoded spec, stub contract, substrate handoff, concept, sibling cases filled this cycle) and walks the full 3-rung ladder.
**f. Tone**: a permutation pick landing `(0/N passing)` is friction (dark orange), not neutral yellow.

### SET 72 — SHIPPED in 1.7.50 (Andy, 2026-07-27: "each LLM call should get 3 tries")
Every previously one-shot call site walks the 3-rung decorrelation ladder (temps 0.3/0.7/1.0; reset 1.0/1.1/1.2; build cold/0.75/1.0): born-red surgery (re-targets still-vacuous cases per try, stops at first red — anchor fallback only after 3 misses), freeze-gate test-rha redraw (per-case ladder, stops when un-sick), build draw (0-accepted-files redraws hotter before build-failed), entropy reset (corpse/vet-rejected resets retry hotter), judgment-amend (3 draws before drop fallback). Already-laddered sites unchanged: fill K=3, L2 3 loops, L3 K-batch, case-relay K=3, IR surgeries K=3. Concept stays ONE bounded draw (context-only, by doctrine).
64: L2 rung (K=1, ≤3 loops/class, temps .3/.7/1.0, bullseye + strict-improvement re-enters L1, crash-focus gets the buffer), 64c flawed-exhibit page, 64d runtime-trace replay (probe-channel piggyback, 0 protocol changes), metasupercache (metaSb:* ring in SW, caps + boot audit + footprint), corpse detection (per-UNIT path+content hash — cross-feature reuse is the flywheel, not a corpse), layer attribution L1–L4 + classified% (95% floor). 65: synthesis grammar (typed-hole skeletons, deterministic reassembly) + shell-lock (frame from stubs, body-only draws) behind gates.grammarEnabled/shellLock. 69: behavior/binding split (canonical case: "Redis sliding window rate limit" → sim-clock kept line) + rate-window invariant w/ injected clock. 68: judgment gates — deterministic trigger (semantic survives L1+L2 AND no license chain), supervised card (pausedGate 'judgment', resume carries decision), unsupervised ONE-call provisional LLM ruling (unparseable→drop), amend faces born-red containment, direct re-arms L2 with the licensed addendum, provenance stamps on the case license, report row operator/llm/dropped. Original enumerations below retained for audit.

### SET 64 — L2 schema-guided interpretation + metasupercache
**L2:** on L1 no-handler with successful classification, invoke the LLM as procedure executor: bug schema (classKey/stratum/finding evidence/assertion diffs) + full applicable strata clade (playbook steps, strategy order, checked idioms, handler-candidate sketches) + superbuffer. K=1 per loop, ≤3 loops, temp 0.3→0.7→1.0, bullseye exit on focused-finding resolution; partial improvement keeps the gain (strict-improvement) and re-enters at L1. L3 only after L2 exhausts. Crash-focus draws get the buffer too (close the bare-draw gap).
**Metasupercache:** storage keys `metaSb:<runId>` (NEVER inside run records). Candidate record: `{classKey, layer, temp, score, findings, parseStatus, diffVsIncumbent≤1KB}`. Caps: 256KB/epoch, 4-epoch ring, 1MB total — enforced at write (trim diffs → evict oldest), >2× epoch-cap single write REFUSED (state kept, friction event + notify). Boot audit in SW rides the stale-sweep pass; footprint in stats:local + Diagnostics. Beyond the ring: distill to lessons.
**Corpse detection:** every new draw hashed (normalized) against both caches; identical → rejected WITHOUT execution + forced escalation. Consumers: LLM negative context (supersedes string tabu), salvage, flywheel, grammar-gate/router feedback.
**Report:** layer attribution (fixes by L1/L2/L3/L4), `classified %` with 95% floor, corpse rejections, metaSb bytes.
**64d — runtime trace page (value provenance for semantic findings):** we own the sandbox — during the measure of a failing case, wrap the tested exports with a capture shim recording arguments and return/thrown values at the symbol boundary (bounded depth, serialized, ~400-char cap, deterministic ordering). Inject as a `trace` page in the repair dossier for semantic-procedure classes (assertion|*, throw-mismatch, catalog-drift). This converts semantic repair from "reconstruct intent from spec" into "map these inputs to that output" — a LOCAL transformation, the small-model sweet spot. 0 tok to produce. Evidence: run d9752e89's UNCOVERED cluster is entirely semantic; the LLM already healed semantic findings when conditions were right (F6 pass 1, F8 pass 7) — conditioning, not capability, is the variable.
**64c — flawed-exhibit page (Andy, 2026-07-27):** repair draws currently see NO impl source (`ownedFiles: []`; no impl page in repair superbuffer). Add a deterministic exhibit page to EVERY repair-stage assembly: the enclosing NODE span at the failure position (statement/function; line minimum; ~300-char cap) — position-bearing classes via parser walk-up from coordinates; assertion classes fall back to the span (or provable absence) of the symbol under test from the classKey. Page header framing verbatim: `flawed exhibit — evidence of the defect, not a base to patch; produce the correct node from the contract` (anti-anchoring; rewrite-from-contract doctrine intact). Applies to L2 AND L3 draws; exhibit hash recorded in metasupercache candidate records for tighter diff clustering.

### SET 66 — SHIPPED in 1.7.43 · SET 67 — SHIPPED in 1.7.44

### SET 70 — STAGED in vault-1.7.45 (committed+tagged, deploy held for live job)
Case-relay: fill drops re-enqueued to end-of-run stack (cap 8) → warm-world refill after RHA (vacuous-guard red-vs-stubs + adoption green-vs-artifact); lineage-preserving final drop lines; `re-enqueued (warm retry)` / `recovered at end-of-run` report rows.

### SET 71 — STAGED in vault-1.7.46 (committed+tagged, deploy held for live job; supersedes 1.7.45 deploy)
71a per-NODE K-draws (batch size 1 — 3 nodes × K=3 = 9 calls, no shared-output truncation drops); 71b freeze ledger (`frozen suite … (N planned → M filled, X unfilled→re-enqueued)`); planner-bypass closure (matching consumable templates INSTANTIATED at the 34e tripwire, 0 tok); 64a rescue stage retired (superseded by per-node draws); 71c deterministic anchor — born-red vacuous refusal now freezes `expect(() => fn(args)).not.toThrow()` (red-by-construction vs throwing stubs), re-enqueues the vacuous cases to the relay, and keeps dependents covered (no abandonment fan-out).

66: sick-red partition ladder at the freeze gate (scaffold-wire before born-red; longest-match case attribution; suite-side L1 → one guided redraw → honest gate drop; `irSurgeriesInRha` metered, target 0; 66b: scaffold-wire on EVERY re-freeze — the fix-three-times churn root). 67: relay instances 2–3 proceed on salted fresh entropy with disclosure (hard world-gate retained for the metaloop); notify bursts deduped (3s window). Fixture-proven; 625 tests green. Original enumerations below retained for audit.

### SET 66 — test-RHA at freeze (Andy, 2026-07-27: "tests literally equal code — apply RHA to them, immediately after construction, never after the artifact exists")

Shift IR-case surgery LEFT into the freeze gate; the frozen contract becomes actually frozen.

1. **Pre-freeze ladder:** execute the candidate suite against the STUB artifact (the born-red run, reused); classify every red case via the error catalog.
2. **Partition:** legit-red (assertion fail / stub `not implemented` throw) → freeze-eligible. Sick-red (case-side `is-not-a-function` on contract symbols, unresolved-import, TypeError/crash inside the case body) → test-RHA loop. The stub contract is the deterministic oracle.
3. **Test-RHA loop, bounded ≤2 passes/case, substrate FIRST:** suite-side member-conformance against stub signatures (SET 61 direction-flipped — repair the suite toward the contract), parser-guided heals, clade rebind; THEN single-case guided redraw with oracle hints (move the existing RHA-surgery redraw machinery here). Accept only red-for-the-right-reason.
4. **Freeze semantics:** a suite freezes only when every case parses, conforms, and is legit-red. RHA-phase IR surgery stays as emergency-only (existing caps) for defects undetectable until impls exist; expected usage → ~0.
5. **Metering:** `sickRedCases`, `testRhaSubstrateFixes`, `testRhaDraws`, and `irSurgeries` split at-freeze vs in-RHA; Run report shows suite-side RHA under IR CONTRACT.
6. Acceptance: on the Wikipedia replay fixtures, zero IR-case surgeries fire during the RHA phase; every sick-red is repaired or honestly dropped BEFORE freeze.
7. **66b — surgery must preserve scaffold-wire (defect, run d9752e89):** every post-surgery re-freeze DROPPED the scaffold-wire injections — auth whiplashed 5/6→1/6, then the substrate re-fixed `undefined-symbol|registerUser` et al. REPEATEDLY (same symbol fixed 3× at consecutive measures — the fix wasn't persisting into the re-frozen suite). Re-freeze must re-run suite scaffold-wire (and persist substrate suite-fixes into `frozenByFeature`), with a regression test: surgery re-freeze → zero undefined-symbol events on the next measure.

### SET 67 — small pair: relay world-signature + notify hygiene (run d9752e89)

**67a — relay precondition too coarse:** F4/F7/F10 each finished 5/6 — ONE finding from green — and all three relay retries were skipped `world unchanged: +0 heals, +0 lessons`, because the WorldSignature counts only heals/lessons and ignores the feature's OWN ladder activity (surgeries, resets, artifact writes) since the stall. Include own-suite re-freezes and owned-file writes in the signature so a feature that changed its own world qualifies for its relay instance. Acceptance: a 5/6 feature whose suite was surgically re-frozen re-enters relay instead of skipping.
**67b — notify(sw) log spam:** stage transitions emit up to 6 duplicate `notify(sw): created id=…` lines in a row (409 of this run's 882 events are notify/bookkeeping). Dedupe per stage-change (one notify per transition), and log the notify line at most once per created notification. Pure hygiene; tones/events otherwise unchanged.

### SET 65 — synthesis grammar (IR) + shell-locked codegen (build)
**Grammar:** invariant taxonomy generalizing the 5 clade templates (existence/shape, roundtrip, idempotence, determinism, boundary, rejection, ordering, referential-integrity, error-contract, state-transition, uses-dep). Parseable skeletons with typed holes; deterministic conditional gates (case kind + signatures + spec tokens) choose the invariant set, fixture/mutation-verified and frozen; LLM fills holes only (K=1, per-hole conformance). Born-red vacuousness becomes a hole-level deterministic check. Schemad:freeform becomes IR-side layer attribution.
**Shell-lock:** build emits the impl file frame (imports, export declarations, signatures) deterministically from stubs; model draws bodies only into the frame. Kills duplicate-declaration and parse-poison classes structurally.
Acceptance for both: zero `unparseable at "(empty)"` drops and zero program-parse regressions on the Wikipedia-clone replay fixtures.

### SET 69 — scanner behavior/binding split (Andy, 2026-07-27: "does this really require Redis")

The SET 44 capability scanner over-excludes: an infrastructure noun anywhere in a spec item excludes the WHOLE item, including its pure-logic behavioral core. Run d9752e89 line 50: a sliding-window rate limit (deterministic counter + clock — maximally testable) excluded as "requires redis" while F10 tested the same algorithm from other lines.

1. For infra-noun hits (`redis`, `postgres`/`database`, `network` where the behavior is protocol-independent): excise the BINDING clause (connection, persistence, env), keep the BEHAVIORAL invariant, re-emit as a partial exclusion + a testable line tagged with the simulated-dependency clade (in-memory store, injectable clock). Browser-truth exclusions (computed-style, real network I/O, favicon serving) remain whole-line — those are honest.
2. New clade: `rate-window` / time-boundary invariants with injected-clock scaffolding (pre-grammar version; SET 65's gate taxonomy absorbs it as a skeleton production).
3. Acceptance: Wikipedia replay — line 50 yields a frozen, red-for-the-right-reason sliding-window case with a fake clock; lines 99/125/126 stay excluded.

### SET 68 — judgment gates (Andy, 2026-07-27: "judgment calls can be surfaced to the user; opt-out is the non-default toggle")

Mid-run HIL for spec-under-determination — the one class no model can solve because it's a decision, not a bug.

1. **Trigger (deterministic):** a semantic finding survives L1 and L2, AND the intent-oracle license lookup for the disputed expectation finds no licensing chain (case → edge/export → description → prompt span). Never triggered by mere difficulty — only by absent license.
2. **Gate:** supervised runs pause (existing `tier1.paused` + `pausedGate: 'judgment'`); the shell renders a judgment card: the case name, assertion, expected vs received, the 64c exhibit + 64d trace, and the failed license search — then three resolutions: **(a) amend the case** to accept implementation behavior (directed surgery), **(b) direct the repair** — user supplies one intent line that becomes a licensed spec addendum driving the next repair draws, **(c) drop the case** (coverage reduced, honest). `tier1:resume` extended to carry `{ decision: { caseName, action, intentText? } }`.
3. **Provenance:** the decision is recorded in the run record and TRACEABILITY as an operator ruling (`operator decision @ <ts>` cited as the license). The prompt-is-the-oracle chain stays unbroken — the operator IS the oracle.
4. **Unsupervised (⚡ opt-out) — LLM as judge (Andy, 2026-07-27):** in autonomous E2E runs the LLM rules instead of skipping. ONE fresh decoupled call, given the identical evidence card (assertion, expected/received, exhibit, trace, failed license search) and the same three actions; structured output, deterministically parsed; unparseable ruling → drop (fail-safe = old behavior); ≤1 ruling per case, recorded, never re-asked. **Provenance distinction is mandatory:** operator ruling = license; LLM ruling = `llm ruling @ <ts> (provisional)` — marked in TRACEABILITY, counted in the Run report (`judgment gates: N — operator/llm/dropped`), surfaced in the escalation report, and flagged as a relitigation candidate for continuation epochs. Containment: rulings never bypass mechanical validators — amended cases still face born-red + execution; directed repairs still face strict-improvement. The layered healing bounds a wrong ruling; the provenance stamp guarantees we can find and reverse it.
5. Depends on 64 (exhibit + trace power the evidence card). Evidence: F4 burned 6+ passes on `assertion|toHaveProperty` this run — under a judgment gate that's one question and zero wasted draws.

Standing duties A/A2/A3/B apply per release; tier1 rebuild required for all four sets; never deploy/swap while a job is live.

---

## SET 42a — OPEN: Bot Fight Mode still injecting challenge bootstrap (Andy-only)

**Status.** Code for 42b/d/e/f/g/h + 43–45 + 47–53 is in 1.7.30. Live `/app` HTML may still contain `window.__CF$cv$params` + `/cdn-cgi/challenge-platform` — Edge remains broken until the zone challenge is off. Wrangler OAuth / CF MCP tokens lack `Zone Bot Management` / zone settings write (API 10000).

**Andy (dashboard toggles — BFM alone was NOT sufficient; verified still injecting after BFM=Off, 2026-07-26 ~18:10):** the `__CF$cv$params` injector is the challenge platform, summoned by any of THREE settings. Flip all that are on: (1) Security → Bots → **JavaScript Detections = Off** (separate toggle from Bot Fight Mode, often under "Configure" — TOP SUSPECT); (2) Security → Settings → Security Level ≠ "I'm Under Attack"; (3) Security → WAF → Custom rules: no zone-wide Managed/JS Challenge actions. Allow ~60s propagation per flip. Verify: `curl -s https://rha.software/app | grep -E '__CF\$cv\$params|challenge-platform'` → empty. Then `npx tsx scripts/edge-wait.ts 1.7.33` → vault swap → ⟳. FINAL Edge step regardless: one "Empty cache and hard refresh" in Edge to evict the poisoned text/html cached under the .js URL during the broken period.

**42c** stays conditional (only if Edge still fails after challenge is gone with a JS exception in `index-*.js`).

---

## SET 50 / 51 — SHIPPED in 1.7.28 (persist/modules intact under 1.7.33)

**50** — `build:web` emits `web/public/version.json` + baked `WEB_BUILD_ID`; `staleBundle.ts` + emit/_headers remain. App.tsx poll wiring restored in 1.7.33 (SET 56c R12).

**51** — offscreen register-at-start + checkpoint every 25 events / 30s with SW ACK/read-back; finalize at end; header-only fallback merges without wiping prior events. SW-side chain remains live; App.tsx checkpoint-header display restored in 1.7.33 (SET 56c R8).
