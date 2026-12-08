# Knowledge Base

The RxJS Agent integrates previous investigations instead of recreating them. The role assignments below are intended integration boundaries; they do not assert that every repository already supplies a production-ready API.

| Project | Role in the Agent |
| --- | --- |
| [rxjs-behavioral-language](https://github.com/hansschenker/rxjs-behavioral-language) | Reactive BDD, Gherkin semantics, behavioral AST, evidence, registry, Pipeline Plan and traceability; conceptual source |
| [rxjs-bdd](https://github.com/hansschenker/rxjs-bdd) | Behavioral input language and specification patterns |
| [rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary) | Canonical Topology, Family, Strategy, Parameterization |
| [rxjs-tdt](https://github.com/hansschenker/rxjs-tdt) | Typed structural reasoning |
| [rxjs-type-notation](https://github.com/hansschenker/rxjs-type-notation) | Cω type vocabulary |
| [rxjs-55-strategies](https://github.com/hansschenker/rxjs-55-strategies) | Strategy selection and operator profiles |
| [rxjs-topology-policy](https://github.com/hansschenker/rxjs-topology-policy) | Policy relationships and crosswalk |
| [rxjs-semantic-topology](https://github.com/hansschenker/rxjs-semantic-topology) | Semantic Knowledge Graph and curated inference rules |
| [rxjs-operator-behavior-set-notation](https://github.com/hansschenker/rxjs-operator-behavior-set-notation) | Operator behavior contracts |
| [rxjs-operator-mealy-tuples](https://github.com/hansschenker/rxjs-operator-mealy-tuples) | State transitions and action policies |
| [rxjs-ltl](https://github.com/hansschenker/rxjs-ltl) | Temporal obligations |
| [rxjs-mealy-to-testcase](https://github.com/hansschenker/rxjs-mealy-to-testcase) | Behavioral test derivation |
| [rxjs-spa](https://github.com/hansschenker/rxjs-spa) | Potential application execution and UI integration |
| [rxjs-from-first-principles](https://github.com/hansschenker/rxjs-from-first-principles) | Conceptual foundation and teaching methodology |

## Initial knowledge versions

- RxJS: 7.8.2.
- Vocabulary: [version 1.0 commit b3bf982](https://github.com/hansschenker/rxjs-vocabulary/tree/b3bf982dd375bf14e684d2f0c6307a3de7bcb695).
- Semantic Topology: [prototype 0.1.0 commit 39930c3](https://github.com/hansschenker/rxjs-semantic-topology/tree/39930c3eaf4335890c5404d6af717c7f13671049).

The Agent should keep source version, retrieved record IDs, selected rules, assumptions and verification evidence in each derivation. The RST prototype covers the canonical vocabularies and 114 imported operator profiles, but its curated inference variants are only a starting point. Graph integrity and candidate tests are distinct from RxJS runtime verification.

For future integrations, check repository interfaces and maturity before adopting dependencies. No code from other repositories is vendored in this initial version.
