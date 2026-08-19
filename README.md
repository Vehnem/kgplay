# Knowledge Graph Playground

An educational playground for exploring knowledge graph models, data integration,
design patterns, engineering techniques, and practical use cases through small,
focused examples.

This repository is not intended to archive complete datasets such as DBpedia.
Examples should use compact, representative data that is easy to understand,
run, and modify locally.

## Source assets and Git LFS

Input files placed under `data/sources/` are managed with
[Git Large File Storage](https://git-lfs.com/). Models, queries, documentation,
and small hand-written examples outside that directory remain regular Git files.

After cloning the repository, install Git LFS and fetch the source assets:

```sh
git lfs install
git lfs pull
```

Git LFS stores lightweight pointers in Git, but the source assets themselves are
still versioned. Replacing a source file and pushing it creates another LFS
object; old objects may continue to count toward storage until they are removed
from the repository's history and pruned by the LFS host.

## Repository layout

```text
docs/                   Main educational documentation
├── models/             Differences between graph models
├── integration/        Source-to-graph integration approaches
├── design/             Target graph design decisions and patterns
├── use-cases/          Problems that knowledge graphs can help solve
└── comparisons/        Side-by-side approaches and trade-offs
data/
├── sources/          External input data (Git LFS)
├── configs/          Configuration for knowledge graph tools
├── seeds/            Minimal graphs used to start examples
│   ├── rdf/
│   ├── rdf-star/
│   └── property-graph/
├── examples/         Curated educational knowledge graphs
│   ├── knowledge-graphs/
│   └── design-patterns/
└── ontologies/       Example vocabularies, schemas, and ontologies
```

The same concept may be represented in multiple formats so that models and
serialization choices can be compared directly.

Start with [`docs/`](docs/) for explanations and comparisons. The corresponding
source files, configurations, seed graphs, ontologies, and runnable examples are
kept under [`data/`](data/).

## Documentation site

The documentation is published as an interactive repository knowledge graph at
[`vehnem.github.io/kgplay`](https://vehnem.github.io/kgplay/). The graph connects
the repository's contexts, Markdown documents, links, and recurring concepts.

Graph data is generated without third-party dependencies:

```sh
python3 scripts/build_knowledge_graph.py
```

The GitHub Pages workflow regenerates the graph on every deployment, so changes
to the documentation are reflected automatically. In the repository settings,
set **Pages → Build and deployment → Source** to **GitHub Actions** once before
the first deployment.

## Models

- RDF
- RDF-star
- RDF reification
- RDF named graphs
- Property graphs
- Hypergraphs
- Temporal knowledge graphs
- Geospatial knowledge graphs

## Data integration

Examples of turning different source formats into connected knowledge:

- Text
- Images
- Tables and CSV files
- JSON and APIs
- Existing graph datasets
- Multiple versions of a source

## Design patterns

Reusable approaches for identifiers, provenance, relationships, n-ary facts,
time, location, versioning, and other common modeling problems.

## Engineering

- Parsing and transformation
- Entity resolution and linking
- Validation and quality checks
- Querying
- Visualization
- Comparing graph versions and producing diffs

## Examples

Small, self-contained knowledge graphs that demonstrate individual concepts and
allow different models or approaches to be compared.

## Use cases

Practical demonstrations of how knowledge graphs support integration, discovery,
search, reasoning, analytics, and explainable applications.

## See also

Links to useful tools, standards, datasets, and further learning material will be
collected here as the playground grows.
