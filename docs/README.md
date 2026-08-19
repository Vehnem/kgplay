# Knowledge graph documentation

[Explore this documentation as an interactive knowledge graph.](./)

This is the main educational documentation for the playground. It explains how
knowledge graph modeling and integration choices change according to:

- the structure, quality, and modality of the source data
- the intended use cases and queries
- the target knowledge graph model
- the target schema, ontology, and design patterns
- provenance, temporal, identity, and validation requirements
- the capabilities and constraints of the selected tools

## Guides

- [Models](models/) compares RDF, RDF-star, named graphs, property graphs,
  hypergraphs, and specialized temporal or geospatial approaches.
- [Integration](integration/) describes how text, images, tables, APIs, and
  existing graphs can be transformed and linked.
- [Design](design/) covers decisions about identity, relationships, provenance,
  schemas, ontologies, constraints, and evolution.
- [Use cases](use-cases/) starts with target problems and works backward to the
  graph, integration, and query capabilities needed to solve them.
- [Comparisons](comparisons/) brings source, model, design, and implementation
  choices together in side-by-side examples.

## Documentation pattern

Each guide should connect an explanation to small artifacts under `data/` and,
where practical, include:

1. The question or learning goal
2. Source characteristics and assumptions
3. Candidate target models and designs
4. Mapping or transformation steps
5. Resulting graph examples in relevant formats
6. Queries, validation, or expected outcomes
7. Trade-offs and guidance on when to use each approach

The goal is to explain choices rather than present one graph model or design as
universally correct.
