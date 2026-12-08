import { parameterizeSentence, type StrategyOf, type SentenceValues } from "../src/index.js"

parameterizeSentence("arrives", { event: "checkout request" })
parameterizeSentence("supersedes", { "new process": "new search", "previous process": "old search" })
const valid: StrategyOf<"CON"> = "CON.Latest"
const values: SentenceValues<"shares"> = { consumer: "view A", execution: "search", "other consumer": "view B" }
void valid; void values

// @ts-expect-error missing required field
parameterizeSentence("arrives", {})
// @ts-expect-error not a recognized ID
parameterizeSentence("unknown", {})
// @ts-expect-error wrong placeholder for this ID
parameterizeSentence("isActive", { event: "search" })
// @ts-expect-error wrong field type
parameterizeSentence("silenceElapses", { duration: 300 })
// @ts-expect-error wrong family
const invalid: StrategyOf<"CON"> = "COO.Latest"
void invalid
