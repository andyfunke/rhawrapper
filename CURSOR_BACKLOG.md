# RHA Wrapper — Cursor Instructions (ACTIVE)

Sets 1–26 shipped (git history / vault 1.7.14; SET 19 validated 2026-07-26, sets 20/21/23/24/25a/25c confirmed live in run 72784c2c). Execute SET 31 FIRST (root-cause fix for the current wall), then 28 → 29 → 27 → 30. Doctrine (substrate first; LLM = permutation supplier, algorithm selects; free draw last; prompt = intent oracle) remains binding.

## A. Version bump — standing duty
Any change under `extension/`, `web/`, `src/tier1/`, `src/core/`: bump `extension/manifest.json` patch version.

## A2. Commit + tag at every release — standing duty (NEW, from SET 31e)
At every manifest bump, BEFORE deploy: commit the working tree and tag `vault-<version>`. src/tier1 sat uncommitted across 1.7.11→1.7.14 and the resulting regressions were unbisectable. Uncommitted releases are unbisectable releases.

## B. Build, deploy, replace extension files
1. Bundle-reachable code changed → `npx vite build --config vite.tier1.config.ts` (abort on failure).
2. `npm run build:web`
3. `npx wrangler pages deploy --branch main --commit-dirty=true` (repo-root `wrangler.toml` sets `name` + `pages_build_output_dir = "web/dist"`; Pages Functions live at repo-root `functions/`).
4. Edge-wait: `until curl -s "https://rha.software/api/extension.zip?v=$(uuidgen)" -o /tmp/rha-ext.zip && unzip -p /tmp/rha-ext.zip manifest.json | grep -q '"<NEW VER>"'; do sleep 4; done`
5. Atomic replace: unzip → `~/rha-provider-vault.new`, verify version, `mv` swap, delete old.
6. Andy ⟳'s the card — never mid-run.

---

## SET 31 — POSTMORTEM run 72784c2c: the crash lives at file SEAMS, not in files (root cause CONFIRMED; execute FIRST)

**Root cause (proven).** `attribution-miss: program crashed, 7/7 probes clean — probe set diff: none`. `buildTestProgram` (src/tier1/testExec.ts) CONCATENATES all transformed modules into one source under `new Function()`; probes eval modules INDIVIDUALLY. JS `/` is lexer-context-dependent (division vs regex-start), so parse validity does NOT compose across concatenation seams: every file clean, the join poisoned. The "missing /" regex exists in NO file — it is an emergent seam artifact. Per-module attribution was structurally incapable of finding it. RHA "didn't operate" because quarantine → unattributable → all parked at first measure (0 cycles): parking is correct doctrine; the fix is below. Full postmortem in Claude's memory (`postmortem-concat-boundary-crash.md`).

**31a. Make the invariant TRUE by construction (primary fix).** `buildTestProgram` must emit a program where per-module parse validity IMPLIES program parse validity: wrap each transformed module in its own statement-isolated unit — `;(function(){ …module…, register exports })();` — joined with `;\n` (kills cross-boundary token bleed: a trailing expression in module A can no longer re-lex module B's `/`). Probes use the SAME wrapper so probe context ≡ program context. Acceptance: fixture pair of files that each parse clean but crash when raw-concatenated (division/regex seam shape) → program now runs; `attribution-miss` becomes structurally unreachable for parse-class crashes (KEEP the event as a tripwire — it firing again means a new model gap).

**31b. Deterministic recursive seam attribution (fallback).** If a program crash ever again coexists with all-probes-clean: binary-search the module order — evaluate prefix subsets of the concatenation to the minimal failing adjacent pair (A ⨝ B), O(log n) evals, 0 tokens; emit `boundary-fault: <A> ⨝ <B>`; apply delimiter-oracle candidate edits at the seam (tail of A / head of B); whole-program probe → heal → un-park per 25d. Test: synthetic seam fixture → pair named in log, healed, 0 LLM calls.

**31c. "0/6 bugs" honesty.** The 6 remaining "bugs" are ONE run-level fault fanned out per feature. When findings across features share a normalized crash signature (quarantine already groups this), the summary line and metrics card report `1 artifact fault (affects 6 features)` — `0/6` implies six independent bugs, which is false. Per-feature problem entries stay for traceability; the COUNT dedupes.

**31d. Longitudinal defect: the corpus does not compound.** 9 runs, near-identical prompt, every superbuffer logs `0 templates`, lessons 0–1, `0 substrate-templated` plans — run 9 starts as cold as run 1. The SAME planned cases die every run (`ArticleModel`, `UserModel`, `SessionModel`, unique-constraint, referential-integrity — unparseable/unfilled in ≥4 consecutive runs); that recurrence is exactly SET 17's clade-promotion trigger and it has never fired. Fix: (i) verify distilled lessons persist to chrome.storage AND reload into the next run's superbuffer retrieval; (ii) implement the ≥3-recurrence scan over stored run records → `clade-candidate: "<case family>" (failed N consecutive runs)` proposals; (iii) draft the model-schema (XModel anchor) clade first — it is the single largest recurring coverage loss. (Verdict recorded for Andy: the prompt is NOT intrinsically flawed; the persistent failures are one seam artifact (31a) + a planner ordering case shapes the model can't fill from a corpus that never learns them.)

**31e. Residual of the process defect.** A2 above is the standing rule. Additionally: retroactively commit the current tree NOW as the `vault-1.7.14` baseline before any SET 31 work, so 31a itself is diffable.

---

## SET 28 — Log truth: every LLM call states its purpose; every "retry" is demarcated

**28a. Bare `llm call` lines are a black box.** Every LLM-call event states stage + target + candidate position: `llm call — <stage>: <purpose> [candidate n/K, t=<temp>, attempt m] (in→/out← tok)`. Examples: `llm call — ir: fill "CategoryModel" [candidate 2/3, t=0.7, attempt 1]`; `llm call — repair: crash|token finding [candidate 1/3, t=0.3, pass 2]`; `llm call — build: src/data_model.ts`. Fix token-annotation drift: usage figures currently attach to whatever event line is adjacent (superbuffer lines carrying a call's tokens) — each call's tokens belong ON its own call line, nowhere else.

**28b. "unfilled after retries" without demarcated retries is a false claim.** Evidence (run 72784c2c): F1 planned 8 cases; `UserModel`/`SessionModel` (+4 more) dropped "after retries" with ZERO visible fill events naming them. Requirements: (1) every fill attempt logs the cases it targets — batched K-draws list all targets (`fill batch: targets ["UserModel", …]`); (2) drop messages state the true count: `unfilled after N attempts (M batch draws) — dropped`; if N=0 → `never drawn — dropped (plan exceeded fill budget)` — never claim retries that didn't happen; (3) test: every dropped planned case has ≥1 attempt event naming it OR a never-drawn drop message.

**28c. `(0 stubs, …)` at first-case testgen.** The honest 25a event shows class-anchor cases (e.g. "ArticleModel") assembling with 0 stubs — verify ordering: stub scaffolding should exist BEFORE testgen packs the buffer for a feature's first case. If the scaffold genuinely isn't built at that point, that's the first-write-accuracy gap the scaffolding was bolted on to close — fix the ordering, don't relabel it. (Note: this may be a contributor to 31d's fill-rate losses — the anchor cases that always die are the ones drawing with empty buffers.)

---

## SET 29 — Job-underway indicators + notification authentication

**29a. Toolbar icon indicator (extension).** While a Tier 1 job runs: `chrome.action.setBadgeText('⟳')` + badge color at job start, cleared on finish/cancel/fail. Persist the running flag in `chrome.storage.local`, re-apply on SW boot (no stale badge after SW restart; no orphan badge after finish). Animated tier (after badge works): 4–8 pre-rendered hourglass frames via `chrome.action.setIcon`, frame advanced on pipeline EVENT ticks — never a wall-clock SW timer (SW can't hold one). Spinner freezing during quiet passes is acceptable and honest.

**29b. Tab-stub indicator (web app).** While a run is live: prefix `document.title` with `⟳` (`⟳ 12m — RHA Wrapper`, minute ticks) and swap `<link rel="icon">` through spinner frames; restore both on finish. Title prefix is load-bearing; favicon animation is enhancement.

**29c. Notification authentication + invocation logging (attempted multiple times, believed broken).** Two paths, both currently able to fail with zero trace:
- SW path: `chrome.notifications.create` (`tier1:notify`, background.js) wraps failures in an EMPTY catch — remove the silence: `notify(sw): created id=<id>` / `notify(sw): FAILED <err>` into the pipeline event log.
- Page path: `new Notification` (App.tsx) — log every invocation: `notify(page): perm=<granted|denied|default> hidden=<bool> → <fired|skipped(<reason>)|error(<err>)>`. The hidden-tab gate means a visible tab NEVER notifies by design — the log must say `skipped(tab visible)` so it stops reading as breakage.
- **Test notification button** next to the 🔔 checkbox: fires BOTH paths immediately (bypassing the hidden-tab gate), renders each result inline. macOS note in the inline copy: Chrome must be allowed in System Settings → Notifications — the most common silent killer.
- Acceptance: OS-blocked → log shows the reason instead of nothing; allowed → test button produces two visible notifications + two `created` lines.

---

## SET 27 — "Download prompt" button

**Download prompt** button at the BOTTOM of the prompt window: exports the run's SUBMITTED prompt as `.md`, client-side blob download (Export-log pattern). Verbatim bytes — no reformatting, no metadata injected. Filename `prompt-<runId>.md`. Works on live and saved runs (prompt already flows via `tier1:status` / `tier1:record`); multi-epoch projects: each epoch's prompt window gets its own button for that epoch's prompt. Tests: web typecheck; boot check; downloaded file byte-equals the stored prompt.

---

## SET 30 — Stats reset controls

**30a. Reset GLOBAL stats — password-protected.** Button in the site-wide/global telemetry section (owner surface): resets global aggregate counters (`data/telemetry.json`; site-stats feed zeroes on next build). Password HARDCODED (Andy's explicit call): `foreignhippopotamus998651`. The constant lives SERVER-SIDE ONLY (engine route / Pages Function) — NEVER in the web or extension bundle (a client-side check is decoration and ships the string to every install). Wrong password → 403 no-op; correct → zero counters + logged `global stats reset` with timestamp. Code comment: hardcoded secret is in git history forever; rotating = editing the constant.

**30b. Reset YOUR-INSTALL aggregate stats — separate, UNprotected.** Button on Admin "Your install": clears `tier1StatsTotals` and stamps `statsBaseline` in `chrome.storage.local`; aggregation thereafter counts only records `ts >= statsBaseline`. Run HISTORY untouched and viewable — resets aggregates, not the archive. Confirmation dialog; debug-log line; no password. Test: aggregates zero after reset; old runs still open; next run counts exactly itself.

---

## Residual verifications (small, fold into the next ship)

- **R1 (from 23e).** `MOCK_LLM=1` must take absolute precedence over persisted `data/providers.json` — observed booting mock-flagged yet wired to the real LM Studio host. Regression test: env flag + providers.json present → meta reports mock, no provider connection attempted.
- **R2 (from 23c).** Route-level tests for POST `/api/jobs` autopilot semantics (omitted → config default; explicit false → supervised; true → autopilot) — confirm they exist against the `resolveJobAutopilot` module Cursor extracted; add if missing.
- **R3 (from 25d).** Confirm heal-then-unpark is wired: quarantine diagnosis success → re-measure → un-park all features under that signature → ladders resume. Run 72784c2c never exercised the success path; 31a/31b will — the seam fixture test must end with features UN-parked and converging.
- **R4 (from 24a).** Andy reported "metrics didn't reset per project" before 1.7.14; run 72784c2c's card looks run-scoped — confirm the reset defect is actually fixed across a NEW project compile AND an epoch continuation, and that the epoch view labels per-epoch vs project-cumulative explicitly.
