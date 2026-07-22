/**
 * Claude client for all generation phases. Streaming + finalMessage (long
 * outputs), adaptive thinking, xhigh effort, structured outputs so every
 * phase returns machine-parseable JSON.
 */
import Anthropic from '@anthropic-ai/sdk';
import type {
  FeatureNode,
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
  IR_SYSTEM,
  RHA_SYSTEM,
  buildUser,
  encodeUser,
  irUser,
  rhaUser,
} from './prompts';

const MODEL = process.env.RHA_MODEL || 'claude-opus-4-8';
/** low|medium|high|xhigh|max — trade generation depth for latency. */
const EFFORT = (process.env.RHA_EFFORT || 'xhigh') as 'low' | 'medium' | 'high' | 'xhigh' | 'max';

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
} as const;

const TEST_FILE_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['testFile'],
  properties: { testFile: { type: 'string' } },
} as const;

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
} as const;

export class ClaudeClient implements LlmClient {
  private client = new Anthropic();

  constructor(private onUsage?: UsageSink) {}

  private async call<T>(
    op: LlmCallRecord['op'],
    featureId: string | null,
    system: string,
    user: string,
    schema: object,
  ): Promise<T> {
    const started = Date.now();
    const stream = this.client.messages.stream({
      model: MODEL,
      max_tokens: 64000,
      thinking: { type: 'adaptive' },
      output_config: { effort: EFFORT, format: { type: 'json_schema', schema } } as any,
      system,
      messages: [{ role: 'user', content: user }],
    });
    const msg = await stream.finalMessage();
    this.onUsage?.({
      ts: new Date().toISOString(),
      op,
      featureId,
      model: msg.model ?? MODEL,
      ms: Date.now() - started,
      inputTokens: msg.usage?.input_tokens ?? 0,
      outputTokens: msg.usage?.output_tokens ?? 0,
      cacheReadTokens: msg.usage?.cache_read_input_tokens ?? 0,
      cacheWriteTokens: msg.usage?.cache_creation_input_tokens ?? 0,
    });
    if (msg.stop_reason === 'refusal') {
      throw new Error('model declined the request (stop_reason: refusal)');
    }
    const text = msg.content.find(b => b.type === 'text');
    if (!text || text.type !== 'text') throw new Error('no text block in model response');
    return JSON.parse(text.text) as T;
  }

  async encodeFeatures(prompt: string): Promise<FeatureSpec> {
    const out = await this.call<{ title: string; features: FeatureNode[] }>(
      'encode',
      null,
      ENCODE_SYSTEM,
      encodeUser(prompt),
      FEATURE_SCHEMA,
    );
    return { title: out.title, prompt, features: out.features };
  }

  async generateTests(spec: FeatureSpec, feature: FeatureNode, feedback?: string): Promise<string> {
    const out = await this.call<{ testFile: string }>(
      'ir',
      feature.id,
      IR_SYSTEM,
      irUser(spec, feature, feedback),
      TEST_FILE_SCHEMA,
    );
    return out.testFile;
  }

  async generateImplementation(
    spec: FeatureSpec,
    feature: FeatureNode,
    frozenTest: string,
    dependencyContext: GeneratedFile[],
  ): Promise<GeneratedFile[]> {
    const out = await this.call<{ files: GeneratedFile[] }>(
      'build',
      feature.id,
      BUILD_SYSTEM,
      buildUser(spec, feature, frozenTest, dependencyContext),
      FILES_SCHEMA,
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
