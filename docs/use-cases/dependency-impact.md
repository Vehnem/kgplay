# Dependency and impact analysis

## Target problem

Determine which software, services, processes, teams, products, or customers may
be affected by a change or failure.

## Why a knowledge graph

Dependencies cross tool and organizational boundaries. A graph can integrate
technical topology with versions, ownership, deployment, and business context,
then traverse dependencies in either direction.

## Design questions

- What does “depends on” mean, and is direction consistent?
- Are dependencies observed, declared, inferred, or version-specific?
- How are optional, runtime, build-time, and transitive dependencies separated?
- How are cycles, confidence, and temporal validity handled?

Compare simple reachability with impact rules that account for dependency type,
environment, redundancy, and current deployment state.
