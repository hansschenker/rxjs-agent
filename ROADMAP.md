# RxJS Agent — Development Roadmap

The authoritative architecture, decisions, milestone objectives and acceptance criteria are maintained in [rxjs-construction-engine-plan](https://github.com/hansschenker/rxjs-construction-engine-plan). This repository contains the implementation.

The original roadmap is preserved in Git history; the current M01–M09 numbering supersedes it.

| Milestone | Component | Scope |
| --- | --- | --- |
| M01 | Semantic Vocabulary | Canonical registry and 13 Reactive Gherkin intention sentences; starter implementation |
| M02 | Semantic Grammar | Composition, Reactive BDD discovery and ambiguity diagnostics |
| M03 | RIL | Typed behavioral AST, standard Gherkin import/rendering |
| M04 | RIM | Evidence-backed resolution and provenance |
| M05 | Construction Vocabulary | Admissible realization registry |
| M06 | Construction Grammar | Valid compositions and Pipeline Plan |
| M07 | Construction Engine | Lazy, traceable RxJS realization |
| M08 | Verification Engine | Cucumber integration, TestScheduler, behavioral obligations |
| M09 | Agent | Integrated interactive sentence selector, explanation and verification |

[M01 specification and usage](docs/milestones/m01-semantic-vocabulary.md). M02–M09 remain planned; the starter concurrency parameter schemas do not cover every strategy.

Integrate progressively through milestone branches and reviewed pull requests. Start with a minimal end-to-end vertical slice before broadening support.
