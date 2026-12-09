# RxJS Construction Engine

### From Business Intention to Verified Reactive Computation

Created by **Hans Schenker with the help of OpenAI ChatGPT (GPT-6.2, referred to as Astra in our collaboration)**.

**Vision and development roadmap · 7 December 2026 · Target: RxJS 7.8.2**

## The ultimate idea

A business user describes a business case in BDD syntax. The RxJS Agent derives a typed RxJS pipeline from that specification with the help of the RxJS Knowledge Graph. The Agent also derives verification obligations from the original requirements.

The user specifies **what should happen**. The Agent reasons about **how it should happen**. RxJS executes the resulting reactive workflow.

```mermaid
flowchart TD
  U["Business user · intention"] --> B["BDD · Given / When / Then"]
  B --> A["RxJS Agent · intention analysis"]
  A --> R["Semantic reasoning · select, specialize, compose"]
  K["RxJS Knowledge Graph · Semantic Topology"] <--> R
  R --> P["Typed pipeline construction"]
  B --> T["Independent test obligations"]
  P --> V["Verification · types, traces, invariants"]
  T --> V
  V -->|"pass within tested scope"| W["Validated workflow"]
  V -->|"fail or unresolved"| A
```

The Agent is more than a code generator: its purpose is explainable, knowledge-guided construction and verification. This repository contains the initial M01 Semantic Vocabulary implementation, **not a functioning autonomous agent**. The authoritative plan is [rxjs-agent-plan](https://github.com/hansschenker/rxjs-construction-engine-plan.git).

## Why this project exists

Since late 2023, our RxJS endeavour has also been an exercise in Human–LLM Collaborative Knowledge Engineering. Iterative exploration of RxJS operators led to First Principles Thinking, a canonical vocabulary, a semantic knowledge graph, and the idea of a reasoning agent.

The spontaneous idea of the RxJS Agent gives these investigations a shared purpose: transform business intention into a reactive computation using knowledge created with an LLM, structured for an LLM, usable by an LLM, and independently verifiable.

## The reasoning foundation

[RST — RxJS Semantic Topology](https://github.com/hansschenker/rxjs-semantic-topology) connects our canonical [RxJS Vocabulary](https://github.com/hansschenker/rxjs-vocabulary).

| Vocabulary | Meaning | Count |
| --- | --- | ---: |
| I. Topology | Structure | 10 |
| II. Family | Responsibility | 11 |
| III. Strategy | Behavior | 55 |
| IV. Parameterization | Specialization | 15 |

```text
⟨ Topology, Family, Strategy, Parameterization ⟩ ⇒ candidate implementations
```

The four vocabularies are connected by semantic relationships, constraints, behavioral contracts and composition rules. The result is a navigable reasoning foundation, not a guarantee that a match is unique or valid.

The prototype RST version 0.1.0 at [commit 39930c3](https://github.com/hansschenker/rxjs-semantic-topology/commit/39930c3eaf4335890c5404d6af717c7f13671049) contains 222 knowledge nodes, 683 relationships, 17 curated inference variants and five starter composition rules. Its structural and derivation checks are not full runtime verification.

## Separation of responsibilities

| Participant | Responsibility |
| --- | --- |
| Human | Describe and approve business intention |
| BDD | Specify expected behavior and acceptance criteria |
| Knowledge Graph | Provide explicit, versioned RxJS knowledge |
| LLM / Agent | Interpret, reason, derive and compose candidate workflows |
| Verification tools | Check types, behavior, lifecycle and acceptance criteria |
| RxJS | Execute the connected reactive computation |

## Three phases

| Phase | Topology | Intention |
| --- | --- | --- |
| Production | 0 → 1 | Establish source descriptions |
| Transformation | 1 → 1 (with extended topologies) | Shape values, structure and behavior |
| Consumption | 1 → 0 | Connect sinks and apply effects |

Keep value transformation, shape transformation and behavioral policies distinct. Explicitly distinguish cold descriptions, shared runtime connections, control ports and physical cancellation.

## Semantic Vocabulary

The business user selects one of 13 predefined Reactive Gherkin sentences and fills in its placeholders. The typed registry provides semantic hints linked to the pinned canonical vocabulary; it does not select operators. See the [M01 specification and user sentence template](docs/milestones/m01-semantic-vocabulary.md) and [checkout example](examples/checkout-intention.feature).

```sh
npm install
npm test
```

## Explore the design

- [Architecture](ARCHITECTURE.md) — stages, inputs, outputs, reasoning and verification boundaries.
- [Roadmap](ROADMAP.md) — incremental milestones with acceptance criteria and dependencies.
- [Live Search](examples/live-search.md) — an illustrative BDD-to-pipeline derivation.
- [Knowledge base](KNOWLEDGE.md) — existing projects and their roles.

## Guiding principles

- The business user need not name an RxJS operator.
- Business logic belongs to explicit domain functions; operators govern the reactive workflow.
- Use our canonical family-qualified strategy names.
- Describe first, connect explicitly; specify sharing, timing, cancellation and lifecycle.
- Derive tests from business requirements independently of candidate code.
- Never silently invent unresolved business requirements or declare correctness without evidence.
- Target RxJS 7.8.2; favor functional, class-free TypeScript and modern APIs.

## Contributors

- **Hans Schenker** — original Agent idea, RxJS architectural intuition, long-running First Principles investigation, teaching direction and iterative refinement.
- **OpenAI ChatGPT (GPT-6.2)** — AI-assisted architecture, knowledge synthesis, semantic reasoning design, example derivations, roadmap and verification design.

This is project-level contributor attribution, not an assertion that ChatGPT has a GitHub account.

---

**The human provides the intention.  
The Knowledge Graph provides the understanding.  
The Agent provides the reasoning.  
RxJS provides the execution.  
Verification provides the confidence.**
