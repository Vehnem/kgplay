# Entity 360 and data integration

## Target problem

Create a coherent view of a customer, product, supplier, organization, or other
entity whose information is fragmented across incompatible sources.

## Why a knowledge graph

A graph can retain source-specific records, connect them to resolved entities,
align different schemas, and preserve provenance without forcing every source
into one wide table.

## Design questions

- When are two records considered the same entity?
- Are source records merged or linked to a canonical entity?
- How are conflicting values, confidence, and temporal validity represented?
- Which ontology or schema terms are shared across sources?

The example should distinguish deterministic joins from probabilistic entity
resolution and make incorrect merges observable and reversible.
