import { test } from "node:test"
import assert from "node:assert/strict"
import {
  vocabularySource, topologies, families, strategies, parameterCategories,
  isStrategyOf, validateConcurrencyParameters, sentenceRegistry, getPlaceholders,
  listSentencePatterns, instantiateSentence, parameterizeSentence
} from "../dist/index.js"

test("pinned vocabulary counts and unique canonical identifiers", () => {
  assert.equal(vocabularySource.commit, "b3bf982dd375bf14e684d2f0c6307a3de7bcb695")
  for (const [rows, key, count] of [
    [topologies, "name", 10], [families, "id", 11],
    [strategies, "id", 55], [parameterCategories, "id", 15]
  ]) {
    assert.equal(rows.length, count)
    assert.equal(new Set(rows.map(row => row[key])).size, count)
  }
  for (const family of families) {
    assert.equal(strategies.filter(s => isStrategyOf(family.id, s.id)).length, family.count)
  }
  assert.equal(isStrategyOf("CON", "COO.Latest"), false)
  assert.equal(isStrategyOf("CON", "CON.Unknown"), false)
})

test("all 13 exact user-facing patterns, stable IDs and semantic hints", () => {
  assert.deepEqual(listSentencePatterns().map(x => x.pattern), [
  "When [event] arrives",
  "Then [source] emits [value]",
  "Given [process] is active",
  "Then [event] is ignored while [process] is active",
  "Then [new process] supersedes [previous process]",
  "Then [process] waits until [condition]",
  "Then [process A] overlaps [process B]",
  "Then [event] is ignored",
  "When [duration] of silence elapses",
  "When [process] completes",
  "When [process] fails",
  "Then [state] remembers [information]",
  "Then [consumer] shares [execution] with [other consumer]"
])
  assert.equal(new Set(sentenceRegistry.map(x => x.id)).size, 13)
  assert.equal(new Set(sentenceRegistry.map(x => x.term)).size, 13)
  for (const entry of sentenceRegistry) {
    assert.equal(entry.role, { Given: "context", When: "stimulus", Then: "outcome" }[entry.pattern.split(" ")[0]])
    assert.ok(entry.meaning.length)
    assert.ok(entry.clarification.length)
    for (const f of entry.familyHints) assert.ok(families.some(x => x.id === f))
    for (const hint of entry.strategyHints) assert.ok(entry.familyHints.some(f => isStrategyOf(f, hint)))
    const slots = getPlaceholders(entry.pattern)
    assert.ok(slots.length > 0)
    assert.equal(new Set(slots).size, slots.length)
    const params = Object.fromEntries(slots.map((slot, i) => [slot, "domain " + i]))
    const result = instantiateSentence(entry.id, params)
    assert.equal(result.kind, "instantiated")
    assert.deepEqual(result.sentence.values, params)
    assert.equal(result.sentence.role, entry.role)
    assert.equal(result.sentence.text, entry.pattern.replace(/\[([^\]]+)\]/g, (_, key) => params[key]))
  }
})

test("checkout sentences are instantiated without selecting an operator", () => {
  const result = [
    parameterizeSentence("isActive", { process: "checkout" }),
    parameterizeSentence("arrives", { event: "checkout request" }),
    parameterizeSentence("isIgnored", { event: "checkout request" })
  ]
  assert.deepEqual(result.map(x => x.sentence.text), [
    "Given checkout is active", "When checkout request arrives", "Then checkout request is ignored"
  ])
  assert.ok(result.every(x => !Object.hasOwn(x.sentence, "operator")))
})

test("reject unknown patterns and malformed placeholder inputs", () => {
  const cases = [
    ["unknown", {}, "unknown-pattern"], ["arrives", null, "invalid-values"],
    ["arrives", [], "invalid-values"], ["arrives", {}, "missing-value"],
    ["arrives", { event: 1 }, "invalid-value"],
    ["arrives", { event: "   " }, "invalid-value"],
    ["arrives", { event: "request\nThen unsafe" }, "invalid-value"],
    ["arrives", { event: "[process]" }, "invalid-value"],
    ["arrives", { event: "order", extra: "value" }, "unexpected-value"],
    ["arrives", Object.create({event: "inherited"}), "missing-value"]
  ]
  for (const [id, raw, expected] of cases) {
    const result = instantiateSentence(id, raw)
    assert.equal(result.kind, "invalid")
    assert.ok(result.diagnostics.some(d => d.code === expected))
  }
})

test("trim values and preserve business text literally", () => {
  const result = instantiateSentence("emits", { source: " cart ", value: "$& price" })
  assert.equal(result.sentence.text, "Then cart emits $& price")
})

test("starter concurrency parameter contracts are policy-specific", () => {
  const base = { "src$": "requests", sel: "search" }
  assert.ok(validateConcurrencyParameters("CON.Unknown", base).length)
  assert.ok(validateConcurrencyParameters("COO.Latest", base).length)
  for (const strategy of ["CON.Overlap","CON.Latest","CON.Queue","CON.Ignore"]) {
    assert.deepEqual(validateConcurrencyParameters(strategy, base), [])
    assert.ok(validateConcurrencyParameters(strategy, { sel: "search" }).length)
    assert.ok(validateConcurrencyParameters(strategy, { ...base, sched: "clock" }).length)
  }
  assert.deepEqual(validateConcurrencyParameters("CON.Overlap", { ...base, max: 4 }), [])
  assert.ok(validateConcurrencyParameters("CON.Overlap", { ...base, max: 0 }).length)
  assert.ok(validateConcurrencyParameters("CON.Overlap", { ...base, max: 1.5 }).length)
  assert.ok(validateConcurrencyParameters("CON.Latest", { ...base, max: 4 }).length)
})
