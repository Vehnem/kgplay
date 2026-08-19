#!/usr/bin/env python3
"""Build the repository knowledge graph consumed by the GitHub Pages site."""

from __future__ import annotations

import json
import re
from collections import Counter
from pathlib import Path
from urllib.parse import unquote


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "docs" / "graph.json"
REPOSITORY_URL = "https://github.com/Vehnem/kgplay"

CONCEPTS = {
    "knowledge-graph": ("Knowledge graphs", ("knowledge graph", "connected knowledge")),
    "rdf": ("RDF", ("rdf",)),
    "rdf-star": ("RDF-star", ("rdf-star", "rdf star")),
    "property-graph": ("Property graphs", ("property graph",)),
    "hypergraph": ("Hypergraphs", ("hypergraph",)),
    "ontology": ("Ontologies", ("ontology", "ontologies")),
    "provenance": ("Provenance", ("provenance", "lineage")),
    "identity": ("Identity resolution", ("identity resolution", "entity linking")),
    "temporal": ("Temporal modeling", ("temporal", "time-aware", "versioning")),
    "validation": ("Validation", ("validation", "quality checks")),
    "integration": ("Data integration", ("data integration", "integration")),
    "querying": ("Querying & traversal", ("querying", "query capabilities", "traversal")),
    "reasoning": ("Reasoning", ("reasoning", "inference")),
    "schema": ("Schemas", ("schema", "schemas")),
    "visualization": ("Visualization", ("visualization", "visualisation")),
}

CONTEXTS = {
    "docs": ("Documentation", "Documentation and learning paths"),
    "docs/models": ("Models", "Graph data models and representation choices"),
    "docs/integration": ("Integration", "Turning source material into connected knowledge"),
    "docs/design": ("Design", "Identity, relationships, provenance, and evolution"),
    "docs/use-cases": ("Use cases", "Problems approached with knowledge graphs"),
    "docs/comparisons": ("Comparisons", "Side-by-side approaches and trade-offs"),
    "data": ("Data", "Small artifacts supporting the documentation"),
    "data/sources": ("Sources", "External input data"),
    "data/configs": ("Configurations", "Knowledge graph tool configuration"),
    "data/seeds": ("Seeds", "Minimal starting graphs"),
    "data/examples": ("Examples", "Curated educational graphs"),
    "data/ontologies": ("Ontologies", "Example vocabularies and schemas"),
}

HEADING_RE = re.compile(r"^#\s+(.+?)\s*$", re.MULTILINE)
LINK_RE = re.compile(r"\[[^]]+\]\(([^)]+)\)")


def node_id(prefix: str, value: str) -> str:
    return f"{prefix}:{value}"


def doc_href(path: Path) -> str:
    relative = path.relative_to(ROOT).as_posix()
    if relative.startswith("docs/") and relative != "docs/README.md":
        page = relative.removeprefix("docs/")
        if page.endswith("/README.md"):
            return page.removesuffix("README.md")
        return page.removesuffix(".md") + ".html"
    return f"{REPOSITORY_URL}/blob/main/{relative}"


def resolve_link(source: Path, raw_target: str, known_docs: dict[Path, str]) -> str | None:
    target = unquote(raw_target.split("#", 1)[0])
    if not target or "://" in target or target.startswith("mailto:"):
        return None
    candidate = (source.parent / target).resolve()
    options = [candidate]
    if candidate.is_dir() or target.endswith("/"):
        options.append(candidate / "README.md")
    if not candidate.suffix:
        options.extend((candidate.with_suffix(".md"), candidate / "README.md"))
    for option in options:
        if option in known_docs:
            return known_docs[option]
    return None


def main() -> None:
    markdown_files = sorted(
        path for path in ROOT.rglob("*.md")
        if ".git" not in path.parts and path.relative_to(ROOT).parts[0] in {"docs", "data"}
    )
    markdown_files.insert(0, ROOT / "README.md")

    nodes: list[dict] = [{
        "id": "repo:kgplay", "label": "Knowledge Graph Playground", "type": "repository",
        "description": "An educational playground for knowledge graph models, integration, design, and use cases.",
        "href": REPOSITORY_URL,
    }]
    edges: list[dict] = []
    known_docs: dict[Path, str] = {}
    document_text: dict[Path, str] = {}

    for directory, (label, description) in CONTEXTS.items():
        nodes.append({"id": node_id("context", directory), "label": label, "type": "context", "description": description})
        parent = str(Path(directory).parent).replace("\\", "/")
        parent_id = node_id("context", parent) if parent in CONTEXTS else "repo:kgplay"
        edges.append({"source": parent_id, "target": node_id("context", directory), "type": "contains"})

    for path in markdown_files:
        relative = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8")
        title_match = HEADING_RE.search(text)
        title = title_match.group(1).strip() if title_match else path.stem
        identifier = node_id("doc", relative)
        known_docs[path.resolve()] = identifier
        document_text[path] = text
        nodes.append({
            "id": identifier, "label": title, "type": "document", "path": relative,
            "description": next((line.strip() for line in text.splitlines()[1:] if line.strip() and not line.startswith("#")), "Repository documentation"),
            "href": doc_href(path),
        })
        directory = str(path.parent.relative_to(ROOT)).replace("\\", "/")
        context = directory
        while context not in CONTEXTS and context not in {"", "."}:
            context = str(Path(context).parent).replace("\\", "/")
        edges.append({"source": node_id("context", context) if context in CONTEXTS else "repo:kgplay", "target": identifier, "type": "documents"})

    for concept, (label, _) in CONCEPTS.items():
        nodes.append({"id": node_id("concept", concept), "label": label, "type": "concept", "description": f"Concept discussed across the repository: {label}."})

    for path, text in document_text.items():
        source = known_docs[path.resolve()]
        lower = text.lower()
        for concept, (_, terms) in CONCEPTS.items():
            count = sum(len(re.findall(rf"(?<![\w-]){re.escape(term)}(?![\w-])", lower)) for term in terms)
            if count:
                edges.append({"source": source, "target": node_id("concept", concept), "type": "mentions", "weight": min(count, 6)})
        for raw_target in LINK_RE.findall(text):
            target = resolve_link(path, raw_target, known_docs)
            if target and target != source:
                edges.append({"source": source, "target": target, "type": "links-to"})

    # De-duplicate links while retaining the strongest mention count.
    unique: dict[tuple[str, str, str], dict] = {}
    for edge in edges:
        key = (edge["source"], edge["target"], edge["type"])
        if key not in unique or edge.get("weight", 1) > unique[key].get("weight", 1):
            unique[key] = edge

    counts = Counter(node["type"] for node in nodes)
    payload = {
        "meta": {"title": "Repository knowledge graph", "nodeCount": len(nodes), "edgeCount": len(unique), "types": counts},
        "nodes": nodes,
        "edges": list(unique.values()),
    }
    OUTPUT.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUTPUT.relative_to(ROOT)}: {len(nodes)} nodes, {len(unique)} edges")


if __name__ == "__main__":
    main()
