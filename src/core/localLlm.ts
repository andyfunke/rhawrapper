/**
 * OpenAI-compatible local LLM client (Ollama, LM Studio, etc.).
 *
 * Set LOCAL_LLM=1 to activate. Configure:
 *   LOCAL_LLM_URL   — base URL of the local server (default: http://localhost:11434/v1)
 *   LOCAL_LLM_MODEL — model name (default: qwen2.5-coder:32b)
 *
 * The local model must support json_schema response_format. Tested with
 * Ollama >= 0.3 and qwen2.5-coder, deepseek-coder-v2, llama3.1 variants.
 * LM Studio (>= 0.3.5) also works — set LOCAL_LLM_URL=http://localhost:1234/v1.
 */
import type {
  DebugSink,
  DrawOpts,
  FeatureCandidate,
  FeatureNode,
  FeatureProbe,
  FeatureSpec,
  GeneratedFile,
  LlmCallRecord,
  LlmClient,
  RepairInput,
  UsageSink,
} from './types';
import {
  BUILD_SYSTEM,
  ENCODE_SYSTEM,
  FEATURE_ENUM_SYSTEM,
  FEATURE_PROBE_SYSTEM,
  IR_CASE_FIX_SYSTEM,
  IR_SYSTEM,
  RHA_SYSTEM,
  STUB_FIX_SYSTEM,
  buildUser,
  encodeUser,
  featureEnumUser,
  featureProbeUser,
  irCaseFixUser,
  irUser,
  rhaUser,
  stubFixUser,
} from './prompts';
import { assembleTestFile } from './irScaffold';
import type { IRCaseGen, IRImport, IRParts } from './irScaffold';

const BASE_URL = (process.env.LOCAL_LLM_URL || 'http://localhost:1234/v1').replace(/\/$/, '');
// Commercial providers (OpenAI, Gemini's OpenAI endpoint, OpenRouter) are just
// this same client + a bearer key + an explicit model. Local servers need
// neither. One client, N providers — no per-provider code.
const API_KEY = process.env.LLM_API_KEY || '';
const MODEL_OVERRIDE = process.env.LOCAL_LLM_MODEL || '';
const authHeaders = (): Record<string, string> => (API_KEY ? { Authorization: `Bearer ${API_KEY}` } : {});
const REQUEST_TIMEOUT_MS = Number(process.env.LOCAL_LLM_TIMEOUT_MS || 240_000);
const MAX_RETRIES = Math.max(1, Number(process.env.LOCAL_LLM_RETRIES || 4));

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

/**
 * Resilient fetch: a local model server under load drops sockets, reloads
 * models, or hangs — one bare `fetch failed` must not nuke a 20-minute run.
 * Retries transient transport errors and 502/503/504 with exponential backoff,
 * and bounds each attempt with a timeout so a hung server can't stall forever.
 */
async function resilientFetch(url: string, init: RequestInit): Promise<Response> {
  let lastErr = '';
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch(url, { ...init, signal: ctrl.signal });
      clearTimeout(timer);
      if (res.status >= 502 && res.status <= 504 && attempt < MAX_RETRIES) {
        lastErr = `HTTP ${res.status}`;
      } else {
        return res;
      }
    } catch (e) {
      clearTimeout(timer);
      lastErr = e instanceof Error ? (e.name === 'AbortError' ? `timeout after ${REQUEST_TIMEOUT_MS}ms` : e.message) : String(e);
      if (attempt >= MAX_RETRIES) break;
    }
    const wait = Math.min(8000, 500 * 2 ** attempt);
    console.warn(`[localLlm] ${url} attempt ${attempt}/${MAX_RETRIES} failed (${lastErr}); retrying in ${wait}ms`);
    await sleep(wait);
  }
  throw new Error(`local LLM unreachable after ${MAX_RETRIES} attempts: ${lastErr}`);
}

async function resolveModel(): Promise<string> {
  if (MODEL_OVERRIDE) return MODEL_OVERRIDE; // commercial providers: name the model explicitly
  const res = await resilientFetch(`${BASE_URL}/models`, { headers: authHeaders() });
  if (!res.ok) throw new Error(`Local LLM /models ${res.status}`);
  const json = await res.json() as { data: { id: string }[] };
  const first = json.data?.[0]?.id;
  if (!first) throw new Error('No model loaded in local LLM server');
  return first;
}

export class LocalLlmClient implements LlmClient {
  private modelPromise: Promise<string> = resolveModel();

  constructor(private onUsage?: UsageSink, private onDebug?: DebugSink) {}

  private async call<T>(
    op: LlmCallRecord['op'],
    featureId: string | null,
    system: string,
    user: string,
    schema: object,
    temperature?: number,
  ): Promise<T> {
    const model = await this.modelPromise;
    const started = Date.now();

    const body = {
      model,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      response_format: {
        type: 'json_schema',
        json_schema: { name: op, strict: true, schema },
      },
      stream: false,
      // Decorrelation for swarm/fresh-take draws (OpenAI-compat accepts 0..2).
      ...(temperature != null ? { temperature } : {}),
    };

    const res = await resilientFetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      throw new Error(`Local LLM ${res.status}: ${txt.slice(0, 300)}`);
    }

    const json = await res.json() as {
      model?: string;
      choices: Array<{ message: { content: string } }>;
      usage?: { prompt_tokens?: number; completion_tokens?: number };
    };

    const content = json.choices?.[0]?.message?.content;
    if (!content) throw new Error('Local LLM returned empty content');

    this.onUsage?.({
      ts: new Date().toISOString(),
      op,
      featureId,
      model: json.model ?? model,
      ms: Date.now() - started,
      inputTokens: json.usage?.prompt_tokens ?? 0,
      outputTokens: json.usage?.completion_tokens ?? 0,
      cacheReadTokens: 0,
      cacheWriteTokens: 0,
    });
    this.onDebug?.({
      ts: new Date().toISOString(), op, featureId, model: json.model ?? model,
      temperature: temperature ?? null, ms: Date.now() - started,
      inputTokens: json.usage?.prompt_tokens ?? 0, outputTokens: json.usage?.completion_tokens ?? 0,
      system, user, schemaName: op, responseRaw: content,
    });

    return JSON.parse(content) as T;
  }

  async enumerateFeatures(prompt: string): Promise<FeatureCandidate[]> {
    const out = await this.call<{ features: FeatureCandidate[] }>(
      'encode',
      null,
      FEATURE_ENUM_SYSTEM,
      featureEnumUser(prompt),
      FEATURE_ENUM_SCHEMA,
    );
    return out.features;
  }

  async probeFeature(candidate: FeatureCandidate): Promise<FeatureProbe> {
    return this.call<FeatureProbe>(
      'encode',
      null,
      FEATURE_PROBE_SYSTEM,
      featureProbeUser(candidate.name, candidate.scope),
      FEATURE_PROBE_SCHEMA,
    );
  }

  async encodeFeatures(prompt: string, stubFeedback?: string): Promise<FeatureSpec> {
    const out = await this.call<{ title: string; features: FeatureNode[] }>(
      'encode',
      null,
      ENCODE_SYSTEM,
      encodeUser(prompt, stubFeedback),
      FEATURE_SCHEMA,
    );
    return { title: out.title, prompt, features: out.features };
  }

  async fixStub(path: string, content: string, diagnostics: string): Promise<string> {
    const out = await this.call<{ content: string }>(
      'fixStub',
      null,
      STUB_FIX_SYSTEM,
      stubFixUser(path, content, diagnostics),
      STUB_CONTENT_SCHEMA,
    );
    return out.content;
  }

  async generateTests(spec: FeatureSpec, feature: FeatureNode, feedback?: string, opts?: DrawOpts): Promise<{ content: string; parts?: IRParts }> {
    const out = await this.call<{ imports: IRImport[]; cases: IRCaseGen[] }>(
      'ir',
      feature.id,
      IR_SYSTEM,
      irUser(spec, feature, feedback),
      IR_PARTS_SCHEMA,
      opts?.temperature,
    );
    // Deterministic assembly: structure is the harness's job, not the model's.
    return { content: assembleTestFile(feature, out.imports, out.cases), parts: { imports: out.imports, cases: out.cases } };
  }

  async fixTestCases(
    spec: FeatureSpec,
    feature: FeatureNode,
    brokenCases: { name: string; kind: IRCaseGen['kind']; body: string; errors: string[] }[],
    importErrors: string[],
    currentImports: IRImport[],
  ): Promise<{ imports?: IRImport[]; cases: IRCaseGen[] }> {
    const out = await this.call<{ imports?: IRImport[]; cases: IRCaseGen[] }>(
      'ir',
      feature.id,
      IR_CASE_FIX_SYSTEM,
      irCaseFixUser(spec, feature, brokenCases, importErrors, currentImports),
      IR_PARTS_SCHEMA,
    );
    return { imports: out.imports, cases: out.cases };
  }

  async generateImplementation(
    spec: FeatureSpec,
    feature: FeatureNode,
    frozenTest: string,
    dependencyContext: GeneratedFile[],
    opts?: DrawOpts,
  ): Promise<GeneratedFile[]> {
    const out = await this.call<{ files: GeneratedFile[] }>(
      'build',
      feature.id,
      BUILD_SYSTEM,
      buildUser(spec, feature, frozenTest, dependencyContext, opts?.avoid),
      FILES_SCHEMA,
      opts?.temperature,
    );
    return out.files;
  }

  async repair(input: RepairInput): Promise<GeneratedFile[]> {
    const out = await this.call<{ files: GeneratedFile[] }>(
      'repair',
      input.feature.id,
      RHA_SYSTEM,
      rhaUser(input),
      FILES_SCHEMA,
    );
    return out.files;
  }
}

// ---------------------------------------------------------------------------
// JSON schemas (mirrored from llm.ts — local models need these inline)
// ---------------------------------------------------------------------------

const FEATURE_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['title', 'features'],
  properties: {
    title: { type: 'string' },
    features: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['id', 'name', 'description', 'parentId', 'deps', 'files', 'testFile', 'edgeCases', 'exports', 'envVars', 'stubs'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          description: { type: 'string' },
          parentId: { anyOf: [{ type: 'string' }, { type: 'null' }] },
          deps: { type: 'array', items: { type: 'string' } },
          files: { type: 'array', items: { type: 'string' } },
          testFile: { type: 'string' },
          edgeCases: { type: 'array', items: { type: 'string' } },
          exports: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['file', 'symbol'],
              properties: { file: { type: 'string' }, symbol: { type: 'string' } },
            },
          },
          envVars: { type: 'array', items: { type: 'string' } },
          stubs: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['path', 'content'],
              properties: { path: { type: 'string' }, content: { type: 'string' } },
            },
          },
        },
      },
    },
  },
};

const IR_PARTS_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['imports', 'cases'],
  properties: {
    imports: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['from', 'symbols'],
        properties: {
          from: { type: 'string' },
          symbols: { type: 'array', items: { type: 'string' } },
        },
      },
    },
    cases: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['name', 'kind', 'body'],
        properties: {
          name: { type: 'string' },
          kind: { type: 'string', enum: ['behavior', 'edge', 'integration'] },
          body: { type: 'string' },
        },
      },
    },
  },
};

const STUB_CONTENT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['content'],
  properties: { content: { type: 'string' } },
};

const FEATURE_ENUM_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['features'],
  properties: {
    features: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['name', 'scope'],
        properties: { name: { type: 'string' }, scope: { type: 'string' } },
      },
    },
  },
};

const FEATURE_PROBE_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['clear', 'assertion', 'question'],
  properties: {
    clear: { type: 'boolean' },
    assertion: { type: 'string' },
    question: { type: 'string' },
  },
};

const FILES_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['files'],
  properties: {
    files: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['path', 'content'],
        properties: { path: { type: 'string' }, content: { type: 'string' } },
      },
    },
  },
};
