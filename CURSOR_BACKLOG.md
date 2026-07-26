# RHA Wrapper — Backlog Spec (Cursor executes)

Ground rules for every item below:
- After each item: `npx tsc --noEmit` clean, `MOCK_LLM=1 npm test` green (update op-count fixtures ONLY if a mock-path call count truly changed).
- Server changes need a **restart** to take effect; **never restart while a job is mid-compute** (phases: created/encoding/generating-ir/building/healing). Static web changes are live after `npm run build:web`.
- Commit each item (or logical group) by itself. Do not `git add -A` across unrelated items.
- Keep to the existing code idiom (see neighboring functions). No new deps.

Order: 1 → 6 are self-contained and low-risk. 7 is the big subsystem — do it last, and read its trust-model note.

---

## 1. Job list: search + sort + manual order

**Goal.** A search box + sort control over the run list in the left sidebar.

**Files.** `web/src/App.tsx` (the `JobList` component and its parent state), `web/src/styles.css`. The prompt is already on the record (`Job.prompt`) — no backend change needed for search.

**Search.**
- Add a controlled text input above the list. Case-insensitive.
- **Boolean-capable**: split the query on whitespace into terms; support a leading `-` to negate a term, and quoted `"multi word"` phrases. A job matches if every non-negated term appears and no negated term appears, searching over `title` + `prompt` (+ id).
- **Ranking**: matches are ordered so that a hit on the **title that was first rendered** (i.e. `title` if set, else the first line of `prompt`) ranks above a body-only hit. Within the same rank tier, fall through to the active sort.

**Sort control** (a small dropdown). Modes:
- `Recent ↓` (newest first) and `Recent ↑` (oldest first) — by `createdAt`.
- `Outcome ↓` / `Outcome ↑` — by a rank of `phase` (define an order, e.g. complete > awaiting-* > healing/building > insufficient-input > failed for ↓). **Second-order key = most-recent-first** in both directions.
- `Manual` — the existing drag order (`sortIndex`, persisted via the `reorder` API). Selecting Manual restores the saved drag state; dragging is only enabled in Manual mode. This is the current default behavior — keep it as the default.

**Persist** the chosen sort mode + query in `localStorage` so it survives reloads. Search never mutates `sortIndex`.

**Acceptance.** Typing `wiki -failed` shows wiki-titled/prompted runs that aren't failed; switching to `Outcome ↓` reorders live; `Manual` restores drag order and re-enables dragging.

---

## 2. Per-instance browser-notification toggle

**Goal.** A per-job opt-in for `Notification` API alerts, mirroring the existing autopilot toggle exactly.

**Files.** `web/src/App.tsx` (compile form + job view), `web/src/styles.css`. Client-only — no backend.

**Behavior.**
- Add a checkbox next to the "⚡ Unsupervised E2E" one: "🔔 Browser notifications". Store per-job in `localStorage` keyed by job id (a job created with it on, keeps it on).
- On first enable, call `Notification.requestPermission()`. If denied, show a small inline note and leave the box unchecked.
- Fire a notification when a job this instance is watching transitions to a **terminal** phase (`complete` / `failed` / `insufficient-input`) or to a **gate** phase (`awaiting-ir-approval` / `awaiting-build-approval`). Title `RHA Wrapper — <job title>`, body = the phase + a one-line result (e.g. `complete — 13/13 passing`). De-dupe: never notify twice for the same (jobId, phase).
- Only fire when `document.hidden` (don't notify for the tab they're already looking at).

**Acceptance.** With it on and the tab backgrounded, a run finishing pops one OS notification; toggling off silences it; permission-denied degrades gracefully.

---

## 3. Provider menu in the extension (UI for the multi-provider backend)

**Goal.** The Provider Vault extension gets a provider preset dropdown. The backend already supports it (`POST /api/provider` with `{type, baseURL, modelOverride, apiKey}`; `type: 'claude' | 'openai-compat' | 'mock'`; `openai-compat` sends `LLM_API_KEY` + explicit model).

**Files.** `extension/popup/popup.html`, `extension/popup/popup.js`, `extension/popup/popup.css`.

**Presets** (dropdown fills base URL + a model placeholder; all except Local/Claude POST as `openai-compat`):
| Label | type | baseURL | example model | key field |
|---|---|---|---|---|
| Claude (Anthropic) | `claude` | — | `claude-opus-4-8` | yes |
| OpenAI | `openai-compat` | `https://api.openai.com/v1` | `gpt-5` | yes |
| Gemini (Google) | `openai-compat` | `https://generativelanguage.googleapis.com/v1beta/openai/` | `gemini-2.5-pro` | yes |
| OpenRouter | `openai-compat` | `https://openrouter.ai/api/v1` | any | yes |
| Local (LM Studio / Ollama) | `openai-compat` | `http://localhost:1234/v1` | auto | no |

- Keys stay in the extension's existing encrypted vault; POST to the server only on **Set Active**, over localhost, exactly as today.
- Selecting a preset fills baseURL + model placeholder but leaves them editable.

**Acceptance.** Picking "OpenAI", pasting a key + `gpt-5`, Set Active → server hot-swaps; a compile run hits OpenAI. "Local" needs no key and auto-detects.

---

## 4. Admin page exposed to users (telemetry, self-serve)

**Goal.** The admin panel (currently a secret slug) becomes reachable by any user of an instance so they can see **their own** telemetry. Add an `admin` link in the sidebar footer next to about / privacy / CC.

**Files.** `web/src/App.tsx` (footer link), `src/server/admin.ts`, `src/server/index.ts`.

**Behavior.**
- Keep the secret-slug admin for the **owner** (distribution controls — item 7). Add a **user-facing** admin view at a stable path (e.g. `/admin`) that shows **telemetry only** (the six counters + daily trend) — no distribution controls, no extension override.
- Telemetry is per-instance and local (`data/telemetry.json`), so exposing it to that instance's user leaks nothing — it's their own numbers.
- Footer: `about · privacy · admin · PolyForm Shield 1.0.0`.

**Acceptance.** Clicking `admin` shows the six counters + daily trend; distribution controls appear ONLY on the secret owner slug.

---

## 5. Extension mismatch detection (part of the patch schema)

**Goal.** The app detects the state of the installed browser extension and surfaces a mismatch, so a shipped extension update reaches users.

**Design.**
- The server knows the version + hash of the extension it ships (compute from `extension/manifest.json` version + a hash of the extension folder at startup; expose `GET /api/extension/meta → {version, hash}`).
- The extension injects its own `{version}` (from its manifest) into pages it runs on (a `window.__RHA_EXT__ = {version}` or a `postMessage`). The app reads it.
- The app compares: **not installed** (no signal), **version mismatch** (installed < shipped), or **match**. Optionally flag **corrupted** = extension present but its self-reported hash ≠ expected.
- On mismatch/absent, the app shows a small banner: "A newer Provider Vault extension is available → Download → then reload it at chrome://extensions." Download = the existing `/api/extension.zip` (already serves the admin override if present, so a pushed update flows through).

**Files.** `src/server/index.ts` (`/api/extension/meta`), `extension/background.js` or a content script (inject version), `web/src/App.tsx` (compare + banner).

**Acceptance.** With an older extension loaded, the app shows the update banner; after loading the new one, the banner clears.

---

## 6. Landing: self-update section (WRITE ONLY AFTER item 7 EXISTS)

Do **not** write this until item 7 is built and working. Then add a "Run it locally" sub-section pitching: the app self-updates even as a downloaded clone (Check for updates → apply a patch), and can **revert** to any of the last 5 patches, clearly marked **RHAWrapper Legacy** (yellow/orange). No false claims before the feature ships.

---

## 7. Distribution / self-update subsystem (the big one — design below)

**Goal.** Version the app; let a downloaded clone check the origin (rha.software) for an **owner-approved** update, apply it, and revert across the last 5 patches. "Ship features but gate the fleet upgrade."

### 7a. Versioning
- Store the version in one place: `src/version.ts` → `export const VERSION = 'V1.10b'` (start value). Show it in the app footer and admin.
- **Deterministic bump** via a release script `scripts/release.ts` (`npm run release`), run by the **owner** only:
  - Compute an artifact fingerprint over the source tree (exclude `node_modules`, `.git`, `workspaces`, `data`, `dist`, `patches`): total byte size + a sha256 of concatenated file hashes.
  - Compare `sizeKB` to the previous release's (stored in `release.json`).
  - Rule (keep simple + deterministic): `deltaKB >= LARGE_THRESHOLD` (e.g. 8 KB) → **letter bump** (`b`→`c`; roll `z`→ minor +1, drop letter); else → **hundredths bump** (`1.10`→`1.11`). Write new `VERSION`, append to `release.json` history, and produce the release payload (a versioned `app.zip`).

### 7b. Origin update endpoints (served by every instance, meaningful on the owner's)
- `GET /api/version → { version, hash, sizeKB, publishedAt, approved: boolean }`.
- `GET /api/update/latest → { version, url, hash }` **only if `approved`**; else 204 / `{ upToDate: true }`.
- `approved` is the **fleet-upgrade gate**: an owner-only admin action ("Approve fleet upgrade") flips it. Until then, clients see "up to date" even though a newer build exists. Persist approval in `data/release-approval.json`.

### 7c. Client update (admin page, user-triggered)
- Config: `ORIGIN_URL` (default `https://rha.software`). Admin "Check for updates" → GET `ORIGIN_URL/api/version`. If `approved` and `version > local`, show "Update to <version>".
- Apply = download the versioned payload, **verify the published hash**, snapshot the current install into `patches/<version>/` (ring buffer, keep last 5, evict oldest), unpack the new files over the app, then restart. Never silent — always an explicit click.
- **Trust note (must implement, not optional):** a clone downloading + running code from origin is a supply-chain trust boundary. v1 baseline: HTTPS only, verify the payload's sha256 against `/api/version.hash`, explicit user click, and show the version + hash before applying. Do not execute anything not hash-matched.

### 7d. Reversion / Legacy
- Admin "Revert" lists the last 5 snapshots from `patches/`; picking one restores it and restarts.
- When the running version ≠ the newest local snapshot (i.e. a reverted/legacy build), the brand renders **"RHAWrapper Legacy"** with the "Legacy" word in yellow/orange (`--warn`), everywhere the brand shows (sidebar + landing + admin). Add a `legacy` flag from a version/lineage check surfaced via `/api/meta`.

**Files.** `src/version.ts`, `scripts/release.ts`, `src/server/index.ts` (version/update/approve endpoints), `src/server/admin.ts` (owner: approve fleet upgrade, check/apply/revert UI), `web/src/App.tsx` (version display, Legacy brand state), `package.json` (`release` script).

**Acceptance.**
- `npm run release` bumps `V1.10b`→`V1.11` for a small change and →`V1.10c` for a large one, deterministically.
- A clone with `ORIGIN_URL` pointed at an owner instance sees an update **only after** the owner approves the fleet upgrade; applying it verifies the hash and keeps the prior version in `patches/`.
- Reverting to a prior patch flips the brand to **RHAWrapper Legacy** (yellow/orange) until updated forward again.
- No path executes unverified downloaded code.

---

## 8. Tier1View (web-compile run view): verify & re-implement the full spec

**Context.** These features were implemented and deployed (site asset `index-*` from deploy `0babecd3`, extension 1.7.3) but Andy reports them missing in the app — treat this as the authoritative spec, verify what's actually in `web/src/App.tsx` → `Tier1View`, and (re)implement anything absent or regressed. Some items may already be present in source but reverted by a later edit — reconcile, don't duplicate.

**Files.** `web/src/App.tsx` (`Tier1View`, `Tier1Status`, `Tier1Metrics`, `t1Tone`), `extension/offscreen.js` + `extension/background.js` (only if the cancel/metrics message channels are missing — they exist as of ext 1.7.3: `tier1:cancel`, live `metrics` on `tier1:status`).

**Element order (fixed, Andy's spec):**
1. Header row: `Web compile` + run id (`.jid`) + status chip — `ongoing project` (frost `.supbadge`, when `projectId !== id`) vs `fresh build` (green `.livebadge`).
2. Caption, white (`var(--ink)`), NON-italic, `fontSize 12`, clauses separated by **purple dots** (`var(--accent)`):
   `Corpus from rha.software · compute via your Provider Vault LLM · the artifact is a real git repository, downloadable when the run completes.`
3. **Live pulse line** (only while `t1.running`), ticking every 1s: `⟳ elapsed Xs · last event Ys ago` color-coded (ok / warn >4min "long draw in progress (slow model pass, not a hang)" / bad >15min "possibly hung; check LM Studio") **plus live metrics inline**: cycles, total tokens with in/out split, LLM calls, substrate fixes (0 tok). This line is the "crack to watch" — keep it dense.
4. **Prompt Box** — ONLY when run complete (`t1.summary && !t1.running`): a `.card` with summary line (title, N features · N suites frozen), problems in `.error` if any, `Download repository (.zip)` primary button, then "Continue this project" textarea + `Compile into project` button (both disabled + 0.45 opacity while `busy` — the global anyBusy lock).
5. **Pipeline Log** — collapsible `<details className="eventlog card">`, open while running or until summary exists; rows are `.logrow tone-*` via `t1Tone` (encode/done=accent, gate/ir/build ok-or-warn, auth green when N/N, red when 0/N or crashed, rha=warn/bad), `.logts` relative timestamps; auto-scroll to tail; summary shows FULL event count (no 60-cap — extension sends full history since 1.6.1).
6. **Run metrics** — `.card`, renders BOTH live (with pulsing `· live` marker) and after completion: headline strip (elapsed s, cycles, bugs patched/observed with red remaining, LLM calls, tokens total + in/out, substrate fixes (0 tokens), repairs · fresh draws · IR surgeries) THEN **modular per-agent boxes**: iterate `metrics.agents[]` (green-bordered box per agent: id, model label, calls, tokens, per-stage table stage/calls/in/out). One `operator` agent today; the array is the multi-agent contract. Fallback for old runs: synthesize one agent from flat `perStage`. Cycles-per-feature line at the bottom (`F1:4 · F2:1 …`).
7. **Prompt Log** — collapsible `<details className="eventlog card">`, collapsed by default, summary `Prompt log — N epochs`. Content = the project's prompt QUEUE, oldest first, one **epoch** per submission, clearly demarcated:
   - Epoch header row (`.logrow tone-accent`, top border between epochs): `#N` in the gutter, then `<timestamp toLocaleString()> · <model>` (model recorded per run since ext 1.5.7; older runs omit it).
   - Prompt body: one `.logrow tone-neutral` per line with **line numbers in the left gutter** (dim, right-aligned, restart at 1 per epoch), text in `var(--ink)`, `pre-wrap`.
   - Epochs come from `webRuns` filtered by `projectId` (prop `epochs`), plus the in-flight run's prompt appended if unsaved.
8. Bottom row (flex, gap 8): **Back** (`.ghostbtn`) and — ONLY while `t1.running` — **Cancel Job** (`.clearall` red style) with `confirm('Cancel this job? The current draw finishes, then the run stops.')` → sends `{ action: 'tier1:cancel' }` to the extension (cooperative: current LLM draw completes, run stops, saved as `cancelled by user`, submission lock releases).

**Addendum (Andy, 2026-07-25, supersedes item 5's plain log where they conflict): Pipeline Log gets the same epoch demarcation as the Prompt Log.**
- The Pipeline Log must open with an epoch header row (`.logrow tone-accent`): `#N · <run timestamp toLocaleString()> · <model>` — same style as the Prompt Log headers — before that run's event rows. Even for a single-epoch project, the current run's log starts with its own header (timestamp + model stamp).
- When the view shows a CONTINUED project (multiple epochs), prior runs' event blocks stack above the current one, each under its own `#N · ts · model` header with a top border between epochs, oldest first — the pipeline history reads as the same queue the Prompt Log shows.
- Data: the current run's events come from `tier1:status`; prior runs' events live in their saved records (`tier1Run:<id>` in chrome.storage, `events` field). Add a read-only `tier1:record { runId } → { events, ts, model }` action in background.js (storage lives in the SW; do NOT hydrate the offscreen runtime for this — hydration would clobber the live run). Lazy-load prior epochs when the details element opens, cache in component state.
- Keep auto-scroll pinned to the tail (the live epoch).

**Verify after:** `npx tsc -p tsconfig.web.json` has no NEW errors (pre-existing `Escalation` duplicates are a separate item), app boots (`#root` renders — a missing helper function here has previously shipped a blank page), `npm run build:web`, deploy.

---

## AUDIT — 2026-07-25 (implementations vs. items above; verified against source)

| Item | Status | Notes |
|---|---|---|
| 1 Job search/sort | ✅ DONE, to spec | Boolean query (`-`negation, quoted phrases), 5 sort modes, localStorage prefs — all present. |
| 2 Notification toggle | ✅ DONE, then **SUPERSEDED** | Newer instruction (2026-07-25): notify on EVERY stage switch; gates/terminal notify even when tab visible (`⚠ input needed:` prefix); permission requested on first click. **Do NOT re-implement item 2 as written — it would regress the newer behavior.** Web-runtime runs additionally notify via chrome.notifications (extension). |
| 3 Provider presets | ✅ DONE, exceeded + amended | Spec's presets + GLM + Kimi. Amendments since: key field ALWAYS visible (optional for local — never hidden, hiding was sticky-buggy); "RHA Server URL" replaced by **RHA Runtime** dropdown (web default / local advanced); web-mode activation verifies the provider endpoint directly (`providers:verify`), no server POST. Treat the item's table as historical. |
| 4 User admin at /admin | ✅ DONE | `createUserAdminRouter` at `/admin`; owner slug separate; footer link is now `${API_BASE}/admin` (hosted site → local engine). |
| 5 Extension mismatch | ✅ DONE + hardened | Also statically published at `/api/extension/meta` on Pages (build-webzips) so the HOSTED site flags stale vaults; check is origin-relative (never via API_BASE); content script matches `*.rha.software`. |
| 6 Landing self-update section | ✅ DONE | Written after item 7 existed, per the constraint. |
| 7 Distribution subsystem | ✅ DONE | 5-deep `patches/` ring (`PATCH_RING_DEPTH=5`); owner admin Revert lists all retained snapshots; landing copy matches. |
| 8 Tier1View | ✅ DONE (verify+build) | Spec order restored; Pipeline Log epoch headers + `tier1:record` lazy-load of prior runs; full event count. Pre-existing `Escalation` `tsc -p tsconfig.web.json` duplicates remain a separate cleanup (do not block deploys). |

**New since the backlog was written (context for future items, not tasks):** Tier 1 web runtime (extension-hosted pipeline: corpus fetch, in-browser authenticate via sandboxed micro-vitest, RHA convergence ladder, substrate w/ mechanical fixes + lessons, run persistence + project queues, git-repo export), deployed via Cloudflare Pages with edge-fresh `/api/*`. Ground-rule delta: `sucrase`, `isomorphic-git`, `fflate` were added as deps for Tier 1 (the "no new deps" rule predates that subsystem).
