# Lumen · Trust-gated, capacity-aware Microsoft Fabric

An applied research prototype for Microsoft Fabric, written like a paper and fully interactive. Bilingual (English / Arabic), no build step: open `index.html`.

## What's inside

**Paper.** Overview and an interactive architecture figure (OneLake, Lakehouse, Warehouse, Real-Time Intelligence, Power BI).

**Fabric Workbench: one hands-on lab per tool.** Each lab explains the internals, lets you break the engine on purpose, shows production code, and lists the pitfalls.

| # | Lab | What you try |
|---|-----|--------------|
| 1 | OneLake | Delta transaction log, copy-on-write, OPTIMIZE / V-Order, VACUUM, time travel, shortcuts |
| 2 | Lakehouse | Naive append vs idempotent MERGE (dedup, late/stale data), read-only SQL analytics endpoint |
| 3 | Data Factory | Watermark incremental pipeline, injected failure, safe re-run |
| 4 | Warehouse | Multi-table ACID transaction vs two separate Spark writes |
| 5 | Real-Time Intelligence | Live Eventstream → KQL queries → Activator alerts |
| 6 | Power BI · Direct Lake | Framing, SKU guardrails, DirectQuery fallback, DirectLakeBehavior |
| 7 | Capacity & CU | Smoothing, carry-forward, the four throttling stages |
| 8 | Security & governance | Workspace roles, dynamic RLS by persona, Purview label inheritance |
| 9 | Mirroring | Live CDC replication of an operational database into Delta, pause and catch up |
| 10 | Data Science · MLflow | Experiments, overfitting, model registry, PREDICT batch scoring |
| 11 | CI/CD | Git integration, Dev → Test → Prod deployment pipelines, deployment rules, approvals |
| 12 | Copilot & data agents | Grounded vs ungrounded answers, agent instructions and example queries |

**Signature contribution: NDMO × Fabric control map.** Each Saudi NDMO data-management domain is mapped to the Fabric feature that enforces it and the evidence an auditor asks for, with a live readiness score, an auto-generated 90-day plan, and a workload-to-item decision engine.

**Method.** Contract-driven engineering, closed-loop ML, Capacity Autopilot (proposed), Trust Score gating Copilot and data agents (proposed).

**Delivery.** A Power BI–style executive report, experiments and results, and an implementation guide.

## Notes

- All figures are simulated for demonstration. Capacity Autopilot, Trust Score and the NDMO × Fabric mapping are proposed designs, not built-in Fabric features.
- Direct Lake guardrails shown per SKU are approximate; verify current values in Microsoft Learn.

## Run locally

```bash
python -m http.server 8000   # then open http://localhost:8000
```

Author: Abdulaziz Al-Harbi
