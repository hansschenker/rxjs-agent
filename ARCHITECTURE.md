# RxJS Agent — Architecture

> From Business Intention to Verified Reactive Computation

Design proposal · Target RxJS 7.8.2 · Created by Hans Schenker with OpenAI ChatGPT (GPT-6.2).

## 1. The Agent is a reasoning system

The Agent translates a business specification into a candidate reactive workflow, with explicit semantic justification and verification evidence. It must not treat the LLM's confidence as evidence of correctness.

```mermaid
flowchart LR
  B["BDD specification"] --> N["Normalize intentions"]
  N --> D["Typed design"]
  D --> C["Compose pipeline"]
  C --> I["Candidate implementation"]
  K[("Versioned RST knowledge graph")] <--> D
  K <--> C
  B --> O["Independent obligations"]
  I --> V["Verifier"]
  O --> V
  V -->|"evidence or counterexample"| R["Review / refine"]
  R --> N
```

| Stage | Input | Output |
| --- | --- | --- |
| 1. Interpret | BDD scenarios and domain context | Normalized requirements, source spans, ambiguities |
| 2. Model | Requirements and domain types | Reactive intentions, source/sink roles, topology, policies |
| 3. Reason | Intentions + versioned knowledge | Candidate strategies and realizations with rationale |
| 4. Compose | Candidate realizations + type and lifecycle constraints | Pipeline graph and candidate TypeScript |
| 5. Specify tests | Original BDD and approved clarifications | Independent acceptance obligations |
| 6. Verify | Candidate code, obligations and environment | Typecheck, execution traces, failures and evidence |
| 7. Review | Evidence and unresolved decisions | Accepted design or bounded refinement request |

The BDD-to-obligation branch is separate from code construction: otherwise a test generator might simply reproduce mistakes in the generated implementation. Independence of derivation helps but does not guarantee that the tests adequately capture the business requirements.

## 2. BDD is the business input language

Use standard Gherkin syntax unchanged. RIL has a controlled user-facing representation: the 13 predefined Reactive Gherkin sentence patterns from M01. The user selects a pattern and fills its placeholders. Reactive meanings are attached to fixed phrases, not new Gherkin keywords. A typed behavioral AST, standard parser adapter and Cucumber verification are later milestones. See the [authoritative project plan](https://github.com/hansschenker/rxjs-agent-plan) and [M01](docs/milestones/m01-semantic-vocabulary.md).

| BDD | Interpretation |
| --- | --- |
| Given | Preconditions, domain state, existing connections |
| When | Event or change, with timing/order constraints where applicable |
| Then | Expected output, effect, transition or connection action |
| And / But | Additional conditions or obligations in their preceding clause's role |

Do not assume that all Given clauses are state values, or that all When clauses are source next notifications. Some describe subscription, completion, errors, timers or external effects.

Scenarios are examples and constraints, not generally a complete behavioral specification. The Agent must surface missing choices, conflicts and unclear ordering.

## 3. The intermediate reactive intention model

Normalize the business language before selecting operators. A proposed model is:

```ts
type Requirement = {
  id: string;
  scenario: string;
  text: string;
};

type ReactiveIntention = {
  id: string;
  requirementIds: readonly string[];
  phase: 'production' | 'transformation' | 'consumption';
  topology: string;
  family?: string;
  strategy?: string;
  parameters: Readonly<Record<string, unknown>>;
};

type Design = {
  requirements: readonly Requirement[];
  intentions: readonly ReactiveIntention[];
  connections: readonly {
    from: string;
    to: string;
    role: 'value' | 'control' | 'feedback';
  }[];
  assumptions: readonly string[];
  unresolved: readonly string[];
};
```

This is an illustrative design, not an implemented parser or a validated schema. Production and Consumption can be modeled as boundary roles without inventing a new Family or Strategy.

The final schema must distinguish required, optional and selected parameters, parameter types and provenance, domain type variables, explicit control ports, connection ownership, effect dependencies and candidate-specific constraints.

## 4. Semantic reasoning

Follow canonical identifiers from [rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary), and retrieve version-pinned evidence from [rxjs-semantic-topology](https://github.com/hansschenker/rxjs-semantic-topology).

```text
Business intention
  → Topology
  → Family
  → Strategy
  → Parameterization
  → Implementation candidates
  → Composition
  → Connection plan
```

A strategy can have multiple realizations. For example BND.Count may yield bufferCount or windowCount depending on the required output shape. CON.Latest may yield switchMap for a projection or switchAll for an already higher-order source.

The graph is a candidate selector, not a proof engine. A missing rule is unresolved rather than impossible. Type compatibility is necessary but insufficient: verify time, cancellation, source completion, sharing, error propagation, reentrancy and memory bounds.

## 5. Construct and verify the workflow

The generator should prefer functional TypeScript with no classes in domain/application code. Keep source adapters, pure value transformations, state accumulation, connection policies and effects explicit. Use RxJS 7.8.2 and verify exact API signatures.

Required artifacts for a candidate:
- Original BDD, normalized intentions, unresolved choices and approved assumptions.
- Typed pipeline topology and strategy-level derivation, with knowledge graph version.
- TypeScript implementation with explicit external dependencies and connection/teardown boundary.
- Acceptance obligations independently traced to original BDD clauses.
- Typechecking, RxJS TestScheduler emission/subscription assertions, and producer teardown tests where applicable.
- A report identifying passed, failed, not run and unresolved obligations.

The verifier must not claim success for tests it did not execute. It must distinguish Observable unsubscription from physical cancellation of external work, and distinguish absence of observed counterexamples from proof.

## 6. Integration and execution boundaries

The Agent can propose and verify code in an isolated environment. Generated business effects (HTTP requests, persistence, rendering, external actions) are represented by explicit adapters and stubbed during tests. Executing a real deployment or business action requires separate authorization. A proposed or typechecked pipeline is a description, not a connected execution.

The first vertical slice is [Live Search](examples/live-search.md). The development sequence is in [ROADMAP.md](ROADMAP.md).
