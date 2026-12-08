# M01 — Semantic Vocabulary v0.1

The user chooses **one** predefined intention sentence and fills only its bracketed placeholders. Multiple sentences can later form scenarios. Gherkin syntax is unchanged; the fixed phrases carry reactive semantics. No custom parser, operator selector, or LLM is necessary to instantiate a sentence.

## User-facing Intention Sentence Template

- When [event] arrives
- Then [source] emits [value]
- Given [process] is active
- Then [event] is ignored while [process] is active
- Then [new process] supersedes [previous process]
- Then [process] waits until [condition]
- Then [process A] overlaps [process B]
- Then [event] is ignored
- When [duration] of silence elapses
- When [process] completes
- When [process] fails
- Then [state] remembers [information]
- Then [consumer] shares [execution] with [other consumer]

## Architecture

```mermaid
flowchart TD
  U["User selects a predefined sentence"] --> P["Parameterize placeholders with business text"]
  P --> V["M01 typed sentence registry and validation"]
  V -->|"valid"| I["IntentionSentence: ID, role, values, text"]
  V -->|"invalid"| D["Explicit diagnostics"]
  I --> M["M02 semantic grammar / M03 RIL / M04 RIM"]
  C["Pinned canonical vocabulary: 10 / 11 / 55 / 15"] --> M
```

The semantic registry records the fixed pattern, role, reactive term, semantic meaning, family/strategy hints and clarification notes. Hints are not resolved decisions. For example "supersedes" does not alone prove that external work must be aborted; "silence elapses" does not establish a release policy. Gherkin step text is not an operator lookup table.

Canonical source: [rxjs-vocabulary v1.0, pinned commit](https://github.com/hansschenker/rxjs-vocabulary/tree/b3bf982dd375bf14e684d2f0c6307a3de7bcb695). Reactive semantic inspiration: [rxjs-behavioral-language](https://github.com/hansschenker/rxjs-behavioral-language), credited to Hans Schenker and Microsoft 365 Copilot in that repository. The user-facing 13 patterns come from the Agent design discussion.

## Public API

```ts
import { listSentencePatterns, parameterizeSentence } from "@rxjs-agent/semantic-vocabulary"

const choices = listSentencePatterns()
const result = parameterizeSentence("arrives", {
  event: "checkout request"
})
// { kind: "instantiated", sentence: {
//     sentenceId: "arrives", role: "stimulus",
//     values: { event: "checkout request" },
//     text: "When checkout request arrives"
// } }
```

For untrusted input, use instantiateSentence(id, values). Only declared placeholders are accepted; empty text, non-string values, multiline/control characters and bracket characters are rejected. A typed result distinguishes instantiated sentences from diagnostics. Duration interpretation, business identity resolution and contextual compatibility are not checked at M01.

## Scope and verification

- The full canonical registry is present (10 topologies, 11 families, 55 strategies, 15 parameter categories); literal unions are derived.
- The four concurrency parameter contracts cover dynamic projection: required source and selector references; a positive integer overlap limit is optional only for overlap. Absence of a limit is not a resolved policy. Other strategy-specific schemas are deferred as capabilities expand.
- Test type relationships, all 13 templates, exact placeholder substitution, missing/extra values, invalid inputs, canonical references and the starter parameter contracts.
- No Observable is created or subscribed. No Cucumber or RxJS dependency is needed in this vocabulary package.
- The starter workspace uses TypeScript and Node's built-in test runner to avoid unnecessary initial dependencies; Vitest and TestScheduler are planned for later behavioral verification. A standard Gherkin parser and Cucumber adapter remain later milestones.

Run from the repository root with Node 22+:

```sh
npm install
npm test
```

## Next boundaries

M02 composes and validates contextual sentences and discovers missing policies. M03 builds a typed authored behavioral AST and uses the existing Gherkin parser for import/rendering of the supported subset. M04 resolves decisions with evidence. M08 adds Cucumber step definitions and virtual-time verification; M09 exposes the selector UI.

This is the first bounded M01 implementation, not an implementation of the whole Agent. The [project plan](https://github.com/hansschenker/rxjs-agent-plan) remains authoritative.
