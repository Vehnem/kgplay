# Knowledge graph use cases

This section starts with target problems that knowledge graphs can help solve.
A use case is not justified merely because its data can be represented as a
graph; the graph should enable useful integration, traversal, inference,
explanation, or governance that would otherwise be difficult.

## Initial use cases

| Use case | Target problem | Useful graph capability |
| --- | --- | --- |
| [Recommendations](recommendations.md) | Suggest relevant items, people, or actions | Multi-hop relationships, context, and explainable paths |
| [Semantic search](semantic-search.md) | Find concepts despite vocabulary mismatch | Entity linking, taxonomy expansion, and structured filtering |
| [Entity 360](entity-360.md) | Unify fragmented views of a person, product, or organization | Identity resolution, provenance, and schema alignment |
| [Fraud investigation](fraud-investigation.md) | Detect and investigate coordinated or hidden activity | Shared-neighbor patterns, path analysis, and temporal links |
| [Dependency impact analysis](dependency-impact.md) | Determine what may break when something changes | Transitive dependency traversal and ownership context |
| [Data lineage](data-lineage.md) | Explain where data came from and how it changed | Provenance, process modeling, and backward/forward tracing |
| [Root-cause analysis](root-cause-analysis.md) | Connect symptoms to plausible underlying causes | Topology, event correlation, and causal hypotheses |
| [Knowledge-grounded QA](knowledge-grounded-qa.md) | Answer questions with traceable domain context | Retrieval, constrained traversal, and evidence provenance |

Other promising extensions include supply-chain visibility, access-control and
policy evaluation, expertise discovery, scientific knowledge synthesis,
regulatory compliance, digital twins, and network or route planning.

## What each use case should document

1. The target user, decision, and measurable outcome
2. Why a graph is useful compared with a simpler representation
3. Required sources and their integration challenges
4. Core entities, relationships, events, and constraints
5. Candidate graph models and design patterns
6. Representative queries, algorithms, or reasoning tasks
7. Evaluation criteria, limitations, and operational concerns
8. Links to compact examples under `data/examples/knowledge-graphs/`

Use cases should state when a relational table, search index, or other simpler
tool is sufficient. A knowledge graph is one design option, not the goal itself.
