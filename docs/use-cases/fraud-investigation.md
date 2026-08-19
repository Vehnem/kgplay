# Fraud investigation

## Target problem

Find suspicious coordination, concealed relationships, or repeated behavior
across accounts, transactions, devices, addresses, and organizations.

## Why a knowledge graph

Fraud signals often arise from combinations of weak relationships rather than a
single record. Graph traversal and algorithms can expose shared infrastructure,
short paths, dense groups, circular flows, and rapidly changing networks.

## Design questions

- Which observations are facts, and which are inferred risk signals?
- How are transaction time, direction, amount, and status represented?
- How are false positives and investigator feedback retained?
- Which sensitive attributes require access controls or minimization?

Use synthetic data only. Demonstrate investigation and explanation, not an
unsupported claim that graph structure alone proves fraud.
