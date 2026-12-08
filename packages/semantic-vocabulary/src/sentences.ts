import type { FamilyId, StrategyId } from "./canonical.js"

type Definition = {
  readonly id: string
  readonly term: string
  readonly pattern: string
  readonly role: "context" | "stimulus" | "outcome"
  readonly meaning: string
  readonly familyHints: readonly FamilyId[]
  readonly strategyHints: readonly StrategyId[]
  readonly clarification: string
}

// The only initial user-facing choice: select one of these patterns.
// Hints are not resolved decisions and never select an operator.
export const sentenceRegistry = [
  {
    "id": "arrives",
    "term": "arrives",
    "pattern": "When [event] arrives",
    "role": "stimulus",
    "meaning": "A domain event occurs at a point in time.",
    "familyHints": [],
    "strategyHints": [],
    "clarification": "Arrival alone does not determine source creation or downstream policy."
  },
  {
    "id": "emits",
    "term": "emits",
    "pattern": "Then [source] emits [value]",
    "role": "outcome",
    "meaning": "A named source produces a value notification.",
    "familyHints": [],
    "strategyHints": [],
    "clarification": "Value identity, order and time require context."
  },
  {
    "id": "isActive",
    "term": "is active",
    "pattern": "Given [process] is active",
    "role": "context",
    "meaning": "The named process is connected and has not terminated or disconnected.",
    "familyHints": [
      "LIF",
      "OBS"
    ],
    "strategyHints": [],
    "clarification": "Describe the process and the relevant connection."
  },
  {
    "id": "whileActive",
    "term": "while active",
    "pattern": "Then [event] is ignored while [process] is active",
    "role": "outcome",
    "meaning": "The event does not initiate new work during the active lifetime of the named process.",
    "familyHints": [
      "CON",
      "LIF",
      "VAL"
    ],
    "strategyHints": [
      "CON.Ignore",
      "VAL.Select"
    ],
    "clarification": "Concurrency requires evidence that the event triggers the same work; gating is another possibility."
  },
  {
    "id": "supersedes",
    "term": "supersedes",
    "pattern": "Then [new process] supersedes [previous process]",
    "role": "outcome",
    "meaning": "New work replaces previous work in relevance.",
    "familyHints": [
      "CON"
    ],
    "strategyHints": [
      "CON.Latest"
    ],
    "clarification": "Clarify whether replacement means unsubscribe, result suppression or external cancellation."
  },
  {
    "id": "waitsUntil",
    "term": "waits until",
    "pattern": "Then [process] waits until [condition]",
    "role": "outcome",
    "meaning": "The process does not start or proceed until the named condition is satisfied.",
    "familyHints": [
      "CON",
      "LIF",
      "TIM",
      "COO"
    ],
    "strategyHints": [
      "CON.Queue",
      "TIM.Delay",
      "LIF.Skip"
    ],
    "clarification": "Waiting, delaying values, and discarding values until a condition differ."
  },
  {
    "id": "overlaps",
    "term": "overlaps",
    "pattern": "Then [process A] overlaps [process B]",
    "role": "outcome",
    "meaning": "The two named processes may be active during intersecting time intervals.",
    "familyHints": [
      "CON",
      "COO"
    ],
    "strategyHints": [
      "CON.Overlap",
      "COO.Concurrent"
    ],
    "clarification": "Identify whether processes are inner work or independent input sources, and any capacity bound."
  },
  {
    "id": "isIgnored",
    "term": "is ignored",
    "pattern": "Then [event] is ignored",
    "role": "outcome",
    "meaning": "The named event has no specified downstream effect in the given context.",
    "familyHints": [
      "CON",
      "VAL",
      "LIF"
    ],
    "strategyHints": [
      "CON.Ignore",
      "VAL.Select",
      "LIF.Skip"
    ],
    "clarification": "The context determines whether admission, filtering or another suppression policy is required."
  },
  {
    "id": "silenceElapses",
    "term": "silence elapses",
    "pattern": "When [duration] of silence elapses",
    "role": "stimulus",
    "meaning": "The specified duration passes with no event on the relevant source.",
    "familyHints": [
      "TIM"
    ],
    "strategyHints": [
      "TIM.Quiet"
    ],
    "clarification": "Specify source, clock, duration units and expected release; silence alone does not imply debounce."
  },
  {
    "id": "completes",
    "term": "completes",
    "pattern": "When [process] completes",
    "role": "stimulus",
    "meaning": "The named process successfully terminates.",
    "familyHints": [
      "LIF",
      "OBS",
      "PRO"
    ],
    "strategyHints": [],
    "clarification": "Completion is not unsubscription; further behavior requires a separate requirement."
  },
  {
    "id": "fails",
    "term": "fails",
    "pattern": "When [process] fails",
    "role": "stimulus",
    "meaning": "The named process terminates with an error.",
    "familyHints": [
      "ERR",
      "OBS",
      "PRO"
    ],
    "strategyHints": [],
    "clarification": "Failure alone does not specify recovery or propagation."
  },
  {
    "id": "remembers",
    "term": "remembers",
    "pattern": "Then [state] remembers [information]",
    "role": "outcome",
    "meaning": "The named information is retained in the specified state across events.",
    "familyHints": [
      "VAL",
      "SHR"
    ],
    "strategyHints": [
      "VAL.Accumulate",
      "SHR.Current",
      "SHR.Replay"
    ],
    "clarification": "Specify update rule, initial state, retention and sharing independently."
  },
  {
    "id": "shares",
    "term": "shares",
    "pattern": "Then [consumer] shares [execution] with [other consumer]",
    "role": "outcome",
    "meaning": "The named consumers participate in a common execution.",
    "familyHints": [
      "SHR"
    ],
    "strategyHints": [
      "SHR.Live",
      "SHR.Connection",
      "SHR.Replay"
    ],
    "clarification": "Specify connection ownership, replay and reset; sharing does not imply retention."
  }
] as const satisfies readonly Definition[]

export type SentenceDefinition = typeof sentenceRegistry[number]
export type SentenceId = SentenceDefinition["id"]
export type ReactiveTerm = SentenceDefinition["term"]
export type PatternOf<I extends SentenceId> = Extract<SentenceDefinition, { id: I }>["pattern"]

export type Placeholder<P extends string> =
  P extends `${string}[${infer Key}]${infer Rest}`
    ? Key | Placeholder<Rest>
    : never
export type SentenceValues<I extends SentenceId> =
  Readonly<Record<Placeholder<PatternOf<I>>, string>>

export const getPlaceholders = (pattern: string): readonly string[] =>
  [...pattern.matchAll(/\[([^\]]+)\]/g)].map(match => match[1]!)

export const listSentencePatterns = () =>
  sentenceRegistry.map(({ id, pattern }) => ({ id, pattern }))

export type SentenceDiagnostic = {
  readonly code: "unknown-pattern" | "invalid-values" | "missing-value" | "invalid-value" | "unexpected-value"
  readonly field?: string
  readonly message: string
}

export type IntentionSentence = {
  readonly sentenceId: SentenceId
  readonly role: SentenceDefinition["role"]
  readonly values: Readonly<Record<string, string>>
  readonly text: string
}

export type SentenceResult =
  | { readonly kind: "instantiated"; readonly sentence: IntentionSentence }
  | { readonly kind: "invalid"; readonly diagnostics: readonly SentenceDiagnostic[] }

// Runtime boundary for user/LLM input. Reject missing/extra fields and
// line injection; substitute once, never reinterpret business text as syntax.
export const instantiateSentence = (id: string, raw: unknown): SentenceResult => {
  const definition = sentenceRegistry.find(entry => entry.id === id)
  if (!definition)
    return { kind: "invalid", diagnostics: [{ code: "unknown-pattern", message: "Unknown sentence pattern: " + id }] }
  if (typeof raw !== "object" || raw === null || Array.isArray(raw))
    return { kind: "invalid", diagnostics: [{ code: "invalid-values", message: "Expected a placeholder record." }] }

  const input = raw as Record<string, unknown>
  const fields = getPlaceholders(definition.pattern)
  const diagnostics: SentenceDiagnostic[] = []
  const entries: [string, string][] = []
  for (const field of fields) {
    if (!Object.hasOwn(input, field)) {
      diagnostics.push({ code: "missing-value", field, message: "Missing placeholder: " + field })
      continue
    }
    const value = input[field]
    if (typeof value !== "string" || !value.trim() || /[\u0000-\u001f\u007f\u2028\u2029\[\]]/u.test(value)) {
      diagnostics.push({ code: "invalid-value", field, message: "Use non-empty single-line business text without brackets." })
      continue
    }
    entries.push([field, value.trim()])
  }
  for (const field of Object.keys(input))
    if (!fields.includes(field))
      diagnostics.push({ code: "unexpected-value", field, message: "Unexpected placeholder: " + field })

  if (diagnostics.length) return { kind: "invalid", diagnostics }
  const values = Object.fromEntries(entries)
  const text = definition.pattern.replace(/\[([^\]]+)\]/g, (_, key: string) => values[key]!)
  return { kind: "instantiated", sentence: { sentenceId: definition.id, role: definition.role, values, text } }
}

// Compile-time convenience for known IDs; runtime validation remains mandatory.
export const parameterizeSentence = <I extends SentenceId>(
  id: I, values: SentenceValues<NoInfer<I>>
): SentenceResult => instantiateSentence(id, values)
