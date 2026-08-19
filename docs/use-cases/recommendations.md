# Recommendation systems

## Target problem

Recommend products, media, people, learning material, or next actions using more
than direct user-item interactions.

## Why a knowledge graph

A graph can combine preferences with item attributes, categories, creators,
contexts, and related entities. Paths through that graph can support cold-start
recommendations and explanations such as “recommended because you liked another
book by this author.”

## Design questions

- Are interactions modeled as edges or event nodes with time and context?
- How are negative feedback, confidence, and changing preferences represented?
- Which paths are valid recommendation signals, and how are they weighted?
- How are popularity bias, feedback loops, privacy, and fairness evaluated?

Start with users, items, interactions, categories, and creators. Compare
rule-based traversal, path scoring, embeddings, and hybrid ranking.
