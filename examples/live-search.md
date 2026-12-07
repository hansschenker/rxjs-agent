# Worked example — Live Search

Illustrative design, not an executed Agent result. Target RxJS 7.8.2.

## 1. Business specification

```gherkin
Feature: Live Search

  Scenario: Wait for the query to settle
    Given a consumer is connected to the search workflow
    When the user changes the query
    And no further change occurs for 300 milliseconds
    Then execute a search for the latest query

  Scenario: Replace obsolete work
    Given a search is active
    When a newer query becomes eligible for searching
    Then disconnect the previous search
    And execute the newer search
    And do not forward subsequent results from the disconnected search

  Scenario: Share and retain results
    Given a search workflow is active
    When a second consumer connects
    Then both consumers share the same upstream execution
    And the new consumer receives the latest available result if one exists

  Scenario: Close the active workflow
    Given at least one consumer is connected to an active workflow
    When the last consumer disconnects
    Then disconnect the upstream workflow
    And release its owned resources
```

These are conventional Given/When/Then scenarios; no custom While syntax is required.

## 2. Interpretation and traceable derivation

| Business intention | Topology | Strategy | Parameterization | Realization |
| --- | --- | --- | --- | --- |
| Query events enter | 0 → 1 | Source adapter (API boundary) | src$ | fromEvent |
| Extract query string | 1 → 1 | VAL.Project | fn | map |
| Wait 300 ms of quiet | 1 → 1 | TIM.Quiet | dt = 300ms | debounceTime(300) |
| Replace obsolete search | 1 → 1, dynamic expansion + flattening | CON.Latest | sel = search | switchMap(search) |
| Share current execution and replay latest result | 1 → N at runtime | SHR.Replay + SHR.Live | n = 1 | shareReplay |
| Release active workflow on last disconnect | 1 → N at runtime | SHR.Connection + SHR.Reset | conn = refCount | refCount: true |
| Display results | 1 → 0 | Sink (API boundary) | render | subscribe |

The user describes behavior without selecting operators. Production and Consumption are explicit API-boundary roles, not invented strategy families. Runtime distribution is not multiple Observable return values.

## 3. Candidate pipeline

```ts
import {
  Observable,
  debounceTime,
  fromEvent,
  map,
  shareReplay,
  switchMap
} from 'rxjs';

type SearchResult = Readonly<{ id: string; title: string }>;

type Search = (
  query: string
) => Observable<readonly SearchResult[]>;

const createResults = (input: HTMLInputElement, search: Search) =>
  fromEvent(input, 'input').pipe(
    map(() => input.value),
    debounceTime(300),
    switchMap(query => search(query)),
    shareReplay({ bufferSize: 1, refCount: true })
  );
```

Application composition supplies input, search and render. One call to createResults establishes the description to be shared by multiple observers.

```ts
const results$ = createResults(input, search);
const connection = results$.subscribe(render);

// Later, when this consumer is removed:
connection.unsubscribe();
```

No actual search is executed by this document. Execution begins when a consumer connects. A new query only replaces a running search when the query passes debounceTime; cancellation on every keystroke would require a different design.

## 4. Assumptions and unresolved business choices

- Does the business require physical cancellation of a request, or only that obsolete values no longer reach consumers? The search adapter must implement teardown to abort external work.
- Should empty or repeated queries be searched? No filtering or deduplication is assumed.
- Should errors end the shared workflow or be represented as recoverable domain results? The candidate has no recovery operator and propagates errors.
- Should cached results survive the last disconnect? The candidate's active shareReplay connection resets when refCount reaches zero, resets on error, and retains successful completion. A different retention policy may be needed.
- Should results from the previous query remain visible while a newer search is active? The candidate retains and replays the last result until another arrives.
- Should there be an initial query before any input event? The candidate has none.
- Are sources finite? The DOM event source normally stays active until teardown; finite-source completion can flush pending debounce values and allow an active inner to complete.

The Agent should obtain agreement on material choices or label the candidate as conditional on explicit assumptions.

## 5. Independent verification obligations

| Requirement | Proposed evidence |
| --- | --- |
| Wait 300ms after the last query change | Virtual-time test with successive inputs and no premature search subscription |
| Replace previous search when new query becomes eligible | Assert inner subscription intervals and absence of obsolete subsequent emissions |
| Stop physical work if required | Cancellation-aware fake adapter with teardown assertion |
| Share upstream | Two overlapping consumers, exactly one source connection and one search per eligible query |
| Retain latest available result | Late overlapping consumer receives one retained result, then live results |
| Disconnect active upstream on last unsubscribe | Assert no upstream or active inner subscription after final disconnect |
| Reset or retain according to policy | Reconnect after zero consumers; independently check error and completion cases |

Use RxJS TestScheduler with injected controllable inputs and search Observables, and separate producer teardown tests. Include negative cases: a stale search must not emit after replacement, a single departing consumer must not close a workflow with another active consumer, and removing refCount must violate the final-disconnect test.

The obligations are derived from the BDD, not inferred from the code. They are **not executed tests** in this documentation version.

## 6. Agent output contract

For a real run, return:
1. BDD with stable scenario and requirement IDs.
2. Normalized reactive intentions and unresolved business choices.
3. TDT topology, strategy/parameter derivation and pinned knowledge references.
4. Typed candidate implementation and external dependencies.
5. Independently derived acceptance obligations and executed verification results.
6. Explicit status: accepted within verified scope, candidate requiring review, or failed/unresolved.

Only a verified and reviewed candidate should be described as satisfying the approved specification within its tested scope.
