/**
 * Core domain types for the RHA Wrapper pipeline.
 *
 * Layer 1 (L1): Test-First IR — the frozen test suite is the intermediate
 *   representation between prompt and implementation.
 * Layer 2 (L2): RHA — recursive, bounded, failure-triggered repair over the
 *   feature tree.
 * Layer 3 (L3): Supergit — append-only decision ledger on a real git repo,
 *   with typed artifacts, causal links, forward dependency pointers and a
 *   step index.
 */

// ---------------------------------------------------------------------------
// Feature encoding (Phase A)
// ---------------------------------------------------------------------------

export interface FeatureExport {
  /** Implementation file (workspace-relative, e.g. "src/codec.ts"). */
  file: string;
  /** Exported symbol the rest of the system wires against. */
  symbol: string;
}

export interface FeatureNode {
  /** Feature code, e.g. "F1", "F2.1". Doubles as the tree address. */
  id: string;
  name: string;
  /** What the feature actually does — used to derive edge cases and tests. */
  description: string;
  /** Parent feature id, null for roots. */
  parentId: string | null;
  /** Feature ids this feature depends on (build order + blast radius). */
  deps: string[];
  /** Implementation files this feature OWNS. Bounded repair may only touch these. */
  files: string[];
  /** Frozen test file for this feature (workspace-relative). */
  testFile: string;
  /** Edge cases the IR must capture, derived from the feature's function. */
  edgeCases: string[];
  /** Wiring contract: symbols that must exist for dependents. */
  exports: FeatureExport[];
  /** Environment variables the feature reads, if any. */
  envVars: string[];
  /**
   * Interface stubs — the feature's header files. Compilable TS at the
   * feature's own file paths: exact public signatures, bodies that throw.
   * Both the frozen suites (via the consistency gate) and the implementation
   * conform to these, which is what keeps cross-feature contracts consistent.
   */
  stubs: GeneratedFile[];
}

export interface FeatureSpec {
  title: string;
  prompt: string;
  features: FeatureNode[];
}

// ---------------------------------------------------------------------------
// IR artifact (Phase B)
// ---------------------------------------------------------------------------

export interface IRTestCase {
  featureId: string;
  name: string;
  kind: 'behavior' | 'edge' | 'integration';
}

export interface IRManifest {
  version: 1;
  title: string;
  prompt: string;
  features: FeatureNode[];
  cases: IRTestCase[];
  /** sha256 of each frozen test file — tamper detection before build & RHA. */
  freezeHashes: Record<string, string>;
  frozenAt: string | null;
}

// ---------------------------------------------------------------------------
// Supergit ledger (L3)
// ---------------------------------------------------------------------------

export type LedgerNodeType =
  | 'genesis'
  | 'decision' // a pipeline decision (feature encoding, freeze, escalation)
  | 'spec'     // feature spec artifact
  | 'test'     // frozen IR test artifact
  | 'code'     // implementation artifact
  | 'result'   // verification result (test run / detector sweep)
  | 'error'    // localized error node
  | 'repair'   // bounded repair applied
  | 'edge';    // forward dependency pointer (from -> to), append-only

export interface LedgerRow {
  step: number;
  id: string;
  type: LedgerNodeType;
  featureId: string | null;
  /** Tree parent (structural position in the derivation tree). */
  parentId: string | null;
  /** Backward causal link: the node that caused this one. */
  causeId: string | null;
  /** Forward pointer endpoints — only used by 'edge' rows. */
  edgeFrom: string | null;
  edgeTo: string | null;
  artifactPath: string | null;
  bugClass: string | null;
  status: 'pass' | 'fail' | 'open' | 'healed' | 'info' | null;
  summary: string;
  ts: string;
}

// ---------------------------------------------------------------------------
// Verification / taxonomy (L2 oracle)
// ---------------------------------------------------------------------------

/** Canonical taxonomy of mechanical AI-induced bug classes (V1 set). */
export type BugClass =
  | 'syntax'
  | 'unresolved-import'
  | 'undefined-symbol'
  | 'type-mismatch'
  | 'unwired-export'
  | 'test-orphan'
  | 'todo-stub'
  | 'env-var-unset'
  | 'test-failure'; // idiosyncratic: behavior diverges from the frozen IR

export interface Finding {
  bugClass: BugClass;
  file: string;
  line: number | null;
  message: string;
  featureId: string | null;
  /** Test case name for test-failure findings. */
  testName?: string;
}

export interface FeatureTestResult {
  featureId: string;
  passed: number;
  failed: number;
  failures: { name: string; message: string }[];
  durationMs: number;
}

// ---------------------------------------------------------------------------
// Pipeline job state
// ---------------------------------------------------------------------------

export type JobPhase =
  | 'created'
  | 'encoding'      // Phase A: feature encoding
  | 'generating-ir' // Phase B: IR/test generation
  | 'awaiting-ir-approval'
  | 'building'      // Phase C: implementation + real-time authentication
  | 'awaiting-build-approval'
  | 'healing'       // Phase D: RHA (automatic)
  | 'complete'
  | 'failed';

export interface RepairEpisode {
  episode: number;
  featureId: string;
  bugClass: BugClass;
  attempt: number;
  outcome: 'healed' | 'escalated' | 'failed';
  parentRecheck: 'pass' | 'fail' | 'n/a';
  summary: string;
}

/**
 * One entry per feature node still failing when RHA stops — the "surface to
 * user" document. Rendered in the UI, written to .supergit/escalation.md
 * (so it travels in the export), and recorded in the ledger.
 */
export interface EscalationEntry {
  featureId: string;
  featureName: string;
  bugClass: BugClass;
  /** Bounded repair attempts spent on this node before stopping. */
  attempts: number;
  findings: Finding[];
  /**
   * True when non-runtime findings (tsc/taxonomy) point INTO the frozen IR:
   * the suite itself doesn't hold against the declared interfaces. That is a
   * contract problem — unhealable by code repair, by design.
   */
  frozenContractFindings: boolean;
  /** Suspected cross-feature contract skew (green dependencies named). */
  suspectedContractSkew: { withFeatures: string[]; evidence: string } | null;
  /** Ledger trail of the node's last error (causal lineage). */
  ledgerTrail: string[];
  recommendation: string;
}

export interface JobReport {
  totalTests: number;
  passed: number;
  failed: number;
  episodes: RepairEpisode[];
  filesTouchedByRha: string[];
  wholeArtifactRegenerated: false; // structurally impossible; asserted in report
  ledgerRows: number;
  commits: number;
  escalations: EscalationEntry[];
}

/** Token expenditure of a single LLM call. */
export interface LlmCallRecord {
  ts: string;
  op: 'encode' | 'ir' | 'build' | 'repair';
  featureId: string | null;
  model: string;
  ms: number;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
}

export type UsageSink = (record: LlmCallRecord) => void;

export interface JobEvent {
  seq: number;
  ts: string;
  kind: string;
  data: Record<string, unknown>;
}

export interface JobState {
  id: string;
  title: string;
  prompt: string;
  phase: JobPhase;
  createdAt: string;
  workspaceDir: string;
  spec: FeatureSpec | null;
  manifest: IRManifest | null;
  buildResults: FeatureTestResult[];
  report: JobReport | null;
  error: string | null;
  events: JobEvent[];
  llmUsage: LlmCallRecord[];
}

// ---------------------------------------------------------------------------
// LLM boundary
// ---------------------------------------------------------------------------

export interface GeneratedFile {
  path: string;
  content: string;
}

export interface LlmClient {
  /** Phase A: prompt -> feature-coded spec. */
  encodeFeatures(prompt: string): Promise<FeatureSpec>;
  /**
   * Phase B: feature spec + interface stubs -> vitest test file content
   * (strict isolation from implementation; stubs are headers, not impl).
   * `feedback` carries consistency-gate diagnostics on a retry.
   */
  generateTests(spec: FeatureSpec, feature: FeatureNode, feedback?: string): Promise<string>;
  /** Phase C: frozen tests + spec -> implementation files for ONE feature. */
  generateImplementation(
    spec: FeatureSpec,
    feature: FeatureNode,
    frozenTest: string,
    dependencyContext: GeneratedFile[],
  ): Promise<GeneratedFile[]>;
  /** Phase D: bounded repair for one error node. */
  repair(input: RepairInput): Promise<GeneratedFile[]>;
}

export interface RepairInput {
  spec: FeatureSpec;
  feature: FeatureNode;
  findings: Finding[];
  /** Same-bug-class findings elsewhere in the tree (generalization context). */
  parallelInstances: Finding[];
  frozenTest: string;
  ownedFiles: GeneratedFile[];
  dependencyContext: GeneratedFile[];
  failureOutput: string;
  attempt: number;
  /** Ledger lineage lines for the target node (decision trail context). */
  lineage: string[];
}
