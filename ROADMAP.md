# RxJS Agent — Development Roadmap

The project will progress through small, independently testable milestones. These are development goals, not delivery promises.

| Milestone | Status at inception | Result |
| --- | --- | --- |
| M00 — Agent vision | Documented | Architecture, scope, responsibilities and example |
| M01 — Canonical vocabulary | Existing foundation | 10 Topologies, 11 Families, 55 Strategies, 15 Parameterization categories |
| M02 — Semantic Topology | Existing prototype | Versioned graph, candidate rules and integrity checks |
| M03 — Reactive BDD | Planned integration | Defined input subset, scenario IDs, normalized requirements |
| M04 — BDD semantic translator | Planned | Traceable reactive intention model and ambiguity report |
| M05 — Pipeline reasoning engine | Planned | Knowledge-guided typed composition and explicit connection plan |
| M06 — Verification engine | Planned | Independent acceptance obligations, typecheck and executable tests |
| M07 — Integrated RxJS Agent | Planned | BDD in, reviewed candidate workflow and evidence out |

## M00 — Establish the vision

Acceptance: README, architecture, roadmap, knowledge-base map, contributor attribution and an illustrative end-to-end derivation committed to the repository. No running agent is implied.

## M01 — Reuse the four vocabularies

Use [rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary) as the canonical terminology. Pin a known version/commit and verify all four counts and stable identifiers in the integration.

Acceptance: no competing taxonomy; version and provenance available in every generated design.

## M02 — Connect the Knowledge Graph

Use the [Semantic Topology prototype](https://github.com/hansschenker/rxjs-semantic-topology/tree/39930c3eaf4335890c5404d6af717c7f13671049) as the starting point. Improve variant coverage and machine-readable parameter and type constraints as needed.

Acceptance: validated references, explainable candidate selection, explicit unknown/incompatible outcomes; no inference beyond supported rules without additional source verification.

## M03 — Reactive BDD language

Define a small standard Gherkin-compatible subset and precise handling of events, state, time, concurrency and lifecycle. Reuse prior BDD work; do not require the business user to learn RxJS terminology. Consider a While extension only after the standard subset works.

Acceptance: parse and preserve scenarios and clause IDs; report conflicting or ambiguous requirements; reject unsupported syntax explicitly.

## M04 — Semantic translation

Build the mapping from BDD clauses to a typed reactive intention model. Use LLM analysis for natural language, explicit schema validation for the result, and user review for material business-policy decisions.

Acceptance: each intention traces to requirements or approved assumptions; no silent invention of source, effect, error or sharing policies.

## M05 — Pipeline reasoning and construction

Retrieve candidates from RST, select parameterization, check ports and compose the workflow. Initially support a bounded set of operators and structural patterns. Produce a typed design and class-free functional TypeScript with explicit domain adapters.

Acceptance: versioned derivation trace; known ambiguity is reported; typecheck succeeds; emitted code uses the specified RxJS version.

## M06 — Verification

Derive acceptance tests from original BDD, separately from implementation generation. Use virtual time, emission/subscription assertions, cancellation and sharing tests. Include counterexamples and negative scenarios.

Acceptance: each supported requirement has executable evidence; deliberate mutations (e.g. switchMap → mergeMap, or removing refCount) fail the relevant tests; missing evidence is explicitly reported.

## M07 — Integrated Agent

Integrate the translation, graph retrieval, candidate selection, composition, verification and bounded repair loop into a CLI or tool-oriented Agent. The interface can evolve after the vertical slice works.

Acceptance: user submits BDD and domain adapters, receives a traceable candidate implementation plus executed verification report or clear unresolved/failure report. No real business effects executed without approval.

## First vertical slice — Live Search

Start with one small scenario family rather than all 55 strategies. The slice needs TIM.Quiet, CON.Latest, SHR.Replay and SHR.Connection, plus source, projection and sink roles. It also needs explicit policy choices for failure, teardown and retention.

Suggested implementation order: BDD scenarios and independent test obligations; normalized model; graph lookup; code generation; typecheck and marble/subscription tests; integration and mutation tests.

A working, reproducible vertical slice is the milestone before broadening the strategy coverage. A running agent and behavioral tests are not included in this initial documentation commit.
