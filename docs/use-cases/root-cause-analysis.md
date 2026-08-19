# Root-cause analysis

## Target problem

Help an operator move from symptoms and alerts to plausible causes in a complex
technical, industrial, or organizational system.

## Why a knowledge graph

A graph can connect system topology, dependencies, observations, changes,
incidents, and ownership. Temporal and causal constraints can reduce the set of
plausible explanations and identify evidence paths for investigation.

## Design questions

- Which edges represent topology, correlation, or a justified causal relation?
- How are observations and system state aligned in time?
- How are uncertainty and competing hypotheses represented?
- How is an explanation validated against known incidents?

Avoid treating graph proximity as causation. The example should rank hypotheses
and expose supporting evidence rather than assert certainty.
