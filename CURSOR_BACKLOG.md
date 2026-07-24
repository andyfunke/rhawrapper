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
- Footer: `about · privacy · admin · CC BY 4.0`.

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
