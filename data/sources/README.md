# Sources

External and generated input assets belong here and are stored with Git LFS.
Use a separate subdirectory for each source and document:

- origin and retrieval date
- license and attribution requirements
- original format
- any filtering or preprocessing
- the examples that consume it

Do not add complete upstream datasets when a compact representative subset is
enough to demonstrate the concept.

## Organization

Organize sources by domain or dataset, not by file format. Keep related inputs
next to each other so that multimodal data, provenance, licensing, and
transformations can be understood as one unit.

```text
sources/
├── animals/
│   └── cats/
│       ├── README.md
│       ├── cats.csv
│       ├── cat-001.png
│       └── metadata.json
└── geography/
    └── cities/
        ├── README.md
        ├── cities.csv
        └── map.geojson
```

Use stable, descriptive file names within each dataset. When multiple assets
refer to the same entity, give them a shared identifier such as `cat-001.png`
and `cat-001.json`.

File formats can still be selected across the tree with patterns such as
`data/sources/**/*.csv`; separate `csv/`, `images/`, or `json/` directories are
therefore unnecessary.

A format-first layout is appropriate only when the file format itself is the
subject of an example, such as a parser compatibility or serialization test
suite. Document that exception in the dataset's README.
