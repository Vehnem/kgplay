# Knowledge-grounded question answering

## Target problem

Answer domain questions using structured, traceable evidence rather than relying
only on a model's internal knowledge or unverified generated text.

## Why a knowledge graph

A graph supplies canonical entities, explicit relationships, constraints, and
provenance. It can support precise queries, controlled multi-hop retrieval, and
answers linked back to evidence.

## Design questions

- How are user terms linked to graph entities and predicates?
- Which questions use deterministic queries versus generated retrieval plans?
- How are authorization, temporal scope, and provenance enforced?
- How does the system respond when evidence is incomplete or contradictory?

Compare direct graph queries, text retrieval, vector retrieval, and hybrid
GraphRAG-style retrieval. Evaluate answer correctness and evidence quality
separately.
