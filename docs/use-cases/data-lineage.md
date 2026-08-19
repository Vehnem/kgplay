# Data lineage and provenance

## Target problem

Explain where a dataset or value originated, which transformations affected it,
and what downstream assets may be impacted by a change.

## Why a knowledge graph

Lineage naturally connects sources, datasets, fields, processes, executions,
people, and policies. Traversal supports both backward provenance and forward
impact analysis across heterogeneous systems.

## Design questions

- Is lineage captured at system, dataset, column, record, or value level?
- Are transformation definitions separated from individual executions?
- How are versions, timestamps, parameters, and responsible agents represented?
- Which lineage is directly observed versus inferred?

Compare a compact custom model with established provenance concepts such as
entities, activities, and agents.
